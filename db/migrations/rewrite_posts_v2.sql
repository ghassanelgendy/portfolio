-- Rewrites of generic drafts using real artifacts (code, configs, commit messages). Pending posts only.

UPDATE blog_posts SET
 title = 'I burned through 5 GB of Supabase egress. Then my fix could leak data between accounts.',
 summary = 'A 10-second polling loop ate my API budget, an emergency rate limiter stopped it, and then I found a security hole in the limiter itself.',
 tags = ARRAY['Supabase','React Query','Security','Debugging','lifeOS'],
 content_md = $md$
Supabase's free plan gives you a fixed amount of egress per billing cycle. One day lifeOS had about **200 MB** of it left. More than **5 GB** was already gone.

I opened the network logs and the pattern was a bit embarrassing: the same GET requests, to the same endpoints, firing within milliseconds of each other.

## Where it was coming from

Four places, all mine:

```ts
// App.web.tsx, line 143
setInterval(() => handleOnline(), 10_000)   // every 10 seconds
```

`handleOnline()` called `invalidateQueries()`, which refetches **everything** React Query has cached. `App.ios.tsx` did the same. Two more hooks (`useSyncStatus`, `usePakeLocalNotifications`) polled every 30 seconds. On top of that, `staleTime` was 15 minutes, so data counted as stale almost immediately. Every open device was re-downloading my whole app every 10 seconds.

## The emergency fix

I wrote a circuit breaker, `api-limiter.ts`, and installed it **before** the Supabase client is created, so every `fetch` the SDK makes goes through it. The knobs:

```ts
let BUDGET_MB = 200;                  // what was left in the billing cycle
const MAX_REQ_PER_MIN = 80;           // sliding 60-second window
const DEDUPE_MS = 4_000;              // identical in-flight requests share one promise
const HEAVY_TABLE_THROTTLE_MS = 800;  // screentime, sleep_stages, inbody_scans...
```

It estimates egress per request, and at 75% of the budget it goes into emergency mode and blocks everything that isn't on a short allow-list (`tasks`, `habits`, `prayer_logs`, `transactions`...). Auth and mutations always pass. I can poke it from the browser console: `window.__LIFEOS_API.getStatus()`, `setBudgetMB(150)`, `unblock()`.

The polling went from 10 s and 30 s to 120 s, `staleTime` to 30 minutes, `gcTime` to 24 hours.

## The limiter had two bugs of its own

**1. Cross-account cache hit.** Five weeks later I was reviewing it and noticed the dedupe cache was keyed by `method + URL + body`. Supabase REST calls go to the *same URL* no matter who is signed in; the user is only in the `Authorization` header. So if you switched accounts and fired a request to a URL requested within the 4-second window, the limiter could hand back **the previous account's response**, bypassing row-level security on the client side.

The key now includes the `Authorization` header, and sign-in, sign-out and account switch flush the in-flight map completely.

**2. The tasbih counter looked frozen.** Every tap invalidated React Query, which triggered a refetch, which my limiter happily throttled during rapid tapping. The counter looked stuck. The fix was to stop invalidating: update the cache directly and do one read-modify-write IndexedDB transaction per tap.

## What I took from it
A rate limiter is easy to write and easy to get subtly wrong. Anything you cache or dedupe on the client needs the **user's identity in the key**, and a fix written in a hurry is worth a second look a few weeks later.

TODO: one or two sentences on how you first noticed the 5 GB (a Supabase email? the dashboard?).
$md$
WHERE slug = 'supabase-egress-polling-circuit-breaker' AND review = 'pending';

UPDATE blog_posts SET
 title = 'Why one dead SSH link froze my whole Ubuntu desktop',
 summary = 'My laptop mounts the homelab over SSHFS. When the link went quiet, everything touching those mounts hung. Three fstab options and a lazy unmount fixed it.',
 tags = ARRAY['Linux','SSHFS','systemd','Homelab','Troubleshooting'],
 content_md = $md$
My laptop mounts a few things from the Batcave (my homelab server) over SSHFS: the server's root at `/mnt/Server`, its SSD at `/mnt/External Server`, and several media shares under `/media`. That works great until the link goes quiet. Then anything that touches those paths, a file manager, a shell tab-completion, a program scanning for files, just **hangs**, and from the outside it feels like the whole desktop is frozen.

## What my fstab looked like

It wasn't naive. It already had `x-systemd.automount`, so nothing mounted until someone used it:

```diff
- user@batcave:/ /mnt/Server fuse.sshfs defaults,_netdev,nofail,x-systemd.automount,allow_other,reconnect,IdentityFile=...,StrictHostKeyChecking=accept-new 0 0
+ user@batcave:/ /mnt/Server fuse.sshfs defaults,_netdev,nofail,x-systemd.automount,x-systemd.idle-timeout=60,allow_other,reconnect,ServerAliveInterval=15,ServerAliveCountMax=3,IdentityFile=...,StrictHostKeyChecking=accept-new 0 0
```

Three options were missing.

**`reconnect`** only helps once the connection has actually *errored*. If the server sleeps or the Tailscale route disappears, nothing errors. The SSH session just goes silent and every read blocks, waiting for a reply that never comes.

**`ServerAliveInterval=15` and `ServerAliveCountMax=3`** make SSH send a keepalive every 15 seconds and give up after 3 unanswered ones. About 45 seconds later the mount returns an I/O error instead of blocking forever, and `reconnect` can finally do its job.

**`x-systemd.idle-timeout=60`** unmounts the share after a minute of not being used, so an idle mount doesn't sit around going stale.

## Getting out of the hung state

You can't just `umount` a mount that's stuck; it blocks too. The script I wrote does a **lazy unmount** (`umount -l`), which detaches the path immediately and cleans up later:

```bash
sudo umount -l /media/Entertainment /media/Primary /media/Dev /media/Archive 2>/dev/null || true
sudo umount -l "/mnt/External Server" /mnt/Server 2>/dev/null || true
sudo cp -a /etc/fstab /etc/fstab.bak
sudo cp /home/batman/fstab.new /etc/fstab
sudo systemctl daemon-reload
sudo systemctl restart remote-fs.target 2>/dev/null || true
```

Back up the old fstab, swap in the new one, reload systemd. Two days later I went further and added `noauto` to the same lines so these mounts can't hold up boot either (that's the next post).

TODO: one line on the moment you realised it was the mounts and not the laptop.
$md$
WHERE slug = 'sshfs-hung-mounts-freezing-desktop' AND review = 'pending';

UPDATE blog_posts SET
 title = 'My auto-updater worked everywhere except after it updated itself',
 summary = 'A PyInstaller app that restarts itself after an update inherits the old process''s environment. Here is the code that fixed it on Windows and Linux.',
 tags = ARRAY['Python','PyInstaller','GitHub Actions','Windows','Linux'],
 content_md = $md$
Mouse Sebha is a small background app I wrote in Python and ship as a single PyInstaller executable for Windows, Linux and macOS. It has a built-in updater: check the latest GitHub release, download the new binary, replace the old one, restart. It reached 27 release tags in about two months, and most of the bugs were in the updater.

## The restart that wasn't a restart

A PyInstaller one-file app unpacks itself into a temp folder (`_MEIxxxxxx`) and sets environment variables, `_MEIPASS2` among them, so the app knows it has already been unpacked. If you launch the *new* version from inside the old process, the child **inherits those variables**. It believes it is already unpacked, looks for its files in the old temp folder, and that folder disappears the moment the parent exits.

I fixed this twice in one day (7 July): first in Python, then again inside the helper script, because the first attempt wasn't enough on its own. The Python side:

```python
env = os.environ.copy()
env["PYINSTALLER_RESET_ENVIRONMENT"] = "1"
for key in list(env.keys()):
    if key.startswith("_PYI_") or key in ("_MEIPASS2", "_MEIPASS"):
        env.pop(key, None)
```

On Windows the update can't happen inside the running app (you can't overwrite a running `.exe`), so the app writes a small PowerShell script, exits, and the script does the swap. It waits for the parent PID to die, retries the file move once a second until it succeeds (this was the "updater file locking" fix on 10 July), writes a log to `%TEMP%\sebha_update.log`, then cleans the environment *again* before relaunching:

```powershell
Remove-Item env:_MEIPASS -ErrorAction SilentlyContinue
Remove-Item env:_MEIPASS2 -ErrorAction SilentlyContinue
Get-ChildItem env:* | Where-Object { $_.Name -like "_PYI_*" } | Remove-Item
$env:PYINSTALLER_RESET_ENVIRONMENT = "1"
Start-Process "<path to the new exe>"
```

The Linux version does the same with `unset` and `export` in a shell script.

## Smaller bugs from the same week
- A release with **no assets attached** crashed the update check. Now it just says "nothing to update".
- Update checks that ran before the Linux and Windows builds had both finished would find a release with half its files. (This is why the CI changelog and version bump became their own steps.)
- On Ubuntu, clicking *any* desktop notification opened the app's dialog. I was listening to the D-Bus `ActionInvoked` signal without checking whose notification it was; now I filter by notification ID.

TODO: describe how the broken restart looked to a user (crash? blank window? nothing happened?).
$md$
WHERE slug = 'python-desktop-app-github-actions-releases' AND review = 'pending';

UPDATE blog_posts SET
 title = 'Shutting down my laptop from the Home Assistant dashboard',
 summary = '60 lines of Python, an MQTT broker on my homelab and a systemd unit: how my phone can power off my laptop, and why the "offline" message matters.',
 tags = ARRAY['MQTT','Home Assistant','Python','systemd','Homelab'],
 content_md = $md$
I wanted a Shutdown and a Restart button for my laptop on the Home Assistant dashboard. Home Assistant already talks to a Mosquitto broker running on the Batcave, so the laptop only needs to listen to two topics.

## The agent

A small Python daemon with `paho-mqtt`. It subscribes to:

```
hassagent/laptop/command/shutdown   ->  systemctl poweroff
hassagent/laptop/command/restart    ->  systemctl reboot
```

Three details I'm glad I got right:

**1. A last-will message.** The client registers `offline` as its will, retained, on `hassagent/laptop/availability`, and publishes `online` (also retained) when it connects. If the laptop crashes or loses Wi-Fi, the broker publishes `offline` for it, and Home Assistant greys out the buttons instead of pretending the laptop is there.

```python
client = mqtt.Client(client_id=f"ubuntu_{DEVICE_NAME}_{int(time.time())}")
client.will_set(TOPIC_AVAILABILITY, "offline", retain=True)
```

**2. Say goodbye first.** On a shutdown command it publishes `offline` itself *before* running `systemctl poweroff`, then waits a second. Otherwise the dashboard shows "online" for the 30 seconds it takes the broker to notice the connection dropped.

**3. The boot race.** `After=network.target` doesn't mean the network is actually up. The first connection attempt at boot sometimes fails, so `main()` retries every 5 seconds until the broker answers.

The client ID includes a timestamp, so a stale session from before a reboot never kicks the new one off.

## The service

```ini
[Unit]
Description=Ubuntu Laptop Homelab MQTT Power Agent
After=network.target

[Service]
ExecStart=/usr/bin/python3 /usr/local/bin/linux_laptop_agent.py
Restart=always
RestartSec=5
```

`Restart=always` covers the case where the script dies for any reason, including the broker being unreachable for a while.

## The part to be careful about
Anyone who can publish to that topic can power off the laptop. The broker lives on my LAN and is not exposed to the internet, but if you copy this, put credentials and an ACL on those topics too.

TODO: what is the first thing you shut down remotely with it, and has it ever surprised you?
$md$
WHERE slug = 'mqtt-laptop-power-agent-home-assistant' AND review = 'pending';
