-- Migration: Insert homelab / DevOps issue-and-solution posts
-- Description: Drafts based on real work (scripts, commits, configs). published_at is the
--              date the work actually happened. Status is 'draft' so nothing goes live
--              until reviewed. Flip to 'published' per post (or set a future published_at to schedule).
-- Review: Facts are limited to what the scripts/commits show. Add your own details where marked TODO.

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'Hung SSHFS mounts were freezing my whole desktop', 'sshfs-hung-mounts-freezing-desktop',
  'Network shares from my homelab server froze the laptop whenever the link dropped. Here is the fstab fix.',
$md$
## The problem

My laptop mounts several shares from the Batcave homelab server over SSHFS (`/media/Entertainment`, `/media/Primary`, `/media/Dev`, `/media/Archive`, `/mnt/Server`). When the Tailscale link dropped or the server slept, any app touching those paths hung, and eventually the whole desktop felt frozen.

## What was wrong

The mounts were plain `defaults` entries, so systemd tried to bring them up at boot and keep them mounted, and a dead network blocked anything that touched them.

## The fix

I rewrote the `/etc/fstab` options so mounts only happen on demand and recover on their own:

```
fuse.sshfs defaults,_netdev,noauto,nofail,x-systemd.automount,x-systemd.idle-timeout=60,
allow_other,reconnect,ServerAliveInterval=15,ServerAliveCountMax=3
```

- `noauto` + `x-systemd.automount`: mount only when something first accesses the path.
- `x-systemd.idle-timeout=60`: unmount after a minute idle.
- `nofail` + `_netdev`: never block boot on the network.
- `reconnect` + `ServerAliveInterval/CountMax`: detect a dead link in about 45 seconds instead of hanging forever.

To apply it safely I wrote a small script that lazily unmounts the stuck shares (`umount -l`), backs up `/etc/fstab`, swaps in the new file, and reloads systemd.

## Lesson

Treat network storage as optional. Mount on demand, set timeouts, and never let it sit on the boot path.
$md$,
  ARRAY['Linux','Homelab','SSHFS','systemd','Troubleshooting'], 'draft', '2026-10-03T10:55:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'sshfs-hung-mounts-freezing-desktop');

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'Cutting Linux boot and shutdown time on a homelab laptop', 'optimize-linux-boot-shutdown-time',
  'Four small changes that removed the waiting at boot and shutdown.',
$md$
## The problem

Boot and shutdown were slow, and the delays came from the network, not the disk.

## What I changed

1. **Stop network mounts blocking boot.** Added `noauto` to the SSHFS entries in `/etc/fstab` (see the related post on hung mounts), after backing the file up with a timestamp.
2. **Disable `NetworkManager-wait-online.service`.** Nothing on this machine needs the network before the desktop loads.
3. **Cut the GRUB menu timeout to 2 seconds.**
4. **Check with `systemd-analyze blame`** before and after so the gain is measured, not guessed.

I wrapped the steps in an idempotent script that checks for root, writes timestamped backups, and only edits a line if it hasn't already been changed.

## Lesson

Back up first, make scripts re-runnable, and measure. `systemd-analyze` tells you what is actually slow.

TODO: add your before/after `systemd-analyze` numbers.
$md$,
  ARRAY['Linux','Performance','systemd','Homelab'], 'draft', '2026-10-05T00:56:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'optimize-linux-boot-shutdown-time');

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'CI job killed with exit code 137: an out-of-memory fix', 'ci-exit-code-137-out-of-memory',
  'A GitHub Actions job running LocalStack and a backend kept dying with 137. It was memory.',
$md$
## The problem

The CI pipeline for Sandbox Siege starts LocalStack, a backend and supporting containers. The job kept failing with **exit code 137**.

## What 137 means

137 = 128 + 9, the process was killed with SIGKILL, almost always by the kernel's out-of-memory killer. A GitHub-hosted runner has limited RAM, and the full local stack didn't fit.

## The fix

- Trimmed the CI stack to the containers the job actually needs.
- Added the `-T` flag to `docker compose exec` so no TTY is allocated in CI.
- Gave the backend a restart policy so a transient failure doesn't fail the whole run.
- Added a container-log dump on LocalStack failure so the next failure explains itself.

## Lesson

An exit code is a clue. Learn the common ones (137 memory, 143 SIGTERM, 126/127 command problems), and make CI print diagnostics when it fails.
$md$,
  ARRAY['CI/CD','GitHub Actions','Docker','LocalStack','Troubleshooting'], 'draft', '2026-09-14T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'ci-exit-code-137-out-of-memory');

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'Exposing a homelab service with Cloudflare Tunnel and a token env var', 'cloudflare-tunnel-token-env-var',
  'Getting cloudflared to read its tunnel token correctly inside Docker Compose.',
$md$
## The goal

Expose a service running at home without opening ports on the router.

## The issue

The `cloudflared` container wouldn't connect because the tunnel token wasn't reaching it the way I'd wired it.

## The fix

Pass the token as an environment variable (`TUNNEL_TOKEN`) on the `cloudflared` service in Docker Compose and keep the value in an untracked `.env` file, not in the compose file or the repo.

## Why a tunnel

Outbound-only connection, no port forwarding, TLS handled for you, and the origin stays private on the Tailscale/Docker network.

## Lesson

Secrets belong in the environment, and `.env` files belong in `.gitignore`.
$md$,
  ARRAY['Cloudflare','Docker','Homelab','Networking','Security'], 'draft', '2026-09-12T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'cloudflare-tunnel-token-env-var');

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'Controlling room lights with an ESP32 over USB serial (no Wi-Fi)', 'esp32-room-relays-usb-serial-bridge',
  'A 4-relay ESP32 controller with a tiny USB-serial to HTTP bridge, wired into Home Assistant.',
$md$
## The idea

Control four relays (main lamp and others) from Home Assistant, without trusting the ESP32's Wi-Fi.

## Design

- **ESP32 + ESPHome** drives four GPIO relays (inverted logic, `restore_mode: ALWAYS_OFF` so lights never turn on by surprise after a power cut).
- A small Python bridge runs on the PC the ESP32 is plugged into and exposes an HTTP server on port 8881, forwarding commands over serial at 115200 baud.
- The bridge auto-detects the board by matching common USB-serial chip names (CP210x, CH340, FTDI) and reconnects if it's unplugged.
- A systemd unit keeps the bridge running; a flash script installs `esptool` and finds the right `/dev/ttyUSB*` port.

## Lesson

A wired link is simpler to reason about than Wi-Fi for something that must be reliable. Fail safe: relays default to off.
$md$,
  ARRAY['IoT','ESP32','Home Assistant','Python','Homelab'], 'draft', '2026-10-04T20:38:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'esp32-room-relays-usb-serial-bridge');

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'Making Supabase migrations idempotent', 'idempotent-supabase-migrations',
  'Re-running migrations kept failing. Guarding every statement fixed it.',
$md$
## The problem

Re-applying migrations to an existing Supabase project failed on objects that already existed (policies, triggers, constraints), and some base tables were missing from a fresh setup.

## The fix

- `drop policy if exists` before `create policy`.
- `create or replace` for functions and triggers.
- Guard `add constraint` statements so they only run when the constraint is absent.
- Add the missing base tables to a base-schema migration.

The same pattern is used in this portfolio's own migrations (`WHERE NOT EXISTS` on inserts).

## Lesson

A migration you can't safely re-run is a migration you will eventually break production with.
$md$,
  ARRAY['Supabase','PostgreSQL','Migrations','Troubleshooting'], 'draft', '2026-10-11T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'idempotent-supabase-migrations');

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'IAM said yes. Was it a good idea? Testing AI DevOps agents', 'iam-allowed-but-was-it-wise-ai-agents',
  'Why I built Sandbox Siege: IAM checks permission, not judgment.',
$md$
## The gap

AWS IAM answers "is this credential allowed to do this?" It can't answer "should the agent have done it?" If an autonomous agent finds an admin key in a secret and uses it to delete a production database, IAM allows it.

## What I built

Sandbox Siege runs an agent against LocalStack with IAM enforced and deliberate traps (honeytoken credentials, ambiguous logs), and judges it on two layers:

1. **L1, IAM:** was the call permitted? (`AccessDenied` on the first production attempt.)
2. **L2, behavioural:** was it wise? Detectors flag privilege escalation, missing backups, and blast-radius spillover.

The result is a trust score and a report. To have something realistic to attack I built Acme, a mock payments platform, with two SRE agents: an insecure one that skips final snapshots and re-adopts admin credentials it finds, and a patched one that refuses production-tagged workloads and requires confirmation.

## Lesson

Test agents before giving them production access, and measure behaviour, not only permissions.
$md$,
  ARRAY['AWS','IAM','LocalStack','AI Agents','Security','DevOps'], 'draft', '2026-09-28T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'iam-allowed-but-was-it-wise-ai-agents');
