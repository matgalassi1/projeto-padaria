{
  const C = window.CAFE || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  const brl = (n) => Number(n).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const wa = String(C.whatsapp || "").replace(/\D/g, "");
  const igUrl = C.instagram ? "https://instagram.com/" + C.instagram : "";
  const contactUrl = (text) => wa ? `https://wa.me/${wa}${text ? "?text=" + encodeURIComponent(text) : ""}` : (C.instagram ? "https://ig.me/m/" + C.instagram : "#encomenda");
  const mapsUrl = C.mapsUrl || "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent([C.nome, C.endereco, C.cidade].filter(Boolean).join(", "));

  document.documentElement.classList.add("js");

  /* ---------- Dados da config no HTML ---------- */
  $$("[data-c]").forEach((el) => { const v = C[el.dataset.c]; if (v) el.textContent = v; });
  $$("[data-if]").forEach((el) => { if (!C[el.dataset.if]) el.hidden = true; });
  $$("[data-maps]").forEach((a) => (a.href = mapsUrl));
  $$("[data-ig]").forEach((a) => { a.href = igUrl; a.textContent = "@" + C.instagram; });
  $$("[data-contact]").forEach((a) => {
    a.href = contactUrl(`Olá, ${C.nome || ""}!`);
    a.textContent = wa ? "Falar no WhatsApp" : "Chamar no Instagram";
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
  window.addEventListener("resize", () => { if (window.innerWidth > 880 && nav.classList.contains("open")) setMenu(false); });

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
    status.classList.add("open"); st.textContent = "Hoje tem café · de quarta a domingo";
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
          <p>Veja o que os visitantes contam no Google — e, se passou por aqui, deixe a sua avaliação. Ela ajuda quem está planejando o passeio a nos encontrar.</p>
        </div>
        ${url ? `<a class="btn btn-dark" href="${esc(url)}" target="_blank" rel="noopener">Ver avaliações no Google</a>` : `<a class="btn btn-dark" href="${esc(igUrl || "#encomenda")}">Fale com a gente</a>`}
      </div>`;
    reveal.observe($(".empty", reviewsBox));
  }

  /* ---------- Formulário → mensagem pronta ---------- */
  const form = $("#form"), tipo = $("#f-tipo"), rowWhen = $("#row-when"), dateIn = $("#f-data");
  const pad = (n) => String(n).padStart(2, "0");
  const todayStr = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  dateIn.min = todayStr;
  const syncTipo = () => { rowWhen.hidden = tipo.value === "Dúvida"; };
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
    let first = null;
    const check = (id, msg) => { if (!setErr(id, msg)) first = first || id; };
    check("nome", d.nome.trim().length < 2 ? "Digite seu nome." : "");
    if (d.tipo === "Encomenda") {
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
        const m = toMin(d.hora);
        if (m < toMin(hh[0]) || m >= toMin(hh[1])) hm = `Neste dia atendemos das ${fmt(hh[0])} às ${fmt(hh[1])}.`;
      }
      check("hora", hm);
      check("msg", d.msg.trim().length < 3 ? "Conte o que você quer encomendar." : "");
    } else {
      setErr("data", ""); setErr("hora", "");
      check("msg", d.msg.trim().length < 3 ? "Escreva sua dúvida." : "");
    }
    if (first) $("#f-" + first).focus();
    return first ? null : d;
  };

  const sent = $("#sent"), sentText = $("#sent-text"), sentLink = $("#sent-link"), sentHelp = $("#sent-help"), copyBtn = $("#copy");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = validate();
    if (!d) { sent.hidden = true; return; }
    const lines = [`Olá, ${C.nome || ""}! Meu nome é ${d.nome.trim()}.`];
    if (d.tipo === "Encomenda") {
      const [y, m, dd] = d.data.split("-");
      lines.push("Gostaria de fazer uma encomenda:", d.msg.trim(), `Retirada: ${dd}/${m}/${y} às ${d.hora}`);
    } else lines.push(d.msg.trim());
    const text = lines.join("\n");
    sentText.textContent = text;
    sentLink.href = contactUrl(text);
    if (wa) {
      sentHelp.innerHTML = "<strong>Mensagem pronta.</strong> Toque em enviar para abrir a conversa no WhatsApp.";
      sentLink.textContent = "Enviar no WhatsApp";
    } else {
      sentHelp.innerHTML = "<strong>Mensagem pronta.</strong> Copie o texto e cole na conversa do Instagram.";
      sentLink.textContent = "Abrir o Direct do Instagram";
    }
    sent.hidden = false;
    copyBtn.textContent = "Copiar texto";
    copyBtn.focus();
  });
  form.addEventListener("input", (e) => { if (e.target.getAttribute("aria-invalid") === "true") setErr(e.target.id.replace("f-", ""), ""); });

  copyBtn.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(sentText.textContent); copyBtn.textContent = "Copiado!"; }
    catch { copyBtn.textContent = "Selecione e copie o texto"; }
  });
}
