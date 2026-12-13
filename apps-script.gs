/**
 * AGP – Registro anônimo de perguntas (Google Apps Script)
 * ---------------------------------------------------------
 * Grava numa planilha Google o que as pessoas perguntam ao AGP:
 * perguntas respondidas, sem resposta, itens desconhecidos,
 * encaminhamentos, avaliações (👍/👎), demandas identificadas,
 * confirmadas ou recusadas e formulários gerados.
 * Trilha de auditoria: cada linha é um evento novo (nada é apagado ou
 * reescrito), e a coluna "Sessão" liga os eventos da mesma conversa.
 *
 * Como instalar: veja a seção "Registro das perguntas" do LEIA-ME.md.
 */

const ABA = "Registros";
const CABECALHO = ["Data/hora", "Tipo", "Pergunta", "Assunto", "Avaliação", "Página", "Sessão", "Versão da base"];
const TIPOS_VALIDOS = ["respondida", "sem_resposta", "regra_geral", "item_desconhecido", "encaminhado", "avaliacao", "classificacao", "classificacao_bem",
  "demanda_identificada", "demanda_confirmada", "demanda_recusada", "formulario_iniciado", "formulario_gerado", "formulario_pausado", "formulario_retomado",
  "formulario_descartado", "checklist", "glossario", "preferencia", "norma_antiga", "minuta_incompleta",
  "ia_interpretou", "ia_orientou", "ia_sem_base", "ia_esclarecimento", "ia_fora_escopo", "ia_indisponivel",
  "app_instalado", "avisos_ativados", "avisos_desativados"];

function doPost(e) {
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    // pedidos à IA (camadas 1 e 2, sugestões): tratados no arquivo "ia" (apps-script-ia.gs)
    if (d && d.acao) return ["inscrever", "desinscrever", "notificar"].indexOf(d.acao) >= 0 ? responderAcaoAvisos(d) : responderAcaoIA(d);
    // aprendizado contínuo: tratado no arquivo "aprendizado" (apps-script-aprendizado.gs)
    if (d && (d.tipo === "aprendizado" || d.tipo === "aprendizado_ia" || d.tipo === "aprendizado_recusa")) return responderAprendizado(d);
    // aceita só eventos conhecidos do AGP, com formato esperado (descarta envio estranho ou malicioso)
    if (!d || typeof d !== "object" || TIPOS_VALIDOS.indexOf(String(d.tipo)) < 0) return ContentService.createTextOutput("ignorado");
    const planilha = SpreadsheetApp.getActiveSpreadsheet();
    const aba = planilha.getSheetByName(ABA) || planilha.insertSheet(ABA);
    if (aba.getLastRow() === 0) {
      aba.appendRow(CABECALHO);
      aba.setFrozenRows(1);
    }
    aba.appendRow([
      new Date(),
      limpar(d.tipo, 40),
      limpar(d.pergunta, 500),
      limpar(d.assunto, 200),
      limpar(d.avaliacao, 20),
      limpar(d.pagina, 200),
      limpar(d.sessao, 20),
      limpar(d.versao, 40)
    ]);
    return ContentService.createTextOutput("ok");
  } catch (err) {
    return ContentService.createTextOutput("erro");
  }
}

// Evita fórmulas injetadas e textos muito longos
function limpar(valor, max) {
  let s = String(valor == null ? "" : valor).replace(/[\u0000-\u0008\u000B-\u001F]/g, " ").slice(0, max);
  if (/^\s*[=+\-@\t\r]/.test(s)) s = "'" + s;
  return s;
}

// Teste rápido: abre a URL do app no navegador e deve aparecer "AGP ativo".
function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.acao === "aprendizado") return listarAprendizado();   // o site busca os jeitos de perguntar já aprendidos
  if (p.acao) return responderGetIA(p);   // ex.: o editor buscando as sugestões (exige a CHAVE_EDITOR)
  return ContentService.createTextOutput("AGP ativo");
}

/* =====================================================================
   PAINEL DE MELHORIA CONTÍNUA (aba "Resumo")
   Menu "AGP" → "Atualizar resumo". Mostra o que mais se pergunta, o que
   o AGP não resolveu, onde ele interpretou errado (demanda recusada) e
   as avaliações. Use na revisão mensal da base.
   ===================================================================== */
function onOpen() {
  SpreadsheetApp.getUi().createMenu("AGP")
    .addItem("Atualizar resumo", "gerarResumo")
    .addSeparator()
    .addItem("IA: testar a conexão", "testarIA")
    .addItem("IA: importar os normativos publicados no site", "importarDocumentosDoSite")
    .addItem("IA: indexar documentos oficiais", "indexarDocumentos")
    .addItem("IA: analisar as perguntas da semana agora", "analisarSemanaAgora")
    .addItem("IA: instalar a análise semanal automática", "instalarAnaliseSemanal")
    .addSeparator()
    .addItem("Aprendizado: ver o que o AGP aprendeu", "abrirAprendizado")
    .addSeparator()
    .addItem("Avisos: testar a ligação com o Firebase", "testarAvisos")
    .addItem("Avisos: enviar notificação aos celulares", "enviarAvisoPeloMenu")
    .addToUi();
}

function gerarResumo() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const aba = ss.getSheetByName(ABA);
  if (!aba || aba.getLastRow() < 2) { SpreadsheetApp.getUi().alert("Ainda não há registros."); return; }
  const dados = aba.getRange(2, 1, aba.getLastRow() - 1, CABECALHO.length).getValues();
  const conta = (filtro, chave) => {
    const m = {};
    dados.filter(filtro).forEach(l => { const k = String(chave(l) || "(vazio)"); m[k] = (m[k] || 0) + 1; });
    return Object.entries(m).sort((a, b) => b[1] - a[1]);
  };
  const tipo = l => String(l[1]);
  const semSolucao = ["sem_resposta", "regra_geral", "item_desconhecido", "encaminhado"];

  const pos = dados.filter(l => tipo(l) === "avaliacao" && l[4] === "positiva").length;
  const neg = dados.filter(l => tipo(l) === "avaliacao" && l[4] === "negativa").length;
  const sessoes = new Set(dados.map(l => l[6]).filter(String)).size;
  const confirmadas = dados.filter(l => tipo(l) === "demanda_confirmada").length;
  const recusadas = dados.filter(l => tipo(l) === "demanda_recusada").length;

  const blocos = [
    ["INDICADORES", [
      ["Conversas (sessões)", sessoes],
      ["Demandas confirmadas", confirmadas],
      ["Demandas recusadas (AGP entendeu errado)", recusadas],
      ["Taxa de acerto na interpretação", (confirmadas + recusadas) ? Math.round(100 * confirmadas / (confirmadas + recusadas)) + "%" : "-"],
      ["Avaliações 👍", pos],
      ["Avaliações 👎", neg],
      ["Satisfação", (pos + neg) ? Math.round(100 * pos / (pos + neg)) + "%" : "-"],
      ["Encaminhamentos para a equipe", dados.filter(l => tipo(l) === "encaminhado").length],
      ["Formulários gerados", dados.filter(l => tipo(l) === "formulario_gerado").length]
    ]],
    ["EVENTOS POR TIPO", conta(() => true, tipo)],
    ["ASSUNTOS MAIS PROCURADOS (demanda confirmada)", conta(l => tipo(l) === "demanda_confirmada", l => l[3]).slice(0, 15)],
    ["ONDE O AGP ENTENDEU ERRADO (demanda recusada) → revisar exemplos", conta(l => tipo(l) === "demanda_recusada", l => l[3]).slice(0, 15)],
    ["AVALIAÇÕES NEGATIVAS POR ASSUNTO → revisar texto", conta(l => tipo(l) === "avaliacao" && l[4] === "negativa", l => l[3]).slice(0, 15)],
    ["PERGUNTAS NÃO RESOLVIDAS → criar ou ampliar assuntos", conta(l => semSolucao.indexOf(tipo(l)) >= 0, l => String(l[2]).toLowerCase().trim()).slice(0, 25)],
    ["ITENS DESCONHECIDOS NO CLASSIFICADOR → incluir no base.js", conta(l => tipo(l) === "item_desconhecido", l => l[3]).slice(0, 20)],
    ["FORMULÁRIOS: iniciados → gerados (os que mais abandonam → simplificar perguntas)", funilFormularios(dados)],
    ["PADRÕES DE FALHA (perguntas parecidas agrupadas) → criar ou ampliar assuntos", padroesDeFalha(dados, semSolucao)],
    ["PENDÊNCIAS MAIS COMUNS NA CONFERÊNCIA ANTES DE ENVIAR → reforçar orientação", contaPendencias(dados)],
    ["IA: CONSULTAS (interpretou um assunto · orientou pelos documentos · sem base nos documentos · pediu esclarecimento)", conta(l => /^ia_/.test(tipo(l)), l => tipo(l))],
    ["IA: PERGUNTAS SEM BASE NOS DOCUMENTOS → avaliar norma ou orientação nova", conta(l => tipo(l) === "ia_sem_base", l => l[2])],
    ["APP NO CELULAR (instalações · avisos ativados · avisos desativados)", conta(l => ["app_instalado", "avisos_ativados", "avisos_desativados"].indexOf(tipo(l)) >= 0, l => tipo(l))],
    ["NORMAS REVOGADAS CITADAS PELOS USUÁRIOS", conta(l => tipo(l) === "norma_antiga", l => l[3])],
    ["COMPARAÇÃO ENTRE VERSÕES DA BASE (a mudança melhorou?)", porVersao(dados)]
  ];

  const res = ss.getSheetByName("Resumo") || ss.insertSheet("Resumo");
  res.clear();
  let linha = 1;
  res.getRange(linha++, 1).setValue("Resumo do AGP — atualizado em " + Utilities.formatDate(new Date(), "America/Fortaleza", "dd/MM/yyyy HH:mm")).setFontWeight("bold");
  blocos.forEach(([titulo, linhas]) => {
    linha++;
    res.getRange(linha++, 1).setValue(titulo).setFontWeight("bold").setBackground("#e8eef8");
    if (!linhas.length) { res.getRange(linha++, 1).setValue("(nada registrado)"); return; }
    res.getRange(linha, 1, linhas.length, 2).setValues(linhas);
    linha += linhas.length;
  });
  res.setColumnWidth(1, 520);
  res.setColumnWidth(2, 110);
}


/* ---------- Apoio ao Resumo: padrões, funil e versões ---------- */
const PALAVRAS_VAZIAS = ["a","o","as","os","um","uma","de","da","do","das","dos","em","no","na","nos","nas","para","pra","pro","por","com","sem","e","ou","que","se","eu","me","meu","minha","nosso","nossa","como","qual","quais","onde","quando","é","e","ta","tá","esta","está","isso","esse","essa","tem","ter","fazer","faço","faco","preciso","quero","pode","posso","sobre","ao","à"];
function chaveDaPergunta(texto) {
  const t = String(texto).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]/g, " ");
  const palavras = t.split(/\s+/).filter(w => w.length > 2 && PALAVRAS_VAZIAS.indexOf(w) < 0).map(w => w.slice(0, 6));
  return Array.from(new Set(palavras)).sort().slice(0, 4).join(" ");
}
// agrupa perguntas não resolvidas que usam as mesmas palavras principais
function padroesDeFalha(dados, tipos) {
  const grupos = {};
  dados.filter(l => tipos.indexOf(String(l[1])) >= 0 && String(l[2]).trim()).forEach(l => {
    const k = chaveDaPergunta(l[2]); if (!k) return;
    grupos[k] = grupos[k] || { n: 0, ex: String(l[2]).slice(0, 120) };
    grupos[k].n++;
  });
  return Object.values(grupos).filter(g => g.n >= 2).sort((a, b) => b.n - a.n).slice(0, 20).map(g => ["Ex.: " + g.ex, g.n]);
}
function funilFormularios(dados) {
  const ini = {}, ger = {};
  dados.forEach(l => { const k = String(l[3]); if (l[1] === "formulario_iniciado") ini[k] = (ini[k] || 0) + 1; if (l[1] === "formulario_gerado") ger[k] = (ger[k] || 0) + 1; });
  return Object.keys(ini).sort((a, b) => ini[b] - ini[a]).map(k => [k + ": " + ini[k] + " iniciados, " + (ger[k] || 0) + " gerados", ini[k] ? Math.round(100 * (ger[k] || 0) / ini[k]) + "%" : "-"]);
}
function contaPendencias(dados) {
  const m = {};
  dados.filter(l => l[1] === "checklist" && l[4] === "pendente").forEach(l => String(l[2]).split(" | ").forEach(p => { if (p) { const k = l[3] + " → " + p; m[k] = (m[k] || 0) + 1; } }));
  return Object.entries(m).sort((a, b) => b[1] - a[1]).slice(0, 15);
}
function porVersao(dados) {
  const v = {};
  dados.forEach(l => {
    const k = String(l[7] || "(sem versão)"); v[k] = v[k] || { c: 0, r: 0, p: 0, n: 0, s: 0, f: 0 };
    const t = String(l[1]);
    if (t === "demanda_confirmada") v[k].c++;
    if (t === "demanda_recusada") v[k].r++;
    if (t === "avaliacao" && l[4] === "positiva") v[k].p++;
    if (t === "avaliacao" && l[4] === "negativa") v[k].n++;
    if (["sem_resposta", "regra_geral", "item_desconhecido", "encaminhado"].indexOf(t) >= 0) v[k].f++;
    if (t === "respondida") v[k].s++;
  });
  const pct = (a, b) => b ? Math.round(100 * a / b) + "%" : "-";
  return Object.keys(v).map(k => [k + ": acerto na interpretação " + pct(v[k].c, v[k].c + v[k].r) + " · satisfação " + pct(v[k].p, v[k].p + v[k].n) + " · sem solução " + pct(v[k].f, v[k].f + v[k].s), v[k].s + v[k].f]);
}
