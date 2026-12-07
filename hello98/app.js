/* ==========================================================================
   SAI Ring — Apple-Caliber Scroll Choreography, Photorealistic 3-Point Optical
   Sensing, Retina Figma App Showcase & Minimal Couple Configurator (/detail/app.js)
   ========================================================================== */
(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function clamp01(v) {
    return Math.max(0, Math.min(1, v));
  }

  /* ------------------------------------------------------------------------
     0. Guarantee All Horizontal Sliders Start Cleanly at scrollLeft = 0
     ------------------------------------------------------------------------ */
  const allTracks = document.querySelectorAll(".h-scroll-track");
  allTracks.forEach((tr) => {
    tr.scrollLeft = 0;
  });
  window.addEventListener("pageshow", () => {
    allTracks.forEach((tr) => {
      tr.scrollLeft = 0;
    });
  });

  /* ------------------------------------------------------------------------
     1. Staggered Reveal Observer + Instant Hash-Jump Reveal
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll(".reveal-up");
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
    );
    revealEls.forEach((el) => {
      if (!el.classList.contains("is-visible")) revealObs.observe(el);
    });

    const revealInHashTarget = () => {
      if (!window.location.hash) return;
      try {
        const target = document.querySelector(window.location.hash);
        if (target) {
          document.querySelectorAll(".reveal-up").forEach((el) => el.classList.add("is-visible"));
        }
      } catch (_) {}
    };
    window.addEventListener("hashchange", revealInHashTarget);
    setTimeout(revealInHashTarget, 50);
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer Toggle
     ------------------------------------------------------------------------ */
  const mobileMenuToggle = document.getElementById("mobileMenuToggle");
  const mobileNavDrawer = document.getElementById("mobileNavDrawer");
  const mobileIconOpen = document.getElementById("mobileMenuIconOpen");
  const mobileIconClose = document.getElementById("mobileMenuIconClose");

  function setMobileDrawer(open) {
    if (!mobileMenuToggle || !mobileNavDrawer) return;
    mobileNavDrawer.classList.toggle("is-open", open);
    mobileMenuToggle.setAttribute("aria-expanded", String(open));
    mobileMenuToggle.setAttribute("aria-label", open ? "섹션 메뉴 닫기" : "섹션 메뉴 열기");
    if (mobileIconOpen) mobileIconOpen.style.display = open ? "none" : "block";
    if (mobileIconClose) mobileIconClose.style.display = open ? "block" : "none";
  }

  if (mobileMenuToggle && mobileNavDrawer) {
    mobileMenuToggle.addEventListener("click", () => {
      setMobileDrawer(!mobileNavDrawer.classList.contains("is-open"));
    });

    document.querySelectorAll("[data-mobile-link]").forEach((link) => {
      link.addEventListener("click", () => setMobileDrawer(false));
    });

    document.addEventListener("click", (e) => {
      if (
        mobileNavDrawer.classList.contains("is-open") &&
        !mobileNavDrawer.contains(e.target) &&
        !mobileMenuToggle.contains(e.target)
      ) {
        setMobileDrawer(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Hero Ambient Water Shimmer Canvas
     ------------------------------------------------------------------------ */
  const shimmerCanvas = document.getElementById("heroShimmerCanvas");
  const ambientBtn = document.getElementById("heroAmbientToggle");
  const ambientIcon = document.getElementById("heroAmbientIcon");
  let ambientPlaying = !prefersReducedMotion;
  let heroInView = true;

  if (shimmerCanvas) {
    const ctx = shimmerCanvas.getContext("2d");
    const glints = Array.from({ length: 22 }, (_, i) => ({
      x: ((i * 37) % 100) / 100,
      y: 0.18 + ((i * 53) % 50) / 100,
      r: 1.4 + (i % 4) * 1.1,
      phase: (i * 0.7) % (Math.PI * 2),
      speed: 0.5 + (i % 5) * 0.18
    }));

    function resizeShimmer() {
      shimmerCanvas.width = Math.min(window.innerWidth || 390, 1440);
      shimmerCanvas.height = Math.min(window.innerHeight || 844, 900);
    }
    resizeShimmer();
    window.addEventListener("resize", resizeShimmer, { passive: true });

    function drawShimmer(now) {
      if (ambientPlaying && heroInView && ctx) {
        const t = now * 0.001;
        const w = shimmerCanvas.width;
        const h = shimmerCanvas.height;
        ctx.clearRect(0, 0, w, h);

        for (let i = 0; i < glints.length; i++) {
          const g = glints[i];
          const alpha = Math.max(0, Math.sin(t * g.speed + g.phase)) * 0.32;
          if (alpha <= 0.02) continue;
          const gx = (g.x + Math.sin(t * 0.24 + g.phase) * 0.014) * w;
          const gy = g.y * h;
          const rad = g.r * (0.8 + alpha);
          const grad = ctx.createRadialGradient(gx, gy, 0, gx, gy, rad * 5);
          grad.addColorStop(0, `rgba(255, 234, 196, ${alpha})`);
          grad.addColorStop(1, "rgba(255, 234, 196, 0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(gx, gy, rad * 5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      requestAnimationFrame(drawShimmer);
    }
    requestAnimationFrame(drawShimmer);

    if (ambientBtn && ambientIcon) {
      const renderBtnIcon = () => {
        ambientBtn.setAttribute("aria-pressed", String(!ambientPlaying));
        ambientBtn.setAttribute("aria-label", ambientPlaying ? "배경 윤슬 모션 일시 정지" : "배경 윤슬 모션 재생");
        ambientIcon.innerHTML = ambientPlaying
          ? '<rect x="3" y="2.5" width="3.5" height="11" rx="1"></rect><rect x="9.5" y="2.5" width="3.5" height="11" rx="1"></rect>'
          : '<path d="M4.2 2.6c0-.7.76-1.13 1.36-.77l8.1 4.9c.58.35.58 1.19 0 1.54l-8.1 4.9c-.6.36-1.36-.07-1.36-.77V2.6z"></path>';
      };
      renderBtnIcon();
      ambientBtn.addEventListener("click", () => {
        ambientPlaying = !ambientPlaying;
        renderBtnIcon();
      });
    }
  }

  /* ------------------------------------------------------------------------
     4. Unified Scroll Choreography:
        - Hero Recess Scale & Radius
        - Sticky LocalNav Light/Dark Theme Switcher across ALL Dark Sections!
        - Brisk Screenless Scroll-Dissolve (#silenceStage)
        - Mobile Floating Quick CTA Bar Visibility
     ------------------------------------------------------------------------ */
  const welcomeFrame = document.getElementById("welcomeFrame");
  const localnav = document.getElementById("localnav");
  const darkSections = Array.from(document.querySelectorAll('[data-theme-section="dark"]'));
  const navLinks = Array.from(document.querySelectorAll("[data-nav-sec]"));
  const silencePinTrack = document.getElementById("silencePinTrack");
  const silenceStage = document.getElementById("silenceStage");
  const buySection = document.getElementById("buy");
  const highlightsSection = document.getElementById("highlights");
  const mobileFloatingCta = document.getElementById("mobileFloatingCta");

  let scrollTicking = false;
  function updateScrollChoreography() {
    scrollTicking = false;
    const vh = window.innerHeight || 1;
    const scrollY = window.scrollY || window.pageYOffset;

    if (welcomeFrame && !prefersReducedMotion) {
      const p = clamp01(scrollY / (vh * 0.72));
      heroInView = scrollY < vh * 1.1;
      welcomeFrame.style.setProperty("--hero-scale", (1 - p * 0.045).toFixed(4));
      welcomeFrame.style.setProperty("--hero-radius", `${Math.round(p * 28)}px`);
      welcomeFrame.style.setProperty("--hero-img-zoom", (1.04 - p * 0.04).toFixed(4));
    }

    // Automatically switch LocalNav into dark glass over #closer-look, #sensing, and #chargingIntro!
    if (localnav) {
      const overDark = darkSections.some((sec) => {
        const r = sec.getBoundingClientRect();
        return r.top <= 54 && r.bottom >= 50;
      });
      localnav.classList.toggle("is-dark", overDark);
    }

    let activeId = "";
    for (let i = 0; i < navLinks.length; i++) {
      const secId = navLinks[i].getAttribute("data-nav-sec");
      const secEl = document.getElementById(secId);
      if (!secEl) continue;
      const r = secEl.getBoundingClientRect();
      if (r.top <= vh * 0.38 && r.bottom >= 120) {
        activeId = secId;
      }
    }
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("data-nav-sec") === activeId);
    });

    // Brisk, responsive Screenless Calm scroll-dissolve (uses track rect so sticky stage dissolves smoothly!)
    if (silenceStage && !prefersReducedMotion) {
      const refRect = (silencePinTrack || silenceStage).getBoundingClientRect();
      const isMobileLayout = window.innerWidth <= 859;
      const startTop = isMobileLayout ? vh * 0.50 : vh * 0.42;
      const span = isMobileLayout ? vh * 0.28 : vh * 0.36;
      const rawP = clamp01((startTop - refRect.top) / Math.max(1, span));
      const smoothP = rawP * rawP * (3 - 2 * rawP);
      silenceStage.style.setProperty("--silence-p", smoothP.toFixed(3));
    }

    if (mobileFloatingCta && highlightsSection && buySection) {
      const hlRect = highlightsSection.getBoundingClientRect();
      const buyRect = buySection.getBoundingClientRect();
      const pastHighlights = hlRect.bottom < vh * 0.65;
      const beforeBuy = buyRect.top > vh * 0.55 || buyRect.bottom < 80;
      mobileFloatingCta.classList.toggle("is-visible", pastHighlights && beforeBuy);
    }
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(updateScrollChoreography);
      }
    },
    { passive: true }
  );
  window.addEventListener("resize", updateScrollChoreography, { passive: true });
  updateScrollChoreography();

  /* ------------------------------------------------------------------------
     5. Highlights Gallery + Left-Aligned Snap & AAP Controller
     ------------------------------------------------------------------------ */
  const highlightsTrack = document.getElementById("highlightsTrack");
  const mediaCards = Array.from(document.querySelectorAll(".media-card"));
  const aapController = document.getElementById("aapController");
  const aapDots = Array.from(document.querySelectorAll("[data-aap-dot]"));
  const aapPlayPauseBtn = document.getElementById("aapPlayPauseBtn");
  const aapIconPause = document.getElementById("aapIconPause");
  const aapIconPlay = document.getElementById("aapIconPlay");

  let hlIndex = 0;
  let hlPlaying = !prefersReducedMotion;
  let hlInView = false;
  let hlSlideStart = performance.now();
  const HL_DURATION_MS = 5400;
  let programmaticHlScroll = false;

  function setHighlightActive(idx, scrollIntoTrack = false) {
    if (!mediaCards.length) return;
    hlIndex = (idx + mediaCards.length) % mediaCards.length;
    hlSlideStart = performance.now();

    mediaCards.forEach((card, i) => {
      card.classList.toggle("is-active", i === hlIndex);
    });

    aapDots.forEach((dot, i) => {
      const active = i === hlIndex;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-selected", String(active));
      const fill = dot.querySelector(".aap-dot-progress");
      if (fill) fill.style.setProperty("--progress", i < hlIndex ? "1" : "0");
    });

    if (scrollIntoTrack && highlightsTrack && mediaCards[hlIndex]) {
      programmaticHlScroll = true;
      const padLeft = parseFloat(window.getComputedStyle(highlightsTrack).paddingLeft) || 0;
      const targetLeft = hlIndex === 0 ? 0 : Math.max(0, mediaCards[hlIndex].offsetLeft - padLeft);
      highlightsTrack.scrollTo({ left: targetLeft, behavior: "smooth" });
      setTimeout(() => {
        programmaticHlScroll = false;
      }, 650);
    }
  }

  function syncAapPlayIcons() {
    if (!aapIconPause || !aapIconPlay || !aapPlayPauseBtn) return;
    aapIconPause.style.display = hlPlaying ? "block" : "none";
    aapIconPlay.style.display = hlPlaying ? "none" : "block";
    aapPlayPauseBtn.setAttribute(
      "aria-label",
      hlPlaying ? "슬라이드 자동 재생 일시 정지" : "슬라이드 자동 재생 시작"
    );
  }
  syncAapPlayIcons();

  if (aapPlayPauseBtn) {
    aapPlayPauseBtn.addEventListener("click", () => {
      hlPlaying = !hlPlaying;
      hlSlideStart = performance.now();
      syncAapPlayIcons();
    });
  }

  aapDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const idx = Number(dot.getAttribute("data-aap-dot")) || 0;
      setHighlightActive(idx, true);
    });
  });

  if (highlightsTrack) {
    let hlScrollTimer = 0;
    highlightsTrack.addEventListener(
      "scroll",
      () => {
        if (programmaticHlScroll) return;
        clearTimeout(hlScrollTimer);
        hlScrollTimer = setTimeout(() => {
          const padLeft = parseFloat(window.getComputedStyle(highlightsTrack).paddingLeft) || 0;
          const anchor = highlightsTrack.scrollLeft + padLeft;
          let closest = 0;
          let bestDist = Infinity;
          mediaCards.forEach((card, i) => {
            const dist = Math.abs(card.offsetLeft - anchor);
            if (dist < bestDist) {
              bestDist = dist;
              closest = i;
            }
          });
          if (closest !== hlIndex) setHighlightActive(closest, false);
        }, 90);
      },
      { passive: true }
    );
  }

  if (highlightsSection && aapController && "IntersectionObserver" in window) {
    const hlObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          hlInView = entry.isIntersecting;
          aapController.classList.toggle("is-visible", hlInView);
          if (hlInView) hlSlideStart = performance.now();
        });
      },
      { threshold: 0.2 }
    );
    hlObs.observe(highlightsSection);
  }

  function tickHighlights(now) {
    if (hlPlaying && hlInView && aapDots[hlIndex]) {
      const prog = clamp01((now - hlSlideStart) / HL_DURATION_MS);
      const fill = aapDots[hlIndex].querySelector(".aap-dot-progress");
      if (fill) fill.style.setProperty("--progress", prog.toFixed(3));
      if (prog >= 1) setHighlightActive(hlIndex + 1, true);
    }
    requestAnimationFrame(tickHighlights);
  }
  requestAnimationFrame(tickHighlights);

  /* ------------------------------------------------------------------------
     6. Horizontal Gallery Paddle Navigation
     ------------------------------------------------------------------------ */
  document.querySelectorAll("[data-paddle-target]").forEach((btn) => {
    const targetId = btn.getAttribute("data-paddle-target");
    const dir = Number(btn.getAttribute("data-paddle-dir")) || 1;
    const track = document.getElementById(targetId);
    if (!track) return;

    const updateDisabled = () => {
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth - 4);
      if (dir < 0) btn.disabled = track.scrollLeft <= 4;
      else btn.disabled = track.scrollLeft >= maxScroll;
    };
    track.addEventListener("scroll", updateDisabled, { passive: true });
    window.addEventListener("resize", updateDisabled, { passive: true });
    setTimeout(updateDisabled, 120);

    btn.addEventListener("click", () => {
      const firstCard = track.firstElementChild;
      const step = firstCard ? firstCard.getBoundingClientRect().width + 20 : Math.round(track.clientWidth * 0.75);
      track.scrollBy({ left: dir * step, behavior: "smooth" });
    });
  });

  /* ------------------------------------------------------------------------
     7. Photorealistic 3-Point Inner Optical Stage (#sensing)
        - Crossfades sensor-arch-green-hd.jpg (HR / HRV / Sleep)
          and sensor-arch-spo2-hd.jpg (SpO2 Green + Red)
        - Renders sleek minimal hairline arterial waveform synchronized with bloom
     ------------------------------------------------------------------------ */
  const SENSOR_MODES = {
    hr: {
      dualRed: false,
      label: "중앙·양옆 3점 초록색 측정광",
      value: "64 BPM",
      driftSpeed: 0.14,
      modeType: "arterial",
      desc: "모든 심박 측정은 중앙과 양옆 타원형 렌즈 세 곳의 초록색 파장으로 읽어 안정 시 맥박부터 설레는 변화까지 포착합니다."
    },
    hrv: {
      dualRed: false,
      label: "3점 초록색 측정광 · 자율신경 회복도",
      value: "58 ms",
      driftSpeed: 0.11,
      modeType: "hrv",
      desc: "미세한 박동 간격(HRV) 역시 초록색 광학 채널로 추적해 아침 몸 상태와 하루의 회복 흐름을 살핍니다."
    },
    sleep: {
      dualRed: false,
      label: "3점 초록색 측정광 · 야간 수면 단계",
      value: "7시간 24분",
      driftSpeed: 0.08,
      modeType: "sleep",
      desc: "잠든 밤 반지가 손가락 위에서 조금 돌아가도 중앙과 양옆 초록색 광원이 끊김 없이 깊은 잠과 얕은 잠을 기록합니다."
    },
    spo2: {
      dualRed: true,
      label: "초록색 주 측정광 + 적색 보조 파장",
      value: "98%",
      driftSpeed: 0.12,
      modeType: "spo2",
      desc: "주 측정용 초록색 파장에 혈중산소 보정용 적색 파장을 더해 밤사이 호흡 안정성을 정밀하게 확인합니다."
    }
  };

  let currentSensorMode = "hr";
  const sensingSection = document.getElementById("sensing");
  const sensorImgGreen = document.getElementById("sensorImgGreen");
  const sensorImgSpo2 = document.getElementById("sensorImgSpo2");
  const sensorPulseBloom = document.getElementById("sensorPulseBloom");
  const opticalWaveCanvas = document.getElementById("opticalWaveCanvas");
  const sensorMetricLabel = document.getElementById("sensorMetricLabel");
  const sensorMetricValue = document.getElementById("sensorMetricValue");
  const sensorMetricDesc = document.getElementById("sensorMetricDesc");
  const sensorTabs = document.querySelectorAll("[data-sensor-mode]");
  let sensingInView = true;

  function applySensorMode(key) {
    const data = SENSOR_MODES[key];
    if (!data) return;
    currentSensorMode = key;

    sensorTabs.forEach((t) => {
      const active = t.getAttribute("data-sensor-mode") === key;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });

    if (sensorImgGreen) sensorImgGreen.classList.toggle("is-active", !data.dualRed);
    if (sensorImgSpo2) sensorImgSpo2.classList.toggle("is-active", data.dualRed);
    if (sensorPulseBloom) sensorPulseBloom.classList.toggle("is-spo2", data.dualRed);

    if (sensorMetricLabel) {
      sensorMetricLabel.textContent = data.label;
      sensorMetricLabel.style.color = data.dualRed ? "#f59e96" : "#3ee075";
    }
    if (sensorMetricValue) sensorMetricValue.textContent = data.value;
    if (sensorMetricDesc) sensorMetricDesc.textContent = data.desc;
  }

  sensorTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      applySensorMode(tab.getAttribute("data-sensor-mode"));
    });
  });

  if (sensingSection && "IntersectionObserver" in window) {
    const sObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          sensingInView = e.isIntersecting;
        });
      },
      { rootMargin: "200px" }
    );
    sObs.observe(sensingSection);
  }

  function arterialPulse(phase) {
    const p = ((phase % 1) + 1) % 1;
    const sys = Math.exp(-Math.pow((p - 0.18) / 0.055, 2));
    const dic = 0.34 * Math.exp(-Math.pow((p - 0.35) / 0.068, 2));
    const dip = -0.10 * Math.exp(-Math.pow((p - 0.09) / 0.04, 2));
    return sys + dic + dip;
  }

  if (opticalWaveCanvas) {
    const wCtx = opticalWaveCanvas.getContext("2d");

    function resizeWaveCanvas() {
      const rect = opticalWaveCanvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.round(rect.width * dpr);
      const h = Math.round(rect.height * dpr);
      if (opticalWaveCanvas.width !== w || opticalWaveCanvas.height !== h) {
        opticalWaveCanvas.width = w;
        opticalWaveCanvas.height = h;
      }
    }
    window.addEventListener("resize", resizeWaveCanvas, { passive: true });
    resizeWaveCanvas();

    function renderOpticalWave(now) {
      if (sensingInView && wCtx) {
        resizeWaveCanvas();
        const W = opticalWaveCanvas.width;
        const H = opticalWaveCanvas.height;
        const dpr = W / Math.max(1, opticalWaveCanvas.clientWidth || 320);
        const t = now * 0.001;
        const cfg = SENSOR_MODES[currentSensorMode] || SENSOR_MODES.hr;

        // Calm, unhurried breathing optical bloom (~3.2s cycle)
        const breathBeat = 0.5 + 0.5 * Math.sin(t * 1.95);
        if (sensorPulseBloom && !prefersReducedMotion) {
          sensorPulseBloom.style.setProperty("--pulse-bloom", (0.28 + breathBeat * 0.34).toFixed(3));
        }

        wCtx.clearRect(0, 0, W, H);

        const padX = 12 * dpr;
        const midY = H * 0.64;
        const amp = H * 0.32;
        const drift = prefersReducedMotion ? 0 : t * cfg.driftSpeed;

        // Subtle baseline hairline
        wCtx.strokeStyle = "rgba(255, 255, 255, 0.07)";
        wCtx.lineWidth = 1 * dpr;
        wCtx.beginPath();
        wCtx.moveTo(padX, midY);
        wCtx.lineTo(W - padX, midY);
        wCtx.stroke();

        if (cfg.dualRed) {
          wCtx.save();
          wCtx.beginPath();
          for (let x = padX; x <= W - padX; x += 2 * dpr) {
            const u = (x - padX) / Math.max(1, W - padX * 2);
            const fade = Math.pow(Math.sin(u * Math.PI), 1.3);
            const y = midY + 2.5 * dpr - arterialPulse(u * 3.0 - drift + 0.05) * amp * 0.58 * fade;
            if (x === padX) wCtx.moveTo(x, y);
            else wCtx.lineTo(x, y);
          }
          wCtx.strokeStyle = "rgba(240, 68, 56, 0.62)";
          wCtx.lineWidth = 1.35 * dpr;
          wCtx.stroke();
          wCtx.restore();
        }

        wCtx.save();
        wCtx.beginPath();
        for (let x = padX; x <= W - padX; x += 2 * dpr) {
          const u = (x - padX) / Math.max(1, W - padX * 2);
          const fade = Math.pow(Math.sin(u * Math.PI), 1.3);
          let val = 0;
          if (cfg.modeType === "sleep") {
            val = 0.42 * Math.sin((u * 2.0 - drift) * Math.PI * 2) + 0.22 * arterialPulse(u * 3.4 - drift * 1.4);
          } else if (cfg.modeType === "hrv") {
            const mod = 1 + 0.14 * Math.sin(u * Math.PI * 2);
            val = arterialPulse(u * 2.8 * mod - drift);
          } else {
            val = arterialPulse(u * 3.0 - drift);
          }
          const y = midY - val * amp * fade;
          if (x === padX) wCtx.moveTo(x, y);
          else wCtx.lineTo(x, y);
        }
        wCtx.strokeStyle = "rgba(62, 224, 117, 0.86)";
        wCtx.shadowColor = "rgba(62, 224, 117, 0.42)";
        wCtx.shadowBlur = 6 * dpr;
        wCtx.lineWidth = 1.6 * dpr;
        wCtx.lineCap = "round";
        wCtx.stroke();
        wCtx.restore();
      }
      requestAnimationFrame(renderOpticalWave);
    }
    renderOpticalWave(performance.now());
  }

  /* ------------------------------------------------------------------------
     8. Apple 2-Column Interactive App Showcase (#magic)
        - Genuine Retina Figma Exports (ui-moment-rec/sent, ui-breath-in/out,
          ui-home-noon, ui-date-live) with smooth state transitions!
     ------------------------------------------------------------------------ */
  const RITUAL_CAPTIONS = [
    "노을 지는 산책길 라이브 배경이나 짧은 메모 위에 직전 20초의 실제 심박 파형을 담아 전합니다.",
    "서로 다른 공간에 있어도 두 사람의 실시간 심박 파형을 나란히 보며 같은 호흡 리듬으로 고요해집니다.",
    "함께한 날과 두 사람의 시간대별 심박·활동 흐름, 나란히 함께 있는 순간까지 차분하게 모입니다.",
    "함께 걷는 실시간 경로와 나란히 뛰는 심박을 오가며 이동 거리, 걸음 수, 함께한 시간을 기록합니다."
  ];

  const ritualTabs = Array.from(document.querySelectorAll("[data-ritual-tab]"));
  const ritualScenes = Array.from(document.querySelectorAll("[data-ts-scene]"));
  const mrMobileCaption = document.getElementById("mrMobileCaption");
  const ritualShowcase = document.getElementById("ritualShowcase");

  const sceneFramePairs = [
    [document.getElementById("uiScene0A"), document.getElementById("uiScene0B")],
    [document.getElementById("uiScene1A"), document.getElementById("uiScene1B")],
    [document.getElementById("uiScene2A"), document.getElementById("uiScene2B")],
    [document.getElementById("uiScene3A"), document.getElementById("uiScene3B")]
  ];

  const SCENE_DURATION = 8400;
  let activeScene = 0;
  let sceneStart = performance.now();
  let ritualInView = true;

  function setRitualScene(idx, instant = false) {
    activeScene = (idx + 4) % 4;
    sceneStart = performance.now();

    ritualTabs.forEach((btn, i) => {
      const active = i === activeScene;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
      const bar = btn.querySelector(".ritual-pill-prog");
      if (bar) bar.style.setProperty("--rp", "0");
    });

    ritualScenes.forEach((sc, i) => {
      if (instant) sc.classList.add("no-anim");
      sc.classList.toggle("is-active", i === activeScene);
    });

    const pair = sceneFramePairs[activeScene];
    if (pair && pair[0] && pair[1]) {
      pair[0].classList.add("is-shown");
      pair[1].classList.remove("is-shown");
    }

    if (instant) {
      requestAnimationFrame(() => {
        ritualScenes.forEach((sc) => sc.classList.remove("no-anim"));
      });
    }

    if (mrMobileCaption) {
      mrMobileCaption.textContent = RITUAL_CAPTIONS[activeScene];
    }
  }

  ritualTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      setRitualScene(Number(btn.getAttribute("data-ritual-tab")) || 0);
    });
  });

  if (ritualShowcase && "IntersectionObserver" in window) {
    const rObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          ritualInView = entry.isIntersecting;
          if (ritualInView) sceneStart = performance.now();
        });
      },
      { rootMargin: "160px" }
    );
    rObs.observe(ritualShowcase);
  }

  function tickRitualShowcase(now) {
    if (ritualInView) {
      const elapsed = now - sceneStart;
      const prog = clamp01(elapsed / SCENE_DURATION);

      if (!prefersReducedMotion) {
        const activeBar = ritualTabs[activeScene]?.querySelector(".ritual-pill-prog");
        if (activeBar) activeBar.style.setProperty("--rp", prog.toFixed(3));
        if (prog >= 1) {
          setRitualScene(activeScene + 1);
          requestAnimationFrame(tickRitualShowcase);
          return;
        }
      }

      // Smooth 2-state Figma v5 choreography inside all 4 scenes!
      const pair = sceneFramePairs[activeScene];
      if (pair && pair[0] && pair[1] && !prefersReducedMotion) {
        const showB = prog >= 0.50;
        pair[0].classList.toggle("is-shown", !showB);
        pair[1].classList.toggle("is-shown", showB);
      }
    }
    requestAnimationFrame(tickRitualShowcase);
  }
  requestAnimationFrame(tickRitualShowcase);

  /* ------------------------------------------------------------------------
     9. Minimal Couple Edition Configurator (#buy)
     ------------------------------------------------------------------------ */
  const COLOR_META = {
    rosegold: { short: "로즈골드" },
    silver: { short: "실버" },
    gold: { short: "골드" }
  };

  const SET_REGULAR_PRICE = 698000;
  const SET_PROMO_PRICE = 558000;

  let initialPromoCode = "";
  let initialPromoApplied = false;
  try {
    initialPromoCode = (localStorage.getItem("sai-coupon-code") || "").trim().toUpperCase();
    initialPromoApplied = localStorage.getItem("sai-coupon-applied") === "true" && initialPromoCode.length >= 3;
  } catch (_) {}

  const cfgState = {
    rings: [
      { color: "rosegold", kit: true, size: 9 },
      { color: "silver", kit: true, size: 11 }
    ],
    promoApplied: initialPromoApplied,
    promoCode: initialPromoApplied ? initialPromoCode : ""
  };

  const cfgImg1 = document.getElementById("cfgImg1");
  const cfgImg2 = document.getElementById("cfgImg2");
  const cfgTag1 = document.getElementById("cfgTag1");
  const cfgTag2 = document.getElementById("cfgTag2");
  const orderPriceMain = document.getElementById("orderPriceMain");
  const orderPriceSub = document.getElementById("orderPriceSub");
  const orderConfigLine = document.getElementById("orderConfigLine");
  const promoCodeInput = document.getElementById("promoCodeInput");
  const promoApplyBtn = document.getElementById("promoApplyBtn");
  const promoFormRow = document.getElementById("promoFormRow");
  const promoAppliedRow = document.getElementById("promoAppliedRow");
  const promoAppliedCodeText = document.getElementById("promoAppliedCodeText");
  const promoRemoveBtn = document.getElementById("promoRemoveBtn");
  const promoBenefitTag = document.getElementById("promoBenefitTag");
  const promoFeedbackMsg = document.getElementById("promoFeedbackMsg");

  function formatKRW(amount) {
    return "₩" + amount.toLocaleString("en-US");
  }

  function swapImageSmooth(imgEl, nextSrc) {
    if (!imgEl || imgEl.getAttribute("src") === nextSrc) return;
    imgEl.style.opacity = "0.35";
    const pre = new Image();
    pre.onload = () => {
      imgEl.src = nextSrc;
      imgEl.style.opacity = "1";
    };
    pre.src = nextSrc;
  }

  function formatSizeLabel(ring) {
    return ring.kit ? "사이징 키트" : `${ring.size}호`;
  }

  function renderPromoState() {
    const applied = cfgState.promoApplied && !!cfgState.promoCode;
    if (orderPriceMain) {
      orderPriceMain.textContent = formatKRW(applied ? SET_PROMO_PRICE : SET_REGULAR_PRICE);
    }
    if (orderPriceSub) {
      orderPriceSub.classList.toggle("is-discounted", applied);
      if (applied) {
        orderPriceSub.innerHTML = `<s>${formatKRW(SET_REGULAR_PRICE)}</s> · 사전예약 프로모션 20% 혜택`;
      } else {
        orderPriceSub.textContent = "2인 커플 에디션 정가 · 무료 배송";
      }
    }
    if (promoBenefitTag) promoBenefitTag.hidden = !applied;
    if (promoFormRow) promoFormRow.hidden = applied;
    if (promoAppliedRow) promoAppliedRow.hidden = !applied;
    if (promoAppliedCodeText && applied) {
      promoAppliedCodeText.textContent = cfgState.promoCode;
    }
  }

  function setPromoFeedback(type, htmlText) {
    if (!promoFeedbackMsg) return;
    promoFeedbackMsg.className = "promo-feedback-msg";
    if (type === "error") promoFeedbackMsg.classList.add("is-error");
    else if (type === "success") promoFeedbackMsg.classList.add("is-success");
    promoFeedbackMsg.innerHTML = htmlText;
  }

  function applyPromoCode(rawInput, silentIfInvalid) {
    const cleaned = String(rawInput ?? (promoCodeInput ? promoCodeInput.value : ""))
      .trim()
      .toUpperCase();

    if (!cleaned) {
      if (!silentIfInvalid) {
        setPromoFeedback("error", "발급받으신 사전예약 프로모션 코드를 입력해 주세요.");
      }
      return false;
    }
    if (!/^[A-Z0-9_-]{3,24}$/.test(cleaned)) {
      if (!silentIfInvalid) {
        setPromoFeedback("error", "유효한 형식의 프로모션 코드를 입력해 주세요. (영문·숫자 3자 이상)");
      }
      return false;
    }

    cfgState.promoCode = cleaned;
    cfgState.promoApplied = true;
    try {
      localStorage.setItem("sai-coupon-code", cleaned);
      localStorage.setItem("sai-coupon-applied", "true");
    } catch (_) {}

    if (promoCodeInput) promoCodeInput.value = cleaned;
    renderPromoState();
    setPromoFeedback(
      "success",
      "사전예약 프로모션 혜택가(₩558,000)가 적용되었습니다. 결제 단계까지 자동 유지됩니다."
    );
    return true;
  }

  function clearPromoCode() {
    cfgState.promoCode = "";
    cfgState.promoApplied = false;
    try {
      localStorage.removeItem("sai-coupon-code");
      localStorage.setItem("sai-coupon-applied", "false");
    } catch (_) {}
    if (promoCodeInput) promoCodeInput.value = "";
    renderPromoState();
    setPromoFeedback(
      "neutral",
      '코드가 없으신 경우 정가(₩698,000)로 바로 구매하실 수 있습니다.<sup class="fn"><a href="#fn-8">8</a></sup>'
    );
  }

  function renderConfigurator() {
    const r0 = cfgState.rings[0];
    const r1 = cfgState.rings[1];
    const m0 = COLOR_META[r0.color];
    const m1 = COLOR_META[r1.color];

    swapImageSmooth(cfgImg1, `/hello99/assets/ring-flat-${r0.color}-2.webp`);
    swapImageSmooth(cfgImg2, `/hello99/assets/ring-flat-${r1.color}-2.webp`);

    if (cfgTag1) cfgTag1.textContent = `Ring I · ${m0.short}`;
    if (cfgTag2) cfgTag2.textContent = `Ring II · ${m1.short}`;

    [0, 1].forEach((slot) => {
      const r = cfgState.rings[slot];
      const meta = COLOR_META[r.color];
      const sumEl = document.getElementById(`slotSummary${slot}`);
      if (sumEl) sumEl.textContent = `${meta.short} · ${formatSizeLabel(r)}`;

      document.querySelectorAll(`[data-slot-color^="${slot}:"]`).forEach((btn) => {
        const c = btn.getAttribute("data-slot-color").split(":")[1];
        btn.classList.toggle("is-selected", c === r.color);
      });

      document.querySelectorAll(`[data-size-mode^="${slot}:"]`).forEach((btn) => {
        const mode = btn.getAttribute("data-size-mode").split(":")[1];
        btn.classList.toggle("is-active", (mode === "kit") === r.kit);
      });

      const grid = document.getElementById(`sizeGrid${slot}`);
      if (grid) grid.hidden = r.kit;

      document.querySelectorAll(`[data-slot-size^="${slot}:"]`).forEach((btn) => {
        const sz = Number(btn.getAttribute("data-slot-size").split(":")[1]);
        btn.classList.toggle("is-selected", !r.kit && r.size === sz);
      });
    });

    if (orderConfigLine) {
      orderConfigLine.textContent = `Ring I ${m0.short}(${formatSizeLabel(r0)}) · Ring II ${m1.short}(${formatSizeLabel(r1)}) · 전용 충전 케이스 2개 포함`;
    }

    renderPromoState();
  }

  if (promoApplyBtn) {
    promoApplyBtn.addEventListener("click", () => applyPromoCode());
  }
  if (promoCodeInput) {
    promoCodeInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        applyPromoCode();
      }
    });
  }
  if (promoRemoveBtn) {
    promoRemoveBtn.addEventListener("click", () => clearPromoCode());
  }

  if (cfgState.promoApplied && cfgState.promoCode) {
    setPromoFeedback(
      "success",
      "사전예약 프로모션 혜택가(₩558,000)가 적용되었습니다. 결제 단계까지 자동 유지됩니다."
    );
  }

  document.querySelectorAll("[data-slot-color]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const [slotStr, color] = btn.getAttribute("data-slot-color").split(":");
      const slot = Number(slotStr);
      if (cfgState.rings[slot] && COLOR_META[color]) {
        cfgState.rings[slot].color = color;
        renderConfigurator();
      }
    });
  });

  document.querySelectorAll("[data-size-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const [slotStr, mode] = btn.getAttribute("data-size-mode").split(":");
      const slot = Number(slotStr);
      if (!cfgState.rings[slot]) return;
      cfgState.rings[slot].kit = mode === "kit";
      if (!cfgState.rings[slot].size) cfgState.rings[slot].size = slot === 0 ? 9 : 11;
      renderConfigurator();
    });
  });

  document.querySelectorAll("[data-slot-size]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const [slotStr, szStr] = btn.getAttribute("data-slot-size").split(":");
      const slot = Number(slotStr);
      const sz = Number(szStr);
      if (cfgState.rings[slot]) {
        cfgState.rings[slot].kit = false;
        cfgState.rings[slot].size = sz;
        renderConfigurator();
      }
    });
  });

  renderConfigurator();

  // Deep-link query support for direct section/state inspection
  try {
    const sp = new URLSearchParams(window.location.search);
    if (sp.has("ritual")) setRitualScene(Number(sp.get("ritual")) || 0, true);
    if (sp.has("sensor")) applySensorMode(sp.get("sensor"));
    if (sp.has("promo")) {
      const pv = (sp.get("promo") || "").trim();
      if (!pv || pv === "0" || pv.toLowerCase() === "clear") {
        clearPromoCode();
      } else {
        applyPromoCode(pv, true);
      }
    }
    const applyDeepScroll = () => {
      if (sp.has("focus")) {
        const el = document.querySelector(sp.get("focus"));
        if (el) {
          document.querySelectorAll(".reveal-up").forEach((r) => {
            r.style.transition = "none";
            r.classList.add("is-visible");
          });
          const blockMode = sp.get("block") || "center";
          el.scrollIntoView({ block: blockMode, behavior: "instant" });
        }
      }
      if (sp.has("hl")) {
        setHighlightActive(Number(sp.get("hl")) || 0, true);
        const idx = Number(sp.get("hl")) || 0;
        if (highlightsTrack && mediaCards[idx]) {
          const pad = parseFloat(window.getComputedStyle(highlightsTrack).paddingLeft) || 0;
          highlightsTrack.scrollTo({ left: idx === 0 ? 0 : Math.max(0, mediaCards[idx].offsetLeft - pad), behavior: "instant" });
        }
      }
      if (sp.has("macro")) {
        const tr = document.getElementById("macroTrack");
        const idx = Number(sp.get("macro")) || 0;
        if (tr && tr.children[idx]) {
          const pad = parseFloat(window.getComputedStyle(tr).paddingLeft) || 0;
          tr.scrollTo({ left: tr.children[idx].offsetLeft - pad, behavior: "instant" });
        }
      }
      updateScrollChoreography();
    };
    applyDeepScroll();
    window.addEventListener("load", applyDeepScroll, { once: true });
    setTimeout(applyDeepScroll, 60);
  } catch (_) {}

  function savePairToStoreCart() {
    try {
      const ring1 = {
        color: cfgState.rings[0].color,
        size: cfgState.rings[0].kit ? null : cfgState.rings[0].size,
        kit: !!cfgState.rings[0].kit
      };
      const ring2 = {
        color: cfgState.rings[1].color,
        size: cfgState.rings[1].kit ? null : cfgState.rings[1].size,
        kit: !!cfgState.rings[1].kit
      };
      const item = { ring1, ring2, qty: 1, key: JSON.stringify([ring1, ring2]) };
      localStorage.setItem("sai-cart-pair-v5", JSON.stringify([item]));
      if (cfgState.promoApplied && cfgState.promoCode) {
        localStorage.setItem("sai-coupon-code", cfgState.promoCode);
        localStorage.setItem("sai-coupon-applied", "true");
      } else {
        localStorage.removeItem("sai-coupon-code");
        localStorage.setItem("sai-coupon-applied", "false");
      }
    } catch (_) {}
  }

  const buyNowCheckoutBtn = document.getElementById("buyNowCheckoutBtn");
  if (buyNowCheckoutBtn) {
    buyNowCheckoutBtn.addEventListener("click", () => {
      // If user typed a code into the input without clicking Apply yet, try applying it automatically
      if (!cfgState.promoApplied && promoCodeInput && promoCodeInput.value.trim()) {
        const ok = applyPromoCode(promoCodeInput.value, false);
        if (!ok) return;
      }
      savePairToStoreCart();
      window.location.href = "/hello99#/checkout";
    });
  }

  const goStoreCartBtn = document.getElementById("goStoreCartBtn");
  if (goStoreCartBtn) {
    goStoreCartBtn.addEventListener("click", () => {
      if (!cfgState.promoApplied && promoCodeInput && promoCodeInput.value.trim()) {
        const ok = applyPromoCode(promoCodeInput.value, false);
        if (!ok) return;
      }
      savePairToStoreCart();
      window.location.href = "/hello99#/shop";
    });
  }

  /* ------------------------------------------------------------------------
     10. Modals (Info Sheets)
     ------------------------------------------------------------------------ */
  const MODAL_COPY = {
    sizing: {
      topic: "무료 홈 사이징 키트",
      headline: "하루 종일 직접 껴보고 가장 편안한 호수를 고르세요.",
      paragraphs: [
        "<strong>아침과 저녁까지 확인하는 핏.</strong> 손가락 굵기는 시간대와 컨디션에 따라 미묘하게 달라집니다. 6–13호 전 사이즈 키트를 먼저 받아 일상 속에서 충분히 착용해 보세요.",
        "<strong>이용 순서.</strong> ‘무료 사이징 키트’로 주문하시면 키트가 먼저 무료 발송되며, 온라인에서 두 사람의 호수를 확정한 뒤 본품 패키지가 출발합니다."
      ]
    },
    privacy: {
      topic: "프라이버시 설계",
      headline: "연결과 공개를 분리한 안전장치.",
      paragraphs: [
        "<strong>직접 여닫는 스위치.</strong> 커플로 연결되어도 과거 기록이 자동으로 열리지 않으며, 수면·걸음·심박 각각의 공유 여부를 본인이 언제든 켜고 끌 수 있습니다.",
        "<strong>정직한 기록.</strong> 반지를 빼둔 시간은 임의의 추정선으로 메우지 않고 비워둡니다."
      ]
    },
    mixmatch: {
      topic: "컬러 및 호수 개별 선택",
      headline: "각자의 손에 가장 잘 어울리는 조합.",
      paragraphs: [
        "<strong>세 가지 무광 메탈.</strong> 브러시드 로즈골드, 새틴 실버, 샴페인 골드 모두 과한 광택을 덜어내어 서로 다른 색을 골라도 한 벌의 커플링처럼 조화롭습니다."
      ]
    },
    promo: {
      topic: "사전예약 프로모션 코드",
      headline: "사전예약 참여 고객을 위한 20% 혜택 코드.",
      paragraphs: [
        "<strong>정가 구매 및 코드 적용.</strong> 사이 링 2인 커플 에디션은 정가 ₩698,000으로 구매하실 수 있으며, 사전예약에 참여해 프로모션 코드를 발급받으신 고객께서는 코드 입력란에 입력하여 20% 혜택가(₩558,000)를 적용받으실 수 있습니다.",
        "<strong>결제 단계 자동 연동.</strong> 이 페이지에서 프로모션 코드를 적용한 뒤 구매하기 또는 장바구니에 담기를 누르면 공식 스토어 결제창까지 혜택가가 그대로 이어집니다."
      ]
    },
    warranty: {
      topic: "배송 및 공식 보증",
      headline: "2회 무료 배송과 1년 하드웨어 보증.",
      paragraphs: [
        "<strong>선발송 키트 + 본품 무료 배송.</strong> 먼저 도착하는 홈 사이징 키트와 호수 확정 후 발송되는 본품 커플 에디션 모두 무료로 전달해 드립니다.",
        "<strong>공식 보증.</strong> 본품 수령일로부터 1년간 하드웨어 제한 보증을 제공하며, 유비스랩 공식 고객지원팀(support@ubeeslab.com)이 함께합니다."
      ]
    }
  };

  let lastTriggerEl = null;

  function openModal(modalId) {
    const backdrop = document.getElementById(modalId);
    if (!backdrop) return;
    lastTriggerEl = document.activeElement;
    backdrop.classList.add("is-open");
    backdrop.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    const closeBtn = backdrop.querySelector(".modal-close-btn");
    if (closeBtn) setTimeout(() => closeBtn.focus(), 50);
  }

  function closeModal(modalId) {
    const backdrop = document.getElementById(modalId);
    if (!backdrop) return;
    backdrop.classList.remove("is-open");
    backdrop.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
    }
  }

  document.querySelectorAll("[data-modal-key]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-modal-key");
      const content = MODAL_COPY[key];
      if (!content) return;
      document.getElementById("infoModalTopic").textContent = content.topic;
      document.getElementById("infoModalHeadline").textContent = content.headline;
      document.getElementById("infoModalBody").innerHTML = content.paragraphs
        .map((p) => `<p>${p}</p>`)
        .join("");
      openModal("infoModal");
    });
  });

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.getAttribute("data-close-modal")));
  });

  document.querySelectorAll(".apple-modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal(backdrop.id);
    });
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".apple-modal-backdrop.is-open").forEach((b) => closeModal(b.id));
      setMobileDrawer(false);
    }
  });
})();
