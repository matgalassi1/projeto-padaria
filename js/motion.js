/* ==========================================================================
   Movimento e interação: paralaxe, revelações, microinterações, vídeo de fundo
   Tudo é desligado para quem pede "reduzir movimento" no sistema.
   ========================================================================== */
{
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("calm");
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------- Barra de progresso de leitura ---------- */
  const bar = document.createElement("div");
  bar.className = "progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);

  /* ---------- Variações de entrada ao rolar ---------- */
  $$(".moments .moment").forEach((el, i) => (el.dataset.rv = ["left", "up", "right"][i % 3]));
  $$(".values .value").forEach((el) => (el.dataset.rv = "up"));
  $$(".steps li").forEach((el) => (el.dataset.rv = "right"));
  $$(".faq details").forEach((el) => (el.dataset.rv = "up"));
  $$(".photo-wide, .pick, .hours, .form").forEach((el) => (el.dataset.rv = "zoom"));
  $$(".photo-wide").forEach((el) => el.classList.add("curtain"));

  if (!reduce) {
    /* ---------- Título do topo surgindo palavra por palavra ---------- */
    const h1 = $(".hero h1");
    if (h1) {
      const words = h1.textContent.trim().split(/\s+/);
      h1.setAttribute("aria-label", h1.textContent.trim());
      const base = document.documentElement.classList.contains("intro") ? 1.1 : 0.15;
      h1.innerHTML = words.map((w, i) => `<span class="w" aria-hidden="true"><span style="--d:${(base + i * 0.08).toFixed(2)}s">${w}</span></span>`).join(" ");
    }
  }

  /* ---------- Paralaxe (translate composto com os zooms do CSS) ---------- */
  const layers = reduce ? [] : [
    [".h-photo img", 0.06], [".h-round", -0.14], [".photo-wide img", 0.07], [".pick-img", 0.04], [".vbg video", 0.08]
  ].flatMap(([sel, k]) => $$(sel).map((el) => ({ el, k })));
  const beans = $(".beans-bg");

  let ticking = false;
  const frame = () => {
    ticking = false;
    const vh = innerHeight, doc = document.documentElement;
    const max = doc.scrollHeight - vh;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(scrollY / max, 1) : 0})`;
    for (const { el, k } of layers) {
      const r = el.parentElement.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) continue;
      const d = r.top + r.height / 2 - vh / 2;
      el.style.translate = `0 ${(-d * k).toFixed(1)}px`;
    }
    if (beans && !reduce) {
      const r = beans.getBoundingClientRect();
      if (r.bottom > 0 && r.top < vh) beans.style.backgroundPosition = `center, center ${(50 + (r.top / vh) * 20).toFixed(1)}%`;
    }
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  frame();

  /* ---------- Microinterações: ondulação no clique ---------- */
  document.addEventListener("pointerdown", (e) => {
    const btn = e.target.closest(".btn, .tabs button, .mg-steps button");
    if (!btn || reduce) return;
    const r = btn.getBoundingClientRect(), size = Math.max(r.width, r.height) * 2;
    const dot = document.createElement("span");
    dot.className = "ripple";
    dot.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - r.left - size / 2}px;top:${e.clientY - r.top - size / 2}px`;
    btn.appendChild(dot);
    dot.addEventListener("animationend", () => dot.remove());
  });

  if (finePointer && !reduce) {
    /* ---------- Botões magnéticos ---------- */
    $$(".btn-light, .btn-dark, .mg-play").forEach((b) => {
      b.addEventListener("pointermove", (e) => {
        const r = b.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.18, y = (e.clientY - r.top - r.height / 2) * 0.28;
        b.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
      });
      b.addEventListener("pointerleave", () => (b.style.translate = ""));
    });

    /* ---------- Cartões com inclinação 3D ---------- */
    $$(".moment, .value, .pick, .review, .hours").forEach((c) => {
      c.classList.add("tilt");
      c.addEventListener("pointermove", (e) => {
        const r = c.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
        c.style.setProperty("--rx", (-py * 6).toFixed(2) + "deg");
        c.style.setProperty("--ry", (px * 8).toFixed(2) + "deg");
        c.style.setProperty("--gx", ((px + 0.5) * 100).toFixed(0) + "%");
        c.style.setProperty("--gy", ((py + 0.5) * 100).toFixed(0) + "%");
      });
      c.addEventListener("pointerleave", () => { c.style.removeProperty("--rx"); c.style.removeProperty("--ry"); });
    });
  }

  /* ---------- Foto do cardápio muda com a aba ---------- */
  const pickImg = $(".pick-img");
  const PHOTO = { cafes: ["img/cappuccino.jpg", "Cappuccino com desenho de folha no leite"], doces: ["img/croissant.jpg", "Croissant dourado em prato de cerâmica"], salgados: ["img/croissant.jpg", "Croissant dourado em prato de cerâmica"] };
  if (pickImg) {
    const swap = (cat) => {
      const [src, alt] = PHOTO[cat] || PHOTO.cafes;
      if (pickImg.getAttribute("src") === src) return;
      pickImg.classList.add("swap");
      setTimeout(() => { pickImg.src = src; pickImg.alt = alt; pickImg.onload = () => pickImg.classList.remove("swap"); }, 250);
    };
    $$('[role="tab"]').forEach((t) => t.addEventListener("click", () => swap(t.dataset.cat)));
    swap("cafes");
  }

  /* ---------- Vídeo de fundo em "Como reservar" (primeiros 4 s em loop) ---------- */
  const vSec = $("#como-reservar");
  if (vSec && !reduce) {
    const wrap = document.createElement("div");
    wrap.className = "vbg";
    wrap.setAttribute("aria-hidden", "true");
    const v = document.createElement("video");
    v.muted = true; v.playsInline = true; v.preload = "none";
    v.setAttribute("muted", "");
    wrap.appendChild(v);
    vSec.prepend(wrap);
    layers.push({ el: v, k: 0.08 });
    v.addEventListener("timeupdate", () => { if (v.currentTime >= 4) v.currentTime = 0; });
    new IntersectionObserver(([en]) => {
      if (en.isIntersecting) {
        if (!v.src) v.src = "video/cafe.mp4";
        v.play().catch(() => {});
      } else v.pause();
    }, { rootMargin: "100px" }).observe(vSec);
  }

  /* ---------- Reserva: contagem de dias e horários em botões ---------- */
  const date = $("#f-data"), hora = $("#f-hora");
  if (date && hora) {
    const note = document.createElement("small");
    note.className = "when-note";
    note.setAttribute("aria-live", "polite");
    date.closest(".f").appendChild(note);
    const H = (window.CAFE || {}).horarios || {};
    const chips = document.createElement("div");
    chips.className = "slots";
    hora.closest(".f-row").after(chips);
    const pad = (n) => String(n).padStart(2, "0");
    const update = () => {
      note.textContent = ""; chips.innerHTML = "";
      if (!date.value) return;
      const t = new Date(); t.setHours(0, 0, 0, 0);
      const d = new Date(date.value + "T00:00:00");
      const days = Math.round((d - t) / 864e5);
      if (days === 0) note.textContent = "É hoje.";
      else if (days === 1) note.textContent = "É amanhã.";
      else if (days > 1) note.textContent = `Faltam ${days} dias.`;
      const h = H[d.getDay()];
      if (!Array.isArray(h)) return;
      const [a, b] = h.map((x) => { const [hh, mm] = x.split(":").map(Number); return hh * 60 + mm; });
      const list = [];
      for (let m = Math.ceil(a / 30) * 30; m <= b - 60; m += 30) list.push(`${pad(Math.floor(m / 60))}:${pad(m % 60)}`);
      chips.innerHTML = list.map((x) => `<button type="button" class="slot${hora.value === x ? " on" : ""}" data-t="${x}">${x}</button>`).join("");
    };
    chips.addEventListener("click", (e) => {
      const b = e.target.closest(".slot"); if (!b) return;
      hora.value = b.dataset.t;
      hora.dispatchEvent(new Event("input", { bubbles: true }));
      $$(".slot", chips).forEach((x) => x.classList.toggle("on", x === b));
    });
    date.addEventListener("change", update);
    date.addEventListener("input", update);
  }

  /* ---------- "Mesa reservada": ícone animado quando a mensagem fica pronta ---------- */
  const sent = $("#sent");
  if (sent) {
    new MutationObserver(() => {
      if (sent.hidden || sent.querySelector(".ok")) return;
      const help = $("#sent-help");
      help.insertAdjacentHTML("afterbegin", '<svg class="ok" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24"/><path d="M15 27l7 7 15-16"/></svg>');
    }).observe(sent, { attributes: true, attributeFilter: ["hidden"], childList: true, subtree: true });
  }
}
