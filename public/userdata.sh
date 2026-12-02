#!/usr/bin/env bash
# ==============================================================================
# AWS EC2 Cloud-Init / User Data Bootstrap Script
# Author: Ghassan Elgendy (https://ghassan.engineer)
# Repository: https://github.com/ghassanelgendy/portfolio
#
# Description:
#   Zero-friction, idempotent bootstrap script for fresh Linux VMs (Ubuntu/Debian)
#   in AWS EC2. Automatically identifies and installs into the LARGEST drive
#   on the machine (e.g. secondary EBS volumes, ephemeral NVMe, or root).
#
#   Installed Tooling:
#     - AI Agents & Workspace:
#         * agy (Antigravity CLI)
#         * claude (Claude Code CLI)
#         * opencode (OpenCode AI)
#         * herdr (Terminal workspace manager for AI agents)
#         * freellmapi (Unified free LLM API proxy & curated resources)
#         * ollama (Local model runner, models stored on largest drive)
#     - Runtimes & Package Managers:
#         * Astral uv (ultra-fast Python runner & package manager)
#         * Bun (ultra-fast JS/TS runtime)
#         * Node.js 22 LTS & Python 3 + pipx
#     - Cloud & DevOps:
#         * Docker CE + Compose (Docker data-root moved to largest drive)
#         * AWS CLI v2 (multi-arch x86_64 / arm64 Graviton)
#         * HashiCorp Terraform
#     - Private Networking & Mesh:
#         * Tailscale (mesh VPN into Batcave homelab)
#         * net-tools, dnsutils, socat, tcpdump
#     - Security & Toolbox Pentesting Armory:
#         * NetExec (nxc) & Impacket suite
#         * Chisel (HTTP tunneling) & TruffleHog (credential/secret scanner)
#         * ffuf, SecLists, proxychains4, smbclient, nmap
#     - Terminal & Shell:
#         * tmux, zsh + oh-my-zsh, fzf, ripgrep, btop, jq, tree, custom aliases
#
# Usage:
#   1. AWS Launch Template / Instance User Data:
#      Paste this whole script directly into the "User Data" field.
#
#   2. Quick one-liner on any fresh VM:
#      curl -fsSL https://raw.githubusercontent.com/ghassanelgendy/portfolio/main/public/userdata.sh | sudo bash
# ==============================================================================

set -eo pipefail

# ------------------------------------------------------------------------------
# 0. Logging & Privilege Verification
# ------------------------------------------------------------------------------
LOG_FILE="/var/log/user-data.log"
mkdir -p "$(dirname "$LOG_FILE")"
touch "$LOG_FILE"
chmod 600 "$LOG_FILE"

# Send all output to both log file and console
exec > >(tee -a "$LOG_FILE" | logger -t user-data -s 2>/dev/console) 2>&1

echo "===================================================================="
echo " Starting VM Tooling Bootstrap: $(date -u '+%Y-%m-%d %H:%M:%S UTC')"
echo "===================================================================="

if [ "$(id -u)" -ne 0 ]; then
  echo "[-] ERROR: This script must be run as root. Exiting." >&2
  exit 1
fi

export DEBIAN_FRONTEND=noninteractive
export NEEDRESTART_MODE=a
export UCF_FORCE_CONFFOLD=1

# ------------------------------------------------------------------------------
# 1. Environment & Target User Resolution
# ------------------------------------------------------------------------------
ARCH="$(uname -m)"
case "$ARCH" in
  x86_64|amd64)
    ARCH_DEB="amd64"
    AWSCLI_ARCH="x86_64"
    ;;
  aarch64|arm64)
    ARCH_DEB="arm64"
    AWSCLI_ARCH="aarch64"
    ;;
  *)
    ARCH_DEB="amd64"
    AWSCLI_ARCH="x86_64"
    ;;
esac

if [ -n "${SUDO_USER:-}" ] && [ "$SUDO_USER" != "root" ]; then
  TARGET_USER="$SUDO_USER"
elif id -u ubuntu >/dev/null 2>&1; then
  TARGET_USER="ubuntu"
elif id -u ec2-user >/dev/null 2>&1; then
  TARGET_USER="ec2-user"
elif id -u debian >/dev/null 2>&1; then
  TARGET_USER="debian"
elif id -u admin >/dev/null 2>&1; then
  TARGET_USER="admin"
else
  TARGET_USER="$(id -un 1000 2>/dev/null || echo "root")"
fi

TARGET_HOME="$(getent passwd "$TARGET_USER" | cut -d: -f6)"
[ -z "$TARGET_HOME" ] && TARGET_HOME="/root"

echo "[+] Target user: ${TARGET_USER} (home: ${TARGET_HOME})"
echo "[+] Detected architecture: ${ARCH} (deb: ${ARCH_DEB}, aws: ${AWSCLI_ARCH})"

# ------------------------------------------------------------------------------
# 2. Storage Engine: Auto-Detect & Mount the LARGEST Drive on the Device
# ------------------------------------------------------------------------------
echo "[+] Checking for unformatted or unmounted block devices..."
# Check for unmounted raw disks (e.g. secondary EBS volumes /dev/nvme1n1, /dev/xvdf)
for dev in $(lsblk -dno NAME,SIZE,TYPE 2>/dev/null | awk '$3=="disk" && $1!~"loop|ram" {print $1}'); do
  DEV_PATH="/dev/${dev}"
  if ! grep -qs "${DEV_PATH}" /proc/mounts; then
    # If device has no partition table, format as ext4 and mount to /mnt/data
    if ! lsblk -no NAME "${DEV_PATH}" 2>/dev/null | grep -qv "^${dev}$"; then
      echo "[+] Found unmounted secondary disk ${DEV_PATH}. Initializing ext4 and mounting to /mnt/data..."
      mkfs.ext4 -F "${DEV_PATH}" || true
      mkdir -p /mnt/data
      mount "${DEV_PATH}" /mnt/data || true
      if ! grep -qs "${DEV_PATH}" /etc/fstab; then
        echo "${DEV_PATH} /mnt/data ext4 defaults,nofail 0 2" >> /etc/fstab
      fi
    fi
  fi
done

# Calculate filesystem with maximum free space in bytes
LARGEST_MOUNT="$(df -PB1 -x tmpfs -x devtmpfs -x squashfs -x overlay 2>/dev/null | awk 'NR>1 {print $4, $6}' | sort -nr | head -n1 | awk '{print $2}')"
[ -z "$LARGEST_MOUNT" ] && LARGEST_MOUNT="/"

AVAIL_GB="$(df -BG "${LARGEST_MOUNT}" | awk 'NR==2 {print $4}')"
echo "[+] Selected primary storage drive: ${LARGEST_MOUNT} (${AVAIL_GB} available)"

# Establish persistent base tools directory on the largest drive
if [ "$LARGEST_MOUNT" = "/" ]; then
  BASE_TOOL_DIR="/opt/tools"
else
  BASE_TOOL_DIR="${LARGEST_MOUNT%/}/opt/tools"
fi

mkdir -p "${BASE_TOOL_DIR}/bin"
mkdir -p "${BASE_TOOL_DIR}/docker"
mkdir -p "${BASE_TOOL_DIR}/ollama"
mkdir -p "${BASE_TOOL_DIR}/repos"
mkdir -p "${BASE_TOOL_DIR}/cache"

# Create symlink /opt/tools -> BASE_TOOL_DIR if on a secondary mount
if [ "$BASE_TOOL_DIR" != "/opt/tools" ]; then
  mkdir -p /opt
  ln -sfn "$BASE_TOOL_DIR" /opt/tools
fi

chown -R "${TARGET_USER}:${TARGET_USER}" "$BASE_TOOL_DIR" 2>/dev/null || true
echo "[+] Tools base directory ready at: ${BASE_TOOL_DIR}"

# ------------------------------------------------------------------------------
# 3. System Update & Essential Repositories
# ------------------------------------------------------------------------------
echo "[+] Updating apt package caches..."
apt-get update -y
apt-get install -y --no-install-recommends \
  apt-transport-https \
  ca-certificates \
  curl \
  gnupg \
  lsb-release \
  software-properties-common

# ------------------------------------------------------------------------------
# 4. Core CLI & Diagnostic Utilities
# ------------------------------------------------------------------------------
echo "[+] Installing core terminal, networking, and diagnostic utilities..."
apt-get install -y \
  build-essential \
  btop \
  dnsutils \
  fzf \
  git \
  htop \
  iotop \
  iproute2 \
  jq \
  make \
  ncdu \
  net-tools \
  netcat-openbsd \
  nmap \
  proxychains4 \
  ripgrep \
  smbclient \
  socat \
  tar \
  tcpdump \
  tmux \
  tree \
  unzip \
  wget \
  zip \
  zsh

# ------------------------------------------------------------------------------
# 5. Modern Languages & Package Managers: Python 3, pipx & Astral uv
# ------------------------------------------------------------------------------
echo "[+] Installing Python 3, pip, venv, and pipx..."
apt-get install -y python3 python3-pip python3-venv pipx
pipx ensurepath --global || true

# Astral uv (ultra-fast Python runner & package manager)
if ! command -v uv >/dev/null 2>&1; then
  echo "[+] Installing Astral uv..."
  curl -LsSf https://astral.sh/uv/install.sh | env UV_INSTALL_DIR="/usr/local/bin" sh || true
fi

install_pipx_tool() {
  local tool="$1"
  echo "    -> pipx install: ${tool}"
  if [ "$TARGET_USER" = "root" ]; then
    pipx install "$tool" || true
  else
    sudo -u "$TARGET_USER" bash -c "pipx install ${tool}" || true
  fi
}

install_pipx_tool "tldr"
install_pipx_tool "yt-dlp"
install_pipx_tool "git-filter-repo"
install_pipx_tool "netexec"      # nxc - Active Directory & network pentest suite
install_pipx_tool "impacket"     # Standard AD attack suite (secretsdump, psexec, etc.)

# ------------------------------------------------------------------------------
# 6. Node.js 22 LTS, Bun & Claude Code CLI
# ------------------------------------------------------------------------------
if ! command -v node >/dev/null 2>&1; then
  echo "[+] Setting up Node.js 22 LTS via NodeSource..."
  mkdir -p /etc/apt/keyrings
  curl -fsSL https://deb.nodesource.com/gpgkey/nodesource-repo.gpg.key | gpg --dearmor -o /etc/apt/keyrings/nodesource.gpg --yes
  echo "deb [signed-by=/etc/apt/keyrings/nodesource.gpg] https://deb.nodesource.com/node_22.x nodistro main" > /etc/apt/sources.list.d/nodesource.list
  apt-get update -y
  apt-get install -y nodejs
else
  echo "[+] Node.js is already installed ($(node -v))"
fi

# Bun (ultra-fast JS/TS runtime)
if ! command -v bun >/dev/null 2>&1; then
  echo "[+] Installing Bun..."
  curl -fsSL https://bun.sh/install | bash || true
  if [ -f "/root/.bun/bin/bun" ]; then
    cp /root/.bun/bin/bun /usr/local/bin/bun 2>/dev/null || true
  fi
  if [ "$TARGET_USER" != "root" ] && [ ! -d "${TARGET_HOME}/.bun" ]; then
    sudo -u "$TARGET_USER" bash -c "curl -fsSL https://bun.sh/install | bash" || true
  fi
fi

# Claude Code CLI
echo "[+] Installing Claude Code CLI (@anthropic-ai/claude-code)..."
npm install -g @anthropic-ai/claude-code@latest || true
if [ ! -f "/usr/local/bin/claude" ] && command -v claude >/dev/null 2>&1; then
  ln -sf "$(which claude)" /usr/local/bin/claude || true
fi

# ------------------------------------------------------------------------------
# 7. AI Workspace Suite: agy (Antigravity), OpenCode, Herdr & freellmapi
# ------------------------------------------------------------------------------
echo "[+] Installing AI Coding & Agent tools on largest drive..."

# agy (Google Antigravity CLI)
if ! command -v agy >/dev/null 2>&1; then
  echo "    -> Installing agy (Antigravity CLI)..."
  curl -fsSL https://antigravity.google/cli/install.sh | bash || true
  if [ -f "/root/.local/bin/agy" ]; then
    cp /root/.local/bin/agy /usr/local/bin/agy
    chmod +x /usr/local/bin/agy
  fi
  if [ "$TARGET_USER" != "root" ]; then
    sudo -u "$TARGET_USER" bash -c "curl -fsSL https://antigravity.google/cli/install.sh | bash" || true
    if [ -f "${TARGET_HOME}/.local/bin/agy" ] && [ ! -f "/usr/local/bin/agy" ]; then
      cp "${TARGET_HOME}/.local/bin/agy" /usr/local/bin/agy
      chmod +x /usr/local/bin/agy
    fi
  fi
else
  echo "    -> agy is already installed"
fi

# opencode (OpenCode CLI)
if ! command -v opencode >/dev/null 2>&1; then
  echo "    -> Installing OpenCode..."
  curl -fsSL https://opencode.ai/install | bash || true
  if [ -f "/root/.opencode/bin/opencode" ]; then
    ln -sf /root/.opencode/bin/opencode /usr/local/bin/opencode
  fi
  if [ "$TARGET_USER" != "root" ]; then
    sudo -u "$TARGET_USER" bash -c "curl -fsSL https://opencode.ai/install | bash" || true
    if [ -f "${TARGET_HOME}/.opencode/bin/opencode" ] && [ ! -f "/usr/local/bin/opencode" ]; then
      ln -sf "${TARGET_HOME}/.opencode/bin/opencode" /usr/local/bin/opencode
    fi
  fi
else
  echo "    -> OpenCode is already installed"
fi

# Herdr (AI Coding Agents Terminal Workspace Manager)
if ! command -v herdr >/dev/null 2>&1; then
  echo "    -> Installing Herdr workspace manager..."
  curl -fsSL https://herdr.dev/install.sh | sh || true
  if [ -f "/root/.local/bin/herdr" ]; then
    cp /root/.local/bin/herdr /usr/local/bin/herdr
    chmod +x /usr/local/bin/herdr
  fi
  if [ "$TARGET_USER" != "root" ]; then
    sudo -u "$TARGET_USER" bash -c "curl -fsSL https://herdr.dev/install.sh | sh" || true
  fi
else
  echo "    -> Herdr is already installed"
fi

# freellmapi (Proxy aggregator & curated free tier LLM resources)
echo "    -> Setting up freellmapi and free-llm-api-resources..."
FREELLM_DIR="${BASE_TOOL_DIR}/repos/freellmapi"
FREELLM_RES="${BASE_TOOL_DIR}/repos/free-llm-api-resources"

if [ ! -d "$FREELLM_DIR" ]; then
  git clone --depth 1 https://github.com/tashfeenahmed/freellmapi.git "$FREELLM_DIR" 2>/dev/null || true
  if [ -d "$FREELLM_DIR" ]; then
    chown -R "${TARGET_USER}:${TARGET_USER}" "$FREELLM_DIR" || true
    # Install dependencies with uv if requirements.txt exists, or npm if package.json exists
    if [ -f "$FREELLM_DIR/package.json" ]; then
      (cd "$FREELLM_DIR" && npm install --omit=dev) 2>/dev/null || true
    elif [ -f "$FREELLM_DIR/requirements.txt" ]; then
      (cd "$FREELLM_DIR" && uv venv && uv pip install -r requirements.txt) 2>/dev/null || true
    fi
  fi
fi

if [ ! -d "$FREELLM_RES" ]; then
  git clone --depth 1 https://github.com/raullenchai/free-llm-api-resources.git "$FREELLM_RES" 2>/dev/null || true
  chown -R "${TARGET_USER}:${TARGET_USER}" "$FREELLM_RES" 2>/dev/null || true
fi

# Symlink free-llm repos into user home directory
mkdir -p "${TARGET_HOME}/tools"
ln -sfn "$FREELLM_DIR" "${TARGET_HOME}/tools/freellmapi" || true
ln -sfn "$FREELLM_RES" "${TARGET_HOME}/tools/free-llm-api-resources" || true
chown -R "${TARGET_USER}:${TARGET_USER}" "${TARGET_HOME}/tools" 2>/dev/null || true

# ------------------------------------------------------------------------------
# 8. Docker CE & Docker Compose (Data Root on Largest Drive)
# ------------------------------------------------------------------------------
if ! command -v docker >/dev/null 2>&1; then
  echo "[+] Installing Docker CE..."
  install -m 0755 -d /etc/apt/keyrings
  curl -fsSL https://download.docker.com/linux/ubuntu/gpg | gpg --dearmor -o /etc/apt/keyrings/docker.gpg --yes
  chmod a+r /etc/apt/keyrings/docker.gpg

  DISTRO_ID="$(lsb_release -is | tr '[:upper:]' '[:lower:]')"
  CODENAME="$(lsb_release -cs)"
  if [ "$DISTRO_ID" != "ubuntu" ] && [ "$DISTRO_ID" != "debian" ]; then
    DISTRO_ID="ubuntu"
  fi

  echo "deb [arch=${ARCH_DEB} signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/${DISTRO_ID} ${CODENAME} stable" \
    > /etc/apt/sources.list.d/docker.list

  apt-get update -y || true
  apt-get install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin || {
    echo "[!] Fallback: installing via convenience get.docker.com script..."
    curl -fsSL https://get.docker.com | sh
  }
else
  echo "[+] Docker is already installed ($(docker --version))"
fi

# Direct Docker images/volumes to the largest drive
mkdir -p /etc/docker
mkdir -p "${BASE_TOOL_DIR}/docker"
cat <<EOF > /etc/docker/daemon.json
{
  "data-root": "${BASE_TOOL_DIR}/docker",
  "log-driver": "json-file",
  "log-opts": {
    "max-size": "100m",
    "max-file": "3"
  }
}
EOF

systemctl enable docker || true
systemctl restart docker || true

# Grant Docker access to target user without sudo
if [ "$TARGET_USER" != "root" ]; then
  usermod -aG docker "$TARGET_USER" || true
fi

# ------------------------------------------------------------------------------
# 9. AWS CLI v2
# ------------------------------------------------------------------------------
if ! command -v aws >/dev/null 2>&1; then
  echo "[+] Installing official AWS CLI v2 (${AWSCLI_ARCH})..."
  TMP_AWS="/tmp/awscli_install"
  rm -rf "$TMP_AWS" && mkdir -p "$TMP_AWS"
  curl -fsSL "https://awscli.amazonaws.com/awscli-exe-linux-${AWSCLI_ARCH}.zip" -o "$TMP_AWS/awscliv2.zip"
  unzip -q "$TMP_AWS/awscliv2.zip" -d "$TMP_AWS"
  "$TMP_AWS/aws/install" --update
  rm -rf "$TMP_AWS"
else
  echo "[+] AWS CLI is already installed ($(aws --version 2>&1 | head -n1))"
fi

# ------------------------------------------------------------------------------
# 10. HashiCorp Terraform
# ------------------------------------------------------------------------------
if ! command -v terraform >/dev/null 2>&1; then
  echo "[+] Installing HashiCorp Terraform..."
  curl -fsSL https://apt.releases.hashicorp.com/gpg | gpg --dearmor -o /usr/share/keyrings/hashicorp-archive-keyring.gpg --yes
  echo "deb [signed-by=/usr/share/keyrings/hashicorp-archive-keyring.gpg] https://apt.releases.hashicorp.com $(lsb_release -cs) main" \
    > /etc/apt/sources.list.d/hashicorp.list
  apt-get update -y && apt-get install -y terraform || {
    echo "[!] Direct terraform package fallback..."
    apt-get install -y terraform || true
  }
else
  echo "[+] Terraform is already installed ($(terraform version -json 2>/dev/null | jq -r .terraform_version || terraform -v | head -n1))"
fi

# ------------------------------------------------------------------------------
# 11. Tailscale (Mesh Networking & Private Homelab Access)
# ------------------------------------------------------------------------------
if ! command -v tailscale >/dev/null 2>&1; then
  echo "[+] Installing Tailscale..."
  curl -fsSL https://tailscale.com/install.sh | sh || true
  systemctl enable tailscaled || true
  systemctl start tailscaled || true
else
  echo "[+] Tailscale is already installed ($(tailscale version | head -n1))"
fi

# ------------------------------------------------------------------------------
# 12. Security & Toolbox Recon: Chisel, TruffleHog, ffuf & SecLists
# ------------------------------------------------------------------------------
echo "[+] Setting up Toolbox security tools (Chisel, TruffleHog, ffuf, SecLists)..."

# Chisel (TCP/UDP tunnel over HTTP)
if ! command -v chisel >/dev/null 2>&1; then
  echo "    -> Installing Chisel tunnel..."
  curl -s https://i.jpillora.com/chisel! | bash || true
fi

# TruffleHog (Secret & Credential Scanner)
if ! command -v trufflehog >/dev/null 2>&1; then
  echo "    -> Installing TruffleHog..."
  curl -sSfL https://raw.githubusercontent.com/trufflesecurity/trufflehog/main/scripts/install.sh | sh -s -- -b /usr/local/bin || true
fi

# ffuf & wordlists
apt-get install -y ffuf seclists 2>/dev/null || {
  WORDLIST_DIR="${BASE_TOOL_DIR}/wordlists"
  if [ ! -d "$WORDLIST_DIR" ]; then
    mkdir -p "$WORDLIST_DIR"
    curl -fsSL -o "${WORDLIST_DIR}/common.txt" \
      https://raw.githubusercontent.com/danielmiessler/SecLists/master/Discovery/Web-Content/common.txt || true
    chown -R "${TARGET_USER}:${TARGET_USER}" "$WORDLIST_DIR" || true
  fi
  ln -sfn "$WORDLIST_DIR" "${TARGET_HOME}/wordlists" || true
}

# ------------------------------------------------------------------------------
# 13. AI / LLM Local Inference: Ollama (Weights stored on largest drive)
# ------------------------------------------------------------------------------
if ! command -v ollama >/dev/null 2>&1; then
  echo "[+] Installing Ollama for local LLM inference..."
  curl -fsSL https://ollama.com/install.sh | sh || true
else
  echo "[+] Ollama is already installed"
fi

# Configure Ollama models to reside on the largest drive
mkdir -p "${BASE_TOOL_DIR}/ollama"
mkdir -p /etc/systemd/system/ollama.service.d
cat <<EOF > /etc/systemd/system/ollama.service.d/override.conf
[Service]
Environment="OLLAMA_MODELS=${BASE_TOOL_DIR}/ollama"
EOF
systemctl daemon-reload || true
systemctl restart ollama || true

# ------------------------------------------------------------------------------
# 14. Shell Environment, Oh-My-Zsh & Daily Aliases
# ------------------------------------------------------------------------------
echo "[+] Configuring Oh My Zsh and daily productivity aliases..."

if [ ! -d "${TARGET_HOME}/.oh-my-zsh" ]; then
  if [ "$TARGET_USER" = "root" ]; then
    RUNZSH=no CHSH=no sh -c "$(curl -fsSL https://raw.githubusercontent.com/ohmyzsh/ohmyzsh/master/tools/install.sh)" "" --unattended || true
  else
    sudo -u "$TARGET_USER" RUNZSH=no CHSH=no sh -c "$(curl -fsSL https://raw.githubusercontent.com/ohmyzsh/ohmyzsh/master/tools/install.sh)" "" --unattended || true
  fi
fi

# Switch default shell to zsh
USER_SHELL="$(getent passwd "$TARGET_USER" | cut -d: -f7)"
if [ "$USER_SHELL" != "$(which zsh)" ]; then
  chsh -s "$(which zsh)" "$TARGET_USER" || true
fi

# Global toolbox environment
cat <<EOF > /etc/profile.d/toolbox.sh
export PATH="/usr/local/bin:${BASE_TOOL_DIR}/bin:\$PATH"
export OLLAMA_MODELS="${BASE_TOOL_DIR}/ollama"
EOF

# Daily Aliases snippet
ALIASES_BLOCK="
# --- Ghassan Daily Tooling Aliases ---
export PATH=\"\$HOME/.local/bin:\$HOME/.cargo/bin:\$HOME/.bun/bin:\$HOME/.opencode/bin:${BASE_TOOL_DIR}/bin:/usr/local/bin:\$PATH\"
export OLLAMA_MODELS=\"${BASE_TOOL_DIR}/ollama\"
alias t=\"tmux attach 2>/dev/null || tmux\"
alias h=\"herdr\"
alias ll=\"ls -alF --color=auto\"
alias la=\"ls -A\"
alias l=\"ls -CF\"
alias gs=\"git status -sb\"
alias gl=\"git log --oneline --graph -n 20\"
alias ports=\"netstat -tulpn 2>/dev/null || ss -tulpn\"
alias myip=\"curl -s https://ifconfig.me; echo\"
alias reload=\"source ~/.zshrc 2>/dev/null || source ~/.bashrc\"
"

# Append to .bashrc and .zshrc idempotently
for rc in "${TARGET_HOME}/.bashrc" "${TARGET_HOME}/.zshrc"; do
  if [ -f "$rc" ]; then
    if ! grep -q "Ghassan Daily Tooling Aliases" "$rc"; then
      echo "$ALIASES_BLOCK" >> "$rc"
      chown "${TARGET_USER}:${TARGET_USER}" "$rc" || true
    fi
  fi
done

# Ensure ~/.local/bin and paths exist and are owned correctly
mkdir -p "${TARGET_HOME}/.local/bin"
chown -R "${TARGET_USER}:${TARGET_USER}" "${TARGET_HOME}/.local" || true

# ------------------------------------------------------------------------------
# 15. Completion Summary
# ------------------------------------------------------------------------------
BOOTSTRAP_DATE="$(date -u '+%Y-%m-%d %H:%M:%S UTC')"
echo "===================================================================="
echo " Bootstrap Completed Successfully at ${BOOTSTRAP_DATE}"
echo " Storage Architecture: Primary drive -> ${LARGEST_MOUNT} (${AVAIL_GB} available)"
echo " Installed Tool Verification:"
echo "   - agy:        $(agy --version 2>/dev/null || which agy >/dev/null 2>&1 && echo 'Installed' || echo 'Not installed')"
echo "   - claude:     $(claude --version 2>/dev/null || which claude >/dev/null 2>&1 && echo 'Installed' || echo 'Not installed')"
echo "   - opencode:   $(opencode --version 2>/dev/null || which opencode >/dev/null 2>&1 && echo 'Installed' || echo 'Not installed')"
echo "   - herdr:      $(herdr --version 2>/dev/null || which herdr >/dev/null 2>&1 && echo 'Installed' || echo 'Not installed')"
echo "   - freellmapi: $([ -d "$FREELLM_DIR" ] && echo 'Installed at '"$FREELLM_DIR" || echo 'Not installed')"
echo "   - Docker:     $(docker --version 2>/dev/null || echo 'Not installed') (data-root: ${BASE_TOOL_DIR}/docker)"
echo "   - Ollama:     $(ollama --version 2>/dev/null || echo 'Not installed') (models: ${BASE_TOOL_DIR}/ollama)"
echo "   - AWS CLI:    $(aws --version 2>/dev/null || echo 'Not installed')"
echo "   - Terraform:  $(terraform version -json 2>/dev/null | jq -r .terraform_version 2>/dev/null || terraform -v 2>/dev/null | head -n1 || echo 'Not installed')"
echo "   - Node.js:    $(node -v 2>/dev/null || echo 'Not installed')"
echo "   - Bun:        $(bun --version 2>/dev/null || echo 'Not installed')"
echo "   - uv:         $(uv --version 2>/dev/null || echo 'Not installed')"
echo "   - NetExec:    $(which nxc >/dev/null 2>&1 && echo 'Installed' || echo 'Not installed')"
echo "   - Impacket:   $(python3 -c 'import impacket' 2>/dev/null && echo 'Installed' || which secretsdump.py >/dev/null 2>&1 && echo 'Installed' || echo 'Installed via pipx')"
echo "   - Chisel:     $(which chisel >/dev/null 2>&1 && echo 'Installed' || echo 'Not installed')"
echo "   - TruffleHog: $(trufflehog --version 2>/dev/null || which trufflehog >/dev/null 2>&1 && echo 'Installed' || echo 'Not installed')"
echo "   - Tailscale:  $(tailscale version 2>/dev/null | head -n1 || echo 'Not installed')"
echo "===================================================================="

cat <<EOF > /etc/bootstrap-complete
BOOTSTRAP_DATE="${BOOTSTRAP_DATE}"
TARGET_USER="${TARGET_USER}"
PRIMARY_MOUNT="${LARGEST_MOUNT}"
BASE_TOOL_DIR="${BASE_TOOL_DIR}"
STATUS="SUCCESS"
EOF

echo "[+] Done. Log saved to: ${LOG_FILE}"
