(function () {
  const DATA = window.IMPERIO_PORTAL_DATA || { especies: [], atos: [], anosPadrao: [1952] };

  const ICONS = {
    book: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
    edit: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>`,
    "file-text": `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
    scale: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v18"/><path d="M5 7h14"/><path d="M3 14l2-7 2 7a2 2 0 0 1-4 0z"/><path d="M17 14l2-7 2 7a2 2 0 0 1-4 0z"/></svg>`,
    list: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>`,
    shield: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    stamp: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="14" width="16" height="4" rx="1"/><path d="M9 14V9a3 3 0 0 1 6 0v5"/><line x1="4" y1="21" x2="20" y2="21"/></svg>`,
    crown: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 18h20l-2-11-5 4-3-6-3 6-5-4-2 11z"/><line x1="2" y1="21" x2="22" y2="21"/></svg>`,
    folder: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>`
  };

  function getParam(name) {
    return new URLSearchParams(window.location.search).get(name);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function normalizeSearch(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  /* Acessibilidade persistente */
  function initAccessibility() {
    if (localStorage.getItem("imperio_high_contrast") === "1" && !document.body.classList.contains("layout-classico")) {
      document.body.classList.add("high-contrast");
    }

    const savedSize = parseInt(localStorage.getItem("imperio_font_size") || "16", 10);
    if (!isNaN(savedSize)) {
      document.documentElement.style.setProperty("--reader-font-size", savedSize + "px");
    }

    document.querySelectorAll("[data-toggle-contrast]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const active = document.body.classList.toggle("high-contrast");
        localStorage.setItem("imperio_high_contrast", active ? "1" : "0");
      });
    });

    const incBtn = document.querySelector("[data-font-inc]");
    const decBtn = document.querySelector("[data-font-dec]");
    if (incBtn) incBtn.addEventListener("click", () => adjustFont(2));
    if (decBtn) decBtn.addEventListener("click", () => adjustFont(-2));
  }

  function adjustFont(delta) {
    const current = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--reader-font-size") || "16", 10);
    const next = Math.min(24, Math.max(12, current + delta));
    document.documentElement.style.setProperty("--reader-font-size", next + "px");
    localStorage.setItem("imperio_font_size", String(next));
  }

  /* Acordeão lateral */
  function initSidebarAccordion() {
    document.querySelectorAll(".accordion-trigger").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const item = trigger.closest(".accordion-item");
        const isOpen = item.classList.toggle("open");
        trigger.setAttribute("aria-expanded", String(isOpen));
      });
    });
  }

  /* Renderização da Home */
  function initHome() {
    const grid = document.getElementById("species-grid");
    if (grid) {
      grid.innerHTML = DATA.especies
        .map((esp) => {
          const icon = ICONS[esp.icone] || ICONS["file-text"];
          return `
            <a class="species-card" href="categoria.html?tipo=${encodeURIComponent(esp.id)}">
              <span class="species-card-icon" aria-hidden="true">${icon}</span>
              <span>${escapeHtml(esp.nome)}</span>
            </a>
          `;
        })
        .join("");
    }

    const searchInput = document.getElementById("portal-search-input");
    const clearBtn = document.getElementById("portal-search-clear");
    const resultsBox = document.getElementById("portal-search-results");

    if (searchInput && resultsBox) {
      const renderSearch = () => {
        const q = normalizeSearch(searchInput.value.trim());
        if (clearBtn) clearBtn.style.display = q ? "inline-block" : "none";

        if (!q) {
          resultsBox.classList.remove("visible");
          resultsBox.innerHTML = "";
          return;
        }

        const matches = DATA.atos.filter((ato) => {
          const hay = normalizeSearch(`${ato.titulo} ${ato.numeroCurto} ${ato.codigo} ${ato.ementa} ${ato.ano}`);
          return hay.includes(q);
        });

        if (matches.length === 0) {
          resultsBox.innerHTML = `<p style="margin:0;color:#4b5563;">Nenhum ato encontrado para "<strong>${escapeHtml(searchInput.value)}</strong>".</p>`;
        } else {
          resultsBox.innerHTML = matches
            .map(
              (ato) => `
              <div class="search-result-item">
                <a class="search-result-title" href="ato.html?id=${encodeURIComponent(ato.id)}">${escapeHtml(ato.titulo)}</a>
                <div class="search-result-meta">${escapeHtml(ato.ementa)}</div>
              </div>
            `
            )
            .join("");
        }
        resultsBox.classList.add("visible");
      };

      searchInput.addEventListener("input", renderSearch);
      if (clearBtn) {
        clearBtn.addEventListener("click", () => {
          searchInput.value = "";
          renderSearch();
          searchInput.focus();
        });
      }
    }
  }

  /* Renderização da Página de Categoria (contínuo cards, contínuo tabela, filtrado por ano) */
  function initCategoria() {
    const container = document.getElementById("categoria-content");
    if (!container) return;

    const tipo = getParam("tipo") || "leis";
    const anoParam = getParam("ano");
    const especie = DATA.especies.find((e) => e.id === tipo) || DATA.especies[0];

    document.title = `${especie.tituloPagina} — Portal da Legislação do Império`;
    const breadcrumbEl = document.getElementById("breadcrumb-current");
    if (breadcrumbEl) breadcrumbEl.textContent = especie.nome;

    const atosCategoria = DATA.atos
      .filter((a) => a.categorias.includes(especie.id))
      .sort((a, b) => b.ano - a.ano || b.mes - a.mes);

    let html = `
      <h2 class="section-heading">${escapeHtml(especie.tituloPagina)}</h2>
      <div class="info-callout">${escapeHtml(especie.descricao)}</div>
    `;

    if (especie.modoLista === "continuo-cards") {
      if (atosCategoria.length === 0) {
        html += `<div class="info-callout">Nenhum ato publicado nesta espécie até o momento.</div>`;
      } else {
        html += `<div class="continuous-list">` +
          atosCategoria
            .map(
              (ato) => `
            <div class="continuous-item">
              <div class="continuous-item-left">
                <span class="species-card-icon" aria-hidden="true">${ICONS[especie.icone] || ICONS.book}</span>
                <div>
                  <h3 class="continuous-item-title">${escapeHtml(ato.numeroCurto)}</h3>
                  <p class="continuous-item-sub">${escapeHtml(ato.ementa)}</p>
                </div>
              </div>
              <a class="continuous-item-action" href="ato.html?id=${encodeURIComponent(ato.id)}">Acessar →</a>
            </div>
          `
            )
            .join("") +
          `</div>`;
      }
      container.innerHTML = html;
      return;
    }

    if (especie.modoLista === "continuo-tabela") {
      html += renderTabelaAtos(atosCategoria);
      container.innerHTML = html;
      return;
    }

    const anosDisponiveis = Array.from(new Set([...DATA.anosPadrao, ...atosCategoria.map((a) => a.ano)])).sort((a, b) => b - a);
    const anoAtivo = anoParam ? parseInt(anoParam, 10) : (atosCategoria[0]?.ano || DATA.anoCorrente);

    html = `
      <h2 class="section-heading">${escapeHtml(especie.tituloPagina)} — ${anoAtivo}</h2>
      <div class="info-callout">${escapeHtml(especie.descricao)}</div>
      <div class="pill-card">
        <div class="pill-grid" id="year-pills">
          ${anosDisponiveis
            .map(
              (ano) => `
            <button type="button" class="pill-btn ${ano === anoAtivo ? "active" : ""}" data-year="${ano}">${ano}</button>
          `
            )
            .join("")}
        </div>
      </div>
      ${renderTabelaAtos(atosCategoria.filter((a) => a.ano === anoAtivo))}
    `;

    container.innerHTML = html;
    container.querySelectorAll("[data-year]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const y = btn.getAttribute("data-year");
        window.location.href = `categoria.html?tipo=${encodeURIComponent(especie.id)}&ano=${encodeURIComponent(y)}`;
      });
    });
  }

  function renderTabelaAtos(lista) {
    if (!lista || lista.length === 0) {
      return `<div class="pill-card"><p style="margin:0;color:#4b5563;">Não há atos cadastrados para o recorte selecionado.</p></div>`;
    }
    return `
      <div class="acts-table-wrap">
        <table class="acts-table">
          <thead>
            <tr>
              <th>Nº DO ATO</th>
              <th>EMENTA</th>
            </tr>
          </thead>
          <tbody>
            ${lista
              .map(
                (ato) => `
              <tr>
                <td class="col-numero">
                  <a class="act-number-link" href="ato.html?id=${encodeURIComponent(ato.id)}">${escapeHtml(ato.numeroCurto)}</a>
                  <span class="act-pub-date">${escapeHtml(ato.publicacaoDoi)}</span>
                </td>
                <td>
                  <div>${escapeHtml(ato.ementa)}</div>
                  <div class="act-ementa-links">
                    <a href="classico.html?id=${encodeURIComponent(ato.id)}">Texto no layout clássico</a>
                    ${
                      ato.textoOriginalExterno
                        ? `<a href="${escapeHtml(ato.textoOriginalExterno)}" target="_blank" rel="noopener noreferrer">(TEXTO ORIGINAL) ↗</a>`
                        : ""
                    }
                  </div>
                </td>
              </tr>
            `
              )
              .join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  /* Renderização do Diário Oficial / Resenha Diária (Mês e Ano + Seções I, II, III) */
  function initDiarioOficial() {
    const container = document.getElementById("diario-content");
    if (!container) return;

    const meses = [
      "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
      "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
    ];

    let anoSel = parseInt(getParam("ano") || "1952", 10);
    let mesSel = parseInt(getParam("mes") || "11", 10);
    let secaoSel = getParam("secao") || "Todas";

    const anosDisponiveis = Array.from(new Set([1952, 1951, 1950, 1892, 1888])).sort((a, b) => b - a);

    const render = () => {
      const filtrados = DATA.atos.filter((a) => {
        const matchAno = a.ano === anoSel;
        const matchMes = mesSel === 0 ? true : a.mes === mesSel;
        const matchSecao = secaoSel === "Todas" ? true : a.secaoDoi === secaoSel;
        return matchAno && matchMes && matchSecao;
      });

      const mesLabel = mesSel === 0 ? "Todos os meses" : meses[mesSel - 1];

      container.innerHTML = `
        <h2 class="section-heading">Resenha Diária — Diário Oficial do Império (${anoSel})</h2>
        <div class="info-callout">
          Atos publicados no Diário Oficial do Império ao longo de ${anoSel}, mês a mês, organizados conforme o Decreto-Lei Imperial nº 19/1952 (Seções I, II e III).
        </div>

        <div class="pill-card">
          <strong style="display:block;font-size:0.84rem;margin-bottom:8px;color:#071d41;">Mês (${escapeHtml(mesLabel)}):</strong>
          <div class="pill-grid">
            <button type="button" class="pill-btn ${mesSel === 0 ? "active" : ""}" data-mes="0">Todos</button>
            ${meses
              .map(
                (nome, idx) => `
              <button type="button" class="pill-btn ${mesSel === idx + 1 ? "active" : ""}" data-mes="${idx + 1}">${nome}</button>
            `
              )
              .join("")}
          </div>
        </div>

        <div class="pill-card">
          <strong style="display:block;font-size:0.84rem;margin-bottom:8px;color:#071d41;">Ano:</strong>
          <div class="pill-grid">
            ${anosDisponiveis
              .map(
                (ano) => `
              <button type="button" class="pill-btn ${ano === anoSel ? "active" : ""}" data-dyear="${ano}">${ano}</button>
            `
              )
              .join("")}
          </div>
        </div>

        <div class="pill-card">
          <strong style="display:block;font-size:0.84rem;margin-bottom:8px;color:#071d41;">Seção do Diário Oficial do Império:</strong>
          <div class="pill-grid">
            ${["Todas", "Seção I", "Seção II", "Seção III"]
              .map(
                (sec) => `
              <button type="button" class="pill-btn ${secaoSel === sec ? "active" : ""}" data-secao="${sec}">${sec}</button>
            `
              )
              .join("")}
          </div>
        </div>

        ${renderTabelaAtos(filtrados)}
      `;

      container.querySelectorAll("[data-mes]").forEach((b) =>
        b.addEventListener("click", () => {
          mesSel = parseInt(b.getAttribute("data-mes"), 10);
          render();
        })
      );
      container.querySelectorAll("[data-dyear]").forEach((b) =>
        b.addEventListener("click", () => {
          anoSel = parseInt(b.getAttribute("data-dyear"), 10);
          render();
        })
      );
      container.querySelectorAll("[data-secao]").forEach((b) =>
        b.addEventListener("click", () => {
          secaoSel = b.getAttribute("data-secao");
          render();
        })
      );
    };

    render();
  }

  /* Formatação estruturada de artigos e geração automática de sumário */
  function formatActBody(rawText, isClassic) {
    const lines = rawText.split(/\n/);
    const toc = [];
    let artCount = 0;
    let headingCount = 0;

    const htmlLines = lines
      .map((line) => {
        const t = line.trim();
        if (!t) return "";

        if (/^(TÍTULO|CAPÍTULO|Capítulo|Seção|CARTA DE LEI|CONSTITUIÇÃO POLÍTICA|EM NOME DA)/i.test(t) && t.length < 130) {
          headingCount += 1;
          const id = `sec-${headingCount}`;
          if (/^(TÍTULO|CAPÍTULO|Capítulo|Seção)/i.test(t)) {
            toc.push({ id, label: t, type: "heading" });
          }
          return `<p id="${id}" class="act-heading-center">${escapeHtml(t)}</p>`;
        }

        const artMatch = t.match(/^(Art\.\s*\d+[º°]?\.?)\s*(.*)$/);
        if (artMatch) {
          artCount += 1;
          const id = `art-${artCount}`;
          toc.push({ id, label: artMatch[1].replace(/\.$/, ""), type: "article" });
          const anchorHtml = isClassic
            ? ""
            : `<a class="article-anchor-tag" href="#${id}" title="Link direto para este artigo">#</a>`;
          return `<p id="${id}" class="act-article">${anchorHtml}<strong>${escapeHtml(artMatch[1])}</strong> ${escapeHtml(artMatch[2])}</p>`;
        }

        if (/^([IVXLCDM]+\s*[—–-]|§\s*\d+[º°]?|Parágrafo único)/i.test(t)) {
          return `<p class="act-inciso">${escapeHtml(t)}</p>`;
        }

        if (/^(Este texto não substitui|Este texto é o originalmente publicado)/i.test(t)) {
          return `<p class="act-notice">${escapeHtml(t)}</p>`;
        }

        if (/^(IMPERADOR COM GUARDA|V\.EX\.ª|PRINCESA IMPERIAL REGENTE|ISABEL I, IMPERATRIZ)/i.test(t)) {
          return `<p class="act-signature">${escapeHtml(t)}</p>`;
        }

        return `<p>${escapeHtml(t)}</p>`;
      })
      .filter(Boolean)
      .join("\n");

    return { htmlLines, toc, artCount };
  }

  /* Leitor Moderno (ato.html) */
  function initLeitorModerno() {
    const bodyEl = document.getElementById("modern-act-container");
    if (!bodyEl) return;

    const id = getParam("id") || "constituicao-1952";
    const ato = DATA.atos.find((a) => a.id === id) || DATA.atos[0];

    document.title = `${ato.numeroCurto} — Portal da Legislação do Império`;

    const classicBtn = document.getElementById("btn-to-classic");
    if (classicBtn) classicBtn.href = `classico.html?id=${encodeURIComponent(ato.id)}`;

    const bc = document.getElementById("breadcrumb-act");
    if (bc) bc.textContent = ato.numeroCurto;

    const { htmlLines, toc, artCount } = formatActBody(ato.texto, false);

    const tocSummary = document.getElementById("toc-summary-label");
    const tocList = document.getElementById("toc-list");
    if (tocSummary) tocSummary.textContent = `Sumário (${artCount} artigos)`;
    if (tocList) {
      tocList.innerHTML = toc
        .map((item) => `<a href="#${item.id}">${escapeHtml(item.label)}</a>`)
        .join("");
    }

    const originalBadge = ato.textoOriginalExterno
      ? `<a class="badge-original-link" href="${escapeHtml(ato.textoOriginalExterno)}" target="_blank" rel="noopener noreferrer">(TEXTO ORIGINAL) — Abrir fonte oficial no Planalto ↗</a>`
      : "";

    bodyEl.innerHTML = `
      <h2 class="act-modern-title">${escapeHtml(ato.titulo)}</h2>
      <div class="act-action-badges">
        ${originalBadge}
        <a class="btn-outline" href="classico.html?id=${encodeURIComponent(ato.id)}">Ver em Texto Original / Layout Clássico</a>
      </div>
      <div class="act-modern-ementa">${escapeHtml(ato.ementa)}</div>
      <div class="act-body">${htmlLines}</div>
    `;

    if (window.location.hash) {
      const target = document.getElementById(window.location.hash.slice(1));
      if (target) target.scrollIntoView();
    }
  }

    /* Leitor Clássico estilo Planalto (classico.html — SEM VLibras) */
  function initLeitorClassico() {
    const container = document.getElementById("classic-act-container");
    if (!container) return;

    const id = getParam("id") || "constituicao-1952";
    const ato = DATA.atos.find((a) => a.id === id) || DATA.atos[0];

    document.title = `${ato.numeroCurto} — Layout Clássico | Império.gov.br`;

    const backBtn = document.getElementById("btn-back-modern");
    if (backBtn) backBtn.href = `ato.html?id=${encodeURIComponent(ato.id)}`;

    const listSelect = document.getElementById("classic-act-selector");
    if (listSelect) {
      listSelect.innerHTML = DATA.atos
        .map(
          (a) => `<option value="${escapeHtml(a.id)}" ${a.id === ato.id ? "selected" : ""}>${escapeHtml(a.numeroCurto)}</option>`
        )
        .join("");
      listSelect.addEventListener("change", () => {
        window.location.href = `classico.html?id=${encodeURIComponent(listSelect.value)}`;
      });
    }

    const { htmlLines } = formatActBody(ato.texto, true);

    const externalOriginalHtml = ato.textoOriginalExterno
      ? `<a href="${escapeHtml(ato.textoOriginalExterno)}" target="_blank" rel="noopener noreferrer">(TEXTO ORIGINAL)</a>`
      : `<span>(TEXTO ORIGINAL NO PADRÃO CLÁSSICO)</span>`;

    container.innerHTML = `
      <div class="classico-act-title">${escapeHtml(ato.titulo)}</div>
      <div class="classico-links-top">
        ${externalOriginalHtml}
        <a href="ato.html?id=${encodeURIComponent(ato.id)}">Texto compilado no layout moderno</a>
      </div>
      <div class="classico-ementa">${escapeHtml(ato.ementa)}</div>
      <div class="act-body">${htmlLines}</div>
    `;
  }

  document.addEventListener("DOMContentLoaded", () => {
    initAccessibility();
    initSidebarAccordion();
    initHome();
    initCategoria();
    initDiarioOficial();
    initLeitorModerno();
    initLeitorClassico();
  });
})();
