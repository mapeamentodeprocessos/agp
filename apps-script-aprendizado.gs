/**
 * AGP – Aprendizado contínuo (Google Apps Script)
 * ----------------------------------------------------------------
 * Fica no MESMO projeto do Apps Script do registro. No editor do Apps Script:
 * "+" → Script → nome "aprendizado" → cole este conteúdo.
 *
 * COMO O AGP APRENDE
 *  1) Jeito de perguntar (automático): quando a pessoa confirma qual era a demanda
 *     ("Sim, é isso" depois da IA ou depois de recusar a 1ª interpretação, ou escolhendo
 *     uma opção), a frase dela vira um exemplo do assunto. O AGP passa a reconhecer
 *     sozinho esse jeito de perguntar, sem precisar da IA. A RESPOSTA continua sendo
 *     a aprovada pela DIPA: o que se aprende é só o caminho até ela.
 *     - "Sim, é isso" vale na hora; escolha de opção precisa se repetir em 2 conversas.
 *     - Se a mesma frase for confirmada para assuntos diferentes, fica em "conflito" e não é usada.
 *     - Para desfazer: na aba "Aprendizado", troque o Status para "revogado".
 *     - Desaprende sozinho: se pessoas recusarem ("Não, é outra coisa" ou 👎) o assunto para essa
 *       frase 2 vezes ou mais (e mais vezes do que confirmaram), o exemplo é revogado automaticamente.
 *     - Também ensinam: 👍 depois de uma resposta e a análise semanal (perguntas que o AGP não
 *       reconheceu, mas cujo assunto já existe na base).
 *  2) Conteúdo novo (com aprovação da DIPA): quando a IA orienta pelos documentos
 *     oficiais e a pessoa marca 👍, a orientação vira uma proposta de assunto novo na
 *     aba "Sugestões". Só entra no AGP depois de aprovada no editor.
 */
const ABA_APR = "Aprendizado";
const CAB_APR = ["Primeira vez", "Frase", "Assunto", "Origem", "Confirmações", "Status", "Última vez", "Chave", "Recusas"];
const ORIGENS_APR = ["ia", "recusa", "opcao", "avaliacao", "analise"];
const APR_MAX = 3000;

function responderAprendizado(d) {
  try {
    if (d.tipo === "aprendizado") guardarAprendizado(d);
    else if (d.tipo === "aprendizado_recusa") guardarRecusa(d);
    else if (d.tipo === "aprendizado_ia") guardarSugestaoDaIA(d);
  } catch (e) {}
  return ContentService.createTextOutput("ok");
}

// tira o que pode identificar alguém: nomes próprios (palavra com só a 1ª letra maiúscula fora do início),
// números longos (tombo, processo, matrícula) e e-mails/telefones que tenham escapado
function limparFrase(f) {
  let s = String(f || "").replace(/[\u0000-\u001F]/g, " ").slice(0, 240);
  s = s.replace(/\S+@\S+/g, " ").replace(/\d[\d.\-\/]{3,}\d/g, " ");
  const p = s.split(/\s+/).filter(Boolean);
  s = p.filter((w, i) => i === 0 || !/^[A-ZÀ-Ý][a-zà-ÿ]{2,}[.,;:!?]?$/.test(w)).join(" ");
  return s.replace(/\s+/g, " ").trim();
}
function chaveFrase(f) {
  return String(f || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
}
function abaAprendizado() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const a = ss.getSheetByName(ABA_APR) || ss.insertSheet(ABA_APR);
  if (a.getLastRow() === 0) { a.appendRow(CAB_APR); a.setFrozenRows(1); }
  else if (a.getRange(1, CAB_APR.length).getValue() !== CAB_APR[CAB_APR.length - 1]) a.getRange(1, 1, 1, CAB_APR.length).setValues([CAB_APR]);
  return a;
}
function guardarAprendizado(d) {
  const frase = limparFrase(d.pergunta), assunto = String(d.assunto || "").replace(/[^\w\-]/g, "").slice(0, 60);
  const origem = ORIGENS_APR.indexOf(d.avaliacao) >= 0 ? d.avaliacao : "opcao";
  const k = chaveFrase(frase), nPal = k.split(" ").filter(w => w.length > 2).length;
  if (!assunto || nPal < 2 || nPal > 30) return;
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    const a = abaAprendizado(), n = a.getLastRow();
    const L = n > 1 ? a.getRange(2, 1, n - 1, CAB_APR.length).getValues() : [];
    if (L.length >= APR_MAX) return;
    let mesma = -1; const outros = [];
    L.forEach((l, i) => { if (l[7] === k) { if (l[2] === assunto) mesma = i; else outros.push(i); } });
    const minimo = origem === "opcao" ? 2 : 1;
    if (mesma >= 0) {
      const l = L[mesma], c = Number(l[4] || 0) + 1;
      let st = l[5];
      if (st === "aguardando" && (c >= 2 || origem !== "opcao")) st = "ativo";
      a.getRange(mesma + 2, 4, 1, 4).setValues([[origem === "opcao" ? l[3] : origem, c, st, new Date()]]);
    } else {
      a.appendRow([new Date(), limpar(frase, 240), assunto, origem, 1, minimo > 1 ? "aguardando" : "ativo", new Date(), k, 0]);
    }
    // mesma frase confirmada para assuntos diferentes: nenhuma é usada até a DIPA decidir
    if (outros.length) {
      outros.forEach(i => { if (L[i][5] !== "revogado") a.getRange(i + 2, 6).setValue("conflito"); });
      const linha = mesma >= 0 ? mesma + 2 : a.getLastRow();
      a.getRange(linha, 6).setValue("conflito");
    }
    CacheService.getScriptCache().remove("APR_LISTA");
  } finally { lock.releaseLock(); }
}
// recusa ("Não, é outra coisa" ou 👎): conta contra os exemplos aprendidos parecidos com a frase, para esse assunto
function semelhanca(a, b) {
  const A = new Set(a.split(" ").filter(w => w.length > 2)), B = new Set(b.split(" ").filter(w => w.length > 2));
  if (!A.size || !B.size) return 0;
  let c = 0; A.forEach(w => { if (B.has(w)) c++; });
  return c / (A.size + B.size - c);
}
function guardarRecusa(d) {
  const k = chaveFrase(limparFrase(d.pergunta)), assunto = String(d.assunto || "").replace(/[^\w\-]/g, "").slice(0, 60);
  if (!k || !assunto) return;
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    const a = abaAprendizado(), n = a.getLastRow();
    if (n < 2) return;
    const L = a.getRange(2, 1, n - 1, CAB_APR.length).getValues();
    let mudou = false;
    L.forEach((l, i) => {
      if (l[2] !== assunto || String(l[5]).indexOf("revogado") === 0) return;
      if (l[7] !== k && semelhanca(String(l[7]), k) < 0.7) return;
      const rec = Number(l[8] || 0) + 1;
      a.getRange(i + 2, 9).setValue(rec);
      if (rec >= 2 && rec >= Number(l[4] || 0)) { a.getRange(i + 2, 6).setValue("revogado (automático)"); mudou = true; }
    });
    if (mudou) CacheService.getScriptCache().remove("APR_LISTA");
  } finally { lock.releaseLock(); }
}
// lista pública usada pelo site: só frases ativas (já sem dados pessoais) e o assunto
function listarAprendizado() {
  const cache = CacheService.getScriptCache();
  let txt = cache.get("APR_LISTA");
  if (!txt) {
    const a = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(ABA_APR);
    const itens = [];
    if (a && a.getLastRow() > 1) a.getRange(2, 1, a.getLastRow() - 1, CAB_APR.length).getValues()
      .forEach(l => { if (l[5] === "ativo" && l[1] && l[2]) itens.push([String(l[2]), String(l[1]).replace(/^'/, "")]); });
    const v = Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, JSON.stringify(itens))).slice(0, 12);
    txt = JSON.stringify({ ok: true, v: v, itens: itens });
    cache.put("APR_LISTA", txt, 600);
  }
  return ContentService.createTextOutput(txt).setMimeType(ContentService.MimeType.JSON);
}
// 👍 numa orientação da IA: vira proposta de assunto novo na aba "Sugestões" (a DIPA aprova no editor)
function guardarSugestaoDaIA(d) {
  const pergunta = limparFrase(d.pergunta), resumo = limparFrase(d.resumo || "").slice(0, 160), resposta = String(d.resposta || "").slice(0, 3000);
  if (!resposta || !pergunta) return;
  const fontes = (Array.isArray(d.fontes) ? d.fontes : []).slice(0, 5).map(f => String(f || "").slice(0, 200)).filter(Boolean);
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const abaS = ss.getSheetByName(ABA_SUG) || ss.insertSheet(ABA_SUG);
  if (abaS.getLastRow() === 0) { abaS.appendRow(["Data", "Status", "Tipo", "Qtde de perguntas", "Perguntas", "Assunto alvo", "Base legal", "Proposta (não editar)"]); abaS.setFrozenRows(1); }
  const k = chaveFrase(resumo || pergunta);
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    const n = abaS.getLastRow();
    if (n > 1) {
      const L = abaS.getRange(2, 1, n - 1, 8).getValues();
      for (let i = 0; i < L.length; i++) {
        let p = {}; try { p = JSON.parse(L[i][7] || "{}"); } catch (e) {}
        if (L[i][1] === "pendente" && p.origem === "ia_aprovada" && chaveFrase(p.titulo) === k) {
          if ((p.perguntas || []).indexOf(pergunta) < 0 && (p.perguntas || []).length < 20) {
            p.perguntas.push(pergunta);
            if (p.rascunho && p.rascunho.exemplos.length < 8) p.rascunho.exemplos.push(pergunta);
          }
          abaS.getRange(i + 2, 4, 1, 2).setValues([[(p.perguntas || []).length, limpar(p.perguntas.join(" | "), 3000)]]);
          abaS.getRange(i + 2, 8).setValue(JSON.stringify(p));
          return;
        }
      }
    }
    const titulo = resumo || pergunta;
    const proposta = { tipo: "novo_assunto", origem: "ia_aprovada", perguntas: [pergunta], titulo: titulo, demanda: titulo, setor: "",
      rascunho: { titulo: titulo, demanda: titulo, resposta: resposta, fonte: fontes.join("; "), exemplos: [pergunta],
        pontos_de_atencao: d.geral
          ? "ATENÇÃO: orientação GERAL da IA (não consta nos documentos da DIPA), baseada em legislação e boas práticas, marcada como útil (👍) por quem perguntou. Confira com cuidado a base legal e se o caminho é o adotado pela DIPA antes de aprovar."
          : "Orientação gerada pela IA a partir dos documentos oficiais e marcada como útil (👍) por quem perguntou. Confira o texto e a fonte antes de aprovar." } };
    abaS.appendRow([new Date(), "pendente", "novo_assunto", 1, limpar(pergunta, 3000), "", d.geral ? "a conferir (orientação geral)" : (fontes.length ? "sim" : "não encontrada"), JSON.stringify(proposta)]);
  } finally { lock.releaseLock(); }
}
function abrirAprendizado() {
  const a = abaAprendizado();
  SpreadsheetApp.getActiveSpreadsheet().setActiveSheet(a);
  SpreadsheetApp.getUi().alert("Aqui ficam os jeitos de perguntar que o AGP aprendeu sozinho.\n\nStatus: ativo = em uso · aguardando = precisa de mais uma confirmação · conflito = mesma frase em assuntos diferentes (não é usada) · revogado = desativado pela DIPA.\n\nPara desfazer um aprendizado, troque o Status para \"revogado\".");
}
