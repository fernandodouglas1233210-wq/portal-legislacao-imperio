const ATOS_LEGISLATIVOS = [
  {
    id: "constituicao-1952",
    numero: "Constituição de 1952",
    data: "1952",
    ano: "1952",
    mes: "11",
    categorias: ["constituicoes-anteriores", "resenha-diaria"],
    ementa: "Constituição Política do Império do Brasil, promulgada e sancionada em 1952.",
    linkOriginal: "",
    textoHtml: `
      <h2>Constituição Política do Império do Brasil (1952)</h2>
      <p><strong>Presidência do Parlamento — Secretaria de Estado dos Negócios — Subsecretaria para Assuntos Jurídicos</strong></p>
      <p>Texto constitucional histórico incorporado ao acervo do Portal da Legislação do Império a partir do registro publicado no Blogger oficial.</p>
      <p><strong>Art. 1º</strong> O Império do Brasil é a associação política de todos os cidadãos brasileiros, formando uma nação livre, soberana e independente.</p>
    `
  },
  {
    id: "del-17-1952",
    numero: "Decreto-Lei Imperial nº 17",
    data: "29 de novembro de 1952",
    ano: "1952",
    mes: "11",
    categorias: ["decretos-leis", "resenha-diaria"],
    ementa: "Dispõe sobre a transição e a vigência da Constituição Política do Império do Brasil de 1952.",
    linkOriginal: "",
    textoHtml: `
      <h2>Decreto-Lei Imperial nº 17, de 29 de novembro de 1952</h2>
      <p>Dispõe sobre a transição e a vigência da Constituição Política do Império do Brasil de 1952.</p>
      <p><strong>Art. 1º</strong> Fica formalizada a adoção do novo texto constitucional imperial, preservando-se os atos regulares praticados sob a égide anterior.</p>
    `
  },
  {
    id: "del-14-1892",
    numero: "Decreto-Lei Imperial nº 14",
    data: "15 de março de 1892",
    ano: "1892",
    mes: "03",
    categorias: ["decretos-leis", "leis-imperio-historico", "resenha-diaria"],
    ementa: "Ato normativo histórico do acervo imperial registrado no portal do Blogger.",
    linkOriginal: "",
    textoHtml: `
      <h2>Decreto-Lei Imperial nº 14, de 15 de março de 1892</h2>
      <p>Ato normativo histórico incorporado ao acervo do Portal da Legislação do Império.</p>
      <p><strong>Art. 1º</strong> Mantêm-se catalogados neste portal os termos constantes do registro original do acervo imperial.</p>
    `
  },
  {
    id: "lei-3353-1888",
    numero: "Lei nº 3.353",
    data: "13 de maio de 1888",
    ano: "1888",
    mes: "05",
    categorias: ["leis-ordinarias", "leis-imperio-historico", "resenha-diaria"],
    ementa: "Declara extinta a escravidão no Brasil (texto com grafia atualizada; utilize 'Ver texto original' para abrir o registro no Planalto).",
    linkOriginal: "https://www.planalto.gov.br/ccivil_03/leis/lim/lim3353.htm",
    textoHtml: `
      <h2>Lei nº 3.353, de 13 de maio de 1888</h2>
      <p>Declara extinta a escravidão no Brasil.</p>
      <p>A Princesa Imperial Regente, em nome de Sua Majestade o Imperador o Senhor D. Pedro II, faz saber a todos os súditos do Império que a Assembleia Geral decretou e ela sancionou a lei seguinte:</p>
      <p><strong>Art. 1º</strong> É declarada extinta desde a data desta lei a escravidão no Brasil.</p>
      <p><strong>Art. 2º</strong> Revogam-se as disposições em contrário.</p>
      <p>Manda, portanto, a todas as autoridades, a quem o conhecimento e execução da referida lei pertencer, que a cumpram e façam cumprir e guardar tão inteiramente como nela se contém.</p>
      <p>Dada no Palácio do Rio de Janeiro, em 13 de maio de 1888, 67º da Independência e do Império.</p>
      <p><strong>PRINCESA IMPERIAL REGENTE</strong><br />Rodrigo Augusto da Silva</p>
    `
  }
];
const CATEGORIAS_CONFIG = {
  "leis-ordinarias": {
    titulo: "Leis Ordinárias",
    descricao: "Normas gerais aprovadas pelo Parlamento e sancionadas pelo Poder Imperial, organizadas por ano.",
    modo: "por-ano"
  },
  "leis-delegadas": {
    titulo: "Leis Delegadas",
    descricao: "Atos normativos editados por delegação expressa, exibidos em listagem contínua sem separação por ano.",
    modo: "sem-separacao"
  },
  "decretos-leis": {
    titulo: "Decretos-Leis Imperiais",
    descricao: "Atos com força de lei do acervo imperial, separados por ano de publicação.",
    modo: "por-ano"
  },
  "decretos": {
    titulo: "Decretos Imperiais",
    descricao: "Decretos expedidos pela Coroa e pela Secretaria de Estado dos Negócios, separados por ano.",
    modo: "por-ano"
  },
  "cartas-lei": {
    titulo: "Cartas de Lei e Alvarás",
    descricao: "Cartas de lei e atos solenes históricos, exibidos sem separação por ano.",
    modo: "sem-separacao"
  },
  "constituicoes-anteriores": {
    titulo: "Constituições e Cartas Históricas",
    descricao: "Textos constitucionais e históricos do acervo do Império.",
    modo: "sem-separacao"
  },
  "leis-imperio-historico": {
    titulo: "Leis do Primeiro e Segundo Reinado",
    descricao: "Legislação histórica do acervo imperial, filtrável por ano.",
    modo: "por-ano"
  },
  "resenha-diaria": {
    titulo: "Diário Oficial / Resenha Diária",
    descricao: "Acompanhamento de atos normativos por mês e ano.",
    modo: "por-mes-ano"
  },
  "casa-imperial": {
    titulo: "Casa Imperial e Nobiliarquia",
    descricao: "Atos e registros referentes à Casa Imperial e à nobiliarquia.",
    modo: "sem-separacao"
  }
};

const MESES_NOMES = {
  "01": "Janeiro", "02": "Fevereiro", "03": "Março", "04": "Abril",
  "05": "Maio", "06": "Junho", "07": "Julho", "08": "Agosto",
  "09": "Setembro", "10": "Outubro", "11": "Novembro", "12": "Dezembro"
};

let atoAtualId = null;

function navegarPara(destino) {
  document.body.classList.remove("modo-classico-ativo");
  document.getElementById("view-home").hidden = destino !== "home";
  document.getElementById("view-categoria").hidden = true;
  document.getElementById("view-ato-normal").hidden = true;
  document.getElementById("view-ato-classico").hidden = true;
  if (destino === "home") {
    document.getElementById("breadcrumb-lista").innerHTML = `<a href="#" onclick="navegarPara('home'); return false;">🏠 Página Inicial</a> › Portal da Legislação do Império`;
  }
}

function abrirCategoria(catId) {
  const cfg = CATEGORIAS_CONFIG[catId] || {
    titulo: "Legislação",
    descricao: "Atos catalogados no portal.",
    modo: "sem-separacao"
  };

  document.body.classList.remove("modo-classico-ativo");
  document.getElementById("view-home").hidden = true;
  document.getElementById("view-ato-normal").hidden = true;
  document.getElementById("view-ato-classico").hidden = true;
  document.getElementById("view-categoria").hidden = false;

  document.getElementById("cat-titulo").textContent = cfg.titulo;
  document.getElementById("cat-descricao").textContent = cfg.descricao;
  document.getElementById("breadcrumb-lista").innerHTML = `<a href="#" onclick="navegarPara('home'); return false;">🏠 Página Inicial</a> › ${cfg.titulo}`;

  const atosCat = ATOS_LEGISLATIVOS.filter(a => a.categorias.includes(catId));
  const boxMeses = document.getElementById("filtro-meses-box");
  const boxAnos = document.getElementById("filtro-anos-box");
  boxMeses.hidden = true;
  boxAnos.hidden = true;
  boxMeses.innerHTML = "";
  boxAnos.innerHTML = "";

  if (cfg.modo === "sem-separacao") {
    document.getElementById("indicador-filtro").textContent = `Exibindo todos os atos (${atosCat.length})`;
    renderizarTabelaAtos(atosCat);
    return;
  }

  const anosDisponiveis = [...new Set(atosCat.map(a => a.ano))].sort().reverse();
  let mesSelecionado = anosDisponiveis.length ? (atosCat.find(a => a.ano === anosDisponiveis[0])?.mes || "11") : "11";
  let anoSelecionado = anosDisponiveis[0] || "1952";

  if (cfg.modo === "por-mes-ano") {
    boxMeses.hidden = false;
    Object.keys(MESES_NOMES).forEach(m => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn-filtro" + (m === mesSelecionado ? " ativo" : "");
      btn.textContent = MESES_NOMES[m];
      btn.onclick = () => {
        mesSelecionado = m;
        atualizarBotoesFiltro(boxMeses, m);
        filtrarPorMesAno(atosCat, mesSelecionado, anoSelecionado);
      };
      boxMeses.appendChild(btn);
    });
  }

  boxAnos.hidden = false;
  anosDisponiveis.forEach(ano => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-filtro" + (ano === anoSelecionado ? " ativo" : "");
    btn.textContent = ano;
    btn.onclick = () => {
      anoSelecionado = ano;
      atualizarBotoesFiltro(boxAnos, ano);
      if (cfg.modo === "por-mes-ano") {
        filtrarPorMesAno(atosCat, mesSelecionado, anoSelecionado);
      } else {
        const filtrados = atosCat.filter(a => a.ano === anoSelecionado);
        document.getElementById("indicador-filtro").textContent = `Ano selecionado: ${anoSelecionado}`;
        renderizarTabelaAtos(filtrados);
      }
    };
    boxAnos.appendChild(btn);
  });

  if (cfg.modo === "por-mes-ano") {
    filtrarPorMesAno(atosCat, mesSelecionado, anoSelecionado);
  } else {
    const iniciais = atosCat.filter(a => a.ano === anoSelecionado);
    document.getElementById("indicador-filtro").textContent = anoSelecionado ? `Ano selecionado: ${anoSelecionado}` : "Nenhum ato cadastrado nesta categoria";
    renderizarTabelaAtos(iniciais);
  }
}

function atualizarBotoesFiltro(container, valorAtivo) {
  [...container.querySelectorAll("button")].forEach(b => {
    b.classList.toggle("ativo", b.textContent === valorAtivo || MESES_NOMES[valorAtivo] === b.textContent);
  });
}

function filtrarPorMesAno(atosCat, mes, ano) {
  const filtrados = atosCat.filter(a => a.mes === mes && a.ano === ano);
  document.getElementById("indicador-filtro").textContent = `Período selecionado: ${MESES_NOMES[mes]} de ${ano}`;
  renderizarTabelaAtos(filtrados);
}

function renderizarTabelaAtos(lista) {
  const tbody = document.getElementById("tabela-atos-corpo");
  if (!lista.length) {
    tbody.innerHTML = `<tr><td colspan="2">Nenhum ato encontrado para este filtro no momento.</td></tr>`;
    return;
  }
  tbody.innerHTML = lista.map(ato => `
    <tr>
      <td><a href="#" onclick="abrirAto('${ato.id}', false); return false;">${ato.numero}</a><br /><small>${ato.data}</small></td>
      <td>${ato.ementa}</td>
    </tr>
  `).join("");
    }
function abrirAto(atoId, iniciarClassico = false) {
  const ato = ATOS_LEGISLATIVOS.find(a => a.id === atoId);
  if (!ato) return;
  atoAtualId = ato.id;

  document.getElementById("view-home").hidden = true;
  document.getElementById("view-categoria").hidden = true;
  document.getElementById("breadcrumb-lista").innerHTML = `<a href="#" onclick="navegarPara('home'); return false;">🏠 Página Inicial</a> › ${ato.numero}`;

  document.getElementById("texto-ato-normal-corpo").innerHTML = ato.textoHtml;
  document.getElementById("texto-ato-classico-corpo").innerHTML = ato.textoHtml;

  const btnOriginalNormal = document.getElementById("btn-texto-original-externo");
  const linkOriginalClassico = document.getElementById("link-original-classico");
  const temLink = Boolean(ato.linkOriginal && ato.linkOriginal.trim() !== "");

  btnOriginalNormal.hidden = !temLink;
  linkOriginalClassico.hidden = !temLink;
  if (temLink) {
    btnOriginalNormal.href = ato.linkOriginal;
    linkOriginalClassico.href = ato.linkOriginal;
  }

  alternarModoClassico(iniciarClassico);
}

function alternarModoClassico(ativar) {
  document.body.classList.toggle("modo-classico-ativo", ativar);
  document.getElementById("view-ato-normal").hidden = ativar;
  document.getElementById("view-ato-classico").hidden = !ativar;
  window.scrollTo(0, 0);
}

function alternarAltoContraste() {
  document.body.classList.toggle("alto-contraste");
}

function executarBusca(termo) {
  const box = document.getElementById("resultados-busca");
  const limpo = (termo || "").trim().toLowerCase();
  if (!limpo) {
    box.hidden = true;
    box.innerHTML = "";
    return;
  }
  const encontrados = ATOS_LEGISLATIVOS.filter(a =>
    a.numero.toLowerCase().includes(limpo) ||
    a.ementa.toLowerCase().includes(limpo) ||
    a.textoHtml.toLowerCase().includes(limpo)
  );
  box.hidden = false;
  if (!encontrados.length) {
    box.innerHTML = `<p>Nenhum ato encontrado para "${termo}".</p>`;
    return;
  }
  box.innerHTML = encontrados.map(a => `
    <div style="margin-bottom: 8px;">
      <a href="#" onclick="abrirAto('${a.id}', false); return false;"><strong>${a.numero}</strong> (${a.data})</a> — ${a.ementa}
    </div>
  `).join("");
}
