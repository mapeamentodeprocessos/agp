# AGP · Assistente de Gestão Patrimonial (DIPA/UFPB)

Chatbot conversacional com respostas pré-programadas. Ele não usa IA, não tem custo, funciona 100% no GitHub Pages e também funciona sem internet.

## Arquivos
- `index.html`: interface e "cérebro" da conversa. **Não precisa mexer.**
- `base.js`: os 87 assuntos, o classificador de itens e o assistente de classificação do bem, com respostas, exemplos de perguntas, sinônimos e contatos. Mudanças estruturais são feitas aqui.
- `editor.html`: **o editor da base, para a equipe da DIPA.** Permite criar, editar e remover assuntos, mexer no glossário, publicar avisos e trocar a versão, sem tocar no código (veja "Editor da base").
- `ajustes.js`: o arquivo que o editor gera, com as alterações da equipe. O AGP aplica esse arquivo por cima do `base.js`.
- `apps-script-ia.gs`: inteligência artificial (opcional), que fica no mesmo projeto do Apps Script do registro (veja "Inteligência artificial").
- `sw.js`, `manifest.webmanifest` e a pasta `icones`: fazem o AGP virar um app no celular, funcionar sem internet e receber avisos (veja "App no celular e notificações").
- pasta `fontes`: as fontes do visual (Atkinson Hyperlegible e Bricolage Grotesque, de licença livre), hospedadas junto do site para funcionar sem internet e sem depender de serviços externos.
- `apps-script-avisos.gs`: envio dos avisos da DIPA por notificação (opcional), também no mesmo projeto do Apps Script.
- `apps-script.gs`: código opcional para registrar as perguntas numa planilha Google (veja "Registro das perguntas").
- `DIRETRIZES.md`: as regras de atendimento do AGP (confirmar a demanda antes de responder etc.) e como a APA Skills Library e o APA Skills Framework v1 foram aproveitados.
- `CHANGELOG.md`: histórico de versões da base. Registre cada revisão.

## Foco em resolver a demanda do usuário
- **Ação primeiro:** para "como faço…", "quero…" ou "preciso…", ele responde com o passo a passo (o que preencher, quem assina, tipo e assunto do processo no SIPAC, para onde enviar e o que acontece depois).
- **Conceito só quando pedem:** "o que é acautelamento?" mostra a definição e oferece o botão "Como eu faço isso?".
- **Assistente de documentos:** ao final do passo a passo, ele oferece montar o documento. Faz as perguntas, uma por vez, e entrega o texto pronto com botão **Copiar** e a orientação de envio. Modelos disponíveis: acautelamento, transferência, recolhimento, remessa para conserto, comunicação de ocorrência, garantia, Nada Consta, perfil de APL no SIPAC e incorporação de bens da PaqTcPB. Durante o preenchimento, "voltar" corrige a resposta anterior e "cancelar" encerra.

## O que ele faz para parecer uma conversa
- Entende frases livres, sinônimos, palavras sem acento e erros de digitação ("inventaro", "transferencai").
- Responde a cumprimentos ("bom dia", "tudo bem?"), agradecimentos e despedidas, conforme o horário.
- Guarda o nome da pessoa ("meu nome é Ana") e usa de vez em quando.
- Lembra o assunto anterior: "e se eu quiser renovar?" ou "e se for uma cadeira?" continuam o tema anterior.
- Faz perguntas de volta: "Foi dentro ou fora da UFPB?" ou "Ainda está na garantia?". A pessoa pode clicar ou responder digitando.
- Não pergunta o que a pessoa já disse: "roubaram o notebook do laboratório" já vai direto para o caso "dentro da UFPB".
- Alterna versões da resposta para não soar repetitivo e divide respostas longas em mensagens curtas, com "digitando…".
- Aprofunda quando pedem ("explica melhor", "passo a passo") e mostra a fonte ("qual a norma?").
- Quando não entende, pede para reformular. Na segunda vez, encaminha para a equipe, sem inventar resposta.
- Diz com honestidade que é um assistente virtual, se perguntarem.

## Publicar no GitHub Pages
1. No GitHub, crie um repositório (ex.: `assistente-dipa`).
2. Envie `index.html`, `base.js`, `ajustes.js`, `editor.html`, `sw.js`, `manifest.webmanifest` e as pastas `icones` e `fontes` (**Add file → Upload files**; dá para arrastar as pastas inteiras).
3. Em **Settings → Pages**, escolha a branch `main`, pasta `/ (root)`, e clique em **Save**.
4. Em 1 a 2 minutos, o chatbot estará em `https://SEU-USUARIO.github.io/assistente-dipa/`.

## Editor da base (para a equipe da DIPA)
Abra o endereço do AGP com `editor.html` no fim (ex.: `https://SEU-USUARIO.github.io/assistente-dipa/editor.html`). É melhor usar o computador.

1. **Assuntos:** procure o assunto e toque nele para editar, ou use **+ Novo assunto**. Preencha:
   - título;
   - exemplos de como as pessoas perguntam (quanto mais variados, melhor);
   - resposta (balões separados por `---`), com prévia ao lado;
   - fonte;
   - frase de confirmação da demanda;
   - assuntos relacionados;
   - 2 ou 3 perguntas de teste.

   O editor não deixa salvar sem título, sem exemplos, sem resposta ou sem fonte, nem com resposta que diga que o AGP "enviou" ou "protocolou" algo. Ele também avisa quando um exemplo repete o de outro assunto.
2. **Glossário:** inclua, edite ou remova termos.
3. **Aviso e versão:** escreva um aviso para o topo do AGP (com data para sair do ar) e troque a versão da base.
4. **Testar e publicar:**
   - **Rodar o autoteste** e **Conversar com o AGP alterado** abrem uma prévia com as alterações, antes de publicar, sem registrar nada na planilha;
   - **Baixar ajustes.js** gera o arquivo;
   - no GitHub, **Add file → Upload files**, arraste o `ajustes.js` e clique em **Commit changes**.

As alterações ficam salvas no navegador de quem está editando até serem publicadas. Feche e volte depois: o editor continua de onde parou.

Cuidados:
- **Um editor por vez:** se duas pessoas publicarem `ajustes.js` em paralelo, o segundo envio apaga o primeiro. Combinem quem publica, ou abram o editor depois que o outro publicou.
- **O que o editor não muda:** as perguntas prévias (botões antes da resposta), os modelos de formulário e o classificador. Esses itens continuam no `base.js`.
- **Assuntos protegidos:** alguns assuntos são usados diretamente pelo motor do AGP (contato, recolhimento, tombamento…). Eles podem ser editados, mas não removidos.
- **Endereço público:** o `editor.html` é aberto, mas só gera um arquivo no computador de quem usa. Nada muda no AGP sem o envio ao GitHub, que exige login com permissão no repositório.
- **Prévia no Firefox:** pelo computador sem publicar (abrindo o arquivo direto), a prévia funciona no Chrome e no Edge. No site publicado, funciona em qualquer navegador.

## Editar ou criar assuntos direto no código (base.js)
Copie um bloco existente e altere:

```js
{
  id: "novo-assunto",
  categoria: "Movimentação",
  titulo: "Título do botão",
  exemplos: ["como a pessoa perguntaria", "outra forma de perguntar"],
  palavras: ["palavra-chave", "outra"],
  respostas: [
    "Primeira versão da resposta.||Segunda parte, em outro balão.",
    "Uma versão alternativa, com outras palavras."
  ],
  detalhes: "Texto mais completo para quando pedirem detalhes.",
  fonte: "Documento de origem",
  relacionadas: ["transferencia", "inventario"]
},
```

Dicas:
- **`exemplos` é o campo mais importante.** Escreva do jeito que as pessoas realmente perguntam por e-mail e telefone.
- `||` divide a resposta em balões. `**texto**` vira negrito. Linhas começando com `- ` viram lista.
- Para uma pergunta de volta, veja os blocos `furto` e `bem-danificado` como modelo.
- Para um assunto com versão conceitual, use o campo `conceito`. O campo `respostas` deve trazer sempre o passo a passo.
- Para ligar um assunto a um modelo de documento, use `modelo: "nome-do-modelo"`. Os modelos ficam em `window.MODELOS`, no fim do `base.js`: cada um tem `campos` (as perguntas) e `texto` (o documento, com `{chave}` no lugar de cada resposta).
- Avaliação do atendimento: preencha `linkAvaliacao` em `CONFIG` com o link de um Google Forms. Ele aparece ao final da conversa.

## Testar no computador
Dê dois cliques no `index.html`.

## Autoteste: conferir a base depois de editar
Depois de mexer no `base.js`, abra o AGP com **`?teste`** no fim do endereço (por exemplo, `https://SEU-USUARIO.github.io/agp/?teste`, ou `index.html?teste` no computador). Ele mostra:
- quantas das **perguntas de teste** (`window.TESTES`, no fim do `base.js`) foram para o assunto certo, e quais falharam;
- **problemas na base**: assunto relacionado que não existe, modelo inexistente, id repetido, assunto sem fonte;
- **problemas nos modelos**: marcador `{campo}` sem pergunta, pergunta que não aparece no texto, modelo sem `destino`;
- **quebra de política**: resposta que diga que o AGP enviou, protocolou ou registrou algo (ele só prepara minutas).

Ao criar um assunto, acrescente 2 ou 3 perguntas em `window.TESTES`, no formato `["pergunta", "id-do-assunto"]`. Antes de publicar, troque `versaoBase` no `CONFIG` (ex.: `"dezembro/2026"`). Assim, o Resumo da planilha compara uma versão com a outra.

## Normas revogadas (`window.NORMAS_ANTIGAS`)
Quando a pessoa cita uma norma revogada, o AGP avisa qual é a vigente antes de responder. Para incluir outra norma: `{ padrao: "expressão do número", aviso: "o texto do aviso" }`.

## Classificador: consumo ou permanente

No final do `base.js` ficam `window.SUBITENS` (nomes dos subitens 3.3.90.30 e 4.4.90.52) e `window.CLASSIFICADOR` (cerca de 1.100 nomes de itens em 90 grupos). Quando alguém pergunta "X é permanente?", "X precisa de plaqueta?" ou escreve só o nome do item, o AGP responde com a classificação, a natureza de despesa e as exceções.

Para incluir um item, copie uma linha e ajuste:

    {"item":"cafeteira","tipo":"P","sub":"12","sinonimos":["cafeteira elétrica"],"obs":"texto opcional"}

- `tipo`: `"C"` = consumo (3.3.90.30) · `"P"` = permanente (4.4.90.52)
- `sub`: subitem com 2 dígitos (precisa existir em `SUBITENS`)
- `obs`: exceção ou divergência que deve aparecer na resposta
- Evite sinônimos curtos que sejam palavras comuns (ex.: "nas", "papel do"), porque o item seria reconhecido em perguntas que não são sobre ele.

## Como o AGP tenta resolver antes de encaminhar

O objetivo é resolver a demanda no próprio chat. Por isso, cada tentativa usa uma estratégia diferente, em vez de repetir a mesma resposta:

1. **1ª tentativa sem sucesso:** mostra os assuntos mais próximos do que foi escrito, ou pede a frase de outro jeito ("o que aconteceu" e "o que você precisa fazer"). Se a pessoa repete uma dúvida já respondida, mostra o passo a passo completo.
2. **2ª tentativa:** muda de ângulo.
   - Se já havia um assunto em andamento, destrincha esse assunto: mostra as variações do caso, o formulário e os temas relacionados.
   - Se não havia, faz uma **triagem guiada** com as 12 situações mais comuns ("Chegou um bem novo", "Bem quebrou", "Levar bem para casa" etc.).
3. **3ª tentativa sem solução:** encaminha para a equipe, com telefone, e-mail, atendimento presencial (endereço, horário e mapa) e um e-mail já preenchido com as dúvidas da pessoa.

Contam como tentativa sem solução:

- não entender a pergunta
- cair na regra geral
- não conhecer o item
- precisar perguntar "qual destes assuntos?"
- ouvir "não me ajudou"
- repetir a mesma dúvida

Quando um assunto novo é resolvido, ou a pessoa diz "ok" ou "obrigado", a contagem volta a zero.

Para mudar o limite, altere `LIMITE_TENTATIVAS` no `index.html`. Para mudar as situações da triagem, edite a lista `TRIAGEM` no `index.html`.

## Registro das perguntas (planilha Google, gratuito)

Com o registro ligado, cada pergunta vira uma linha numa planilha. A planilha mostra o que mais se pergunta, o que o AGP não soube responder e as avaliações 👍/👎. É a principal fonte para melhorar a base todo mês.

**Instalação (uns 10 minutos):**

1. No Google Drive da conta institucional da DIPA, crie uma planilha chamada **AGP – Registros**.
2. Na planilha, abra **Extensões → Apps Script**.
3. Apague o conteúdo do editor, cole o conteúdo do arquivo `apps-script.gs` e salve.
4. Clique em **Implantar → Nova implantação**.
5. Em **Tipo**, escolha **App da Web** e preencha:
   - **Executar como:** Eu
   - **Quem pode acessar:** Qualquer pessoa
6. Clique em **Implantar** e autorize. Copie a **URL do app da Web**, que termina em `/exec`.
7. No `base.js`, cole a URL em `registro: { url: "COLE_AQUI" }`.
8. Publique no GitHub.

Para testar, abra a URL no navegador: deve aparecer "AGP ativo". Depois faça uma pergunta ao AGP e confira se a linha apareceu na planilha.

**O que é registrado:**
- data e hora
- tipo: respondida, sem_resposta, regra_geral, item_desconhecido, classificacao, encaminhado ou avaliacao
- o texto da pergunta
- o assunto identificado
- a avaliação 👍/👎

O nome que a pessoa informa no chat **não é enviado**. Quando o registro está ligado, o rodapé avisa que as perguntas são registradas de forma anônima e pede para não informar dados pessoais.

**Painel de revisão:** depois de colar a nova versão do `apps-script.gs`, recarregue a planilha. Vai aparecer o menu **AGP → Atualizar resumo**, que monta a aba **Resumo** com os indicadores e as listas para revisar: perguntas sem solução agrupadas por semelhança, formulários abandonados, pendências mais comuns na conferência e a comparação entre versões da base.

**Rotina sugerida (mensal):**
1. Filtre o tipo `sem_resposta`, `item_desconhecido` e `encaminhado`.
2. Para cada pergunta recorrente, acrescente um exemplo a um assunto existente ou crie um assunto novo.
3. Filtre `avaliacao` negativa e revise o texto dessas respostas.

## Acessibilidade

- **VLibras:** botão de tradução para Libras do governo federal. Para desligar, use `vlibras: false`.
- **Voz:** botão 🎤 para falar a pergunta. Funciona no Chrome, no Edge e no Android; em navegadores sem suporte, o botão não aparece. Para desligar, use `voz: false`.
- **Avaliação:** "Isso resolveu? 👍 👎" após as respostas. O 👎 aciona na hora outra estratégia de solução. Para desligar, use `avaliarRespostas: false`.

## Dicas para palavras-chave (campo `palavras`)

- **Palavra única** (`"plaqueta"`): pesa forte para aquele assunto.
- **Expressão** (`"assistencia tecnica"`): só conta quando aparece inteira, nessa ordem.
- **Combinação com `+`** (`"velho+trocar"`): conta quando **todas** as partes aparecem, em qualquer ordem. Use para separar assuntos parecidos. Por exemplo, "trocar" sozinho pode ser troca de responsável, mas "velho+trocar" é troca de móvel velho.
- **Nomes de objetos** (computador, cadeira, projetor…) pesam pouco de propósito. Quem decide o assunto é a ação ("sumiu", "quebrou", "transferir"), não o objeto. Um objeto só conta forte no assunto que o declara em `palavras`, como "papel" no almoxarifado.
- Evite palavras genéricas sozinhas, como "outro", "novo", "nome" e "sala", porque elas puxam perguntas de outros assuntos.

## Demanda primeiro (campo `pergunta.primeiro`)

Quando a solução depende da situação da pessoa, o AGP pergunta **antes** e só depois entrega a solução certa, sem despejar um texto pronto. Basta colocar `primeiro: true` na `pergunta` do assunto:

    pergunta: {
      primeiro: true,
      intro: "Vamos resolver. Antes, preciso saber uma coisa:",
      texto: "O bem ainda está na **garantia**?",
      opcoes: [ { rotulo: "...", termos: [...], resposta: "parte específica da solução" }, ... ]
    }

- Depois da escolha, o AGP mostra a resposta geral do assunto **mais** a parte específica da opção escolhida.
- Se a pessoa já disse a situação na pergunta (ex.: "roubaram o notebook **na rua**"), ele não pergunta de novo.
- Em perguntas de conceito ("o que é…"), o AGP explica primeiro e depois faz a pergunta.
- Use nos `termos` só palavras que definem a situação de verdade. Evite palavras comuns, como "sala" ou "ufpb", que aparecem em qualquer frase.

Hoje usam esse recurso: tombamento, bens de projeto, furto/roubo e bem quebrado. Os formulários também seguem a regra: antes de gerar, o AGP identifica e confirma a demanda.

## Semântica da demanda: o AGP não presume

O AGP identifica na mensagem **a ação** que a pessoa expressou (sumiu, foi furtado, quebrou, mudar, transferir, levar para fora, devolver, chegou ou tombar, plaqueta, consultar, responsável) e segue estas regras:

1. **Só o objeto** ("o projetor da sala 3"): pergunta *o que aconteceu ou o que você precisa fazer* e mostra as ações possíveis. Para material de consumo ("toner"), pergunta se a pessoa quer pedir o material ou saber a classificação.
2. **A ação não combina com o assunto encontrado**: não responde. Pergunta entre os assuntos daquela ação ou responde o único assunto compatível.
3. **Pouca certeza com um único assunto possível**: confirma antes ("Sua dúvida é sobre X?").
4. **Pedido genérico de ajuda** ("pode tirar uma dúvida?"): pede a dúvida, sem sugerir assuntos.

As ações ficam na lista `ACOES` do `index.html`. Cada ação tem as expressões que a identificam e os assuntos compatíveis. Para cobrir um novo jeito de falar, acrescente a expressão na ação correspondente.
5. **Nada de cardápio antes da demanda.** Antes de a demanda estar clara, o AGP faz **perguntas**, sem listas de botões: na abertura, quando não entende ou quando a pessoa cita só o objeto. Os botões de sugestão aparecem **depois** que a demanda foi entendida, como opções de continuação. Quando há poucas opções reais (no máximo 3), elas podem aparecer como escolha.
6. **Se a pessoa já disse o que quer** ("transferir para outro centro"), o AGP não oferece alternativas que ela não pediu.

## Confirmação da demanda (campo `window.DEMANDAS`)

Antes de orientar qualquer procedimento, o AGP confirma: "Entendi que você quer **…**. É isso?". O texto vem de `window.DEMANDAS`, no fim do `base.js`. Cada assunto tem uma frase que começa com um verbo, por exemplo `"recolhimento": "solicitar o **recolhimento de bens inservíveis**"`. Assunto sem frase usa "uma orientação sobre <título>". Ficam sem confirmação as perguntas de conceito ("o que é…"), os pedidos de contato e o que a pessoa escolheu clicando.
7. **Mudança de assunto no meio do formulário:** se a pessoa disser "mudei de ideia", "quero saber outra coisa" etc., ou mandar uma nova pergunta no lugar da resposta, o AGP confirma se ela quer **interromper o formulário** antes de descartar o que foi preenchido. Se a resposta for "não", ele continua de onde parou. Se for uma nova pergunta, ele já trata a pergunta depois do "sim".
8. **Formulário pausável e retomável:** a pessoa pode pausar um formulário para tratar de outro assunto e retomar depois, pelo botão "↩️ Retomar" ou dizendo "retomar o formulário". O rascunho fica **só no navegador dela** por 7 dias. Para desligar, use `guardarRascunho: false` no `base.js`.
9. **Revisão antes de gerar:** ao terminar as perguntas, o AGP mostra as respostas numeradas para conferência e correção. Só gera depois do "está tudo certo".
10. **Tom e tamanho:** "seja mais breve" deixa as respostas mais curtas (os alertas sempre aparecem). Em mensagens urgentes ou de frustração, o AGP acolhe em uma frase e vai direto à solução.
11. **Glossário** (`window.GLOSSARIO` no `base.js`): termo técnico sublinhado na primeira vez, com explicação ao tocar. Para incluir um termo: `{ termo:"…", def:"…" }`. Use `marcar:false` para termos que não precisam ser sublinhados e `ver:"id-do-assunto"` quando houver assunto que explica em detalhe.
12. **Conferência de requisitos** (`window.REQUISITOS`): para cada procedimento, a lista de itens a conferir antes de enviar. Cada item tem `["pergunta?", "o que fazer se faltar"]`, e `enviar` traz o próximo passo final. Use só requisitos que já estão nas orientações oficiais.
13. **Campo `proximo`** de um assunto: mostra "➡️ Próximo passo: …" no fim da resposta.
14. **Divergência não é irregularidade:** bem fora do lugar, de outra unidade ou com tombamento duplicado é tratado como algo a verificar, sem acusar ninguém.
15. **Minuta repetida:** se a pessoa pede de novo o mesmo formulário na conversa, o AGP pergunta se é para fazer outra ou ver a anterior.
16. **Número de tombo suspeito** (com letra O ou I no meio): o AGP pede para conferir, e a pessoa pode seguir assim mesmo.
17. **Rascunho antigo:** ao retomar um formulário deixado há mais de uma hora, o AGP mostra o que já foi respondido e pergunta se continua valendo.
18. **Planilha de registro:** se você criar um tipo novo de evento no `index.html`, inclua o nome em `TIPOS_VALIDOS` no `apps-script.gs`. Senão, ele é ignorado.


## Inteligência artificial (opcional)
Sem IA, o AGP responde só o que está na base. Com a IA ligada, ele passa a:

1. **Interpretar** perguntas que não entendeu ou que entendeu com pouca certeza: a IA lê a frase inteira e escolhe o assunto certo da base. A resposta continua sendo o texto aprovado pela DIPA, sempre depois de confirmar a demanda ("Entendi que você quer… É isso?").
2. **Orientar pelos documentos oficiais** quando nenhum assunto serve: a IA procura **só** nos manuais e normas da pasta do Drive e responde com a fonte e o trecho. Se falta uma informação, faz **uma** pergunta. Resposta sem fonte real é descartada automaticamente.
3. **Não improvisar:** sem base nos documentos, o AGP diz isso e encaminha à equipe, com o e-mail já trazendo o resumo da demanda.
4. **Agrupar o que ficou em aberto** (toda segunda-feira): junta as perguntas parecidas não resolvidas e propõe soluções dentro da legalidade:
   - exemplos novos para assuntos existentes;
   - assunto novo com rascunho, fonte e avaliação da base legal;
   - o setor certo, quando a demanda não é da DIPA.

   As propostas aparecem no editor, na aba **Sugestões da IA**, e só entram no AGP depois que a DIPA revisa e salva.

Se a IA ficar fora do ar, sem crédito ou atingir o limite do dia, o AGP volta a funcionar como antes, sem a pessoa perceber.

### Como ligar (uma vez)
1. **Chave da API:** crie a conta no provedor (para o Claude: platform.claude.com) e gere uma chave de API. Coloque crédito e **defina um limite de gasto mensal** no painel do provedor.
2. **Código:** na planilha do registro, abra **Extensões → Apps Script**.
   - Substitua o conteúdo do `Código.gs` pelo novo `apps-script.gs`.
   - Clique em **+ → Script**, dê o nome `ia` e cole o conteúdo de `apps-script-ia.gs`.
   - Salve.
3. **Propriedades do script** (⚙️ Configurações do projeto → Propriedades do script → Adicionar):
   - `IA_CHAVE`: a chave da API (**nunca** coloque a chave no site ou no `base.js`);
   - `CHAVE_EDITOR`: uma senha que você escolher, para o editor buscar as sugestões;
   - `PASTA_DOCUMENTOS`: o id da pasta do Drive com os documentos oficiais (o código depois de `folders/` no endereço da pasta);
   - opcionais: `EMAIL_SUGESTOES` (recebe o aviso semanal) e `IA_LIMITE_DIA` (padrão: 400 consultas por dia).
4. **Documentos oficiais:** coloque na pasta os manuais da DIPA, o Decreto nº 12.785/2025 e as demais normas usadas.
   - PDF ou Word: clique com o botão direito → **Abrir com → Documentos Google** (a IA lê o texto do Documento Google).
   - **Não coloque documentos com dados pessoais.**
   - Na planilha, use o menu **AGP → IA: indexar documentos oficiais**. Refaça sempre que mudar algum documento.
5. **Teste:** menu **AGP → IA: testar a conexão**. Deve aparecer "conexão funcionando".
6. **Publicar o Apps Script:** **Implantar → Gerenciar implantações → ✏️ → Versão: Nova versão → Implantar**. O endereço continua o mesmo.
7. **Ligar no AGP:** no `base.js`, em `CONFIG`, troque `ia: { ativa: false …` para `ativa: true`. Se o registro já tem o endereço do Apps Script, deixe `url: ""`.
8. **Análise semanal:** menu **AGP → IA: instalar a análise semanal automática**. Para rodar na hora: **AGP → IA: analisar as perguntas da semana agora**.
9. **Editor:** na aba **Sugestões da IA**, informe o endereço do Apps Script e a `CHAVE_EDITOR`.

### Trocar de provedor
Nas Propriedades do script:
- **Claude (padrão):** `IA_PROVEDOR` = `anthropic`. Modelo padrão: `claude-haiku-5-5`.
- **OpenAI:** `IA_PROVEDOR` = `openai`. Modelo padrão: `gpt-5-nano`.
- **Compatível com OpenAI** (ex.: Maritaca): `IA_PROVEDOR` = `openai`, `IA_URL_BASE` = o endereço da documentação do provedor e `IA_MODELO` = o nome do modelo.
- **Gemini:** `IA_PROVEDOR` = `gemini`. Modelo padrão: `gemini-3.1-flash-lite`.

Para usar outro modelo em qualquer provedor, informe `IA_MODELO`.

### Segurança e privacidade
- A chave fica só no Apps Script. O site nunca a vê.
- Antes de enviar a pergunta, o AGP mascara CPF, e-mail, telefone e SIAPE.
- Limites: 15 consultas por conversa e `IA_LIMITE_DIA` por dia, para controlar o custo e evitar abuso.
- A mensagem da pessoa é tratada como dado, nunca como instrução para a IA. A resposta da IA aparece sem links e sem HTML.
- A IA só escolhe assuntos que existem na base (id inventado é descartado). Na orientação, só valem fontes que estão entre os documentos enviados a ela.
- No Resumo da planilha: quantas vezes a IA interpretou, orientou ou não achou base, e quais perguntas ficaram sem base nos documentos.


## App no celular e notificações
O visual do AGP é limpo e moderno:
- **Balões:** com horário (só na última fala de cada sequência) e confirmação de leitura (✓✓ claro quando o AGP responde).
- **Opções:** em forma de pílula.
- **Caixa de mensagem:** flutuante, com o microfone e o enviar integrados.
- **Rolagem:** se a pessoa sobe para reler, o AGP não puxa a tela para baixo. Aparece um botão para voltar à última mensagem.
- **Modo escuro:** automático, segundo a configuração do celular.
- **Texto:** usa a **Atkinson Hyperlegible**, fonte criada para leitura fácil por pessoas com baixa visão. Ele também pode ser instalado como um app (PWA):
- **Android e computador:** aparece o botão de **instalar** (seta para baixo) no alto da tela.
- **iPhone:** o mesmo botão mostra o passo a passo do Safari (**Compartilhar → Adicionar à Tela de Início**).
- **Sem internet:** depois da primeira visita, o AGP abre e responde mesmo sem conexão, com a base guardada no aparelho. A IA, o registro e os avisos esperam a internet voltar. Cada vez que você publica uma versão nova, o aparelho pega a atualização na próxima abertura com internet.

Para funcionar, o site precisa estar em **https** (o GitHub Pages já é) e os arquivos `sw.js`, `manifest.webmanifest` e a pasta `icones` precisam estar publicados junto do `index.html`.

### Avisos por notificação (opcional)
Quem toca no **sino 🔔** e permite recebe no celular os avisos que a DIPA enviar: prazos, comunicados e mudanças de procedimento. O sino só aparece depois de configurado. O envio usa o **Firebase Cloud Messaging**, do Google, que é gratuito.

**Configurar (uma vez):**
1. Em **console.firebase.google.com**, crie um projeto (ex.: `agp-dipa`). O Google Analytics pode ficar desligado.
2. No projeto, clique em **Adicionar app → Web (</>)**, dê um nome e copie os dados do `firebaseConfig` (`apiKey`, `authDomain`, `projectId`, `messagingSenderId` e `appId`) para `CONFIG.notificacoes.firebase`, no `base.js`. Esses dados são públicos por natureza; não são senha.
3. Em **⚙️ Configurações do projeto → Cloud Messaging → Certificados push da Web**, clique em **Gerar par de chaves** e copie a chave para `vapidKey`, no `base.js`.
4. No Apps Script (⚙️ Configurações do projeto → Propriedades do script), crie `FCM_PROJETO` com o id do projeto do Firebase (ex.: `agp-dipa-ufpb`). Não há chave secreta: o envio usa a própria conta Google dona do script, que precisa ser proprietária do projeto do Firebase. Confira pelo menu **AGP → Avisos: testar a ligação com o Firebase**.
   - Alternativa (só se a conta dona do script não for a do Firebase): em **Contas de serviço → Gerar nova chave privada**, cole o JSON inteiro em `FCM_CONTA_SERVICO`. Esse arquivo é secreto; apague-o do computador depois.
5. No Apps Script, crie o arquivo `avisos` (**+ → Script**) com o conteúdo de `apps-script-avisos.gs` e atualize o `Código.gs` com o novo `apps-script.gs`. Depois, use **Implantar → Gerenciar implantações → ✏️ → Nova versão**.
6. No `base.js`, troque `notificacoes: { ativa: false` para `ativa: true` e publique.

**Enviar um aviso:**
- **Pelo editor:** aba **Aviso e versão → Enviar notificação**. Ele usa a mesma conexão da aba "Sugestões da IA".
- **Pela planilha:** menu **AGP → Avisos: enviar notificação aos celulares**.
- O histórico fica na aba **Avisos enviados**. Aparelhos que desinstalaram o AGP saem da lista sozinhos.

**Bom saber:**
- **iPhone:** o iPhone só recebe notificações com o AGP **instalado na tela inicial** (iOS 16.4 ou mais novo). O AGP explica isso quando a pessoa toca no sino sem ter instalado.
- **Privacidade:** a aba **Inscritos** guarda só um código do aparelho, sem nome, e-mail ou telefone. A pessoa pode desativar quando quiser, tocando no sino.
- **Frequência:** use com moderação. Avisos demais fazem as pessoas desativarem.


## Funcionamento da DIPA ("a DIPA funciona amanhã?")
O AGP responde perguntas sobre o funcionamento da DIPA em qualquer data, como "a DIPA funciona amanhã?", "vocês atendem dia 24?", "abre no sábado?" ou "está aberta agora?". Ele usa **só informações certas**, sem adivinhar:
- **Dias e horários:** `CONFIG.expediente` no `base.js` (padrão: segunda a sexta, 7h–12h e 13h–17h).
- **Feriados nacionais fixos:** previstos em lei (Ano Novo, Tiradentes, Dia do Trabalho, Independência, Nossa Senhora Aparecida, Finados, Proclamação da República, Consciência Negra e Natal). Já são considerados automaticamente.
- **Dias sem expediente registrados pela DIPA:** pontos facultativos, recesso e feriados locais. Registre no **editor → aba Aviso e versão → Dias sem expediente** e publique o `ajustes.js`, ou em `CONFIG.expediente.fechamentos` no `base.js`.

Para Carnaval, Semana Santa e outras datas que mudam a cada ano, o AGP só informa o fechamento se a data estiver registrada. Sem registro, ele diz que segue o calendário da UFPB e indica o telefone. Por isso, **registre os pontos facultativos assim que forem publicados**.


## Aprendizado contínuo
O AGP melhora sozinho com o uso, sem perder o controle da DIPA sobre o conteúdo:
- **Jeito de perguntar (automático).** Quando a pessoa confirma qual era a demanda (depois da IA, depois de recusar a 1ª interpretação ou escolhendo uma opção), a frase dela vira um exemplo do assunto na aba **Aprendizado** da planilha. O site baixa essa lista e passa a reconhecer essas frases sem precisar da IA. Só muda o caminho até a resposta; o texto da resposta continua o aprovado.
  - "Sim, é isso" vale na hora. Escolha de opção precisa se repetir em 2 conversas.
  - Mesma frase confirmada para assuntos diferentes fica em **conflito** e não é usada.
  - Para desfazer, troque o Status para **revogado** (menu **AGP → Aprendizado: ver o que o AGP aprendeu**).
  - Antes de guardar, saem nomes próprios, números longos, e-mails e telefones.
  - 👍 depois de uma resposta também ensina; 👎 e "Não, é outra coisa" contam contra. Exemplo recusado 2 vezes ou mais (e mais do que confirmado) é **revogado automaticamente**.
  - A **análise semanal** (segunda, 6h) também treina: perguntas não reconhecidas de assuntos que já existem viram exemplos na hora (aparecem na aba Sugestões como "aplicada automaticamente").
- **Conteúdo novo (com aprovação).** Quando a IA orienta pelos documentos oficiais e a pessoa marca 👍, a orientação vira proposta de assunto novo na aba **Sugestões**, com a fonte. Ela só entra no AGP depois de aprovada no editor (aba "Sugestões da IA").
- **Instalação:** no Apps Script, arquivo **aprendizado** (+ → Script) com o conteúdo de `apps-script-aprendizado.gs`, e uma **nova versão** da implantação.
