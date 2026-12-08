(() => {
  "use strict";

  const EMAIL = "info@ghassan.app";
  const reducedMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let cleanupFns = [];
  let isTransitioning = false;

  function registerCleanup(fn) {
    if (typeof fn === "function") cleanupFns.push(fn);
  }

  function flushCleanups() {
    while (cleanupFns.length) {
      const fn = cleanupFns.pop();
      try {
        fn();
      } catch {
        /* ignore cleanup error */
      }
    }
  }

  function esc(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getLang() {
    return document.documentElement.lang === "ar" ? "ar" : "en";
  }

  function renderMarkdown(md) {
    const lines = String(md || "").replace(/\r\n/g, "\n").split("\n");
    let html = "";
    let inCode = false;
    let codeLang = "";
    let codeBuf = [];
    let inList = false;

    const closeList = () => {
      if (inList) {
        html += "</ul>";
        inList = false;
      }
    };

    const inlineFmt = (txt) => {
      let out = esc(txt);
      out = out.replace(/`([^`]+)`/g, "<code>$1</code>");
      out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
      out = out.replace(/\*([^*]+)\*/g, "<em>$1</em>");
      out = out.replace(
        /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,
        '<a href="$2" target="_blank" rel="noopener noreferrer" class="link">$1 ↗</a>'
      );
      return out;
    };

    for (const rawLine of lines) {
      const trimmed = rawLine.trim();
      if (trimmed.startsWith("```")) {
        if (!inCode) {
          closeList();
          inCode = true;
          codeLang = trimmed.slice(3).trim() || "sh";
          codeBuf = [];
        } else {
          const rawCode = codeBuf.join("\n");
          html += `<pre data-lang="${esc(codeLang)}"><div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #2b2a24;padding-bottom:6px;margin-bottom:8px;font-size:0.7rem;color:#78746a;"><span>${esc(codeLang)}</span><button type="button" class="wb-replay" data-copy-code>Copy</button></div><code>${esc(rawCode)}</code></pre>`;
          inCode = false;
        }
        continue;
      }
      if (inCode) {
        codeBuf.push(rawLine);
        continue;
      }
      if (!trimmed) {
        closeList();
        continue;
      }
      if (trimmed.startsWith("### ")) {
        closeList();
        html += `<h3>${inlineFmt(trimmed.slice(4))}</h3>`;
      } else if (trimmed.startsWith("## ")) {
        closeList();
        html += `<h2>${inlineFmt(trimmed.slice(3))}</h2>`;
      } else if (trimmed.startsWith("# ")) {
        closeList();
        html += `<h2>${inlineFmt(trimmed.slice(2))}</h2>`;
      } else if (trimmed.startsWith("> ")) {
        closeList();
        html += `<blockquote>${inlineFmt(trimmed.slice(2))}</blockquote>`;
      } else if (/^[-*]\s+/.test(trimmed)) {
        if (!inList) {
          html += "<ul>";
          inList = true;
        }
        html += `<li>${inlineFmt(trimmed.replace(/^[-*]\s+/, ""))}</li>`;
      } else {
        closeList();
        html += `<p>${inlineFmt(trimmed)}</p>`;
      }
    }
    closeList();
    if (inCode && codeBuf.length) {
      html += `<pre><code>${esc(codeBuf.join("\n"))}</code></pre>`;
    }
    return html;
  }

  /* 1. Cursor spotlight */
  let spotlightBound = false;
  function initCursorSpotlight() {
    if (spotlightBound || reducedMotion()) return;
    spotlightBound = true;
    window.addEventListener(
      "pointermove",
      (e) => {
        document.documentElement.style.setProperty("--mx", `${e.clientX}px`);
        document.documentElement.style.setProperty("--my", `${e.clientY}px`);
      },
      { passive: true }
    );
  }

  /* 2. Cairo clock & Mobile drawer */
  function initClockAndNav() {
    const updateClock = () => {
      const str = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Africa/Cairo",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(new Date());
      document.querySelectorAll("[data-cairo-clock]").forEach((el) => {
        el.textContent = str;
      });
    };
    updateClock();
    const id = window.setInterval(updateClock, 1000);
    registerCleanup(() => window.clearInterval(id));

    const toggle = document.querySelector("[data-menu-toggle]");
    const drawer = document.getElementById("mobile-drawer");
    if (toggle && drawer) {
      const onToggle = () => {
        const open = drawer.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(open));
      };
      toggle.addEventListener("click", onToggle);
      registerCleanup(() => toggle.removeEventListener("click", onToggle));
    }
  }

  /* 3. Scroll Reveal Observer */
  function initScrollReveals() {
    const els = Array.from(document.querySelectorAll("#site-main [data-reveal]"));
    if (!els.length) return;
    if (reducedMotion() || typeof IntersectionObserver === "undefined") {
      document.documentElement.classList.remove("reveal-on");
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    document.documentElement.classList.add("reveal-on");
    const io = new IntersectionObserver(
      (entries) => {
        let idx = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target;
          el.style.transitionDelay = `${Math.min(idx, 6) * 55}ms`;
          el.classList.add("is-in");
          io.unobserve(el);
          idx++;
        }
      },
      { rootMargin: "0px 0px -4% 0px", threshold: 0.01 }
    );
    els.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.96) {
        el.classList.add("is-in");
      } else {
        io.observe(el);
      }
    });
    registerCleanup(() => io.disconnect());
  }

  /* 4. Top Laser Scroll Bar & Edge Scroll Rail */
  function initScrollRail() {
    const pctEl = document.querySelector("[data-scroll-pct]");
    const fillEl = document.querySelector("[data-scroll-fill]");
    const laserEl = document.getElementById("top-laser-bar");
    const dots = Array.from(document.querySelectorAll("[data-rail-target]"));

    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const pct = max > 0 ? Math.min(100, Math.max(0, Math.round((window.scrollY / max) * 100))) : 0;
      if (laserEl) laserEl.style.width = `${pct}%`;
      if (pctEl) pctEl.textContent = `${pct}%`;
      if (fillEl) fillEl.style.height = `${pct}%`;

      if (dots.length) {
        let activeId = null;
        for (const d of dots) {
          const sec = document.getElementById(d.getAttribute("data-rail-target"));
          if (!sec) continue;
          const rect = sec.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.55) activeId = sec.id;
        }
        dots.forEach((d) => {
          d.classList.toggle("is-active", d.getAttribute("data-rail-target") === activeId);
        });
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    registerCleanup(() => window.removeEventListener("scroll", onScroll));
  }

  /* 5. Hero Interactive Workbench + Canvas Particle Sparks + Meter */
  function initHeroWorkbench() {
    const bodyEl = document.getElementById("wb-body");
    const canvas = document.getElementById("hero-sparks");
    const meterEl = document.getElementById("power-meter");
    const latEl = document.getElementById("wb-latency");
    const replayBtn = document.getElementById("wb-replay");
    const tabs = Array.from(document.querySelectorAll("[data-wb-tab]"));
    if (!bodyEl || !canvas || !tabs.length) return;

    const bars = meterEl ? Array.from(meterEl.querySelectorAll(".power-bar")) : [];
    const workbench = bodyEl.closest(".workbench");
    let particles = [];
    let rafId = 0;
    let activeTimer = 0;
    let currentTab = "me";

    const resizeCanvas = () => {
      if (!workbench) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = workbench.clientWidth * dpr;
      canvas.height = workbench.clientHeight * dpr;
      const ctx = canvas.getContext("2d");
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeCanvas();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(resizeCanvas) : null;
    if (ro && workbench) ro.observe(workbench);

    const drawParticles = () => {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const alive = [];
      for (const p of particles) {
        p.vy += 0.2;
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.032;
        if (p.life <= 0) continue;
        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);
        alive.push(p);
      }
      ctx.globalAlpha = 1;
      particles = alive;
      rafId = alive.length ? requestAnimationFrame(drawParticles) : 0;
    };

    const kickSparks = (anchorEl, color = "#ff6b2c") => {
      if (reducedMotion()) return;
      bars.forEach((b) => {
        b.style.height = `${22 + Math.random() * 76}%`;
        b.style.backgroundColor = color;
      });
      if (!workbench || !anchorEl) return;
      const wbBox = workbench.getBoundingClientRect();
      const cBox = anchorEl.getBoundingClientRect();
      const x = Math.max(12, Math.min(wbBox.width - 12, cBox.left - wbBox.left));
      const y = Math.max(12, Math.min(wbBox.height - 12, cBox.top - wbBox.top + 6));
      for (let i = 0; i < 5; i++) {
        particles.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 4.4,
          vy: -Math.random() * 3.8 - 0.7,
          life: 1,
          size: 2 + Math.random() * 2.2,
          color,
        });
      }
      if (!rafId) rafId = requestAnimationFrame(drawParticles);
    };

    const settleBars = () => {
      bars.forEach((b) => {
        b.style.height = "18%";
        b.style.backgroundColor = "#3f3d35";
      });
    };

    const stopCurrent = () => {
      if (activeTimer) {
        window.clearTimeout(activeTimer);
        window.clearInterval(activeTimer);
        activeTimer = 0;
      }
      settleBars();
    };

    const runTypedEndpoint = (cmd, jsonText, latencyStr, accent = "#3ddc97") => {
      stopCurrent();
      bodyEl.innerHTML = `<div class="signal" style="margin-bottom:8px;">$ ${esc(cmd)}</div><pre style="margin:0;white-space:pre-wrap;color:var(--ink);"><span id="typed-json"></span><span id="wb-caret" class="caret-block"></span></pre>`;
      const target = document.getElementById("typed-json");
      const caret = document.getElementById("wb-caret");
      if (!target) return;
      if (latEl) latEl.textContent = "RUNNING...";

      let i = 0;
      const step = () => {
        if (i >= jsonText.length) {
          if (latEl) latEl.textContent = latencyStr;
          settleBars();
          return;
        }
        const chunk = jsonText.slice(i, i + 3);
        target.textContent += chunk;
        i += 3;
        if (i % 6 === 0) kickSparks(caret, accent);
        activeTimer = window.setTimeout(step, 16);
      };
      if (reducedMotion()) {
        target.textContent = jsonText;
        if (latEl) latEl.textContent = latencyStr;
      } else {
        step();
      }
    };

    const runPipelineTab = () => {
      stopCurrent();
      const steps = [
        ["01", "WhatsApp Webhook", "Inbound order validated via signature"],
        ["02", "Python LLM Router", "Matched SKU & quantity, read-only lookup"],
        ["03", "ERPNext MCP Check", "Warehouse stock verified, draft invoice ready"],
        ["04", "Approval -> Invoice", "Human confirm -> SINV-0184 booked in 211 ms"],
      ];
      bodyEl.innerHTML = `<div class="pipeline-stage">${steps
        .map(
          ([n, t, d], idx) =>
            `<div class="pipe-node" data-pipe-idx="${idx}"><span class="pipe-step-num">${n}</span><div><div style="font-weight:700;color:var(--ink);">${t}</div><div style="font-size:0.72rem;color:var(--dim);">${d}</div></div><span class="label" data-pipe-state>QUEUED</span></div>`
        )
        .join("")}</div>`;
      const nodes = Array.from(bodyEl.querySelectorAll(".pipe-node"));
      let stepIdx = 0;
      const tick = () => {
        nodes.forEach((el, idx) => {
          el.classList.toggle("is-active", idx === stepIdx);
          el.classList.toggle("is-done", idx < stepIdx);
          const st = el.querySelector("[data-pipe-state]");
          if (st) {
            st.textContent = idx < stepIdx ? "DONE" : idx === stepIdx ? "ACTIVE" : "QUEUED";
            st.style.color = idx < stepIdx ? "#3ddc97" : idx === stepIdx ? "#ff6b2c" : "#78746a";
          }
          if (idx === stepIdx) kickSparks(el, "#ff6b2c");
        });
        if (latEl) latEl.textContent = stepIdx === steps.length - 1 ? "PIPELINE COMMITTED · 211 ms" : `STAGE ${stepIdx + 1} / 4 EXECUTING...`;
        stepIdx = (stepIdx + 1) % steps.length;
      };
      tick();
      activeTimer = window.setInterval(tick, 1300);
    };

    const runLogsTab = () => {
      stopCurrent();
      const posts = (window.PORTFOLIO_DATA && window.PORTFOLIO_DATA.posts) || [];
      const stream = [
        { k: "erp", c: "#ff6b2c", m: "erp-mcp: guard Sales Invoice writes behind WhatsApp ack" },
        { k: "cloud", c: "#5cc8ff", m: "aws-cu: onboarded 117 builders across hands-on EKS labs" },
        { k: "ops", c: "#3ddc97", m: "noon: Zendesk-Zoho CRM integration cut resolution -25%" },
        { k: "post", c: "#ffc53d", m: posts[0] ? `blog: ${posts[0].slug}` : "blog: aws-vm-userdata-bootstrap" },
        { k: "cert", c: "#3ddc97", m: "credly: AWS Solutions Architect Pro + GCP PCA verified" },
        { k: "iac", c: "#5cc8ff", m: "devlaunch: single-YAML GitOps deploy pipeline on AWS EKS" },
      ];
      bodyEl.innerHTML = `<div style="color:var(--dim);margin-bottom:8px;"><span class="signal">$</span> tail -f /var/log/ghassan-ship.log</div><ul class="log-list" id="live-log-ul"></ul>`;
      const ul = document.getElementById("live-log-ul");
      if (!ul) return;

      // Seed 4 completed lines immediately so height is stable from frame 1
      let cursor = 0;
      for (let s = 0; s < 4; s++) {
        const item = stream[cursor % stream.length];
        cursor++;
        const li = document.createElement("li");
        li.className = "log-row";
        li.innerHTML = `<span class="log-tag" style="color:${item.c};">[${item.k}]</span><span class="typed-msg" style="color:var(--ink);">${esc(item.m)}</span>`;
        ul.appendChild(li);
      }

      const appendRow = () => {
        const item = stream[cursor % stream.length];
        cursor++;
        const li = document.createElement("li");
        li.className = "log-row";
        li.innerHTML = `<span class="log-tag" style="color:${item.c};">[${item.k}]</span><span class="typed-msg" style="color:var(--ink);"></span><span class="caret-block"></span>`;
        ul.appendChild(li);
        while (ul.children.length > 6) ul.removeChild(ul.firstElementChild);
        const span = li.querySelector(".typed-msg");
        const caret = li.querySelector(".caret-block");
        let ch = 0;
        const typeChar = () => {
          if (!span) return;
          if (ch < item.m.length) {
            span.textContent += item.m.slice(ch, ch + 3);
            ch += 3;
            if (ch % 6 === 0) kickSparks(caret, item.c);
            activeTimer = window.setTimeout(typeChar, 22);
          } else {
            caret && caret.remove();
            if (latEl) latEl.textContent = "STREAMING POWER FEED // LIVE";
            activeTimer = window.setTimeout(appendRow, 750);
          }
        };
        if (reducedMotion()) {
          span.textContent = item.m;
          caret && caret.remove();
        } else {
          typeChar();
        }
      };
      appendRow();
    };

    const activateTab = (tabId) => {
      currentTab = tabId;
      tabs.forEach((btn) => {
        const match = btn.getAttribute("data-wb-tab") === tabId;
        btn.classList.toggle("is-active", match);
        btn.setAttribute("aria-selected", String(match));
      });
      if (tabId === "me") {
        runTypedEndpoint(
          "curl -s https://api.ghassan.app/v1/me",
          JSON.stringify(
            {
              engineer: "Ghassan Elgendy",
              architect_certs: ["AWS SAP-C02", "GCP PCA", "AWS SAA-C03"],
              shipped_systems: 13,
              erp_mcp_tools: 45,
              proven_impact: "-25% incident resolution (noon)",
              contact: EMAIL,
            },
            null,
            2
          ),
          "HTTP 200 OK · 38 ms",
          "#3ddc97"
        );
      } else if (tabId === "wa") {
        runPipelineTab();
      } else if (tabId === "audit") {
        runTypedEndpoint(
          "curl -s https://api.ghassan.app/v1/audit",
          JSON.stringify(
            {
              offer: "Free 24h AWS or Workflow Diagnostic",
              deliverable: "Written bottleneck & cost plan in 24h",
              deposit: "50% upon scope lock",
              warranty: "30 days post-launch",
              send_to: EMAIL,
            },
            null,
            2
          ),
          "HTTP 200 OK · READY FOR BRIEF",
          "#ff6b2c"
        );
      } else {
        runLogsTab();
      }
    };

    tabs.forEach((btn) => {
      const h = () => activateTab(btn.getAttribute("data-wb-tab"));
      btn.addEventListener("click", h);
      registerCleanup(() => btn.removeEventListener("click", h));
    });
    if (replayBtn) {
      const rh = () => activateTab(currentTab);
      replayBtn.addEventListener("click", rh);
      registerCleanup(() => replayBtn.removeEventListener("click", rh));
    }

    // Start live animation shortly after first paint
    activateTab("me");
    registerCleanup(() => {
      stopCurrent();
      if (rafId) cancelAnimationFrame(rafId);
      if (ro) ro.disconnect();
    });
  }

  /* 6. Flagship Case Studies: 3D Blueprint Flips, Screenshot Switchers, Specular Tilt */
  function initCaseWidgets() {
    document.querySelectorAll("[data-flip-card]").forEach((btn) => {
      const targetId = btn.getAttribute("data-flip-card");
      const stage = document.getElementById(targetId);
      if (!stage) return;
      const isAr = getLang() === "ar";
      const onClick = () => {
        const flipped = stage.classList.toggle("is-flipped");
        btn.setAttribute("aria-pressed", String(flipped));
        btn.textContent = isAr
          ? flipped ? "العودة للواجهة ↺" : "المخطط الهندسي ↻"
          : flipped ? "Show Preview ↺" : "Flip Blueprint ↻";
      };
      btn.addEventListener("click", onClick);
      registerCleanup(() => btn.removeEventListener("click", onClick));
    });

    document.querySelectorAll("[data-shot-target]").forEach((btn) => {
      const roomId = btn.getAttribute("data-shot-target");
      const onClick = () => {
        const img = document.getElementById(`${roomId}-img`);
        const chrome = document.querySelector(`[data-chrome-label="${roomId}"]`);
        const flip = document.getElementById(`${roomId}-flip`);
        if (flip && flip.classList.contains("is-flipped")) {
          flip.classList.remove("is-flipped");
        }
        document
          .querySelectorAll(`[data-shot-target="${roomId}"]`)
          .forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        if (img) {
          img.src = btn.getAttribute("data-src");
          img.classList.toggle("is-diagram", btn.getAttribute("data-is-diagram") === "1");
        }
        if (chrome) chrome.textContent = btn.getAttribute("data-chrome");
      };
      btn.addEventListener("click", onClick);
      registerCleanup(() => btn.removeEventListener("click", onClick));
    });

    if (!reducedMotion()) {
      document.querySelectorAll(".tilt-frame").forEach((card) => {
        const onMove = (e) => {
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - 0.5;
          const py = (e.clientY - r.top) / r.height - 0.5;
          card.style.setProperty("--rx", `${(-py * 5).toFixed(2)}deg`);
          card.style.setProperty("--ry", `${(px * 5).toFixed(2)}deg`);
        };
        const onLeave = () => {
          card.style.setProperty("--rx", "0deg");
          card.style.setProperty("--ry", "0deg");
        };
        card.addEventListener("pointermove", onMove);
        card.addEventListener("pointerleave", onLeave);
        registerCleanup(() => {
          card.removeEventListener("pointermove", onMove);
          card.removeEventListener("pointerleave", onLeave);
        });
      });
    }
  }

  /* 7. FAQ Accordion */
  function initFaq() {
    document.querySelectorAll("[data-faq-btn]").forEach((btn) => {
      const onClick = () => {
        const item = btn.closest(".faq-item");
        if (!item) return;
        const open = item.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", String(open));
        const plus = btn.querySelector(".faq-plus");
        if (plus) plus.textContent = open ? "-" : "+";
      };
      btn.addEventListener("click", onClick);
      registerCleanup(() => btn.removeEventListener("click", onClick));
    });
  }

  /* 8. Audit & Contact Form Builder */
  function initAuditForms() {
    const isAr = getLang() === "ar";
    document.querySelectorAll("[data-audit-form]").forEach((form) => {
      const trackEl = form.querySelector("#audit-track");
      const nameEl = form.querySelector("#audit-name");
      const noteEl = form.querySelector("#audit-note");
      const mailBtn = form.querySelector("[data-send-mail]");
      const copyBtn = form.querySelector("[data-copy-brief]");

      const buildMsg = () => {
        const track = trackEl ? trackEl.value : "System Audit";
        const name = nameEl && nameEl.value.trim() ? nameEl.value.trim() : "Visitor";
        const note = noteEl && noteEl.value.trim() ? noteEl.value.trim() : "Requesting a 24h diagnostic.";
        return `Hello Ghassan,\n\nName: ${name}\nTrack: ${track}\nNotes: ${note}\n`;
      };

      if (mailBtn) {
        const h = () => {
          const track = trackEl ? trackEl.value : "Project Brief";
          window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`[ghassan.app] ${track}`)}&body=${encodeURIComponent(buildMsg())}`;
        };
        mailBtn.addEventListener("click", h);
        registerCleanup(() => mailBtn.removeEventListener("click", h));
      }
      if (copyBtn) {
        const origLabel = copyBtn.textContent;
        const h = () => {
          navigator.clipboard?.writeText(buildMsg());
          copyBtn.textContent = isAr ? "تم النسخ ✓" : "Copied ✓";
          window.setTimeout(() => {
            copyBtn.textContent = origLabel;
          }, 1600);
        };
        copyBtn.addEventListener("click", h);
        registerCleanup(() => copyBtn.removeEventListener("click", h));
      }
    });
  }

  /* 9. Experience Page: Interactive Architecture Constellation Canvas (14 Projects) */
  function initConstellation() {
    const canvas = document.getElementById("constellation-canvas");
    const titleEl = document.getElementById("node-title");
    const descEl = document.getElementById("node-desc");
    const linksEl = document.getElementById("node-links");
    const actionsEl = document.getElementById("node-actions");
    if (!canvas) return;

    const isAr = getLang() === "ar";
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const box = canvas.parentElement;
    const targetH = () => (window.innerWidth <= 560 ? 420 : 490);
    const resize = () => {
      const w = box ? box.clientWidth : 740;
      const h = targetH();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return { w, h };
    };
    let dims = resize();

    const specs = [
      { id: "servixa", slug: "servixa-it-platform", url: "https://servixa-it.com", ring: 0, label: "Servixa Platform", color: "#ff6b2c", desc: isAr ? "منصة الشركة مع مساعد الذكاء الاصطناعي وبوابة عملاء PostgreSQL." : "Managed-IT web platform with PostgreSQL financial back office & Groq lead agent.", tags: ["Next.js", "PostgreSQL", "Groq"] },
      { id: "erp", slug: "erp-mcp-agent-gateway", url: "https://erp.servixa-it.com", ring: 0, label: "ERPNext + MCP", color: "#ffc53d", desc: isAr ? "نشر ذاتي مربوط بـ 45 أداة MCP وتأكيد بشري للمحاسبة والفواتير." : "Self-hosted ERPNext wired to a 45-tool MCP server and human-verified write locks.", tags: ["ERPNext", "45 MCP Tools", "Python"] },
      { id: "awscu", slug: null, url: "https://aws-cu.tech", ring: 0, label: "aws-cu.tech", color: "#ff6b2c", desc: isAr ? "منصة مجتمع AWS بجامعة القاهرة لـ 117 مطورا بورش عمل سحابية." : "Cairo University AWS builder community platform & workshop tracks for 117 members.", tags: ["AWS", "Community", "Cloud"] },
      { id: "lifeos", slug: "lifeos", url: "https://life-os-tan.vercel.app/", ring: 0, label: "lifeOS", color: "#3ddc97", desc: isAr ? "مساحة عمل شخصية للمهام والعادات والتركيز عبر الويب وسطح المكتب." : "Fast task, habit, and focus workspace built with React, TypeScript, Tauri & Supabase.", tags: ["React", "Tauri", "Supabase"] },
      { id: "eks", slug: "devlaunch-internal-developer-platform", url: "https://github.com/ghassanelgendy/dev-launch", ring: 0, label: "DevLaunch EKS", color: "#5cc8ff", desc: isAr ? "منصة مطورين تنشر التطبيقات إلى AWS EKS من ملف YAML واحد عبر GitOps." : "Lite internal developer platform taking one YAML spec to ECR & EKS GitOps.", tags: ["AWS EKS", "Terraform", "GitOps"] },
      { id: "siege", slug: "sandbox-siege", url: "https://github.com/ghassanelgendy/sandbox-siege", ring: 1, label: "Sandbox Siege", color: "#ff6b2c", desc: isAr ? "بيئة هندسة فوضى لاختبار أمان وكلاء DevOps أمام أفخاخ الصلاحيات في AWS." : "Chaos harness scoring DevOps AI agents against seeded IAM traps in LocalStack.", tags: ["FastAPI", "LocalStack", "Security"] },
      { id: "radar", slug: "tender-radar", url: "https://mazad.servixa-it.com", ring: 1, label: "Tender Radar", color: "#3ddc97", desc: isAr ? "رادار المناقصات الحكومية: يجمع المناقصات أسبوعيا ويرسل تنبيهات المواعيد." : "Procurement dashboard ingesting public tenders weekly into Postgres with alerts.", tags: ["Next.js", "Python", "Postgres"] },
      { id: "n8n", slug: "n8n-oracle-cloud-always-free", url: null, ring: 1, label: "n8n Oracle Cloud", color: "#ffc53d", desc: isAr ? "تشغيل أتمتة n8n على Oracle Cloud Always Free مع نسخ يومي على GitHub." : "Always-Free Oracle ARM workflow host behind Cloudflare Tunnel & Tailscale ACLs.", tags: ["n8n", "Oracle Cloud", "Tailscale"] },
      { id: "chronos", slug: "chronos-minimal", url: "https://github.com/ghassanelgendy/chronos-minimal", ring: 1, label: "Chronos Minimal", color: "#5cc8ff", desc: isAr ? "متتبع وقت الشاشة بلغة Rust لأنظمة Linux وWindows باستهلاك موارد شبه معدوم." : "Low-overhead Rust time tracker for Linux & Windows with Supabase sync.", tags: ["Rust", "Linux", "Supabase"] },
      { id: "sakina", slug: "sakina", url: "https://sakina-lyart.vercel.app", ring: 1, label: "Sakina", color: "#3ddc97", desc: isAr ? "تطبيق صوتي هادئ للأذكار والتلاوات يضم 339 مقطعا بتوصيات بدون خادم." : "Calm audio & dhikr web app with a 339-track catalogue and client-side recommender.", tags: ["React", "Vercel", "Audio"] },
      { id: "nettrack", slug: "network-tracker-captive-portal", url: "https://github.com/ghassanelgendy/nettrack", ring: 1, label: "NetTrack Portal", color: "#5cc8ff", desc: isAr ? "بوابة تحكم لشبكة محلية تدير DHCP وحصص الاستهلاك لكل مستخدم وتسجيل الحركة." : "Gateway utility handling DHCP, captive portal auth, per-user quotas & telemetry.", tags: ["Python", "Networking", "DHCP"] },
      { id: "isolation", slug: "windows-app-isolation", url: "https://github.com/ghassanelgendy/windows-app-isolation", ring: 1, label: "Win App Isolation", color: "#ff6b2c", desc: isAr ? "حزمة PowerShell تفحص تغييرات المثبتات وتطبق قيود جدار الحماية تلقائيا." : "PowerShell forensic toolkit diffing installer changes and firewalling untrusted apps.", tags: ["PowerShell", "Security", "Windows"] },
      { id: "sebha", slug: "mouse-sebha", url: "https://github.com/ghassanelgendy/mouse-sebha", ring: 1, label: "Mouse Sebha", color: "#3ddc97", desc: isAr ? "برنامج مكتبي خفيف يحول زر الفأرة إلى مسبحة ورفيق للأذكار على Linux وWindows." : "Lightweight cross-platform tray utility turning a mouse click into a digital tasbih.", tags: ["Python", "Desktop", "Linux"] },
      { id: "batcave", slug: "batcave-homelab", url: null, ring: 1, label: "Batcave Stack", color: "#5cc8ff", desc: isAr ? "بنية استضافة ذاتية تضم مكدس ERP ومراقبة النماذج اللغوية خلف Cloudflare Tunnel." : "Self-hosted infrastructure hosting ERP stacks, Langfuse tracing & local automation.", tags: ["Docker", "Cloudflare", "Linux"] },
    ];

    const ring0 = specs.filter((s) => s.ring === 0);
    const ring1 = specs.filter((s) => s.ring === 1);
    const nodes = [];
    ring0.forEach((s, i) => {
      const ang = (i / ring0.length) * Math.PI * 2 - Math.PI / 2;
      nodes.push({
        ...s,
        x: dims.w * 0.5 + Math.cos(ang) * Math.min(dims.w * 0.17, 108),
        y: dims.h * 0.5 + Math.sin(ang) * 86,
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
      });
    });
    ring1.forEach((s, i) => {
      const ang = (i / ring1.length) * Math.PI * 2 + 0.18;
      nodes.push({
        ...s,
        x: dims.w * 0.5 + Math.cos(ang) * Math.min(dims.w * 0.36, 240),
        y: dims.h * 0.48 + Math.sin(ang) * Math.min(dims.h * 0.33, 155),
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
      });
    });

    const edges = [
      [0, 1], [1, 2], [2, 4], [4, 0], [0, 3],
      [0, 6], [1, 7], [1, 13], [2, 7], [2, 5],
      [4, 5], [3, 8], [3, 9], [3, 12], [7, 13],
      [13, 10], [5, 11], [6, 7], [8, 12], [9, 12],
    ];

    let activeIdx = 1;
    let dragged = null;

    const selectNode = (idx) => {
      activeIdx = idx;
      const n = nodes[idx];
      if (!n) return;
      if (titleEl) titleEl.textContent = n.label;
      if (descEl) descEl.textContent = n.desc;
      if (linksEl) linksEl.innerHTML = n.tags.map((t) => `<span class="tag-chip">${esc(t)}</span>`).join("");
      if (actionsEl) {
        const prefix = isAr ? "/ar" : "";
        const linkBtn = n.url
          ? `<a href="${esc(n.url)}" target="_blank" rel="noopener noreferrer" class="btn-secondary" style="padding:7px 12px;font-size:0.8rem;">${isAr ? "فتح المشروع ↗" : "Open Project ↗"}</a>`
          : "";
        const archBtn = `<a href="${prefix}/projects/" class="pill-btn" style="font-size:0.78rem;">${isAr ? "كل الأنظمة" : "Systems Archive"}</a>`;
        actionsEl.innerHTML = `${linkBtn}${archBtn}`;
      }
    };
    selectNode(1);

    const getPos = (e) => {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };

    const hitNode = (pos) => {
      for (let i = 0; i < nodes.length; i++) {
        if (Math.hypot(pos.x - nodes[i].x, pos.y - nodes[i].y) <= 24) return i;
      }
      return -1;
    };

    const onDown = (e) => {
      const idx = hitNode(getPos(e));
      if (idx !== -1) {
        dragged = nodes[idx];
        selectNode(idx);
        canvas.setPointerCapture(e.pointerId);
      }
    };
    const onMove = (e) => {
      const pos = getPos(e);
      if (dragged) {
        dragged.x = Math.max(46, Math.min(dims.w - 46, pos.x));
        dragged.y = Math.max(36, Math.min(dims.h - 46, pos.y));
        return;
      }
      const hIdx = hitNode(pos);
      canvas.style.cursor = hIdx !== -1 ? "pointer" : "grab";
      if (hIdx !== -1 && hIdx !== activeIdx) selectNode(hIdx);
    };
    const onUp = () => {
      dragged = null;
    };

    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);

    let rafId = 0;
    let packetT = 0;
    const render = () => {
      ctx.clearRect(0, 0, dims.w, dims.h);
      packetT = (packetT + 0.01) % 1;

      if (!reducedMotion()) {
        for (let i = 0; i < nodes.length; i++) {
          for (let j = i + 1; j < nodes.length; j++) {
            const dx = nodes[i].x - nodes[j].x;
            const dy = nodes[i].y - nodes[j].y;
            const d = Math.hypot(dx, dy) || 1;
            if (d < 84) {
              const push = (84 - d) * 0.008;
              if (nodes[i] !== dragged) {
                nodes[i].vx += (dx / d) * push;
                nodes[i].vy += (dy / d) * push;
              }
              if (nodes[j] !== dragged) {
                nodes[j].vx -= (dx / d) * push;
                nodes[j].vy -= (dy / d) * push;
              }
            }
          }
        }
        for (const n of nodes) {
          if (n === dragged) continue;
          n.vx = Math.max(-0.55, Math.min(0.55, n.vx * 0.992));
          n.vy = Math.max(-0.55, Math.min(0.55, n.vy * 0.992));
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 56 || n.x > dims.w - 56) {
            n.vx *= -1;
            n.x = Math.max(56, Math.min(dims.w - 56, n.x));
          }
          if (n.y < 36 || n.y > dims.h - 46) {
            n.vy *= -1;
            n.y = Math.max(36, Math.min(dims.h - 46, n.y));
          }
        }
      }

      edges.forEach(([aIdx, bIdx], eIdx) => {
        const a = nodes[aIdx];
        const b = nodes[bIdx];
        const lit = aIdx === activeIdx || bIdx === activeIdx;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = lit ? "rgba(255, 107, 44, 0.72)" : "rgba(236, 235, 228, 0.13)";
        ctx.lineWidth = lit ? 1.8 : 0.9;
        ctx.stroke();

        if (!reducedMotion() && lit) {
          const t = (packetT + eIdx * 0.19) % 1;
          const px = a.x + (b.x - a.x) * t;
          const py = a.y + (b.y - a.y) * t;
          ctx.beginPath();
          ctx.arc(px, py, 3, 0, Math.PI * 2);
          ctx.fillStyle = "#ffc53d";
          ctx.fill();
        }
      });

      nodes.forEach((n, idx) => {
        const isSel = idx === activeIdx;
        if (isSel && !reducedMotion()) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, 20 + Math.sin(packetT * Math.PI * 2) * 3, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(255, 107, 44, 0.38)";
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(n.x, n.y, isSel ? 15 : 11, 0, Math.PI * 2);
        ctx.fillStyle = isSel ? n.color : "#1c1c18";
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = n.color;
        ctx.stroke();

        ctx.direction = "ltr";
        ctx.font = `${isSel ? "700" : "500"} 10.5px "JetBrains Mono", monospace`;
        ctx.fillStyle = isSel ? "#ffffff" : "#b8b4a8";
        ctx.textAlign = "center";
        ctx.fillText(n.label, n.x, n.y + (isSel ? 28 : 24));
      });

      rafId = requestAnimationFrame(render);
    };
    rafId = requestAnimationFrame(render);

    const onResize = () => {
      dims = resize();
    };
    window.addEventListener("resize", onResize);

    registerCleanup(() => {
      cancelAnimationFrame(rafId);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      window.removeEventListener("resize", onResize);
    });
  }

  /* 10. Draggable Workbench Stack Stickers */
  function initDraggableStickers() {
    const desk = document.getElementById("sticker-desk");
    if (!desk) return;
    const stickers = Array.from(desk.querySelectorAll("[data-sticker]"));
    const resetBtn = document.getElementById("reset-stickers");
    const initCoords = stickers.map((el, i) => ({
      left: 24 + (i % 5) * 132,
      top: 56 + Math.floor(i / 5) * 72,
      rot: ((i % 5) - 2) * 2.5,
    }));

    const place = (i, x, y, rot) => {
      const el = stickers[i];
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.style.transform = `rotate(${rot}deg)`;
    };

    initCoords.forEach((c, i) => place(i, c.left, c.top, c.rot));

    stickers.forEach((el, i) => {
      let dragging = false;
      let startX = 0;
      let startY = 0;
      let origL = 0;
      let origT = 0;
      let vx = 0;
      let vy = 0;
      let lastX = 0;
      let lastY = 0;

      const onDown = (e) => {
        dragging = true;
        el.classList.add("is-dragging");
        el.setPointerCapture(e.pointerId);
        startX = e.clientX;
        startY = e.clientY;
        lastX = e.clientX;
        lastY = e.clientY;
        origL = parseFloat(el.style.left) || 0;
        origT = parseFloat(el.style.top) || 0;
        vx = 0;
        vy = 0;
      };

      const onMove = (e) => {
        if (!dragging) return;
        const maxW = desk.clientWidth - el.offsetWidth - 8;
        const maxH = desk.clientHeight - el.offsetHeight - 8;
        const nl = Math.max(8, Math.min(maxW, origL + (e.clientX - startX)));
        const nt = Math.max(46, Math.min(maxH, origT + (e.clientY - startY)));
        vx = (e.clientX - lastX) * 0.45;
        vy = (e.clientY - lastY) * 0.45;
        lastX = e.clientX;
        lastY = e.clientY;
        el.style.left = `${nl}px`;
        el.style.top = `${nt}px`;
      };

      const onUp = () => {
        if (!dragging) return;
        dragging = false;
        el.classList.remove("is-dragging");
        if (reducedMotion()) return;
        let curL = parseFloat(el.style.left) || 0;
        let curT = parseFloat(el.style.top) || 0;
        const coast = () => {
          if (Math.abs(vx) < 0.25 && Math.abs(vy) < 0.25) return;
          const maxW = desk.clientWidth - el.offsetWidth - 8;
          const maxH = desk.clientHeight - el.offsetHeight - 8;
          curL += vx;
          curT += vy;
          if (curL < 8 || curL > maxW) {
            vx *= -0.6;
            curL = Math.max(8, Math.min(maxW, curL));
          }
          if (curT < 46 || curT > maxH) {
            vy *= -0.6;
            curT = Math.max(46, Math.min(maxH, curT));
          }
          el.style.left = `${curL}px`;
          el.style.top = `${curT}px`;
          vx *= 0.9;
          vy *= 0.9;
          requestAnimationFrame(coast);
        };
        requestAnimationFrame(coast);
      };

      el.addEventListener("pointerdown", onDown);
      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerup", onUp);
      registerCleanup(() => {
        el.removeEventListener("pointerdown", onDown);
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerup", onUp);
      });
    });

    if (resetBtn) {
      const h = () => initCoords.forEach((c, i) => place(i, c.left, c.top, c.rot));
      resetBtn.addEventListener("click", h);
      registerCleanup(() => resetBtn.removeEventListener("click", h));
    }

    const shakeBtn = document.getElementById("shake-stickers");
    if (shakeBtn) {
      const h = () => {
        stickers.forEach((el) => {
          let curL = parseFloat(el.style.left) || 24;
          let curT = parseFloat(el.style.top) || 60;
          let vx = (Math.random() - 0.5) * 24;
          let vy = (Math.random() - 0.5) * 18;
          const rot = ((Math.random() - 0.5) * 16).toFixed(1);
          el.style.transform = `rotate(${rot}deg)`;
          if (reducedMotion()) {
            const maxW = desk.clientWidth - el.offsetWidth - 8;
            const maxH = desk.clientHeight - el.offsetHeight - 8;
            el.style.left = `${Math.max(8, Math.min(maxW, curL + vx * 2))}px`;
            el.style.top = `${Math.max(46, Math.min(maxH, curT + vy * 2))}px`;
            return;
          }
          const step = () => {
            if (Math.abs(vx) < 0.3 && Math.abs(vy) < 0.3) return;
            const maxW = desk.clientWidth - el.offsetWidth - 8;
            const maxH = desk.clientHeight - el.offsetHeight - 8;
            curL += vx;
            curT += vy;
            if (curL < 8 || curL > maxW) {
              vx *= -0.7;
              curL = Math.max(8, Math.min(maxW, curL));
            }
            if (curT < 46 || curT > maxH) {
              vy *= -0.7;
              curT = Math.max(46, Math.min(maxH, curT));
            }
            el.style.left = `${curL}px`;
            el.style.top = `${curT}px`;
            vx *= 0.91;
            vy *= 0.91;
            requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        });
      };
      shakeBtn.addEventListener("click", h);
      registerCleanup(() => shakeBtn.removeEventListener("click", h));
    }
  }

  /* 11. Shared Reader Modal (Blog Posts, Projects, Certificates) */
  function openModal({ kicker, title, meta, bodyHtml }) {
    const backdrop = document.getElementById("reader-modal");
    const kEl = document.getElementById("modal-kicker");
    const tEl = document.getElementById("modal-title");
    const mEl = document.getElementById("modal-meta");
    const bEl = document.getElementById("modal-body");
    if (!backdrop || !tEl || !bEl) return;

    if (kEl) kEl.textContent = kicker || "";
    tEl.textContent = title || "";
    if (mEl) mEl.innerHTML = meta || "";
    bEl.innerHTML = bodyHtml || "";
    backdrop.classList.add("is-open");

    bEl.querySelectorAll("[data-copy-code]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const code = btn.closest("pre")?.querySelector("code")?.textContent || "";
        navigator.clipboard?.writeText(code);
        btn.textContent = "Copied";
        window.setTimeout(() => {
          btn.textContent = "Copy";
        }, 1500);
      });
    });
  }

  function closeModal() {
    const backdrop = document.getElementById("reader-modal");
    if (backdrop) backdrop.classList.remove("is-open");
    if (window.location.hash.startsWith("#post=")) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }

  function openPostBySlug(slug) {
    const data = window.PORTFOLIO_DATA;
    if (!data || !data.posts) return;
    const isAr = getLang() === "ar";
    const post = data.posts.find((p) => p.slug === slug);
    if (!post) return;
    if (window.location.hash !== `#post=${slug}`) {
      history.replaceState(null, "", `#post=${slug}`);
    }
    const tagsHtml = post.tags.map((t) => `<span class="tag-chip">${esc(t)}</span>`).join(" ");
    openModal({
      kicker: `${isAr ? post.category_ar : post.category} · ${post.reading_min} min`,
      title: isAr ? post.title_ar : post.title,
      meta: `<span dir="ltr">${esc(post.published_at ? post.published_at.slice(0, 10) : "Archive")}</span> · ${tagsHtml}`,
      bodyHtml: `<div class="md-body">${renderMarkdown(post.content_md)}</div>`,
    });
  }

  function initModalsAndArchives() {
    const certs = (window.PORTFOLIO_DATA && window.PORTFOLIO_DATA.certs) || [];
    const projects = (window.PORTFOLIO_DATA && window.PORTFOLIO_DATA.projects) || [];
    const isAr = getLang() === "ar";

    // Blog open buttons + filters
    document.querySelectorAll("[data-open-post]").forEach((btn) => {
      const h = () => openPostBySlug(btn.getAttribute("data-open-post"));
      btn.addEventListener("click", h);
      registerCleanup(() => btn.removeEventListener("click", h));
    });

    const blogSearch = document.getElementById("blog-search");
    const blogItems = Array.from(document.querySelectorAll("[data-blog-item]"));
    if (blogSearch && blogItems.length) {
      let curCat = "all";
      let curTag = null;
      const catBtns = Array.from(document.querySelectorAll("[data-blog-cat]"));
      const tagBtns = Array.from(document.querySelectorAll("[data-blog-tag]"));
      const tagDrawer = document.getElementById("blog-tag-drawer");
      const toggleTags = document.getElementById("toggle-blog-tags");
      const countEl = document.getElementById("blog-count");

      const applyBlog = () => {
        const q = blogSearch.value.trim().toLowerCase();
        let vis = 0;
        blogItems.forEach((li) => {
          const catOk = curCat === "all" || li.getAttribute("data-cat") === curCat;
          const tagOk = !curTag || (li.getAttribute("data-tags") || "").split("|").includes(curTag);
          const qOk = !q || (li.getAttribute("data-search") || "").includes(q);
          const show = catOk && tagOk && qOk;
          li.style.display = show ? "" : "none";
          if (show) vis++;
        });
        if (countEl) countEl.textContent = `${vis} ${isAr ? "مقالات منشورة" : "published posts"}`;
      };

      catBtns.forEach((b) => {
        const h = () => {
          curCat = b.getAttribute("data-blog-cat");
          catBtns.forEach((x) => x.classList.toggle("is-active", x === b));
          applyBlog();
        };
        b.addEventListener("click", h);
        registerCleanup(() => b.removeEventListener("click", h));
      });
      tagBtns.forEach((b) => {
        const h = () => {
          const t = b.getAttribute("data-blog-tag");
          curTag = curTag === t ? null : t;
          tagBtns.forEach((x) => x.classList.toggle("is-active", x.getAttribute("data-blog-tag") === curTag));
          applyBlog();
        };
        b.addEventListener("click", h);
        registerCleanup(() => b.removeEventListener("click", h));
      });
      if (toggleTags && tagDrawer) {
        const h = () => {
          tagDrawer.style.display = tagDrawer.style.display === "none" ? "flex" : "none";
        };
        toggleTags.addEventListener("click", h);
        registerCleanup(() => toggleTags.removeEventListener("click", h));
      }
      blogSearch.addEventListener("input", applyBlog);
      registerCleanup(() => blogSearch.removeEventListener("input", applyBlog));
    }

    // Open deep-linked post hash if present
    if (window.location.hash.startsWith("#post=")) {
      const slug = window.location.hash.slice(6);
      window.setTimeout(() => openPostBySlug(slug), 50);
    }

    // Project open + filters
    document.querySelectorAll("[data-open-project]").forEach((btn) => {
      const h = () => {
        const p = projects.find((x) => x.slug === btn.getAttribute("data-open-project"));
        if (!p) return;
        const img = p.images[0] ? `<img src="${esc(p.images[0].url)}" alt="" style="max-height:300px;width:100%;object-fit:contain;background:#0c0c0b;border:1px solid #2b2a24;margin-bottom:16px;">` : "";
        const links = [
          p.demo_url ? `<a href="${esc(p.demo_url)}" target="_blank" rel="noopener noreferrer" class="btn-primary">Live Demo ↗</a>` : "",
          p.code_url ? `<a href="${esc(p.code_url)}" target="_blank" rel="noopener noreferrer" class="btn-secondary">GitHub Source ↗</a>` : "",
        ].filter(Boolean).join(" ");
        openModal({
          kicker: "SYSTEM // ARCHITECTURE",
          title: isAr ? p.title_ar : p.title,
          meta: p.tags.map((t) => `<span class="tag-chip">${esc(t)}</span>`).join(" "),
          bodyHtml: `${img}${links ? `<div style="display:flex;gap:10px;margin-bottom:16px;">${links}</div>` : ""}<div class="md-body">${renderMarkdown(p.description_md)}</div>`,
        });
      };
      btn.addEventListener("click", h);
      registerCleanup(() => btn.removeEventListener("click", h));
    });

    const projSearch = document.getElementById("proj-search");
    const projItems = Array.from(document.querySelectorAll("[data-proj-item]"));
    if (projSearch && projItems.length) {
      let curTag = "all";
      const tagBtns = Array.from(document.querySelectorAll("[data-proj-tag]"));
      const countEl = document.getElementById("proj-count");
      const applyProj = () => {
        const q = projSearch.value.trim().toLowerCase();
        let vis = 0;
        projItems.forEach((li) => {
          const tagOk = curTag === "all" || (li.getAttribute("data-tags") || "").split("|").includes(curTag);
          const qOk = !q || (li.getAttribute("data-search") || "").includes(q);
          const show = tagOk && qOk;
          li.style.display = show ? "" : "none";
          if (show) vis++;
        });
        if (countEl) countEl.textContent = `${vis} ${isAr ? "نظام معروض" : "systems shown"}`;
      };
      tagBtns.forEach((b) => {
        const h = () => {
          curTag = b.getAttribute("data-proj-tag");
          tagBtns.forEach((x) => x.classList.toggle("is-active", x === b));
          applyProj();
        };
        b.addEventListener("click", h);
        registerCleanup(() => b.removeEventListener("click", h));
      });
      projSearch.addEventListener("input", applyProj);
      registerCleanup(() => projSearch.removeEventListener("input", applyProj));
    }

    // Toolbox filters (88 resources)
    const tbSearch = document.getElementById("tb-search");
    const tbItems = Array.from(document.querySelectorAll("[data-tb-item]"));
    if (tbSearch && tbItems.length) {
      let curStatus = "all";
      const stBtns = Array.from(document.querySelectorAll("[data-tb-status]"));
      const groups = Array.from(document.querySelectorAll("[data-tb-group]"));
      const countEl = document.getElementById("tb-count");
      const applyTb = () => {
        const q = tbSearch.value.trim().toLowerCase();
        let vis = 0;
        tbItems.forEach((li) => {
          const stOk = curStatus === "all" || li.getAttribute("data-status") === curStatus;
          const qOk = !q || (li.getAttribute("data-search") || "").includes(q);
          const show = stOk && qOk;
          li.style.display = show ? "" : "none";
          if (show) vis++;
        });
        groups.forEach((sec) => {
          const c = Array.from(sec.querySelectorAll("[data-tb-item]")).filter((x) => x.style.display !== "none").length;
          sec.style.display = c > 0 ? "" : "none";
          const gc = sec.querySelector("[data-group-count]");
          if (gc) gc.textContent = String(c);
        });
        if (countEl) countEl.textContent = `${vis} ${isAr ? "أداة معروضة" : "tools shown"}`;
      };
      stBtns.forEach((b) => {
        const h = () => {
          curStatus = b.getAttribute("data-tb-status");
          stBtns.forEach((x) => x.classList.toggle("is-active", x === b));
          applyTb();
        };
        b.addEventListener("click", h);
        registerCleanup(() => b.removeEventListener("click", h));
      });
      tbSearch.addEventListener("input", applyTb);
      registerCleanup(() => tbSearch.removeEventListener("input", applyTb));
    }

    // Certificate modal
    document.querySelectorAll("[data-open-cert]").forEach((btn) => {
      const h = () => {
        const c = certs[Number(btn.getAttribute("data-open-cert"))];
        if (!c) return;
        openModal({
          kicker: `CERTIFICATE // ${c.issuer}`,
          title: c.name,
          meta: `<span dir="ltr">${esc(c.issue_date)}</span>`,
          bodyHtml: `<img src="${esc(c.image)}" alt="${esc(c.name)}" style="width:100%;max-height:540px;object-fit:contain;border:1px solid #2b2a24;background:#0c0c0b;">`,
        });
      };
      btn.addEventListener("click", h);
      registerCleanup(() => btn.removeEventListener("click", h));
    });
  }

  /* 12. Persistent Command Palette + Global Modal Close Listeners */
  let globalChromeBound = false;
  function bindPersistentOverlays() {
    if (globalChromeBound) return;
    globalChromeBound = true;

    const reader = document.getElementById("reader-modal");
    const cmdModal = document.getElementById("cmd-modal");
    const cmdInput = document.getElementById("cmd-input");
    const cmdResults = document.getElementById("cmd-results");

    document.querySelector("[data-modal-close]")?.addEventListener("click", closeModal);
    reader?.addEventListener("click", (e) => {
      if (e.target === reader) closeModal();
    });

    const renderCmdList = (q = "") => {
      if (!cmdResults) return;
      const isAr = getLang() === "ar";
      const prefix = isAr ? "/ar" : "";
      const entries = [
        { k: "PAGE", t: isAr ? "الرئيسية والأنظمة الأساسية" : "Home & Flagships", href: `${prefix}/` },
        { k: "PAGE", t: isAr ? "أرشيف الأنظمة" : "Systems Archive", href: `${prefix}/projects/` },
        { k: "PAGE", t: isAr ? "الخبرات والشهادات" : "Experience & Credentials", href: `${prefix}/experience/` },
        { k: "PAGE", t: isAr ? "المدونة التقنية" : "Engineering Blog", href: `${prefix}/blog/` },
        { k: "PAGE", t: isAr ? "صندوق الأدوات" : "Toolbox", href: `${prefix}/toolbox/` },
        { k: "PAGE", t: isAr ? "تواصل وفحص 24 ساعة" : "Contact & 24h Audit", href: `${prefix}/contact/` },
        { k: "LANG", t: isAr ? "Switch to English" : "التحويل إلى العربية", langSwitch: true },
        ...((window.PORTFOLIO_DATA?.posts || []).slice(0, 5).map((p) => ({
          k: "POST",
          t: isAr ? p.title_ar : p.title,
          href: `${prefix}/blog/#post=${p.slug}`,
        }))),
      ].filter((item) => !q || item.t.toLowerCase().includes(q.toLowerCase()));

      cmdResults.innerHTML = entries
        .map(
          (e) =>
            `<li><button type="button" class="sweep-row is-btn sweep" ${e.langSwitch ? 'data-cmd-lang="1"' : `data-cmd-href="${esc(e.href)}"`} style="grid-template-columns:80px 1fr auto;"><span class="label signal">${e.k}</span><span class="sweep-title">${esc(e.t)}</span><span class="signal">↵</span></button></li>`
        )
        .join("");

      cmdResults.querySelectorAll("[data-cmd-href]").forEach((btn) => {
        btn.addEventListener("click", () => {
          cmdModal?.classList.remove("is-open");
          navigateTo(btn.getAttribute("data-cmd-href"), false);
        });
      });
      cmdResults.querySelectorAll("[data-cmd-lang]").forEach((btn) => {
        btn.addEventListener("click", () => {
          cmdModal?.classList.remove("is-open");
          const sw = document.querySelector("[data-lang-switch]");
          if (sw) navigateTo(sw.getAttribute("data-counterpart"), true);
        });
      });
    };

    window.openCommandPalette = () => {
      if (!cmdModal) return;
      cmdModal.classList.add("is-open");
      if (cmdInput) {
        cmdInput.value = "";
        renderCmdList("");
        window.setTimeout(() => cmdInput.focus(), 40);
      }
    };

    cmdInput?.addEventListener("input", () => renderCmdList(cmdInput.value));
    document.querySelector("[data-cmd-close]")?.addEventListener("click", () => cmdModal?.classList.remove("is-open"));
    cmdModal?.addEventListener("click", (e) => {
      if (e.target === cmdModal) cmdModal.classList.remove("is-open");
    });

    window.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        window.openCommandPalette();
      } else if (e.key === "Escape") {
        closeModal();
        cmdModal?.classList.remove("is-open");
      }
    });
  }

  /* 13. Choreographed Route Curtain Wipe + Directional Translation Shutter */
  async function animateRouteSwap(targetUrl, isLangSwitch) {
    if (isTransitioning) return;
    isTransitioning = true;

    try {
      const target = new URL(targetUrl, window.location.origin);
      const currentSectionId = (() => {
        if (!isLangSwitch || window.scrollY < 40) return null;
        for (const sec of document.querySelectorAll("#site-main section[id]")) {
          const r = sec.getBoundingClientRect();
          if (r.top <= 160 && r.bottom > 80) return sec.id;
        }
        return null;
      })();

      const fetchPromise = fetch(target.pathname + target.search, { credentials: "same-origin" }).then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.text();
      });

      const curtain = document.getElementById("page-curtain");
      const curtainLbl = document.getElementById("curtain-label");
      const curtainSub = document.getElementById("curtain-sub");
      const shutter = document.getElementById("lang-shutter");
      const shutterWord = document.getElementById("shutter-word");
      const shutterScramble = document.getElementById("shutter-scramble");
      const shutterBar = document.getElementById("shutter-bar");

      let scrambleTimer = 0;
      const toArabic = target.pathname.startsWith("/ar/") || target.pathname === "/ar";

      if (!reducedMotion()) {
        if (isLangSwitch && shutter) {
          shutter.classList.toggle("dir-ltr", !toArabic);
          shutter.style.visibility = "visible";
          shutter.style.transform = toArabic ? "translateX(100%)" : "translateX(-100%)";
          if (shutterBar) shutterBar.style.width = "12%";
          if (shutterWord) shutterWord.textContent = toArabic ? "العربية" : "ENGLISH";
          const glyphs = toArabic ? "أبتثجحخدذرزسشصضطظعغفقكلمنهوي" : "ABCDEFGHIJKLMNOPQRSTUVWXYZ01";
          if (shutterScramble) {
            let step = 0;
            scrambleTimer = window.setInterval(() => {
              step++;
              shutterScramble.textContent = Array.from({ length: 14 }, () =>
                glyphs[Math.floor(Math.random() * glyphs.length)]
              ).join("");
              if (shutterBar) shutterBar.style.width = `${Math.min(100, step * 11)}%`;
              if (step > 8) {
                shutterScramble.textContent = toArabic ? "AR // CAIRO" : "EN // ARCHIVO";
              }
            }, 34);
          }
          const enterAnim = shutter.animate(
            [
              { transform: toArabic ? "translateX(100%)" : "translateX(-100%)" },
              { transform: "translateX(0%)" },
            ],
            { duration: 360, easing: "cubic-bezier(0.76, 0, 0.24, 1)", fill: "forwards" }
          );
          await Promise.all([fetchPromise, enterAnim.finished]);
          shutter.style.transform = "translateX(0%)";
          enterAnim.cancel();
        } else if (curtain) {
          const seg = target.pathname.replace(/^\/ar/, "").replace(/\//g, "") || "home";
          const routeLabels = {
            home: toArabic ? "الرئيسية" : "HOME",
            projects: toArabic ? "الأنظمة" : "SYSTEMS",
            experience: toArabic ? "الخبرات" : "EXPERIENCE",
            blog: toArabic ? "المدونة" : "BLOG",
            toolbox: toArabic ? "الأدوات" : "TOOLBOX",
            contact: toArabic ? "تواصل" : "CONTACT",
          };
          if (curtainLbl) curtainLbl.textContent = routeLabels[seg] || seg.toUpperCase();
          if (curtainSub) curtainSub.textContent = `$ cd ${target.pathname}`;
          curtain.style.visibility = "visible";
          const enterAnim = curtain.animate(
            [{ transform: "translateY(100%)" }, { transform: "translateY(0%)" }],
            { duration: 360, easing: "cubic-bezier(0.76, 0, 0.24, 1)", fill: "forwards" }
          );
          await Promise.all([fetchPromise, enterAnim.finished]);
          curtain.style.transform = "translateY(0%)";
          enterAnim.cancel();
        }
      }

      const htmlStr = await fetchPromise;
      const doc = new DOMParser().parseFromString(htmlStr, "text/html");

      flushCleanups();
      closeModal();
      document.getElementById("cmd-modal")?.classList.remove("is-open");

      document.documentElement.lang = doc.documentElement.lang || "en";
      document.documentElement.dir = doc.documentElement.dir || "ltr";
      document.title = doc.title;

      const curHeader = document.getElementById("site-header");
      const nextHeader = doc.getElementById("site-header");
      const curMain = document.getElementById("site-main");
      const nextMain = doc.getElementById("site-main");
      const curFooter = document.getElementById("site-footer");
      const nextFooter = doc.getElementById("site-footer");

      if (curHeader && nextHeader) curHeader.replaceWith(nextHeader);
      if (curMain && nextMain) curMain.replaceWith(nextMain);
      if (curFooter && nextFooter) curFooter.replaceWith(nextFooter);

      history.pushState(null, "", target.pathname + target.search + target.hash);

      if (isLangSwitch && currentSectionId) {
        const matchSec = document.getElementById(currentSectionId);
        if (matchSec) {
          const offset = window.innerWidth <= 560 ? 92 : 118;
          const y = Math.max(0, matchSec.getBoundingClientRect().top + window.scrollY - offset);
          window.scrollTo({ top: y, behavior: "instant" });
        }
      } else if (target.hash && !target.hash.startsWith("#post=")) {
        const hashEl = document.getElementById(target.hash.slice(1));
        if (hashEl) {
          const offset = window.innerWidth <= 560 ? 92 : 118;
          const y = Math.max(0, hashEl.getBoundingClientRect().top + window.scrollY - offset);
          window.scrollTo({ top: y, behavior: "instant" });
        }
      } else {
        window.scrollTo(0, 0);
      }

      initPageWidgets();

      if (isLangSwitch) {
        document.body.classList.add("lang-settling");
        window.setTimeout(() => document.body.classList.remove("lang-settling"), 520);
      }

      if (!reducedMotion()) {
        if (isLangSwitch && shutter) {
          if (scrambleTimer) window.clearInterval(scrambleTimer);
          const exitAnim = shutter.animate(
            [
              { transform: "translateX(0%)" },
              { transform: toArabic ? "translateX(-100%)" : "translateX(100%)" },
            ],
            { duration: 400, easing: "cubic-bezier(0.76, 0, 0.24, 1)", fill: "forwards" }
          );
          await exitAnim.finished;
          shutter.style.visibility = "hidden";
          shutter.style.transform = "translateX(100%)";
          exitAnim.cancel();
        } else if (curtain) {
          const exitAnim = curtain.animate(
            [{ transform: "translateY(0%)" }, { transform: "translateY(-100%)" }],
            { duration: 420, easing: "cubic-bezier(0.76, 0, 0.24, 1)", fill: "forwards" }
          );
          await exitAnim.finished;
          curtain.style.visibility = "hidden";
          curtain.style.transform = "translateY(100%)";
          exitAnim.cancel();
        }
      }
    } catch {
      window.location.href = targetUrl;
    } finally {
      isTransitioning = false;
    }
  }

  function navigateTo(url, isLangSwitch) {
    animateRouteSwap(url, isLangSwitch);
  }

  function initSpaLinks() {
    document.querySelectorAll("[data-cmd-open]").forEach((btn) => {
      const h = () => window.openCommandPalette?.();
      btn.addEventListener("click", h);
      registerCleanup(() => btn.removeEventListener("click", h));
    });

    document.querySelectorAll("a[href^='#']").forEach((a) => {
      const href = a.getAttribute("href");
      if (!href || href === "#" || href.startsWith("#post=")) return;
      const h = (e) => {
        const targetId = href.slice(1);
        const targetEl = document.getElementById(targetId);
        if (!targetEl) return;
        e.preventDefault();
        if (a.classList.contains("room-pill")) {
          document.querySelectorAll(".room-pill").forEach((p) => p.classList.remove("is-active"));
          a.classList.add("is-active");
        }
        const offset = window.innerWidth <= 560 ? 92 : 118;
        const y = Math.max(0, targetEl.getBoundingClientRect().top + window.scrollY - offset);
        window.scrollTo({ top: y, behavior: reducedMotion() ? "auto" : "smooth" });
        history.replaceState(null, "", href);
        if (targetEl.classList.contains("case-card")) {
          targetEl.classList.remove("is-flashed");
          void targetEl.offsetWidth;
          targetEl.classList.add("is-flashed");
        }
      };
      a.addEventListener("click", h);
      registerCleanup(() => a.removeEventListener("click", h));
    });

    document.querySelectorAll("#site-header a, #site-main a[href^='/'], #site-footer a[href^='/']").forEach((a) => {
      const href = a.getAttribute("href");
      if (!href || !href.startsWith("/") || a.target === "_blank") return;
      const isLang = a.hasAttribute("data-lang-switch");
      const h = (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        const u = new URL(a.href, window.location.origin);
        if (u.pathname === window.location.pathname && u.hash) return;
        e.preventDefault();
        const nextUrl = isLang && window.location.hash ? `${u.pathname}${window.location.hash}` : a.href;
        navigateTo(nextUrl, isLang);
      };
      a.addEventListener("click", h);
      registerCleanup(() => a.removeEventListener("click", h));
    });
  }

  /* 14. Persistent Ambient Particle & Filament Canvas */
  let ambientStarted = false;
  function initAmbientCanvas() {
    if (ambientStarted || reducedMotion()) return;
    const canvas = document.getElementById("ambient-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ambientStarted = true;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    let mouse = { x: -999, y: -999 };
    let scrollBoost = 0;
    let lastScrollY = window.scrollY;

    const palette = ["rgba(255,107,44,0.38)", "rgba(92,200,255,0.28)", "rgba(236,235,228,0.2)"];
    const dots = Array.from({ length: 18 }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r: 1.2 + (i % 3) * 0.5,
      c: palette[i % palette.length],
    }));

    window.addEventListener("resize", () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });
    window.addEventListener("pointermove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    }, { passive: true });
    window.addEventListener("scroll", () => {
      const dy = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      scrollBoost = Math.max(-3.5, Math.min(3.5, dy * 0.06));
    }, { passive: true });

    const tick = () => {
      if (!document.hidden) {
        ctx.clearRect(0, 0, w, h);
        scrollBoost *= 0.9;
        for (let i = 0; i < dots.length; i++) {
          const d = dots[i];
          d.x += d.vx;
          d.y += d.vy - scrollBoost * 0.45;
          if (d.x < 0) d.x = w;
          if (d.x > w) d.x = 0;
          if (d.y < 0) d.y = h;
          if (d.y > h) d.y = 0;

          const md = Math.hypot(d.x - mouse.x, d.y - mouse.y);
          if (md < 145) {
            ctx.beginPath();
            ctx.moveTo(d.x, d.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(255, 107, 44, ${(1 - md / 145) * 0.22})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
          ctx.beginPath();
          ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
          ctx.fillStyle = d.c;
          ctx.fill();
        }
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* 15. Proximity Radial Glow Cards + Magnetic Buttons + Cipher Hover */
  function initProximityGlowAndMagnetic() {
    if (reducedMotion()) return;
    const cards = Array.from(document.querySelectorAll("#site-main .glow-card"));
    const onMove = (e) => {
      cards.forEach((c) => {
        const r = c.getBoundingClientRect();
        c.style.setProperty("--gx", `${e.clientX - r.left}px`);
        c.style.setProperty("--gy", `${e.clientY - r.top}px`);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    registerCleanup(() => window.removeEventListener("pointermove", onMove));

    document.querySelectorAll(".btn-primary, .btn-secondary, [data-lang-switch]").forEach((btn) => {
      const onBtnMove = (e) => {
        const r = btn.getBoundingClientRect();
        const dx = ((e.clientX - r.left) / r.width - 0.5) * 8;
        const dy = ((e.clientY - r.top) / r.height - 0.5) * 6;
        btn.style.setProperty("--mag-x", `${dx.toFixed(1)}px`);
        btn.style.setProperty("--mag-y", `${dy.toFixed(1)}px`);
      };
      const onBtnLeave = () => {
        btn.style.setProperty("--mag-x", "0px");
        btn.style.setProperty("--mag-y", "0px");
      };
      btn.addEventListener("pointermove", onBtnMove);
      btn.addEventListener("pointerleave", onBtnLeave);
      registerCleanup(() => {
        btn.removeEventListener("pointermove", onBtnMove);
        btn.removeEventListener("pointerleave", onBtnLeave);
      });
    });
  }

  function initCipherText() {
    if (reducedMotion()) return;
    const isAr = getLang() === "ar";
    const pool = isAr ? "ابتثجحخدذرزسشصضطظعغفقكلمنهوي" : "ABCDEFGHIJKLMNOPQRSTUVWXYZ01/#";
    document.querySelectorAll("[data-cipher]").forEach((el) => {
      const orig = el.textContent;
      let timer = 0;
      const onEnter = () => {
        if (timer) window.clearInterval(timer);
        let frame = 0;
        timer = window.setInterval(() => {
          frame++;
          el.textContent = orig
            .split("")
            .map((ch, idx) => (ch === " " || idx < frame ? ch : pool[Math.floor(Math.random() * pool.length)]))
            .join("");
          if (frame >= orig.length) {
            window.clearInterval(timer);
            el.textContent = orig;
          }
        }, 20);
      };
      el.addEventListener("pointerenter", onEnter);
      registerCleanup(() => {
        if (timer) window.clearInterval(timer);
        el.textContent = orig;
        el.removeEventListener("pointerenter", onEnter);
      });
    });
  }

  /* 16. Interactive Rooms CLI Shell & Live WhatsApp Order Simulator */
  function initRoomShell() {
    const form = document.querySelector("[data-room-shell]");
    const input = document.querySelector("[data-room-input]");
    const feedback = document.querySelector("[data-room-feedback]");
    if (!form || !input) return;

    const map = {
      servixa: "room-servixa",
      erp: "room-servixa",
      lifeos: "room-lifeos",
      awscu: "room-awscu",
      "aws-cu": "room-awscu",
      hermes: "room-hermes",
    };

    const flashRoom = (id) => {
      const card = document.getElementById(id);
      if (!card) return;
      card.scrollIntoView({ behavior: "smooth", block: "center" });
      card.classList.remove("is-flashed");
      void card.offsetWidth;
      card.classList.add("is-flashed");
    };

    const onSubmit = (e) => {
      e.preventDefault();
      const raw = input.value.trim().toLowerCase();
      if (!raw) return;
      if (raw === "help" || raw === "?") {
        if (feedback) feedback.textContent = "cmds: open servixa | flip all | audit | blog | toolbox";
        return;
      }
      if (raw === "flip all" || raw === "flip") {
        document.querySelectorAll("[data-flip-card]").forEach((b) => b.click());
        if (feedback) feedback.textContent = "flipped 4 blueprints";
        return;
      }
      const clean = raw.replace(/^open\s+/, "");
      if (map[clean]) {
        flashRoom(map[clean]);
        if (feedback) feedback.textContent = `focused #${map[clean]}`;
        return;
      }
      if (["audit", "services-business", "services-shops", "process", "faq"].includes(clean)) {
        document.getElementById(clean)?.scrollIntoView({ behavior: "smooth" });
        if (feedback) feedback.textContent = `scrolled -> #${clean}`;
        return;
      }
      const prefix = getLang() === "ar" ? "/ar" : "";
      if (["projects", "experience", "blog", "toolbox", "contact"].includes(clean)) {
        navigateTo(`${prefix}/${clean}/`, false);
        return;
      }
      if (feedback) feedback.textContent = `unknown cmd '${raw}' (try 'help')`;
    };

    form.addEventListener("submit", onSubmit);
    registerCleanup(() => form.removeEventListener("submit", onSubmit));
  }

  function initWhatsAppSimulator() {
    const btn = document.querySelector("[data-sim-wa]");
    const bot = document.querySelector("[data-wa-bot]");
    const steps = Array.from(document.querySelectorAll("[data-wa-step]"));
    if (!btn || !bot || !steps.length) return;

    const isAr = getLang() === "ar";
    let timer = 0;
    const origBot = bot.innerHTML;

    const run = () => {
      if (timer) window.clearTimeout(timer);
      steps.forEach((s) => s.classList.remove("is-done", "is-active"));
      steps[0].classList.add("is-active");
      bot.innerHTML = `<span class="label">${isAr ? "جاري فحص المخزون وتسعير الطلب..." : "Validating message & checking stock..."}</span>`;
      timer = window.setTimeout(() => {
        steps[0].classList.replace("is-active", "is-done");
        steps[1].classList.add("is-active");
        bot.innerHTML = `<span class="label signal">${isAr ? "تم التحقق من الكمية في المخزن..." : "Stock confirmed, booking invoice..."}</span>`;
        timer = window.setTimeout(() => {
          steps[1].classList.replace("is-active", "is-done");
          steps[2].classList.add("is-done");
          bot.innerHTML = origBot;
          bot.style.transform = "scale(1.02)";
          window.setTimeout(() => {
            bot.style.transform = "";
          }, 260);
        }, 650);
      }, 650);
    };

    btn.addEventListener("click", run);
    registerCleanup(() => {
      if (timer) window.clearTimeout(timer);
      btn.removeEventListener("click", run);
    });
  }

  function initPageWidgets() {
    initClockAndNav();
    initScrollReveals();
    initScrollRail();
    initHeroWorkbench();
    initCaseWidgets();
    initFaq();
    initAuditForms();
    initConstellation();
    initDraggableStickers();
    initModalsAndArchives();
    initProximityGlowAndMagnetic();
    initCipherText();
    initRoomShell();
    initWhatsAppSimulator();
    initSpaLinks();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initCursorSpotlight();
    initAmbientCanvas();
    bindPersistentOverlays();
    initPageWidgets();
  });

  window.addEventListener("popstate", () => {
    animateRouteSwap(window.location.href, false);
  });
})();
