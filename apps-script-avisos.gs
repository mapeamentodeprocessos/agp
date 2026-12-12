/**
 * AGP – Avisos da DIPA por notificação no celular (Firebase Cloud Messaging)
 * --------------------------------------------------------------------------
 * Fica no MESMO projeto do Apps Script do registro. No editor do Apps Script:
 * "+" → Script → nome "avisos" → cole este conteúdo.
 *
 * COMO FUNCIONA
 *  - Quem toca no 🔔 do AGP e permite as notificações tem o aparelho inscrito
 *    na aba "Inscritos" (só um código do aparelho, sem nome, e-mail ou telefone).
 *  - A DIPA envia um aviso pelo editor (aba "Aviso e versão") ou pelo menu
 *    AGP → "Avisos: enviar notificação". Ele chega em todos os aparelhos inscritos.
 *
 * CONFIGURAÇÃO (Configurações do projeto ⚙️ → Propriedades do script)
 *  FCM_PROJETO        id do projeto do Firebase (ex.: agp-dipa-ufpb). Basta isso: o envio usa a
 *                     conta Google dona do script, sem chave secreta.
 *  FCM_CONTA_SERVICO  (alternativa) todo o conteúdo do arquivo JSON da conta de serviço do Firebase
 *                     (Firebase → Configurações do projeto → Contas de serviço →
 *                      Gerar nova chave privada). É SECRETO: fica só aqui.
 *  CHAVE_EDITOR       a mesma senha usada pelo editor (já usada nas sugestões da IA)
 */

const ABA_INSCRITOS = "Inscritos";
const ABA_ENVIADOS = "Avisos enviados";
const MAX_INSCRITOS = 50000;

function responderAcaoAvisos(d) {
  let r;
  try {
    if (d.acao === "inscrever") r = inscreverAparelho(d);
    else if (d.acao === "desinscrever") r = desinscreverAparelho(d);
    else if (d.acao === "notificar") {
      if (!chaveDoEditorConfere(d.chave)) r = { ok: false, erro: "chave" };
      else r = enviarAviso(d.titulo, d.texto, d.link);
    } else r = { ok: false, erro: "acao_desconhecida" };
  } catch (err) { r = { ok: false, erro: String(err && err.message || err).slice(0, 200) }; }
  return ContentService.createTextOutput(JSON.stringify(r)).setMimeType(ContentService.MimeType.JSON);
}

/* ---------- inscrição dos aparelhos ---------- */
function tokenValido(t) { return typeof t === "string" && t.length >= 100 && t.length <= 500 && /^[A-Za-z0-9_:\-]+$/.test(t); }
function abaInscritos() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let a = ss.getSheetByName(ABA_INSCRITOS);
  if (!a) { a = ss.insertSheet(ABA_INSCRITOS); a.appendRow(["Desde", "Código do aparelho", "Situação", "Aparelho"]); a.setFrozenRows(1); }
  return a;
}
function inscreverAparelho(d) {
  if (!tokenValido(d.token)) return { ok: false, erro: "token" };
  const lock = LockService.getScriptLock(); lock.waitLock(5000);
  try {
    const a = abaInscritos(), n = a.getLastRow();
    if (n > 1) {
      const L = a.getRange(2, 2, n - 1, 2).getValues();
      for (let i = 0; i < L.length; i++) if (L[i][0] === d.token) { a.getRange(i + 2, 3).setValue("ativo"); return { ok: true, ja: true }; }
    }
    if (n > MAX_INSCRITOS) return { ok: false, erro: "limite" };
    const ap = ["android", "iphone", "computador"].indexOf(d.plataforma) >= 0 ? d.plataforma : "";
    a.appendRow([new Date(), d.token, "ativo", ap]);
    return { ok: true };
  } finally { lock.releaseLock(); }
}
function desinscreverAparelho(d) {
  if (!tokenValido(d.token)) return { ok: false, erro: "token" };
  const a = abaInscritos(), n = a.getLastRow(); if (n < 2) return { ok: true };
  const L = a.getRange(2, 2, n - 1, 1).getValues();
  for (let i = 0; i < L.length; i++) if (L[i][0] === d.token) a.getRange(i + 2, 3).setValue("saiu");
  return { ok: true };
}

/* ---------- envio ---------- */
function enviarAviso(titulo, texto, link) {
  titulo = String(titulo || "DIPA/UFPB").replace(/\*\*/g, "").trim().slice(0, 60);
  texto = String(texto || "").replace(/\*\*/g, "").trim().slice(0, 220);
  link = String(link || "./");
  if (!/^\.?\/?[\w\-./?=&%]*$/.test(link) || /^\/\//.test(link)) link = "./";   // só endereços do próprio AGP
  if (!texto) return { ok: false, erro: "texto_vazio" };
  const fcm = acessoFCM();
  const a = abaInscritos(), n = a.getLastRow();
  if (n < 2) return { ok: true, enviados: 0, falhas: 0, removidos: 0 };
  const L = a.getRange(2, 2, n - 1, 2).getValues();
  const alvos = []; L.forEach((l, i) => { if (l[1] === "ativo" && l[0]) alvos.push({ linha: i + 2, token: l[0] }); });
  const url = "https://fcm.googleapis.com/v1/projects/" + encodeURIComponent(fcm.projeto) + "/messages:send";
  let enviados = 0, falhas = 0, removidos = 0;
  for (let i = 0; i < alvos.length; i += 100) {
    const lote = alvos.slice(i, i + 100);
    const resps = UrlFetchApp.fetchAll(lote.map(x => ({
      url: url, method: "post", contentType: "application/json", muteHttpExceptions: true,
      headers: fcm.cabecalhos,
      // só "data": quem mostra a notificação é o sw.js do AGP (título, texto e para onde abrir)
      payload: JSON.stringify({ message: { token: x.token, webpush: { headers: { TTL: "604800", Urgency: "normal" }, data: { titulo: titulo, texto: texto, link: link } } } })
    })));
    resps.forEach((r, k) => {
      const cod = r.getResponseCode();
      if (cod < 300) { enviados++; return; }
      falhas++;
      const corpo = r.getContentText();
      // aparelho que desinstalou ou bloqueou: deixa de receber
      if (cod === 404 || /UNREGISTERED|registration-token-not-registered/.test(corpo)) { a.getRange(lote[k].linha, 3).setValue("inativo"); removidos++; }
    });
  }
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const ab = ss.getSheetByName(ABA_ENVIADOS) || ss.insertSheet(ABA_ENVIADOS);
  if (ab.getLastRow() === 0) { ab.appendRow(["Data/hora", "Título", "Texto", "Enviados", "Falhas", "Aparelhos removidos"]); ab.setFrozenRows(1); }
  ab.appendRow([new Date(), limpar(titulo, 60), limpar(texto, 220), enviados, falhas, removidos]);
  return { ok: true, enviados: enviados, falhas: falhas, removidos: removidos };
}
function enviarAvisoPeloMenu() {
  const ui = SpreadsheetApp.getUi();
  const t = ui.prompt("Avisos da DIPA", "Título do aviso (ex.: Levantamento Patrimonial 2026):", ui.ButtonSet.OK_CANCEL);
  if (t.getSelectedButton() !== ui.Button.OK) return;
  const x = ui.prompt("Avisos da DIPA", "Texto do aviso (até 220 caracteres):", ui.ButtonSet.OK_CANCEL);
  if (x.getSelectedButton() !== ui.Button.OK) return;
  const r = enviarAviso(t.getResponseText(), x.getResponseText(), "./");
  ui.alert(r.ok ? "Aviso enviado para " + r.enviados + " aparelho(s)." + (r.falhas ? " Falhas: " + r.falhas + "." : "") : "Não foi possível enviar: " + r.erro);
}

/* ---------- autenticação no Firebase ----------
   Jeito 1 (padrão, sem chave secreta): FCM_PROJETO = id do projeto do Firebase. O envio usa a
   própria conta Google dona do script (precisa ser proprietária do projeto do Firebase).
   Jeito 2: FCM_CONTA_SERVICO = JSON da conta de serviço (assinatura RS256). */
function acessoFCM() {
  const P = PropertiesService.getScriptProperties();
  if (P.getProperty("FCM_CONTA_SERVICO")) {
    const conta = contaDeServico();
    return { projeto: conta.project_id, cabecalhos: { Authorization: "Bearer " + tokenDeAcessoFCM(conta) } };
  }
  const projeto = P.getProperty("FCM_PROJETO");
  if (!projeto) throw new Error("Informe FCM_PROJETO (id do projeto do Firebase) nas Propriedades do script.");
  return { projeto: projeto, cabecalhos: { Authorization: "Bearer " + ScriptApp.getOAuthToken(), "x-goog-user-project": projeto } };
}
// Confere a ligação com o Firebase sem mandar nada a ninguém (validate_only com um aparelho fictício).
function testarAvisos() {
  const fcm = acessoFCM();
  const r = UrlFetchApp.fetch("https://fcm.googleapis.com/v1/projects/" + encodeURIComponent(fcm.projeto) + "/messages:send", {
    method: "post", contentType: "application/json", muteHttpExceptions: true, headers: fcm.cabecalhos,
    payload: JSON.stringify({ validate_only: true, message: { token: "aparelho-de-teste", data: { titulo: "teste" } } }) });
  const cod = r.getResponseCode(), txt = r.getContentText();
  const ok = cod < 300 || (cod === 400 && /INVALID_ARGUMENT|registration token/i.test(txt));
  const msg = ok ? "Ligação com o Firebase funcionando (projeto " + fcm.projeto + ")." : "Firebase recusou (" + cod + "): " + txt.slice(0, 200);
  console.log(msg);
  try { SpreadsheetApp.getUi().alert(msg); } catch (e) {}
  return msg;
}
/* conta de serviço (jeito 2) */
function contaDeServico() {
  const j = PropertiesService.getScriptProperties().getProperty("FCM_CONTA_SERVICO");
  if (!j) throw new Error("Informe FCM_CONTA_SERVICO nas Propriedades do script.");
  const c = JSON.parse(j);
  if (!c.client_email || !c.private_key || !c.project_id) throw new Error("FCM_CONTA_SERVICO incompleta.");
  return c;
}
function tokenDeAcessoFCM(conta) {
  const cache = CacheService.getScriptCache(), guardado = cache.get("FCM_ACESSO");
  if (guardado) return guardado;
  const agora = Math.floor(Date.now() / 1000);
  const b64 = s => Utilities.base64EncodeWebSafe(s).replace(/=+$/, "");
  const cab = b64(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const corpo = b64(JSON.stringify({ iss: conta.client_email, scope: "https://www.googleapis.com/auth/firebase.messaging", aud: "https://oauth2.googleapis.com/token", iat: agora, exp: agora + 3600 }));
  const assinatura = b64(Utilities.computeRsaSha256Signature(cab + "." + corpo, conta.private_key));
  const r = UrlFetchApp.fetch("https://oauth2.googleapis.com/token", { method: "post", muteHttpExceptions: true,
    payload: { grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: cab + "." + corpo + "." + assinatura } });
  const j = JSON.parse(r.getContentText() || "{}");
  if (!j.access_token) throw new Error("Firebase recusou a conta de serviço: " + String(r.getContentText()).slice(0, 150));
  cache.put("FCM_ACESSO", j.access_token, 3000);
  return j.access_token;
}
function chaveDoEditorConfere(c) {
  const k = PropertiesService.getScriptProperties().getProperty("CHAVE_EDITOR");
  return !!k && String(c || "") === k;
}
