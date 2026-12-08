{
  const C = window.CAFE || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  const brl = (n) => Number(n).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const wa = String(C.whatsapp || "").replace(/\D/g, "");
  const igUrl = C.instagram ? "https://instagram.com/" + C.instagram : "";
  const mail = String(C.emailContato || "").trim();
  const channel = wa ? "wa" : C.instagram ? "ig" : mail ? "mail" : "";
  const contactUrl = (text) => channel === "wa" ? `https://wa.me/${wa}${text ? "?text=" + encodeURIComponent(text) : ""}`
    : channel === "ig" ? "https://ig.me/m/" + C.instagram
    : channel === "mail" ? `mailto:${mail}?subject=${encodeURIComponent("Contato pelo site")}&body=${encodeURIComponent(text || "")}` : "";
  const mapsUrl = C.mapsUrl || "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent([C.nome, C.endereco, C.cidade].filter(Boolean).join(", "));

  document.documentElement.classList.add("js");

  /* ---------- Dados da config no HTML ---------- */
  $$("[data-c]").forEach((el) => { const v = C[el.dataset.c]; if (v) el.textContent = v; });
  $$("[data-if]").forEach((el) => { if (!C[el.dataset.if]) el.hidden = true; });
  const hasPlace = Boolean(C.mapsUrl || C.endereco);
  $$("[data-maps]").forEach((a) => { if (hasPlace) a.href = mapsUrl; else a.hidden = true; });
  $$("[data-mail]").forEach((a) => { a.href = "mailto:" + mail; a.textContent = mail; });
  $$("[data-ig]").forEach((a) => { a.href = igUrl; a.textContent = "@" + C.instagram; });
  $$("[data-contact]").forEach((a) => {
    if (!channel) { a.hidden = true; return; }
    a.href = contactUrl(`Olá, ${C.nome || ""}!`);
    a.textContent = { wa: "Falar no WhatsApp", ig: "Chamar no Instagram", mail: "Enviar e-mail" }[channel];
  });
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Header + menu mobile ---------- */
  const top = $("#top"), burger = $("#burger"), nav = $("#nav"), mbar = $("#mbar");
  const onScroll = () => {
    const y = window.scrollY;
    top.classList.toggle("scrolled", y > 30);
    mbar.classList.toggle("show", y > window.innerHeight * 0.8);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const setMenu = (open) => {
    nav.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    document.body.style.overflow = open ? "hidden" : "";
    if (open) nav.querySelector("a").focus();
  };
  burger.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); burger.focus(); } });
  window.addEventListener("resize", () => { if (window.innerWidth > 980 && nav.classList.contains("open")) setMenu(false); });

  const links = $$('.nav a[href^="#"]:not(.btn)');
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) links.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + en.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  links.forEach((a) => { const s = $(a.getAttribute("href")); if (s) spy.observe(s); });

  /* ---------- Reveal ao rolar ---------- */
  const reveal = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const sibs = $$(".rv", en.target.parentElement);
      en.target.style.transitionDelay = Math.min(sibs.indexOf(en.target), 4) * 80 + "ms";
      en.target.classList.add("in");
      setTimeout(() => (en.target.style.transitionDelay = ""), 1400);
      reveal.unobserve(en.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  $$(".rv").forEach((el) => reveal.observe(el));

  /* ---------- Dias/horários e status do dia ----------
     H[d]: null = fechado · true = abre (horário a confirmar) · ["09:00","18:00"] */
  const DIAS = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
  const H = C.horarios || {};
  const toMin = (t) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
  const fmt = (t) => t.replace(":00", "h").replace(":", "h");
  const now = new Date(), today = now.getDay(), mins = now.getHours() * 60 + now.getMinutes();
  const anyUnknown = Object.values(H).some((v) => v === true);

  $("#hours").innerHTML = [1, 2, 3, 4, 5, 6, 0].map((d) => {
    const h = H[d];
    const txt = Array.isArray(h) ? `${esc(fmt(h[0]))} – ${esc(fmt(h[1]))}` : h ? "Aberto" : "Fechado";
    return `<tr class="${d === today ? "today" : ""}"><td>${DIAS[d]}</td><td>${txt}</td></tr>`;
  }).join("");
  const note = $("#hours-note");
  if (anyUnknown && C.instagram) note.innerHTML = `Horário do dia no destaque “Funcionamento” do <a href="${esc(igUrl)}" target="_blank" rel="noopener">Instagram</a>.`;
  else note.hidden = true;

  const status = $("#status"), st = status.querySelector("span");
  const nextOpen = () => {
    let d = (today + 1) % 7, n = 1;
    while (!H[d] && n < 7) { d = (d + 1) % 7; n++; }
    if (!H[d]) return "";
    const when = n === 1 ? "amanhã" : (d === 0 || d === 6 ? "no " : "na ") + DIAS[d].toLowerCase();
    return Array.isArray(H[d]) ? `${when} às ${fmt(H[d][0])}` : when;
  };
  const h = H[today];
  if (h === true) {
    status.classList.add("open"); st.textContent = "Aberto hoje · reserve sua mesa";
  } else if (Array.isArray(h) && mins >= toMin(h[0]) && mins < toMin(h[1])) {
    status.classList.add("open"); st.textContent = `Aberto agora · até ${fmt(h[1])}`;
  } else {
    status.classList.add("closed");
    const nx = nextOpen();
    st.textContent = Array.isArray(h) && mins < toMin(h[0]) ? `Fechado · abrimos hoje às ${fmt(h[0])}` : nx ? `Fechado hoje · voltamos ${nx}` : "Fechado no momento";
  }

  /* ---------- Cardápio ---------- */
  const menu = $("#menu"), tabs = $$('[role="tab"]');
  const items = C.cardapio || [];
  const renderMenu = (cat) => {
    menu.innerHTML = items.filter((i) => i.cat === cat).map((i, n) => {
      const price = i.preco != null && i.preco !== "" ? `<span class="dots" aria-hidden="true"></span><span class="price">${esc(brl(i.preco))}</span>` : "";
      return `<li style="animation-delay:${n * 45}ms"><div class="row"><h3>${esc(i.nome)}</h3>${price}</div><p>${esc(i.desc)}</p></li>`;
    }).join("");
  };
  const selectTab = (btn, focus) => {
    tabs.forEach((t) => { const on = t === btn; t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1; });
    menu.setAttribute("aria-labelledby", btn.id);
    renderMenu(btn.dataset.cat);
    if (focus) btn.focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => selectTab(t));
    t.addEventListener("keydown", (e) => {
      const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (k) { e.preventDefault(); selectTab(tabs[(i + k + tabs.length) % tabs.length], true); }
    });
  });
  renderMenu(tabs[0].dataset.cat);

  /* ---------- Avaliações (somente reais, vindas da config) ---------- */
  const rv = C.avaliacoes || [];
  const reviewsBox = $("#reviews");
  if (rv.length) {
    reviewsBox.innerHTML = rv.map((r) => `
      <figure class="review rv">
        <div class="stars" aria-label="${esc(r.nota || 5)} de 5 estrelas">${"★".repeat(Math.max(0, Math.min(5, Number(r.nota) || 5)))}</div>
        <blockquote>${esc(r.texto)}</blockquote>
        <cite>${esc(r.nome)} <span>· ${esc(r.origem || "Cliente")}</span></cite>
      </figure>`).join("");
    $$(".rv", reviewsBox).forEach((el) => reveal.observe(el));
  } else {
    const url = C.googleAvaliacoesUrl;
    reviewsBox.innerHTML = `
      <div class="empty rv">
        <div>
          <h3>Já tomou um café com a gente?</h3>
          <p>Veja o que os visitantes contam no Google — e, se passou por aqui, deixe a sua avaliação. Ela ajuda outras pessoas a nos conhecerem.</p>
        </div>
        ${url ? `<a class="btn btn-dark" href="${esc(url)}" target="_blank" rel="noopener">Ver avaliações no Google</a>` : `<a class="btn btn-dark" href="#reserva">Fale com a gente</a>`}
      </div>`;
    reveal.observe($(".empty", reviewsBox));
  }

  /* ---------- Formulário de reserva → mensagem pronta ---------- */
  const form = $("#form"), tipo = $("#f-tipo"), rowWhen = $("#row-when"), pessW = $("#f-pessoas-w"), dateIn = $("#f-data");
  const lData = $("#l-data"), lMsg = $("#l-msg"), msgIn = $("#f-msg"), submitBtn = form.querySelector('[type="submit"]');
  const pad = (n) => String(n).padStart(2, "0");
  const todayStr = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  dateIn.min = todayStr;
  const MODES = {
    "Reserva de mesa": { when: true, people: true, data: "Data", msg: 'Observações <span class="opt">(opcional)</span>', ph: "Ex.: aniversário, mesa mais reservada, cadeira para criança…", btn: "Montar minha reserva", needMsg: false },
    "Encomenda": { when: true, people: false, data: "Data de retirada", msg: "O que você quer encomendar?", ph: "Ex.: um bolo de cenoura inteiro e 10 salgados", btn: "Montar minha encomenda", needMsg: true },
    "Dúvida": { when: false, people: false, data: "Data", msg: "Sua dúvida", ph: "Escreva sua pergunta", btn: "Montar minha mensagem", needMsg: true }
  };
  const syncTipo = () => {
    const m = MODES[tipo.value];
    rowWhen.hidden = !m.when;
    pessW.hidden = !m.people;
    rowWhen.classList.toggle("two", !m.people);
    lData.textContent = m.data;
    lMsg.innerHTML = m.msg;
    msgIn.placeholder = m.ph;
    submitBtn.textContent = m.btn;
  };
  tipo.addEventListener("change", syncTipo);
  syncTipo();

  const setErr = (id, msg) => {
    const input = $("#f-" + id), err = $("#e-" + id);
    if (err) err.textContent = msg || "";
    if (input) {
      input.setAttribute("aria-invalid", msg ? "true" : "false");
      if (msg) input.setAttribute("aria-describedby", "e-" + id); else input.removeAttribute("aria-describedby");
    }
    return !msg;
  };

  const validate = () => {
    const d = Object.fromEntries(new FormData(form));
    const m = MODES[d.tipo];
    let first = null;
    const check = (id, msg) => { if (!setErr(id, msg)) first = first || id; };
    check("nome", d.nome.trim().length < 2 ? "Digite seu nome." : "");
    if (m.when) {
      let dm = "", hh = null;
      if (!d.data) dm = "Escolha a data.";
      else if (d.data < todayStr) dm = "A data já passou.";
      else {
        const dow = new Date(d.data + "T12:00:00").getDay();
        hh = H[dow];
        if (!hh) dm = `Estamos fechados ${DIAS[dow].toLowerCase()}. Abrimos de quarta a domingo.`;
      }
      check("data", dm);
      let hm = "";
      if (!d.hora) hm = "Escolha o horário.";
      else if (Array.isArray(hh)) {
        const mm = toMin(d.hora);
        if (mm < toMin(hh[0]) || mm >= toMin(hh[1])) hm = `Neste dia atendemos das ${fmt(hh[0])} às ${fmt(hh[1])}.`;
      } else if (d.data === todayStr && toMin(d.hora) <= mins) hm = "Esse horário já passou.";
      check("hora", hm);
    } else { setErr("data", ""); setErr("hora", ""); }
    if (m.people) {
      const p = Number(d.pessoas);
      check("pessoas", !Number.isInteger(p) || p < 1 || p > 20 ? "De 1 a 20 pessoas." : "");
    } else setErr("pessoas", "");
    check("msg", m.needMsg && d.msg.trim().length < 3 ? (d.tipo === "Encomenda" ? "Conte o que você quer encomendar." : "Escreva sua dúvida.") : "");
    if (first) $("#f-" + first).focus();
    return first ? null : d;
  };

  const sent = $("#sent"), sentText = $("#sent-text"), sentLink = $("#sent-link"), sentHelp = $("#sent-help"), copyBtn = $("#copy");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = validate();
    if (!d) { sent.hidden = true; return; }
    const lines = [`Olá, ${C.nome || ""}! Meu nome é ${d.nome.trim()}.`];
    const when = () => { const [y, m, dd] = d.data.split("-"); return `${dd}/${m}/${y} às ${d.hora}`; };
    if (d.tipo === "Reserva de mesa") {
      lines.push(`Gostaria de reservar uma mesa para ${d.pessoas} ${Number(d.pessoas) === 1 ? "pessoa" : "pessoas"}.`, `Data: ${when()}`);
      if (d.msg.trim()) lines.push(`Observações: ${d.msg.trim()}`);
    } else if (d.tipo === "Encomenda") {
      lines.push("Gostaria de fazer uma encomenda:", d.msg.trim(), `Retirada: ${when()}`);
    } else lines.push(d.msg.trim());
    const text = lines.join("\n");
    sentText.textContent = text;
    sentLink.hidden = !channel;
    if (channel) sentLink.href = contactUrl(text);
    const HELP = {
      wa: ["Toque em enviar para abrir a conversa no WhatsApp.", "Enviar no WhatsApp"],
      ig: ["Copie o texto e cole na conversa do Instagram.", "Abrir o Direct do Instagram"],
      mail: ["Toque em enviar para abrir seu e-mail com o texto pronto.", "Enviar por e-mail"],
      "": ["Copie o texto e envie para o nosso atendimento.", ""]
    }[channel];
    sentHelp.innerHTML = "<strong>Mensagem pronta.</strong> " + HELP[0];
    sentLink.textContent = HELP[1];
    sent.hidden = false;
    copyBtn.textContent = "Copiar texto";
    copyBtn.focus();
  });
  form.addEventListener("input", (e) => { if (e.target.getAttribute("aria-invalid") === "true") setErr(e.target.id.replace("f-", ""), ""); });

  copyBtn.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(sentText.textContent); copyBtn.textContent = "Copiado!"; }
    catch { copyBtn.textContent = "Selecione e copie o texto"; }
  });

  /* ---------- Passo a passo em fotos (vídeo) ---------- */
  const mg = $("#mg");
  if (mg) {
    const STEPS = [
      { nome: "Grão", t: "Tudo começa no grão", d: "Café bom começa com grão bom, torrado e bem guardado, longe do ar e da luz, para não perder o aroma.", ms: 5500 },
      { nome: "Torra", t: "A torra", d: "No torrador, o grão gira no calor e ganha cor, aroma e doçura. É aqui que nasce o sabor da xícara.", ms: 7500 },
      { nome: "Extração", t: "Preparado na hora", d: "A água quente passa pelo café moído e tira dele aroma, corpo e doçura. Cada xícara é feita no pedido.", ms: 5500 },
      { nome: "Leite", t: "O toque do leite", d: "Vaporizado até ficar cremoso, o leite encontra o café e vira desenho na xícara.", ms: 5500 },
      { nome: "Servir", t: "Servido à mesa", d: "Na xícara certa, na temperatura certa, direto para a sua mesa — enquanto o aroma ainda está no ar.", ms: 5500 },
      { nome: "Forno", t: "Algo para acompanhar", d: "Um salgado ou um doce do dia completam a pausa.", ms: 5000 },
      { nome: "Pausa", t: "Agora é só aproveitar", d: "Sente, respire e tome sem pressa. É para isso que a gente está aqui.", ms: 5500 }
    ];
    const slides = $$(".slide", mg), playBtn = $("#mg-play"), stepsBox = $("#mg-steps");
    const title = $("#mg-title"), desc = $("#mg-desc"), chip = $("#mg-chip");
    stepsBox.innerHTML = STEPS.map((s, i) => `<button type="button" data-i="${i}"><span class="bar"><span class="fill"></span></span>${esc(s.nome)}</button>`).join("");
    const btns = $$("button", stepsBox), fills = $$(".fill", stepsBox);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("calm");
    let idx = 0, elapsed = 0, playing = false, userPaused = reduce, visible = false, last = 0, raf = 0;

    const paint = () => {
      const p = Math.min(elapsed / STEPS[idx].ms, 1);
      fills.forEach((f, n) => (f.style.width = (n < idx ? 100 : n === idx ? p * 100 : 0) + "%"));
    };
    const show = (i) => {
      idx = i; elapsed = 0;
      slides.forEach((sl, n) => {
        if (n === i) { sl.classList.remove("on"); void sl.offsetWidth; sl.classList.add("on"); }
        else sl.classList.remove("on");
        sl.setAttribute("aria-hidden", n === i ? "false" : "true");
      });
      const next = slides[(i + 1) % slides.length].querySelector("img");
      if (next) next.loading = "eager";
      slides.forEach((sl, n) => {
        const v = sl.querySelector("video");
        if (!v) return;
        if (n === i) { if (!v.src) v.src = v.dataset.src; v.currentTime = 0; if (playing) v.play().catch(() => {}); }
        else v.pause();
      });
      title.textContent = STEPS[i].t;
      desc.textContent = STEPS[i].d;
      chip.textContent = `${STEPS[i].nome} · ${i + 1} de ${STEPS.length}`;
      btns.forEach((b, n) => { if (n === i) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current"); });
      paint();
    };
    const tick = (t) => {
      elapsed += Math.min(t - last, 100); last = t;
      if (elapsed >= STEPS[idx].ms) show((idx + 1) % STEPS.length);
      paint();
      raf = requestAnimationFrame(tick);
    };
    const setPlaying = (on) => {
      if (on === playing) return;
      playing = on;
      mg.classList.toggle("playing", on);
      playBtn.setAttribute("aria-label", on ? "Pausar" : "Reproduzir");
      cancelAnimationFrame(raf);
      const cv = slides[idx].querySelector("video");
      if (cv) { if (on) { if (!cv.src) cv.src = cv.dataset.src; cv.play().catch(() => {}); } else cv.pause(); }
      if (on) { last = performance.now(); raf = requestAnimationFrame(tick); }
    };
    playBtn.addEventListener("click", () => { userPaused = playing; setPlaying(!playing); });
    btns.forEach((b, i) => b.addEventListener("click", () => { show(i); if (!userPaused) setPlaying(true); }));
    stepsBox.addEventListener("keydown", (e) => {
      const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (k) { e.preventDefault(); const n = (idx + k + STEPS.length) % STEPS.length; show(n); btns[n].focus(); }
    });
    const seen = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (!visible) setPlaying(false); else if (!userPaused) setPlaying(true);
    }, { threshold: 0.4 });
    seen.observe(mg);
    new IntersectionObserver(([en], ob) => {
      if (!en.isIntersecting) return;
      $$("video[data-src]", mg).forEach((v) => { if (!v.src) { v.preload = "auto"; v.src = v.dataset.src; } });
      ob.disconnect();
    }, { rootMargin: "600px" }).observe(mg);
    document.addEventListener("visibilitychange", () => { if (document.hidden) setPlaying(false); else if (visible && !userPaused) setPlaying(true); });
    show(0);
  }
}
