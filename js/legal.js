/* ==========================================================================
   Aviso de cookies, preferências, "Reduzir animações" e dados das páginas legais
   Carregado em todas as páginas.
   ========================================================================== */
{
  const C = window.CAFE || {};
  const KEY = "pp-consent";
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY) || "null"); } catch { return null; } };
  const save = (v) => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch {} };

  /* Consentimento disponível para scripts futuros (ex.: estatísticas). Hoje nada opcional é carregado. */
  window.ppConsent = () => read() || { essenciais: true, estatistica: false };

  /* ---------- Aviso de cookies ---------- */
  const banner = document.createElement("section");
  banner.className = "cookie";
  banner.setAttribute("role", "dialog");
  banner.setAttribute("aria-live", "polite");
  banner.setAttribute("aria-labelledby", "cookie-t");
  banner.hidden = true;
  banner.innerHTML = `
    <h2 id="cookie-t">Cookies e privacidade</h2>
    <p>Usamos apenas armazenamento essencial para o site funcionar (por exemplo, lembrar esta escolha). Não usamos cookies de publicidade nem rastreamento. Ferramentas opcionais, como estatísticas de visita, só serão ativadas com o seu consentimento. <a href="cookies.html">Política de Cookies</a></p>
    <label class="cookie-opt"><input type="checkbox" id="cookie-stats"> Permitir estatísticas de visita anônimas (quando disponíveis)</label>
    <div class="cookie-btns">
      <button type="button" class="btn btn-light" data-c-accept>Aceitar</button>
      <button type="button" class="btn btn-ghost" data-c-reject>Recusar opcionais</button>
      <button type="button" class="btn btn-ghost" data-c-save>Salvar escolha</button>
    </div>`;
  document.body.appendChild(banner);
  const stats = banner.querySelector("#cookie-stats");
  let opener = null;
  const close = (choice) => {
    save({ essenciais: true, estatistica: choice, data: new Date().toISOString() });
    banner.hidden = true;
    if (opener) opener.focus();
  };
  const open = (from) => {
    opener = from || null;
    stats.checked = Boolean((read() || {}).estatistica);
    banner.hidden = false;
    banner.querySelector("[data-c-accept]").focus();
  };
  banner.querySelector("[data-c-accept]").addEventListener("click", () => close(true));
  banner.querySelector("[data-c-reject]").addEventListener("click", () => close(false));
  banner.querySelector("[data-c-save]").addEventListener("click", () => close(stats.checked));
  banner.addEventListener("keydown", (e) => { if (e.key === "Escape" && read()) { banner.hidden = true; if (opener) opener.focus(); } });
  document.querySelectorAll("[data-cookie-prefs]").forEach((b) => b.addEventListener("click", () => open(b)));
  if (!read()) { banner.hidden = false; }

  /* ---------- Reduzir animações (preferência salva no navegador) ---------- */
  const root = document.documentElement;
  document.querySelectorAll("[data-calm-toggle]").forEach((b) => {
    const label = () => (b.textContent = root.classList.contains("calm") ? "Ativar animações" : "Reduzir animações");
    label();
    b.setAttribute("aria-pressed", root.classList.contains("calm") ? "true" : "false");
    b.addEventListener("click", () => {
      const on = !root.classList.contains("calm");
      try { localStorage.setItem("pp-calm", on ? "1" : "0"); } catch {}
      location.reload();
    });
  });

  /* ---------- Páginas legais: dados da empresa ---------- */
  document.querySelectorAll("[data-l]").forEach((el) => {
    const v = C[el.dataset.l];
    if (v) el.textContent = v;
    else { el.textContent = "a preencher"; el.classList.add("pending"); }
  });
  const y = document.getElementById("year");
  if (y && !y.textContent) y.textContent = new Date().getFullYear();
}
