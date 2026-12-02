-- Migration: Insert AWS VM UserData Daily Tools Bootstrap Post
-- Category: Cloud & DevOps
-- Slug: aws-vm-userdata-daily-tools-bootstrap

INSERT INTO blog_posts (title, slug, summary, category, content_md, tags, status, review, published_at)
VALUES (
  'Zero-friction Linux VM bootstrap: my daily tools in AWS userdata',
  'aws-vm-userdata-daily-tools-bootstrap',
  'Spinning up a fresh EC2 instance or cloud VM shouldn''t mean 30 minutes of manual apt installs and broken configs. Here is my idempotent userdata script for agy, Claude Code, OpenCode, Herdr, freellmapi, Docker, Terraform, Tailscale, and security tooling — automatically installed onto the largest drive on the machine.',
  'Cloud & DevOps',
$md$
## The problem

Every time I spin up a fresh EC2 instance, test sandbox, or disposable cloud VM, I hit two frustrating bottlenecks:

1. **The 30-minute manual toolchain crawl:**
   - No **agy** (Antigravity CLI) or **Claude Code** for agentic engineering.
   - No **OpenCode** or **Herdr** to manage persistent agent workspaces and multi-pane sessions.
   - No **freellmapi** or curated free LLM API endpoints to quickly test models without blowing API budgets.
   - No **Docker** daemon (or constantly fighting sudo permissions).
   - Missing daily security inspection tools from my toolbox: **NetExec (nxc)**, **Impacket**, **Chisel**, **TruffleHog**, and **ffuf**.
   - No **Tailscale** to securely connect the VM back into my Batcave homelab without exposing SSH to `0.0.0.0/0`.

2. **The 8 GB root disk crash ("No space left on device"):**
   AWS default AMIs (especially Ubuntu and Debian) often launch with a modest 8 GB or 20 GB root volume (`/`). As soon as you pull a few Docker images, download Ollama model weights, or build NPM packages, the root partition hits 100% and crashes the VM. Even if you attached a 200 GB secondary EBS volume or an ephemeral NVMe drive, standard scripts blindly install everything to `/var` and `/root`.

## The solution: an intelligent, storage-aware AWS User Data script

I built an idempotent cloud-init / userdata script that:
- **Scans all attached storage devices**: Formats any raw secondary EBS volume (e.g. `/dev/nvme1n1`, `/dev/xvdf`), identifies whichever mounted drive has the **maximum available space**, and creates a unified `/opt/tools` base there.
- **Relocates space-hungry daemons**: Configures Docker (`data-root`) and Ollama (`OLLAMA_MODELS`) to store containers and model weights on that largest drive.
- **Bootstraps the full AI agent stack**: Installs `agy`, `claude`, `opencode`, `herdr`, and clones `freellmapi` + `free-llm-api-resources`.
- **Arms your security toolbox**: Installs `NetExec`, `Impacket`, `Chisel`, `TruffleHog`, `ffuf`, and SecLists.
- **Sets up networking and shell**: Connects Tailscale, configures zsh + Oh-My-Zsh, and injects productivity aliases (`t`, `h`, `ports`, `myip`).

---

### The quick one-liner

If your VM is already running, run this one command:

```bash
curl -fsSL https://raw.githubusercontent.com/ghassanelgendy/portfolio/main/public/userdata.sh | sudo bash
```

Or from my hosted site:

```bash
curl -fsSL https://ghassan.engineer/userdata.sh | sudo bash
```

---

### AWS EC2 User Data (Launch Template / Console)

When launching an EC2 instance in the AWS Console, expand **Advanced Details** at the bottom, scroll down to **User Data**, and paste the full script below:

```bash
#!/usr/bin/env bash
# ==============================================================================
# AWS EC2 Cloud-Init / User Data Bootstrap Script
# Author: Ghassan Elgendy (https://ghassan.engineer)
# ==============================================================================
set -eo pipefail

LOG_FILE="/var/log/user-data.log"
mkdir -p "$(dirname "$LOG_FILE")"
touch "$LOG_FILE" && chmod 600 "$LOG_FILE"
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

# 1. Architecture & Target User Resolution (Handles x86_64 and Graviton arm64)
ARCH="$(uname -m)"
case "$ARCH" in
  x86_64|amd64) ARCH_DEB="amd64"; AWSCLI_ARCH="x86_64" ;;
  aarch64|arm64) ARCH_DEB="arm64"; AWSCLI_ARCH="aarch64" ;;
  *) ARCH_DEB="amd64"; AWSCLI_ARCH="x86_64" ;;
esac

if [ -n "${SUDO_USER:-}" ] && [ "$SUDO_USER" != "root" ]; then
  TARGET_USER="$SUDO_USER"
elif id -u ubuntu >/dev/null 2>&1; then TARGET_USER="ubuntu"
elif id -u ec2-user >/dev/null 2>&1; then TARGET_USER="ec2-user"
elif id -u debian >/dev/null 2>&1; then TARGET_USER="debian"
elif id -u admin >/dev/null 2>&1; then TARGET_USER="admin"
else TARGET_USER="$(id -un 1000 2>/dev/null || echo "root")"
fi

TARGET_HOME="$(getent passwd "$TARGET_USER" | cut -d: -f6)"
[ -z "$TARGET_HOME" ] && TARGET_HOME="/root"

echo "[+] Target user: ${TARGET_USER} (${TARGET_HOME}) on ${ARCH}"

# 2. Storage Engine: Auto-Detect & Mount the LARGEST Drive on the Device
for dev in $(lsblk -dno NAME,SIZE,TYPE 2>/dev/null | awk '$3=="disk" && $1!~"loop|ram" {print $1}'); do
  DEV_PATH="/dev/${dev}"
  if ! grep -qs "${DEV_PATH}" /proc/mounts; then
    if ! lsblk -no NAME "${DEV_PATH}" 2>/dev/null | grep -qv "^${dev}$"; then
      echo "[+] Found unmounted secondary disk ${DEV_PATH}. Formatting ext4 and mounting to /mnt/data..."
      mkfs.ext4 -F "${DEV_PATH}" || true
      mkdir -p /mnt/data
      mount "${DEV_PATH}" /mnt/data || true
      if ! grep -qs "${DEV_PATH}" /etc/fstab; then
        echo "${DEV_PATH} /mnt/data ext4 defaults,nofail 0 2" >> /etc/fstab
      fi
    fi
  fi
done

LARGEST_MOUNT="$(df -PB1 -x tmpfs -x devtmpfs -x squashfs -x overlay 2>/dev/null | awk 'NR>1 {print $4, $6}' | sort -nr | head -n1 | awk '{print $2}')"
[ -z "$LARGEST_MOUNT" ] && LARGEST_MOUNT="/"
AVAIL_GB="$(df -BG "${LARGEST_MOUNT}" | awk 'NR==2 {print $4}')"
echo "[+] Selected primary storage drive: ${LARGEST_MOUNT} (${AVAIL_GB} available)"

if [ "$LARGEST_MOUNT" = "/" ]; then
  BASE_TOOL_DIR="/opt/tools"
else
  BASE_TOOL_DIR="${LARGEST_MOUNT%/}/opt/tools"
fi

mkdir -p "${BASE_TOOL_DIR}/bin" "${BASE_TOOL_DIR}/docker" "${BASE_TOOL_DIR}/ollama" "${BASE_TOOL_DIR}/repos" "${BASE_TOOL_DIR}/cache"
if [ "$BASE_TOOL_DIR" != "/opt/tools" ]; then
  mkdir -p /opt
  ln -sfn "$BASE_TOOL_DIR" /opt/tools
fi
chown -R "${TARGET_USER}:${TARGET_USER}" "$BASE_TOOL_DIR" 2>/dev/null || true

# 3. Package Caches & Essential CLI
apt-get update -y
apt-get install -y --no-install-recommends \
  apt-transport-https ca-certificates curl gnupg lsb-release software-properties-common

apt-get install -y \
  build-essential btop dnsutils fzf git htop iotop iproute2 jq make ncdu \
  net-tools netcat-openbsd nmap proxychains4 ripgrep smbclient socat tar tcpdump tmux tree unzip wget zip zsh

# 4. Modern Languages: Python 3, pipx & Astral uv
apt-get install -y python3 python3-pip python3-venv pipx
pipx ensurepath --global || true

if ! command -v uv >/dev/null 2>&1; then
  curl -LsSf https://astral.sh/uv/install.sh | env UV_INSTALL_DIR="/usr/local/bin" sh || true
fi

install_pipx_tool() {
  local tool="$1"
  if [ "$TARGET_USER" = "root" ]; then
    pipx install "$tool" || true
  else
    sudo -u "$TARGET_USER" bash -c "pipx install ${tool}" || true
  fi
}
install_pipx_tool "tldr"
install_pipx_tool "yt-dlp"
install_pipx_tool "git-filter-repo"
install_pipx_tool "netexec"      # nxc - Active Directory / network pentest suite
install_pipx_tool "impacket"     # Standard AD attack suite (secretsdump, psexec)

# 5. Node.js 22 LTS, Bun & Claude Code CLI
if ! command -v node >/dev/null 2>&1; then
  mkdir -p /etc/apt/keyrings
  curl -fsSL https://deb.nodesource.com/gpgkey/nodesource-repo.gpg.key | gpg --dearmor -o /etc/apt/keyrings/nodesource.gpg --yes
  echo "deb [signed-by=/etc/apt/keyrings/nodesource.gpg] https://deb.nodesource.com/node_22.x nodistro main" > /etc/apt/sources.list.d/nodesource.list
  apt-get update -y && apt-get install -y nodejs
fi

if ! command -v bun >/dev/null 2>&1; then
  curl -fsSL https://bun.sh/install | bash || true
  [ -f "/root/.bun/bin/bun" ] && cp /root/.bun/bin/bun /usr/local/bin/bun 2>/dev/null || true
  [ "$TARGET_USER" != "root" ] && sudo -u "$TARGET_USER" bash -c "curl -fsSL https://bun.sh/install | bash" || true
fi

npm install -g @anthropic-ai/claude-code@latest || true
[ ! -f "/usr/local/bin/claude" ] && command -v claude >/dev/null 2>&1 && ln -sf "$(which claude)" /usr/local/bin/claude || true

# 6. AI Agent Workspace: agy (Antigravity), OpenCode, Herdr & freellmapi
# agy (Google Antigravity CLI)
if ! command -v agy >/dev/null 2>&1; then
  curl -fsSL https://antigravity.google/cli/install.sh | bash || true
  [ -f "/root/.local/bin/agy" ] && cp /root/.local/bin/agy /usr/local/bin/agy && chmod +x /usr/local/bin/agy || true
  if [ "$TARGET_USER" != "root" ]; then
    sudo -u "$TARGET_USER" bash -c "curl -fsSL https://antigravity.google/cli/install.sh | bash" || true
    [ -f "${TARGET_HOME}/.local/bin/agy" ] && cp "${TARGET_HOME}/.local/bin/agy" /usr/local/bin/agy && chmod +x /usr/local/bin/agy || true
  fi
fi

# opencode (OpenCode CLI)
if ! command -v opencode >/dev/null 2>&1; then
  curl -fsSL https://opencode.ai/install | bash || true
  [ -f "/root/.opencode/bin/opencode" ] && ln -sf /root/.opencode/bin/opencode /usr/local/bin/opencode || true
  if [ "$TARGET_USER" != "root" ]; then
    sudo -u "$TARGET_USER" bash -c "curl -fsSL https://opencode.ai/install | bash" || true
    [ -f "${TARGET_HOME}/.opencode/bin/opencode" ] && ln -sf "${TARGET_HOME}/.opencode/bin/opencode" /usr/local/bin/opencode || true
  fi
fi

# Herdr (AI Coding Agents Terminal Workspace Manager)
if ! command -v herdr >/dev/null 2>&1; then
  curl -fsSL https://herdr.dev/install.sh | sh || true
  [ -f "/root/.local/bin/herdr" ] && cp /root/.local/bin/herdr /usr/local/bin/herdr && chmod +x /usr/local/bin/herdr || true
  [ "$TARGET_USER" != "root" ] && sudo -u "$TARGET_USER" bash -c "curl -fsSL https://herdr.dev/install.sh | sh" || true
fi

# freellmapi & free-llm-api-resources
FREELLM_DIR="${BASE_TOOL_DIR}/repos/freellmapi"
FREELLM_RES="${BASE_TOOL_DIR}/repos/free-llm-api-resources"
[ ! -d "$FREELLM_DIR" ] && git clone --depth 1 https://github.com/tashfeenahmed/freellmapi.git "$FREELLM_DIR" 2>/dev/null || true
[ ! -d "$FREELLM_RES" ] && git clone --depth 1 https://github.com/raullenchai/free-llm-api-resources.git "$FREELLM_RES" 2>/dev/null || true
mkdir -p "${TARGET_HOME}/tools"
ln -sfn "$FREELLM_DIR" "${TARGET_HOME}/tools/freellmapi" || true
ln -sfn "$FREELLM_RES" "${TARGET_HOME}/tools/free-llm-api-resources" || true
chown -R "${TARGET_USER}:${TARGET_USER}" "$FREELLM_DIR" "$FREELLM_RES" "${TARGET_HOME}/tools" 2>/dev/null || true

# 7. Docker CE + Docker Compose (Data Root on Largest Drive)
if ! command -v docker >/dev/null 2>&1; then
  install -m 0755 -d /etc/apt/keyrings
  curl -fsSL https://download.docker.com/linux/ubuntu/gpg | gpg --dearmor -o /etc/apt/keyrings/docker.gpg --yes
  chmod a+r /etc/apt/keyrings/docker.gpg
  DISTRO_ID="$(lsb_release -is | tr '[:upper:]' '[:lower:]')"
  CODENAME="$(lsb_release -cs)"
  [ "$DISTRO_ID" != "ubuntu" ] && [ "$DISTRO_ID" != "debian" ] && DISTRO_ID="ubuntu"
  echo "deb [arch=${ARCH_DEB} signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/${DISTRO_ID} ${CODENAME} stable" \
    > /etc/apt/sources.list.d/docker.list
  apt-get update -y && apt-get install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin || {
    curl -fsSL https://get.docker.com | sh
  }
fi

mkdir -p /etc/docker "${BASE_TOOL_DIR}/docker"
cat <<EOF > /etc/docker/daemon.json
{
  "data-root": "${BASE_TOOL_DIR}/docker",
  "log-driver": "json-file",
  "log-opts": { "max-size": "100m", "max-file": "3" }
}
EOF
systemctl enable docker || true
systemctl restart docker || true
[ "$TARGET_USER" != "root" ] && usermod -aG docker "$TARGET_USER" || true

# 8. AWS CLI v2 & HashiCorp Terraform
if ! command -v aws >/dev/null 2>&1; then
  TMP_AWS="/tmp/awscli_install"
  rm -rf "$TMP_AWS" && mkdir -p "$TMP_AWS"
  curl -fsSL "https://awscli.amazonaws.com/awscli-exe-linux-${AWSCLI_ARCH}.zip" -o "$TMP_AWS/awscliv2.zip"
  unzip -q "$TMP_AWS/awscliv2.zip" -d "$TMP_AWS"
  "$TMP_AWS/aws/install" --update
  rm -rf "$TMP_AWS"
fi

if ! command -v terraform >/dev/null 2>&1; then
  curl -fsSL https://apt.releases.hashicorp.com/gpg | gpg --dearmor -o /usr/share/keyrings/hashicorp-archive-keyring.gpg --yes
  echo "deb [signed-by=/usr/share/keyrings/hashicorp-archive-keyring.gpg] https://apt.releases.hashicorp.com $(lsb_release -cs) main" \
    > /etc/apt/sources.list.d/hashicorp.list
  apt-get update -y && apt-get install -y terraform || true
fi

# 9. Tailscale (Mesh VPN to Batcave homelab)
if ! command -v tailscale >/dev/null 2>&1; then
  curl -fsSL https://tailscale.com/install.sh | sh || true
  systemctl enable tailscaled || true
  systemctl start tailscaled || true
fi

# 10. Security & Toolbox Recon: Chisel, TruffleHog, ffuf & SecLists
if ! command -v chisel >/dev/null 2>&1; then
  curl -s https://i.jpillora.com/chisel! | bash || true
fi
if ! command -v trufflehog >/dev/null 2>&1; then
  curl -sSfL https://raw.githubusercontent.com/trufflesecurity/trufflehog/main/scripts/install.sh | sh -s -- -b /usr/local/bin || true
fi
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

# 11. AI Inference: Ollama (Weights stored on largest drive)
if ! command -v ollama >/dev/null 2>&1; then
  curl -fsSL https://ollama.com/install.sh | sh || true
fi
mkdir -p "${BASE_TOOL_DIR}/ollama" /etc/systemd/system/ollama.service.d
cat <<EOF > /etc/systemd/system/ollama.service.d/override.conf
[Service]
Environment="OLLAMA_MODELS=${BASE_TOOL_DIR}/ollama"
EOF
systemctl daemon-reload || true
systemctl restart ollama || true

# 12. Oh My Zsh & Daily Productivity Aliases
if [ ! -d "${TARGET_HOME}/.oh-my-zsh" ]; then
  if [ "$TARGET_USER" = "root" ]; then
    RUNZSH=no CHSH=no sh -c "$(curl -fsSL https://raw.githubusercontent.com/ohmyzsh/ohmyzsh/master/tools/install.sh)" "" --unattended || true
  else
    sudo -u "$TARGET_USER" RUNZSH=no CHSH=no sh -c "$(curl -fsSL https://raw.githubusercontent.com/ohmyzsh/ohmyzsh/master/tools/install.sh)" "" --unattended || true
  fi
fi

USER_SHELL="$(getent passwd "$TARGET_USER" | cut -d: -f7)"
[ "$USER_SHELL" != "$(which zsh)" ] && chsh -s "$(which zsh)" "$TARGET_USER" || true

cat <<EOF > /etc/profile.d/toolbox.sh
export PATH="/usr/local/bin:${BASE_TOOL_DIR}/bin:\$PATH"
export OLLAMA_MODELS="${BASE_TOOL_DIR}/ollama"
EOF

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

for rc in "${TARGET_HOME}/.bashrc" "${TARGET_HOME}/.zshrc"; do
  if [ -f "$rc" ] && ! grep -q "Ghassan Daily Tooling Aliases" "$rc"; then
    echo "$ALIASES_BLOCK" >> "$rc"
    chown "${TARGET_USER}:${TARGET_USER}" "$rc" || true
  fi
done

echo "===================================================================="
echo " Bootstrap Completed Successfully at $(date -u '+%Y-%m-%d %H:%M:%S UTC')"
echo " Storage: Primary drive -> ${LARGEST_MOUNT} (${AVAIL_GB} available)"
echo "===================================================================="
```

---

## Architecture Breakdown

### 1. The Storage Engine: Largest Drive Routing
In AWS, VMs often boot with a small root disk (e.g., 8 GB on Ubuntu), while secondary EBS or ephemeral instance storage (e.g. `/dev/nvme1n1`, `/dev/xvdf`, `/mnt/data`) holds 100 GB to 1 TB+.
- The script checks `lsblk` for any unformatted raw block devices, creates an `ext4` filesystem, mounts it to `/mnt/data`, and records it in `/etc/fstab` with `defaults,nofail`.
- It calculates `df -PB1` across all non-virtual mounts and selects the volume with the largest available space (`LARGEST_MOUNT`).
- All heavy assets are pinned to that drive:
  - **Docker storage**: `/etc/docker/daemon.json` points `"data-root"` to `${BASE_TOOL_DIR}/docker`.
  - **Ollama LLM weights**: `/etc/systemd/system/ollama.service.d/override.conf` sets `OLLAMA_MODELS=${BASE_TOOL_DIR}/ollama`.
  - **Tools & Repositories**: Clones, caches, and wordlists live on `${BASE_TOOL_DIR}` and are symlinked into `/opt/tools` and `/usr/local/bin`.

### 2. The AI Agent Stack
- **agy (Google Antigravity CLI)**: Ready-to-go CLI agent runtime installed globally.
- **Claude Code CLI**: Installed globally via `@anthropic-ai/claude-code@latest` for agentic coding and terminal tasks.
- **OpenCode**: Automated terminal coding assistant installed via `opencode.ai`.
- **Herdr**: The terminal workspace manager built for AI coding agents (`herdr --session`, multi-pane, remote machine handoffs).
- **freellmapi & free-llm-api-resources**: Clones the unified free LLM API proxy aggregator and the curated catalog of free LLM inference APIs straight into `~/tools`.

### 3. Offensive Security & Toolbox Armory
Directly pulled from my cybersecurity workflow:
- **NetExec (`nxc`)**: Multi-protocol password spraying, SMB spidering, and lateral movement.
- **Impacket**: The de-facto Python suite for Windows protocol attacks (`secretsdump.py`, `psexec.py`, `GetNPUsers.py`).
- **Chisel**: Fast, encrypted TCP/UDP tunnel over HTTP to bypass restrictive egress firewalls.
- **TruffleHog**: Deep regex and entropy scanner to identify committed API keys and credentials before deployment.
- **ffuf & SecLists**: Blazing fast web fuzzer with Discovery wordlists pre-positioned.

### 4. Cloud, DevOps & Private Networking
- **Docker CE**: Configured with non-root access and relocated data-root.
- **AWS CLI v2 & Terraform**: Multi-arch support for x86_64 and AWS Graviton arm64 instances.
- **Tailscale**: Connects directly to my private tailnet for encrypted SSH and homelab access without public IP exposure.

### 5. Shell & Productivity
Installs `tmux`, `zsh` with Oh-My-Zsh configured non-interactively, `fzf` for fuzzy history/file matching, `ripgrep` for fast searching, `btop` and `htop` for process telemetry, plus customized aliases (`alias t`, `alias h`, `alias ports`).
$md$,
  ARRAY['AWS', 'Linux', 'DevOps', 'Docker', 'Automation', 'Cloud', 'Cybersecurity', 'AI', 'Storage'],
  'published',
  'approved',
  '2026-11-29T10:30:00+02:00'
)
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  summary = EXCLUDED.summary,
  category = EXCLUDED.category,
  content_md = EXCLUDED.content_md,
  tags = EXCLUDED.tags,
  status = EXCLUDED.status,
  review = EXCLUDED.review,
  published_at = EXCLUDED.published_at;
