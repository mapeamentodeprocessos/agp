/* =====================================================================
   BASE DE CONHECIMENTO — AGP · Assistente de Gestão Patrimonial
   Divisão de Patrimônio (DIPA/PRA/UFPB)
   ---------------------------------------------------------------------
   Este é o arquivo que você edita. O index.html não precisa ser mexido.

   Estrutura de cada assunto (intenção):
     id          identificador único, sem espaços
     categoria   agrupa os botões do menu
     titulo      como o assunto aparece nos botões
     exemplos    formas de perguntar (quanto mais, melhor o robô entende)
     palavras    palavras-chave importantes do assunto
     respostas   lista de versões da resposta; o robô alterna entre elas
                 para não soar repetitivo. Use "||" para quebrar a resposta
                 em mais de um balão, como uma pessoa digitando em partes.
     detalhes    (opcional) versão mais completa, mostrada quando a pessoa
                 pede "explica melhor", "passo a passo", "mais detalhes"
     fonte       (opcional) documento de origem, mostrado discretamente
     pergunta    (opcional) pergunta de volta ao usuário, com opções.
                 Cada opção leva a outro assunto (ir) ou a uma resposta.
     relacionadas (opcional) ids sugeridos ao final

   Formatação: **negrito**, linhas iniciadas com "- " viram lista,
   [texto](https://link) vira link.

   Fontes usadas: Manual de Procedimentos Patrimoniais (DIPA, 2022);
   Manual de Inventário Patrimonial, FAQ e Cartão-Guia (DIPA, 2026);
   Instrução nº 1/2024-PRA-SCP; Instrução nº 1/2024-PRA-DP;
   Instrução nº 1/2023-PRA-DP; Portaria nº 68/2023-PRA;
   Fluxo de Incorporação de Bens de Projetos; Decreto nº 12.785/2025.
   ===================================================================== */

window.CONFIG = {
  nomeBot: "AGP",
  subtitulo: "Divisão de Patrimônio da UFPB",
  contato: {
    email: "divisaodepatrimonio@pra.ufpb.br",
    telefone: "(83) 3216-7424",
    horario: "segunda a sexta, das 7h às 12h e das 13h às 17h",
    endereco: "Campus I – Via Cavaçu, Castelo Branco, João Pessoa/PB, CEP 58050-580. Fica no **galpão atrás da Caixa Econômica Federal** (não é no prédio da Reitoria).",
    mapa: "https://goo.gl/maps/JbD7amKodfQAK4Rt5",
    pagina: "https://www.pra.ufpb.br/divisao-de-patrimonio-dipa/"
  },

  // Funcionamento da DIPA, usado para responder "a DIPA funciona amanhã?", "abre no dia 24?" etc.
  // dias: 0 = domingo, 1 = segunda ... 6 = sábado. turnos: horários de atendimento.
  // Feriados nacionais fixos já são considerados automaticamente.
  // fechamentos: dias SEM expediente (pontos facultativos, recesso, feriados locais). Formato AAAA-MM-DD.
  // Também dá para registrar pelo editor (aba "Aviso e versão").
  expediente: {
    dias: [1, 2, 3, 4, 5],
    textoDias: "segunda a sexta",
    turnos: [["07:00", "12:00"], ["13:00", "17:00"]],
    fechamentos: [
      // { data: "2026-12-24", motivo: "ponto facultativo (véspera de Natal)" },
    ]
  },
  almoxarifado: "almoxcentral@pra.ufpb.br · (83) 3216-7145",
  equipe: [
    "**Diretor da DIPA:** Dennis Thadeu Freitas",
    "**Equipe técnica:** Adilaine Oliveira Queiroz, Clovis Sergio Correia Lima Junior, Elayne da Costa Vale Silva, Hiram Rodrigues, Paulo Anacletino Pereira Scarano, Sidney Maia de Carvalho e Wellington Vicente do Nascimento",
    "**Seções:** Seção de Controle Patrimonial (SCP) e Seção de Classificação e Tombamento (SCT)"
  ],
  estrutura: "A DIPA integra a Coordenação de Administração (CAD) da Pró-Reitoria de Administração (PRA). Pró-Reitor de Administração: George Rodrigo Beltrão da Cruz · Coordenador de Administração: Gustavo Rodrigues.",
  linkAvaliacao: "",

  // Data da última revisão das normas e orientações da base (aparece no rodapé e nos registros).
  // Atualize sempre que conferir a vigência das normas citadas.
  versaoBase: "novembro/2026",

  // Inteligência artificial (opcional). Quando o AGP não entende uma pergunta, a IA:
  //  1) escolhe o assunto certo da base (a resposta continua sendo a aprovada pela DIPA);
  //  2) se nenhum assunto serve, orienta SÓ com base nos documentos oficiais, citando a fonte;
  //  3) sem base nos documentos, não improvisa: encaminha à equipe.
  // A chave da IA fica no Apps Script (apps-script-ia.gs), nunca aqui. Veja o LEIA-ME.
  // url: o endereço do Apps Script (se ficar vazio, usa o mesmo do registro).
  ia: { ativa: true, url: "", limiteConversa: 12 },

  // Avisos da DIPA por notificação no celular (opcional; veja o LEIA-ME, "Notificações").
  // Os dados do Firebase abaixo são públicos por natureza (não são senha); a chave secreta fica no Apps Script.
  notificacoes: {
    ativa: true,
    vapidKey: "BJlrhcYcDyb0P_qCd6IIEnFGrVuZpT_QJHvldEPNXcFIIYcmL2-NjDipFfFRaTSazf122DP3236NC_PUYgfiNqg",   // Firebase → Cloud Messaging → Certificados push da Web
    firebase: { apiKey: "AIzaSyAH-XT3uGkBxcC5OY8LF0Fm8-qpZsRFLfc", authDomain: "agp-dipa-ufpb.firebaseapp.com", projectId: "agp-dipa-ufpb", messagingSenderId: "255167045809", appId: "1:255167045809:web:45db742f2e09855e624290" },
    url: ""                  // endereço do Apps Script (vazio = o mesmo da IA/registro)
  },

  // Registro anônimo das perguntas numa planilha Google (veja o arquivo apps-script.gs e o LEIA-ME).
  // Deixe url vazia ("") para desligar.
  registro: { url: "https://script.google.com/macros/s/AKfycbyQHRAvzIkXelTgzNs3py2OyM6Zwsz3nV0aEcAfIATcUPEVWpuyBRXVX_SeyzYD5859/exec" },
  avaliarRespostas: true,   // mostra "Isso resolveu? 👍 👎" depois das respostas
  voz: true,                // botão de microfone (Chrome, Edge e Android)
  vlibras: true,            // botão de tradução para Libras (VLibras, gov.br)
  guardarRascunho: true     // guarda formulário pela metade NESTE navegador por até 7 dias, para retomar
};

/* Sinônimos: palavras tratadas como equivalentes (a 1ª é a principal). */
window.SINONIMOS = [
  ["bem", "bens", "item", "itens", "equipamento", "equipamentos", "objeto", "material", "patrimonio", "mobiliario", "movel"],
  ["computador", "notebook", "note", "pc", "cpu", "desktop", "laptop", "monitor", "impressora", "estabilizador", "nobreak"],
  ["transferir", "transferencia", "transferencias", "movimentar", "movimentacao", "movimentacoes", "remanejar", "remanejamento", "passar", "enviar"],
  ["plaqueta", "etiqueta", "tombo", "selo", "adesivo", "chapinha", "plaquinha", "plaquinhas", "etiquetinha", "placa de patrimonio"],
  ["sumiu", "desaparecido", "desaparecimento", "extravio", "extraviado", "perdido", "sumido", "perdi", "perdeu", "sumiram"],
  ["furto", "furtado", "roubo", "roubado", "roubaram", "furtaram", "levaram", "assalto", "levado", "levada", "arrombado", "arrombaram", "arrombamento"],
  ["quebrado", "quebrou", "quebra", "quebrada", "quebrados", "defeito", "defeituoso", "estragou", "estragado", "danificado", "dano", "avaria", "avariado", "pifou", "parou", "queimou", "piscando", "desligando", "desliga", "travando", "trava", "falhando", "falha", "liga"],
  ["inservivel", "inserviveis", "velho", "velhos", "sucata", "obsoleto", "imprestavel"],
  ["baixa", "desfazimento", "descarte", "descartar", "desfazer", "jogar"],
  ["inventario", "levantamento", "conferencia", "contagem", "recenseamento"],
  ["termo", "termos"],
  ["responsavel", "responsabilidade", "detentor", "consignatario"],
  ["tombamento", "tombar", "incorporar", "incorporacao", "registrar", "cadastrar", "cadastro", "emplaquetar", "emplaquetamento"],
  ["doacao", "doar", "doado", "doados", "doacoes"],
  ["acautelamento", "acautelar", "cautela", "emprestimo", "emprestar", "emprestado"],
  ["casa", "residencia", "viagem", "viajar", "externo", "fora", "remoto", "remotamente", "teletrabalho", "home", "congresso", "evento externo"],
  ["projeto", "pesquisa", "convenio", "cnpq", "capes", "facepe", "fomento", "fapesq", "finep", "fapesp", "orientador", "edital"],
  ["chefe", "chefia", "diretor", "coordenador", "gestor", "dirigente"],
  ["aposentadoria", "aposentar", "aposento", "desligamento", "desligado", "exoneracao", "remocao", "redistribuicao", "saida", "sair"],
  ["sipac", "sistema"],
  ["garantia", "assistencia", "autorizada"],
  ["contato", "telefone", "email", "endereco", "horario", "local", "localizacao", "fica"],
  ["apl", "agente"],
  ["recolhimento", "recolher", "recolhe", "recolhem", "recolhido", "recolhidos", "retirar", "retirada", "buscar", "sct"],
  ["ocioso", "ociosos", "parado", "parados", "sobrando", "sobra"],
  ["particular", "pessoal", "proprio"],
  ["processo", "protocolo"]
];

window.BASE = [

/* ============================ ATENDIMENTO ============================ */
{
  id: "contato",
  categoria: "Atendimento",
  titulo: "Endereço, telefone e horário",
  exemplos: ["onde fica a dipa", "qual o telefone do patrimônio", "qual o email da divisão de patrimônio", "horário de atendimento", "a dipa fica na reitoria", "como chegar na dipa", "até que horas o setor funciona", "endereço do patrimônio", "como chego na dipa", "onde fica o patrimônio", "como faço para chegar no setor de patrimônio", "que horas abre o patrimônio", "qual o horário de funcionamento da dipa", "a dipa abre no sábado", "qual o número de telefone da dipa", "me passa o número do patrimônio"],
  palavras: ["contato", "telefone", "email", "endereco", "horario", "fica", "chegar", "reitoria", "chego", "localizacao", "horas", "abre", "aberto", "funcionamento", "sabado", "mail", "whatsapp", "numero da dipa", "numero do patrimonio"],
  respostas: ["__CONTATO__"],
  fonte: "Página oficial da Divisão de Patrimônio (DIPA/PRA/UFPB)",
  relacionadas: ["falar-servidor"]
},
{
  id: "falar-servidor",
  categoria: "Atendimento",
  titulo: "Falar com um servidor da DIPA",
  exemplos: ["quero falar com um servidor", "quero falar com uma pessoa", "falar com atendente", "preciso de atendimento humano", "tem alguém aí", "quero falar com o setor", "abrir chamado", "onde encontro os formulários", "site da dipa", "modelos de formulário", "preciso de uma análise do setor", "quero falar com alguém do patrimônio", "preciso falar com um atendente", "posso falar com alguém da dipa", "me passa pra um servidor da dipa", "quero ser atendido por uma pessoa"],
  palavras: ["atendente", "humano", "pessoa", "servidor", "chamado", "alguem", "formulario", "formularios", "modelo", "modelos", "site", "pagina", "atendimento humano", "ser atendido"],
  respostas: [
    "Claro! Para um atendimento com a equipe, os canais são:||- **E-mail:** divisaodepatrimonio@pra.ufpb.br\n- **Telefone:** (83) 3216-7424\n- **Página da DIPA (formulários e modelos):** [pra.ufpb.br/divisao-de-patrimonio-dipa](https://www.pra.ufpb.br/divisao-de-patrimonio-dipa/)\n\nSe já tiver processo aberto, tenha o número em mãos — agiliza bastante. 😉",
    "Sem problema, te passo os canais da equipe:||- **E-mail:** divisaodepatrimonio@pra.ufpb.br\n- **Telefone:** (83) 3216-7424 (seg. a sex., 7h–12h e 13h–17h)\n- **Página da DIPA:** [pra.ufpb.br/divisao-de-patrimonio-dipa](https://www.pra.ufpb.br/divisao-de-patrimonio-dipa/)\n\nDica: informe o número de tombo do bem e, se houver, o número do processo."
  ],
  fonte: "Página oficial da Divisão de Patrimônio (DIPA/PRA/UFPB)",
  relacionadas: ["contato", "status-processo"]
},
{
  id: "equipe",
  categoria: "Atendimento",
  titulo: "Quem é o diretor / equipe da DIPA",
  exemplos: ["quem é o diretor da dipa", "quem é o chefe da divisão de patrimônio", "quem comanda a dipa", "quem trabalha na dipa", "quem é o responsável pela dipa", "nome do diretor do patrimônio", "quais as seções da dipa", "quem são os servidores da dipa", "quem atua no patrimônio"],
  palavras: ["diretor", "chefe", "equipe", "comanda", "secoes", "trabalha", "quem", "servidores da dipa", "quem trabalha", "quem sao"],
  respostas: ["__EQUIPE__"],
  fonte: "Portarias nº 01 a 08/2026-DIPA/CAD/PRA",
  relacionadas: ["contato", "o-que-e-dipa"]
},
{
  id: "status-processo",
  categoria: "Atendimento",
  titulo: "Acompanhar meu processo",
  exemplos: ["como consultar meu processo", "meu processo está parado", "meu processo voltou para mim", "devolveram o meu processo", "meu processo voltou com pendência", "o processo foi devolvido e não sei o que fazer", "qual o andamento do meu processo", "meu processo de tombamento não andou", "já enviei o processo e nada", "quanto tempo demora o processo", "como saber se meu pedido foi atendido", "meu pedido está parado", "quanto tempo demora o atendimento da dipa", "já mandei o processo e ninguém respondeu", "enviei o processo e não tive retorno"],
  palavras: ["andamento", "parado", "consultar", "acompanhar", "demora", "status", "pedido", "atendido", "prazo de atendimento", "resposta", "mandei", "enviei", "ninguem respondeu", "retorno", "sem resposta"],
  respostas: [
    "Eu ainda não consigo consultar o SIPAC por você, mas **você mesmo consulta em segundos**, sem login, pela consulta pública:||🔎 **[Abrir a consulta pública de processos do SIPAC](https://sipac.ufpb.br/public/jsp/processos/consulta_processo.jsf)**\n1. No campo **Nº Processo**, digite o número em partes: radical (23074), número, ano e dígitos. Se não souber os dígitos verificadores, digite **99**.\n2. Clique em consultar e abra o processo para ver **onde ele está** e as **movimentações**.||📌 Como ler: se o processo **voltou para a sua unidade**, normalmente há algo a corrigir (veja o despacho); se está **na DIPA** (Divisão de Patrimônio), está em análise ou aguardando atendimento.\n\nSe ele estiver parado há muito tempo, fale com a equipe pelo e-mail divisaodepatrimonio@pra.ufpb.br informando o número. Se quiser, posso te ajudar a conferir se a documentação do processo está completa. Sobre o que é o processo?"
  ],
  detalhes: "Pelo Manual de Procedimentos, a DIPA leva em média **1 dia útil** para receber processos de transferência e de recolhimento, que são atendidos por ordem de chegada. O recolhimento físico ainda depende da disponibilidade de veículo e carregadores.",
  fonte: "Manual de Procedimentos Patrimoniais (DIPA, 2022)",
  relacionadas: ["falar-servidor", "documentos-processo"]
},

/* ============================ CONCEITOS ============================ */
{
  id: "o-que-e-dipa",
  categoria: "Conceitos",
  titulo: "O que a DIPA faz?",
  exemplos: ["o que é a dipa", "o que faz a divisão de patrimônio", "qual a função do patrimônio", "para que serve a dipa", "quais as atribuições da dipa"],
  palavras: ["dipa", "divisao", "funcao", "atribuicoes", "competencia", "serve"],
  respostas: [
    "A **DIPA** é a Divisão de Patrimônio da Pró-Reitoria de Administração. Ela cuida do registro e do controle dos bens permanentes da UFPB.||Na prática, a DIPA:\n- Tomba e cadastra os bens no SIPAC\n- Emite os termos de responsabilidade (a carga patrimonial)\n- Registra transferências e acautelamentos\n- Coordena o inventário\n- Recolhe bens inservíveis e conduz o desfazimento",
    "A Divisão de Patrimônio é o setor central de gestão patrimonial da UFPB. Ela normatiza, registra no SIPAC, capacita as unidades e consolida o inventário.||A gestão é **descentralizada**: cada unidade também zela pelos seus bens, por meio da chefia e do Agente Patrimonial Local (APL)."
  ],
  fonte: "Regimento da Reitoria (Res. 257/79), art. 59; Manual de Procedimentos Patrimoniais",
  relacionadas: ["contato", "carga-patrimonial", "apl"]
},
{
  id: "bem-permanente-consumo",
  categoria: "Conceitos",
  titulo: "Material permanente ou de consumo?",
  exemplos: ["qual a diferença entre material permanente e de consumo", "quais itens são permanentes", "lista de material de consumo", "como saber se um item é permanente", "natureza de despesa 339030 e 449052", "isso é bem permanente", "é material de consumo ou permanente", "mouse precisa de tombamento", "o que precisa ser tombado", "toner é patrimônio", "o que é bem patrimonial", "o que é um bem permanente", "o que é patrimônio público", "o que conta como patrimônio"],
  palavras: ["permanente", "consumo", "diferenca", "classificacao", "durabilidade"],
  respostas: [
    "Pela regra contábil, **material de consumo** é o que perde a identidade física com o uso ou dura até 2 anos. **Material permanente** é o que mantém a identidade e dura mais de 2 anos. Só o permanente é tombado.||Além do prazo, vale olhar cinco critérios. Se o item se encaixar em algum deles, tende a ser de consumo:\n- **Durabilidade:** perde a função em até 2 anos\n- **Fragilidade:** é quebradiço e perde a identidade se danificado\n- **Perecibilidade:** deteriora com o uso normal\n- **Incorporabilidade:** foi feito para ser incorporado a outro bem\n- **Transformabilidade:** foi comprado para ser transformado\n\n💡 **Quer saber de um item específico?** Me diga o nome, por exemplo: \"cafeteira é permanente?\" ou \"mouse é consumo?\". Eu te digo a classificação e a natureza de despesa (3.3.90.30 ou 4.4.90.52). Tenho mais de mil itens cadastrados."
  ],
  fonte: "MCASP; Portaria STN nº 448/2002; Manual de Procedimentos Patrimoniais",
  relacionadas: ["tombamento"]
},
{
  id: "tombamento",
  categoria: "Entrada de bens",
  titulo: "O que é tombamento?",
  exemplos: ["o que é tombamento", "como faço o tombamento", "o que é número de tombo", "quem gera o número patrimonial", "como registrar um bem", "como tombar um bem", "quem faz o tombamento", "qual a diferença entre tombamento e inventário", "pra que serve o número de tombo", "para que serve a plaqueta", "por que os bens precisam ser tombados"],
  palavras: ["tombamento", "tombo", "numero", "registro", "patrimonial", "serve"],
  respostas: [
    "**Tombamento** é o registro oficial do bem permanente no patrimônio da UFPB. O bem recebe um número único (o tombo), uma plaqueta e um termo de responsabilidade.||O cadastro no SIPAC é feito **só pela DIPA**. A unidade não tomba bens por conta própria.",
    "Tombar é incorporar o bem ao acervo: a DIPA cadastra no SIPAC, gera o número de tombo, imprime a etiqueta e emite o Termo de Responsabilidade para a unidade.||Uma forma simples de lembrar: o **registro** é a fundação, o **tombamento** é a identificação e o **inventário** é a conferência periódica de que tudo continua lá."
  ],
  pergunta: {
    primeiro: true,
    intro: "Vamos lá! O caminho do tombamento depende de como o bem chegou à UFPB.",
    texto: "**Como esse bem chegou à UFPB?**",
    opcoes: [
      { rotulo: "Compra nacional", termos: ["compra", "comprado", "licitacao", "empenho", "nacional", "nota"], ir: "recebimento-compra" },
      { rotulo: "Importação", termos: ["importacao", "importado", "exterior", "invoice"], ir: "importacao" },
      { rotulo: "Projeto de pesquisa", termos: ["projeto", "pesquisa", "convenio", "cnpq", "fundacao", "paqtcpb", "capes", "facepe"], ir: "bens-projeto" },
      { rotulo: "Doação", termos: ["doacao", "doado", "doaram", "empresa"], ir: "doacao-recebida" },
      { rotulo: "Achei um bem sem plaqueta", termos: ["sem", "plaqueta", "achei", "encontrei"], ir: "bem-sem-plaqueta" }
    ]
  },
  fonte: "Manual de Procedimentos Patrimoniais; FAQ do Inventário (2026)"
},
{
  id: "carga-patrimonial",
  categoria: "Responsabilidade",
  titulo: "Carga patrimonial e Termo de Responsabilidade",
  exemplos: ["o que é carga patrimonial", "o que é termo de responsabilidade", "quem assina o termo de responsabilidade", "quem é responsável pelos bens do setor", "quem responde pelo bem", "preciso assinar o termo", "como atualizar a carga patrimonial", "o que é detentor da carga", "como ver os bens da minha carga", "o termo está com bens errados", "os bens estão no meu nome", "por que tem bens no meu nome"],
  palavras: ["carga", "termo", "responsabilidade", "detentor", "assinar", "responde", "no meu nome"],
  conceito: "A **carga patrimonial** é a lista de bens sob a responsabilidade de um servidor, o **detentor da carga**. Ela nasce quando ele assina o **Termo de Responsabilidade** gerado no SIPAC. Quem assina responde pela guarda, pela conservação e pelo bom uso dos bens.",
  respostas: [
    "Sobre o seu Termo de Responsabilidade:||- **Antes de assinar:** confira, bem a bem, se tudo o que está no termo está mesmo com você (tombo, descrição e sala)\n- **Achou algo errado?** Não assine às cegas. Comunique a DIPA (divisaodepatrimonio@pra.ufpb.br) informando os tombos divergentes\n- **Para atualizar a carga:** bem que mudou de sala, mudança interna pelo gestor local; bem que foi para outra unidade, transferência; bem sem uso, recolhimento||Sem termo assinado, a responsabilidade tende a recair sobre a chefia da unidade."
  ],
  fonte: "Manual de Procedimentos Patrimoniais; FAQ do Inventário (2026)",
  relacionadas: ["transferencia", "nada-consta", "troca-responsavel"]
},
{
  id: "nada-consta",
  categoria: "Responsabilidade",
  titulo: "Pedir o Nada Consta patrimonial",
  exemplos: ["como tirar o nada consta", "preciso de um nada consta do patrimônio", "termo de nada consta para aposentadoria", "declaração de que não tenho bens", "nada consta patrimonial", "como pedir o nada consta"],
  palavras: ["nada", "consta", "declaracao"],
  conceito: "O **Termo de Nada Consta** é emitido pela DIPA e informa que **não há bem patrimonial vinculado ao servidor**. Costuma ser exigido em aposentadoria, exoneração ou remoção.",
  respostas: [
    "Para conseguir o Nada Consta:||**1.** Antes de pedir, veja no SIPAC se você ainda tem **carga** ou **acautelamento** ativo. Se tiver, transfira ou devolva os bens primeiro, porque com pendência o termo não sai.\n\n**2.** Peça o termo à DIPA por e-mail (**divisaodepatrimonio@pra.ufpb.br**), com nome, SIAPE, lotação e o motivo (aposentadoria, exoneração, remoção…).||Posso montar o texto do e-mail para você agora, se quiser."
  ],
  modelo: "nadaconsta",
  fonte: "Manual de Procedimentos Patrimoniais (definições)",
  relacionadas: ["troca-responsavel", "acautelamento"]
},
{
  id: "sipac",
  categoria: "Conceitos",
  titulo: "SIPAC e acesso ao sistema",
  exemplos: ["o que é o sipac", "qual sistema a ufpb usa para patrimônio", "preciso de acesso ao sipac", "como pedir permissão no sipac", "não tenho acesso ao módulo de patrimônio", "como ver os bens da minha unidade", "como entrar no sipac", "não consigo acessar o sipac", "esqueci minha senha do sipac", "como pedir acesso ao sipac"],
  palavras: ["sipac", "acesso", "permissao", "modulo", "sistema", "acessar", "entrar", "login", "senha", "logar"],
  respostas: [
    "O **SIPAC** (Sistema Integrado de Patrimônio, Administração e Contratos) é onde os bens da UFPB são registrados, tombados e movimentados, e onde se lança o resultado do inventário.||As permissões do módulo patrimonial são concedidas pela DIPA. Se você foi designado **APL** e ainda não tem acesso, peça antes de começar o levantamento."
  ],
  fonte: "FAQ do Inventário (2026)",
  relacionadas: ["apl", "inventario"]
},

/* ============================ ENTRADA DE BENS ============================ */
{
  id: "recebimento-compra",
  categoria: "Entrada de bens",
  titulo: "Recebimento de bens comprados",
  exemplos: ["como receber um bem comprado", "o material chegou na unidade o que faço", "chegou equipamento novo", "como funciona o recebimento", "o fornecedor entregou direto no setor", "recebi bem com defeito do fornecedor", "o bem novo chegou sem plaqueta", "quem pode assinar o recebimento", "terceirizado pode receber material", "recebi um equipamento com nota fiscal", "o fornecedor entregou os bens na unidade", "chegou a compra e veio sem plaqueta", "o que fazer quando chega um bem comprado", "quanto tempo a DIPA leva para tombar depois que o bem chega"],
  palavras: ["recebimento", "receber", "chegou", "fornecedor", "entrega", "entregou", "compra", "comprado", "novo", "almoxarifado", "nota fiscal", "nf", "empenho", "chegaram", "licitacao", "pregao"],
  respostas: [
    "Em regra, o bem comprado é recebido no **Almoxarifado Central**, em duas fases: **provisória**, na entrega, e **definitiva**, depois da conferência técnica, que gera um laudo. Com o aceite, o Almoxarifado abre o processo **em até 2 dias úteis**, e a DIPA tomba o bem.||A DIPA faz o emplaquetamento **em até 3 dias úteis** após o tombamento. Depois o bem é entregue na sua unidade com **2 vias do Termo de Responsabilidade**, assinadas na entrega.\n\n⚠️ Só **servidores efetivos** da unidade podem receber material permanente, informando nome legível e SIAPE. A unidade tem **até 5 dias úteis** para reclamar ao Almoxarifado de alguma desconformidade.",
    "Se o fornecedor entregou **direto na unidade**, a conferência técnica fica com ela: confira descrição, quantidade, integridade e nota fiscal. Bem com defeito ou fora da especificação deve ser **recusado** ou ter a ocorrência registrada no documento da transportadora.||Depois, a unidade envia **em até 2 dias** a nota fiscal atestada, por processo de pagamento no SIPAC, ao **Almoxarifado Central (11.01.08.95.01)**. O tombamento é sempre feito pela DIPA."
  ],
  detalhes: "Passo a passo resumido (POP PRA/CAD/DIPA/04):\n- O fornecedor agenda a entrega por agendamento@pra.ufpb.br, informando o empenho\n- O Almoxarifado recebe provisoriamente e confere com a nota fiscal e o empenho\n- É feita a conferência técnica; se o bem for complexo, a unidade indica um técnico **em até 5 dias úteis**, ou o bem é considerado conferido\n- O recebimento definitivo é registrado com o atesto da nota fiscal\n- O Almoxarifado abre o processo de pagamento (assunto 037.1) com empenho, nota fiscal, atesto e laudo técnico e envia à DIPA\n- A DIPA cadastra a nota fiscal, tomba, emite o Termo de Responsabilidade e emplaqueta\n- O Almoxarifado agenda a entrega na unidade, conforme a disponibilidade de veículos\n\nContato do Almoxarifado Central: almoxcentral@pra.ufpb.br · (83) 3216-7145.",
  fonte: "POP PRA/CAD/DIPA/04 – Recebimento, cadastro e distribuição por compra nacional",
  relacionadas: ["tombamento", "carga-patrimonial"]
},
{
  id: "nota-fiscal-erro",
  acoesDosExemplos: true,
  categoria: "Entrada de bens",
  titulo: "Nota fiscal com erro ou bem diferente do pedido",
  exemplos: ["a nota fiscal veio com erro na descrição do bem", "posso atestar a nota fiscal com erro?", "o fornecedor entregou um modelo diferente do que está na nota", "a quantidade da nota não bate com o que chegou", "a nota fiscal está com a descrição errada", "o fornecedor mandou um equipamento de outra marca", "chegou um modelo diferente do que foi comprado"],
  palavras: ["nota fiscal", "nota", "erro", "errada", "errado", "diferente", "nao bate", "descricao", "carta de correcao", "atestar", "outra marca", "marca diferente", "modelo diferente", "veio errado", "mandou errado"],
  respostas: ["Se a nota fiscal veio com erro, **não ateste** até corrigir. 🙂||- **Bem diferente do pedido** (modelo, quantidade, características) ou com defeito: o bem deve ser **rejeitado** e o fornecedor **notificado** para regularizar.\n- **Erro só no texto da nota**, com o bem certo: peça a correção ao fornecedor. Na NF-e, erro de texto pode ser corrigido por **Carta de Correção Eletrônica (CC-e)**. Erro de **valor, quantidade ou dados de quem vende ou compra** exige **nova nota**.\n- Avise o **Almoxarifado Central** (ou a DIPA, se o bem foi entregue direto na sua unidade) e junte a correção ao processo.||⚠️ A DIPA tomba o bem com base na nota fiscal, então a descrição precisa bater com o bem."],
  fonte: "POP PRA/CAD/DIPA/04 e 09; legislação da NF-e (Ajuste SINIEF nº 7/2005)",
  relacionadas: ["recebimento-compra", "tombamento"]
},
{
  id: "importacao",
  categoria: "Entrada de bens",
  titulo: "Bens importados",
  exemplos: ["como tombar bem importado", "comprei equipamento do exterior", "importação de equipamento", "bem importado precisa de quais documentos", "o equipamento importado chegou"],
  palavras: ["importacao", "importado", "exterior", "invoice", "cambio", "ace"],
  respostas: [
    "Bens importados são entregues **direto na unidade demandante** e chegam acompanhados da **Commercial Invoice**.||Quem pede o tombamento é a **Assessoria de Comércio Exterior (ACE)**. Ela envia à DIPA (11.01.08.02.07) um despacho com a descrição do item, o empenho, o valor em reais e o número da invoice. A DIPA cadastra, tomba e vai até a unidade para emplaquetar. O Termo de Responsabilidade é assinado de preferência no momento do emplaquetamento."
  ],
  fonte: "POP PRA/CAD/DIPA/09 – Cadastro de bens por compra internacional",
  relacionadas: ["bens-projeto", "tombamento"]
},
{
  id: "bens-projeto",
  categoria: "Entrada de bens",
  titulo: "Bens de projetos de pesquisa e convênios",
  exemplos: ["como tombar bem de projeto de pesquisa", "comprei equipamento com recurso de projeto", "bens do cnpq precisam ser tombados", "quais documentos para tombar bem de projeto", "equipamento comprado com bolsa de pesquisa", "bens da capes", "bens da facepe", "auxpe", "recurso de fomento cnpq"],
  palavras: ["projeto", "pesquisa", "coordenador", "pesquisador", "fomento", "auxpe", "cnpq", "capes", "facepe", "dinheiro", "verba", "recurso", "orientador", "bolsa", "dinheiro+projeto", "acabou+projeto", "terminou+projeto", "encerrou+projeto", "fim+projeto"],
  respostas: [
    "Bens comprados com recursos de projetos de ciência, tecnologia e inovação são incorporados ao patrimônio da UFPB **desde a aquisição**, sem precisar de Termo de Doação da agência. Quem pede o tombamento é o **coordenador do projeto**.||Para isso, abra um processo eletrônico no SIPAC e envie à **Divisão de Patrimônio (11.01.08.02.07)** com:\n- Ofício de solicitação de tombamento\n- Relação dos bens\n- Nota fiscal\n- Edital, termo de outorga ou contrato\n- Documento que identifique o projeto e o convênio\n- Atesto ou declaração de recebimento conforme a nota fiscal\n- Se for **FACEPE**: Termo de Cessão Gratuita de Uso (FACEPE, pesquisador e UFPB)\n- Se for **CAPES/AUXPE**: Termo de Entrega/Recebimento de Bem||"
  ],
  pergunta: {
    primeiro: true,
    intro: "Certo! Para eu te passar o caminho exato do tombamento:",
    texto: "**Como os bens foram comprados?**",
    opcoes: [
      { rotulo: "Compra nacional, pelo próprio projeto", termos: ["nacional", "brasil", "loja", "empresa brasileira"], resposta: "Como a compra foi **nacional**, não há documentos de importação. Os documentos acima bastam." },
      { rotulo: "Importação, pelo próprio projeto", termos: ["importacao", "importado", "importada", "exterior", "invoice"], resposta: "Como foi **importação**, inclua também:\n- Contrato de câmbio (ou fatura do cartão)\n- **INVOICE**\n- **Declaração de Importação**" },
      { rotulo: "Comprado pela fundação (PaqTcPB)", termos: ["paqtcpb", "fundacao", "paq"], ir: "bens-paqtcpb" }
    ]
  },
  detalhes: "Outros pontos (POP PRA/CAD/DIPA/13 e Portaria nº 68/2023-PRA):\n- O Termo de Responsabilidade é assinado pelo **coordenador do projeto**, que responde pela guarda e pelo uso dos bens. A DIPA agenda o emplaquetamento com ele\n- Bens comprados **por fundação de apoio** (ex.: PaqTcPB) seguem outro rito: ficam como bem de terceiro durante o convênio e são tombados com o **Termo de Doação**. Pergunte \"bens da PaqTcPB\" que eu explico\n- Projetos do **CNPq** que já tinham Termo de Depósito dependem de baixa e do Termo de Doação da agência\n- Bens adquiridos **com obra**: anexe a planilha de medição atestada pelo fiscal\n- Para usar o bem **fora da UFPB**, consulte a DIPA antes (Portaria nº 68/2023, art. 6º)",
  modelo: "tombamentoprojeto",
  fonte: "POP PRA/CAD/DIPA/13 – Incorporação de bens de projetos; Portaria nº 68/2023-PRA",
  relacionadas: ["bens-paqtcpb", "importacao"]
},
{
  id: "bens-paqtcpb",
  categoria: "Entrada de bens",
  titulo: "Bens comprados pela Fundação PaqTcPB",
  exemplos: ["bens da fundação paqtcpb", "a fundação paqtcpb comprou equipamentos para o laboratório", "a paqtcpb comprou um equipamento para o meu projeto", "como tombar bem comprado pela paqtcpb", "bem comprado pela fundação de apoio", "a nota fiscal está em nome da paqtcpb", "posso usar o equipamento da fundação antes do tombamento", "termo de doação da paqtcpb", "projeto com a fundação acabou e os bens não foram doados", "atesto de recebimento da fundação", "convênio com fundação de apoio bens", "termo de comodato paqtcpb", "terminou o convênio com a PaqTcPB, como incorporo os bens", "acabou o projeto da PaqTcPB e os bens ficaram aqui"],
  palavras: ["paqtcpb", "fundacao", "comodato", "convenio", "doacao", "atesto", "instrumento"],
  conceito: "Os bens comprados pela **Fundação PaqTcPB** saem com nota fiscal em nome dela. Durante o convênio, ficam na UFPB por **Termo de Comodato**, registrados como **bem de terceiro**. Só viram patrimônio da UFPB, e só então são tombados, com o **Termo de Doação** emitido no fim do convênio.",
  respostas: [
    "Para bens comprados pela PaqTcPB, o caminho do coordenador do projeto é:||**Durante o convênio:**\n**1.** Receba e confira o bem com a nota fiscal (descrição, marca, modelo e número de série).\n**2.** Faça o **atesto** (o preferencial é o Termo de Recebimento e Atesto assinado no SIPAC) e mande cópia à PaqTcPB.\n**3.** Inclua o bem no **Termo de Comodato** com a fundação. Assim, você pode usar o bem com segurança.||**No fim do convênio:**\n**4.** Peça à PaqTcPB o **Termo de Doação**, enviando a planilha de bens.\n**5.** Obtenha o aceite da direção da unidade para a carga e o local.\n**6.** Abra **um processo por instrumento** no SIPAC e envie à **DIPA** com: ofício, nota fiscal, atesto, Termo de Doação, planilha de bens, localização e responsável, e a cláusula de bens do instrumento.\n**7.** A DIPA tomba, emplaqueta e emite o Termo de Responsabilidade."
  ],
  detalhes: "Pontos de atenção do guia:\n- A nota fiscal precisa ter a chave de 44 dígitos, a descrição completa, o número de série, a identificação do projeto e o endereço de entrega na UFPB\n- O valor do Termo de Doação deve **bater com o da nota**, senão o registro trava\n- **Quem atesta:** o coordenador ou um servidor efetivo designado. Bolsista e estagiário não assinam\n- **Projeto encerrado sem doação:** levante os bens e as notas e peça um Termo de Doação **retroativo** à PaqTcPB\n- **Bem importado:** inclua invoice, DI/DUIMP, conhecimento de transporte e comprovantes de câmbio e tributos\n- **Material de consumo** (reagentes, vidraria, peças) não é tombado\n- **Destino HULW:** confira se o destinatário é a UFPB ou a Ebserh\n- Se a DIPA devolver o processo, o despacho diz exatamente o que falta",
  modelo: "incorporacaopaq",
  fonte: "Guia de Incorporação Patrimonial – Bens PaqTcPB (DIPA, 2026)",
  relacionadas: ["bens-projeto"]
},
{
  id: "imoveis",
  categoria: "Entrada de bens",
  titulo: "Registro de imóvel / obra concluída",
  exemplos: ["como registrar um imóvel", "a obra terminou como incorporar o prédio", "registro de bem imóvel", "spiunet", "rip do imóvel", "obra concluída patrimônio", "como a sinfra envia a obra para o patrimônio"],
  palavras: ["imovel", "imoveis", "obra", "predio", "edificio", "spiunet", "rip", "sinfra", "construcao"],
  respostas: [
    "O registro de imóvel começa na **SINFRA** e termina na **DIPA**:||**1.** Concluída a obra, a SINFRA faz a inspeção final e emite o **Termo de Recebimento Definitivo da Obra (TRDO)**.\n**2.** A SINFRA envia à DIPA, pelo SIPAC, o **processo completo da obra**: ordem de serviço, nota de empenho, contrato e aditivos, licenças e alvarás, projeto executivo, projeto *as built* e TRDO.\n**3.** A DIPA analisa e, se faltar algo, pede complementação à SINFRA.\n**4.** A DIPA baixa no SIAFI a conta **Obras em Andamento** e transfere o valor para a conta do imóvel.\n**5.** A DIPA registra o imóvel no **SPIUnet**, que gera o **RIP**, e arquiva o processo."
  ],
  fonte: "Manual de Procedimentos – Registro de Bem Imóvel (Manual nº 01/2025-PRA-DP)",
  relacionadas: ["tombamento"]
},
{
  id: "doacao-recebida",
  categoria: "Entrada de bens",
  titulo: "Receber doação de bens",
  exemplos: ["uma empresa quer doar equipamentos para a ufpb", "como receber doação", "quero doar um bem para a universidade", "bem doado para o setor", "recebemos uma doação o que fazer", "doacoes.gov", "órgão público quer doar bens para a ufpb", "ganhamos um equipamento de outra instituição", "ganhei bens de uma empresa para o laboratório", "como aceitar doação de equipamento"],
  palavras: ["doacao", "doar", "doador", "empresa", "receber", "particular", "ganhamos", "ganhei", "ganhou", "doaram", "aceitar", "receber doacao"],
  respostas: [
    "Dá para receber, sim, mas a doação precisa ser **formalizada** antes de o bem entrar no patrimônio.||- **Doador particular** (pessoa física ou empresa): a manifestação de interesse é feita pela plataforma [doacoes.gov.br](https://doacoes.gov.br), no botão \"Quero doar\", indicando a UFPB\n- **Órgão público:** a doação pode ser tratada diretamente com a UFPB\n\nEm todos os casos, a aceitação depende de autorização do **CONSUNI**, e o doador precisa comprovar a aquisição (nota fiscal ou equivalente)."
  ],
  detalhes: "A unidade interessada abre o processo no SIPAC (Tipo: Solicitação; Assunto: 062.12) com:\n- Ofício manifestando interesse e pedindo autorização do CONSUNI\n- Relação dos bens\n- Termo de Doação, Termo de Transferência de Propriedade ou documento equivalente\n- Notas fiscais dos bens\n- No caso de projetos, o projeto e o documento de finalização\n- No caso do doacoes.gov, os dados da manifestação\n\nDepois da aprovação, a DIPA faz o registro e o tombamento.",
  proximo: "Antes de receber o bem, fale com a DIPA (divisaodepatrimonio@pra.ufpb.br) para orientar a formalização da doação.",
  fonte: "Manual de Procedimentos Patrimoniais (DIPA, 2022)",
  relacionadas: ["tombamento", "bens-projeto"]
},
{
  id: "bem-sem-plaqueta",
  categoria: "Inventário",
  titulo: "Encontrei um bem sem plaqueta",
  exemplos: ["encontrei um bem sem plaqueta", "tem um equipamento sem tombamento na sala", "bem sem número de patrimônio", "achei um móvel sem etiqueta", "o que fazer com bem sem tombo", "bem sem registro no sipac", "equipamento sem etiqueta de patrimônio", "esse bem nunca teve plaqueta", "o bem não tem número de patrimônio", "a cadeira não tem plaqueta"],
  palavras: ["sem", "achei", "encontrei", "nenhuma", "ausencia", "sem plaqueta", "sem etiqueta", "nunca teve", "sem numero", "nao tem numero", "nao tem plaqueta", "sem numero de patrimonio"],
  respostas: [
    "Não ignore nem descarte o bem: a falta de plaqueta **não quer dizer** que ele não é da UFPB. Quer dizer que o controle falhou e precisa ser restabelecido. 🙂||Registre o bem como **\"sem tombamento\"**, com a descrição mais completa possível: marca, modelo, número de série, estado, local e quem usa.||O destino segue o **trinômio decisório**:\n- **A – Incorporação:** há documento (nota fiscal, termo de doação ou cessão), e o bem é tombado\n- **B – Controle administrativo interno:** não há documento, mas também não há indício de irregularidade\n- **C – Sindicância:** há indício concreto de irregularidade\n\nO desfecho B é a **exceção**, não uma \"gaveta\" para todo bem sem plaqueta."
  ],
  modelo: "plaqueta",
  proximo: "Comunique à DIPA a descrição completa e, se possível, fotos do bem. Eu posso montar o pedido com você: diga \"pedido de plaqueta\".",
  fonte: "Manual de Inventário Patrimonial (2026), cap. 4–5; Cartão-Guia",
  relacionadas: ["etiqueta", "inventario", "tombamento"]
},

/* ============================ MOVIMENTAÇÃO ============================ */
{
  id: "transferencia",
  categoria: "Movimentação",
  titulo: "Transferir bem para outra unidade",
  exemplos: ["como transferir um bem para outro setor", "transferir bem", "o que é movimentação patrimonial", "posso transferir bens com restrição", "a dipa pode negar transferência", "quero receber um bem de outra unidade", "quero mandar uma mesa para outra unidade", "transferência de patrimônio entre unidades", "outro setor quer um bem nosso", "como passar um equipamento para outro departamento", "movimentar bem entre centros", "enviar bem para outro campus", "como faço uma transferência", "onde entrego o formulário de transferência", "para onde envio o pedido de transferência"],
  palavras: ["transferir", "unidade", "setor", "departamento", "centro", "campus", "outra", "outro", "ficar de vez", "definitivo", "definitivamente", "doar para outro setor"],
  conceito: "**Transferência** é a mudança permanente de um bem para outra unidade, com troca do responsável pela carga. O SIPAC gera a **Guia de Movimentação**, assinada por quem envia e por quem recebe, e um novo **Termo de Responsabilidade**, assinado por quem recebe.",
  respostas: [
    "Para transferir bens para outra unidade, faça assim:||**1.** Combine com a unidade de destino (por e-mail ou telefone mesmo, sem formalidade nessa etapa).\n\n**2.** Preencha o **formulário de transferência** com os bens (descrição, tombo e localização), a unidade de origem e a de destino. O responsável pela unidade dona do bem assina.\n\n**3.** Abra um processo no SIPAC (**Tipo:** Solicitação · **Assunto:** 032.01) e envie para a **DIPA (11.01.08.02.07)**.\n\n**4.** A DIPA registra no SIPAC e devolve o processo com a **Guia de Movimentação** e o **Termo de Responsabilidade** para assinatura. Assine no momento da entrega física.||⚠️ O transporte é por conta das unidades: acione o setor de transportes e peça carregadores. A DIPA não fornece veículo para isso."
  ],
  pergunta: {
    texto: "",
    opcoes: [
      { rotulo: "Só mudar de sala", termos: ["sala", "mesma", "dentro", "interna", "andar"], ir: "mudanca-sala" },
      { rotulo: "Emprestar temporariamente", termos: ["emprestar", "temporario", "temporariamente"], ir: "emprestimo-unidade" }
    ]
  },
  modelo: "transferencia",
  fonte: "POP PRA/CAD/DIPA/03 – Transferência entre unidades",
  relacionadas: ["mudanca-sala", "bens-ociosos"]
},
{
  id: "mudanca-sala",
  categoria: "Movimentação",
  titulo: "Mudar bem de sala no mesmo setor",
  exemplos: ["posso mudar um bem de sala", "o que é transferência interna", "transferência dentro da mesma unidade", "vou trocar a mesa de sala", "mudança de móveis dentro do setor", "preciso avisar se mudar o computador de sala", "o bem mudou de sala sem registro", "reforma na sala e vamos mudar os bens"],
  palavras: ["sala", "mudar", "mover", "mudanca", "dentro", "andar", "predio", "reforma", "lugar", "coloquei", "levei", "outra sala", "sala ao lado", "mudei", "mudamos", "mudou de lugar", "trocamos de lugar", "corredor"],
  respostas: [
    "Pode mudar, só **registre a mudança**:||**1.** Avise o **gestor de patrimônio local** da sua unidade, informando o tombo e a nova sala.\n**2.** Ele lança a transferência interna no SIPAC. Dentro da mesma unidade, não precisa de autorização nem de processo para a DIPA.||Mudança sem registro vira divergência no inventário: o bem aparece como \"não localizado\" na sala antiga. 😉"
  ],
  fonte: "POP PRA/CAD/DIPA/03; Manual de Inventário (2026), cap. 10",
  relacionadas: ["transferencia", "divergencia-sipac"]
},
{
  id: "acautelamento",
  categoria: "Movimentação",
  titulo: "Acautelar um bem (levar para fora da UFPB)",
  exemplos: ["como faço para acautelar um bem", "quero acautelar um notebook", "como solicitar acautelamento", "como pedir acautelamento", "posso levar o notebook para casa", "como pegar um bem emprestado", "vou viajar com um equipamento da ufpb", "termo de acautelamento", "como renovar o acautelamento", "como devolver bem acautelado", "posso levar o projetor para um evento fora", "home office com computador da ufpb", "prazo do acautelamento", "o que é acautelamento", "estou em teletrabalho, posso levar o computador da UFPB para casa", "vou trabalhar remoto e preciso levar o notebook do setor"],
  palavras: ["acautelamento", "acautelar", "cautela", "casa", "fora", "viagem", "levar", "renovar", "renovo", "renovacao", "prorrogar", "devolver", "devolucao", "trabalhar em casa", "trabalhar de casa", "home office", "teletrabalho", "remoto", "campo", "pesquisa de campo", "trabalho de campo", "palestra", "evento", "apresentacao", "congresso", "trabalho remoto"],
  conceito: "**Acautelamento** é o empréstimo formal de um bem permanente a um servidor efetivo, por prazo determinado. É o **único caminho regular** para tirar um bem das dependências da UFPB ou para um servidor usá-lo com exclusividade. A cautela só vale depois que o servidor assina o Termo no SIPAC.",
  respostas: [
    "Vamos lá! Para acautelar um bem, o pedido é feito **pela sua unidade** (não pelo próprio servidor), assim:||**1.** Preencha o **formulário de solicitação de acautelamento** com:\n- Nome, SIAPE, função e lotação do servidor que vai ficar com o bem\n- Os bens (descrição e número de tombo)\n- O período da cautela (até **2 anos**) e a data da entrega\n\n**2.** A chefia da unidade assina o formulário.\n\n**3.** Abra um processo no SIPAC (**Tipo:** Solicitação · **Assunto:** 032.01) e envie para a **DIPA (11.01.08.02.07)**.\n\n**4.** A DIPA abre o Termo, e o servidor **assina no SIPAC**: Portal Admin. → Patrimônio Móvel → Acautelamento → Receber Cautela. Só a partir daí o bem pode sair.||⚠️ Só vale para **servidores efetivos** (não para terceirizados, alunos ou estagiários)."
  ],
  detalhes: "**Renovar:** antes do vencimento, a unidade inclui um despacho no **mesmo processo** pedindo a prorrogação e o envia de novo à DIPA. Não há limite de renovações, desde que haja justificativa.\n\n**Devolver:** o servidor apresenta os bens ao gestor patrimonial da unidade, que confere. Depois, a unidade pede por despacho o encerramento à DIPA, no mesmo processo.\n\n⚠️ Se os bens não forem apresentados em até **15 dias** após o fim do prazo, o agente patrimonial deve tratá-los como extraviados.",
  modelo: "acautelamento",
  fonte: "POP PRA/CAD/DIPA/02 – Acautelamento de bens móveis permanentes",
  relacionadas: ["conserto-externo"]
},
{
  id: "emprestimo-unidade",
  categoria: "Movimentação",
  titulo: "Emprestar bem a outra unidade ou órgão",
  exemplos: ["posso emprestar um equipamento para outra unidade", "emprestar bem para outro órgão", "outro órgão pediu nossos bens emprestados", "cessão de bens", "comodato", "emprestar para a prefeitura"],
  palavras: ["cessao", "comodato", "orgao", "prefeitura", "outro orgao", "departamento vizinho", "outra unidade", "outro departamento", "emprestar para", "emprestei", "emprestamos", "emprestou+reitoria"],
  respostas: [
    "Empréstimo **informal** é um dos maiores causadores de perda de bens. Por isso, todo empréstimo precisa de um instrumento formal.||- **Entre unidades da UFPB:** faça a transferência pelo fluxo normal. Se for temporária, deixe isso registrado no processo\n- **Para outro órgão:** é uma **cessão**, que exige um **Termo de Cessão** com os bens, o prazo e as obrigações de guarda. Durante a cessão, os bens continuam no inventário da UFPB\n\nSe você encontrar um \"comodato de boca\" no inventário, registre e encaminhe para formalização."
  ],
  fonte: "FAQ do Inventário (2026); Manual de Inventário, cap. 10",
  relacionadas: ["transferencia", "acautelamento"]
},

/* ============================ RESPONSABILIDADE ============================ */
{
  id: "troca-responsavel",
  categoria: "Responsabilidade",
  titulo: "Troca de chefia ou saída do responsável",
  exemplos: ["mudou o chefe do setor", "quero trocar o responsável pelos bens", "mudar o responsável da carga", "vou me aposentar e tenho bens na minha carga", "novo diretor assumiu a unidade", "servidor saiu e ficou com o bem", "como passar a carga para outro servidor", "fui removido de setor e os bens estão no meu nome", "servidor desligado com bem", "troca de gestão", "vou ser removido para outro campus, o que faço com os bens que estão comigo", "o antigo chefe saiu e não quer assinar a passagem da carga"],
  palavras: ["chefe", "aposentadoria", "desligado", "novo", "troca", "passar", "assumiu", "saida", "saindo", "sair", "aposentar", "exoneracao", "redistribuicao", "vou embora", "deixar a universidade", "aposentar+bem", "aposentadoria+bem", "sair+bem"],
  respostas: [
    "Esse é um momento crítico, então faça **antes** da saída:||**1.** Quem sai e quem entra fazem juntos a **conferência dos bens** (inventário de transferência de gestão).\n**2.** Registrem o que não foi localizado ou está danificado.\n**3.** Peçam a transferência da carga para o novo responsável, que assina o **Termo de Responsabilidade** no SIPAC.\n**4.** Se quem sai tiver bens **acautelados**, eles devem ser devolvidos.\n**5.** Quem sai pode então pedir o **Nada Consta**.||Assim, quem sai não responde por fatos posteriores e quem entra não herda pendências escondidas.\n\n⚠️ Nunca deixe bens sob a responsabilidade de um servidor já desligado."
  ],
  detalhes: "**Comece com antecedência:** o Manual do Inventário recomenda iniciar o inventário de transferência de gestão pelo menos **30 dias antes** da troca, para dar tempo de tratar as pendências.\n**Quem sai não quer assinar:** registre a conferência feita (bens localizados, não localizados e danificados), com a assinatura de quem entra e da chefia, e envie à DIPA, que orienta a formalização da transferência.",
  fonte: "FAQ do Inventário (2026); Cartão-Guia; Manual de Procedimentos Patrimoniais",
  relacionadas: ["nada-consta", "carga-patrimonial"]
},
{
  id: "afastamento-responsavel",
  acoesDosExemplos: true,
  categoria: "Responsabilidade",
  titulo: "Afastamento, licença ou falecimento do responsável",
  exemplos: ["vou entrar de licença por seis meses, preciso passar minha carga para alguém?", "vou tirar férias, o que faço com os bens que estão comigo", "o servidor responsável está de licença médica", "o bem está registrado no nome de um servidor que faleceu", "o responsável pela carga morreu", "estou em licença maternidade e o notebook da UFPB está comigo"],
  palavras: ["licenca", "ferias", "afastamento", "afastado", "cedido", "cessao", "faleceu", "falecido", "falecimento", "obito", "licenca medica", "licenca maternidade"],
  respostas: ["Depende do caso:||- **Férias e afastamentos curtos:** a carga continua com você. Deixe os bens guardados e combine com a chefia quem acompanha o setor na sua ausência.\n- **Licenças longas e cessão** (licença médica, licença-maternidade, cedência): a chefia deve verificar se os bens estão bem guardados. Bens que ficavam com o servidor, como um **notebook de trabalho remoto**, devem ser **devolvidos à unidade** ou ficar **formalizados como acautelamento** durante o afastamento.\n- **Falecimento** de quem tinha a carga: a chefia faz a **conferência dos bens** e pede à DIPA a **transferência da carga** para um novo responsável, registrando o que não for localizado.||⚠️ Nunca deixe bens sob a responsabilidade de quem já se desligou do órgão."],
  fonte: "Manual de Procedimentos do Inventário Patrimonial (afastamentos e transferência de gestão)",
  relacionadas: ["troca-responsavel", "acautelamento", "nada-consta"]
},
{
  id: "bem-compartilhado",
  categoria: "Responsabilidade",
  titulo: "Bens de uso coletivo",
  exemplos: ["quem é responsável por bem de laboratório usado por todos", "bem de uso compartilhado", "sala com vários usuários quem responde", "equipamento coletivo sem responsável", "de quem é a responsabilidade do projetor da sala de aula", "equipamento compartilhado fica no nome de quem"],
  palavras: ["compartilhado", "coletivo", "todos", "laboratorio", "varios", "de quem e", "nome de quem", "todo mundo usa", "todos usam", "uso coletivo", "uso comum"],
  respostas: [
    "Mesmo quando o uso é coletivo (laboratório, auditório, sala compartilhada), **defina um responsável formal** pela guarda.||Quando todo mundo é responsável, ninguém responde, e é aí que mais acontece descontrole."
  ],
  proximo: "A chefia da unidade indica o responsável. Para registrar os bens no nome dele, veja \"trocar o responsável pelos bens\".",
  fonte: "FAQ do Inventário (2026)",
  relacionadas: ["carga-patrimonial"]
},
{
  id: "bem-particular",
  categoria: "Responsabilidade",
  titulo: "Bens particulares no campus",
  exemplos: ["a ufpb guarda bens particulares", "meu notebook pessoal foi furtado na sala", "quem responde por objeto particular no campus", "posso deixar meu equipamento pessoal no setor", "bem particular precisa de tombamento", "equipamento pessoal dentro da universidade", "trouxe um bem meu para o setor", "tenho um equipamento meu na sala precisa registrar", "o bem é meu e está na universidade", "o equipamento é meu, não é da ufpb", "a cafeteira é minha e não da universidade"],
  palavras: ["particular", "pessoal", "proprio", "meu proprio", "propriedade minha", "trouxe", "e meu", "meu na sala", "nao e da ufpb", "nao e da universidade"],
  respostas: [
    "Pela **Instrução nº 1/2024-PRA-DP**, a UFPB **não faz a guarda permanente nem o controle patrimonial** de bens particulares nas suas dependências. Eles também não entram em inventários.||A UFPB não responde por dano, perda, furto ou roubo desses bens, salvo quando houver culpa ou dolo comprovado da instituição. Se acontecer algo, o dono deve **comunicar imediatamente as autoridades competentes**."
  ],
  fonte: "Instrução nº 1/2024-PRA-DP, de 12/04/2024",
  relacionadas: ["furto"]
},
{
  id: "tca",
  categoria: "Responsabilidade",
  titulo: "TCA: o que é e qual o valor",
  exemplos: ["qual o valor do tca", "qual o limite do tca", "quem conduz o tca", "como funciona o tca", "qual o valor de pequeno valor para tca", "valor do tca hoje"],
  palavras: ["tca", "circunstanciado", "limite", "valor", "sindicancia", "em vez de sindicancia", "termo circunstanciado"],
  respostas: [
    "O **TCA (Termo Circunstanciado Administrativo)** é a apuração **simplificada** de dano ou extravio de bem público de **pequeno valor**, quando há um servidor identificado e não há indício de dolo.||Sobre o valor:\n- A **IN CGU nº 4/2009** define pequeno valor pelo **limite de dispensa de licitação para compras**\n- O POP 08 da UFPB ainda cita **R$ 17.600,00**, que vinha da antiga Lei nº 8.666/1993\n- Pela Lei nº 14.133/2021, esse limite é atualizado todo ano. Em **2026**, é de **R$ 65.492,11** (Decreto nº 12.807/2025)\n\nComo há essa diferença, **confirme com a DIPA** qual referência a UFPB aplica no seu caso.||Na UFPB, o TCA é conduzido pelo **gestor de patrimônio local** da unidade. O servidor tem **5 dias** para se manifestar, e o ressarcimento é sempre uma escolha dele. Furto sem autor identificado não vai para TCA, e sim para sindicância ou PAD."
  ],
  fonte: "IN CGU nº 4/2009; POP PRA/CAD/DIPA/08; Decreto nº 12.807/2025",
  relacionadas: ["responsabilizacao", "furto"]
},
{
  id: "responsabilizacao",
  categoria: "Responsabilidade",
  titulo: "Posso ser responsabilizado?",
  exemplos: ["posso ser punido se o bem sumir", "vou ter que pagar pelo bem", "o servidor responde por bem quebrado", "quando abre sindicância", "tenho medo do inventário", "a falta de inventário gera responsabilização", "quem conduz o tca", "quem paga se o bem for roubado", "vou ter que pagar o equipamento", "vou responder processo pelo bem perdido", "tenho que ressarcir o bem", "quem paga o conserto de um bem que quebrou por mau uso", "o bem foi danificado pela empresa de mudança, quem responde", "vou responder por um bem que quebrou por acidente"],
  palavras: ["punido", "punicao", "pagar", "ressarcir", "sindicancia", "pad", "responsabilizado", "culpa", "medo", "prejudicar", "prejudica", "encrenca", "paga", "ressarcimento", "indenizar", "processo administrativo"],
  respostas: [
    "Calma, a responsabilidade **não é automática**. Primeiro se apura o que aconteceu: foi desgaste normal? Houve culpa? Houve dolo? 🙂||Na prática:\n- Dano ou extravio de **pequeno valor**, com servidor identificado, pode ser apurado de forma simples por **TCA** (Termo Circunstanciado Administrativo). Quem conduz é o **gestor de patrimônio local** da unidade\n- Se houver culpa, o servidor **pode** ressarcir: pagando, entregando um bem igual ou superior, ou custeando o conserto. Ninguém pode ser coagido a ressarcir\n- **Maior valor**, indício de dolo ou **furto sem autor identificado** vão para **sindicância ou PAD**\n\nO inventário bem-feito **protege** quem age certo. O risco está na omissão.",
    "O inventário responsabiliza a **omissão e o descontrole**, não o servidor cuidadoso. Quem mantém o termo de responsabilidade em dia, registra as movimentações e comunica as divergências está usando o inventário como **escudo**.||Quando um bem some ou é danificado, a apuração considera o valor, as circunstâncias e o histórico, sempre com direito de defesa."
  ],
  detalhes: "No TCA, o servidor tem **5 dias** para se manifestar e juntar documentos, prorrogáveis até o dobro com justificativa. Se houver culpa e não houver ressarcimento, ele recebe mais uma oportunidade de 5 dias. A decisão final é da autoridade máxima da unidade onde o servidor estava lotado na época do fato. O TCA está na **IN CGU nº 4/2009**, que define \"pequeno valor\" pelo limite de dispensa de licitação. O POP 08 ainda cita R$ 17.600,00, valor da antiga Lei nº 8.666. Pela Lei nº 14.133/2021, o limite de dispensa para compras em 2026 é de **R$ 65.492,11** (Decreto nº 12.807/2025). Confirme com a DIPA qual referência a UFPB aplica.",
  fonte: "POP PRA/CAD/DIPA/08; FAQ do Inventário (2026)",
  relacionadas: ["bem-nao-localizado", "furto"]
},

/* ============================ OCORRÊNCIAS ============================ */
{
  id: "furto",
  categoria: "Ocorrências",
  titulo: "Furto ou roubo de bem",
  exemplos: ["roubaram o computador da sala", "furto de equipamento", "levaram o projetor", "fui assaltado com o notebook da ufpb", "arrombaram a sala e levaram bens", "bem furtado o que fazer", "preciso registrar boletim de ocorrência quando um bem some", "como dar baixa no SIPAC de um bem que foi furtado"],
  palavras: ["furto", "roubo", "arrombaram", "assalto", "levaram"],
  respostas: [
    "Entendido. Siga estes passos:"
  ],
  pergunta: {
    primeiro: true,
    intro: "Poxa, que situação. 😟 Vamos resolver do jeito certo para proteger você e a unidade.",
    texto: "O caminho depende do local: o fato aconteceu **dentro** ou **fora** da UFPB?",
    opcoes: [
      { rotulo: "Dentro da UFPB", termos: ["dentro", "campus"], resposta: "Dentro da UFPB:||- Comunique **imediatamente** a **Superintendência de Segurança Institucional – SSI (11.00.46.40)** para apuração\n- Abra um processo no SIPAC (**Tipo:** COMUNICAÇÃO; **Assunto:** 033.6) com: ofício relatando a ocorrência e pedindo a baixa, o parecer da SSI e outros documentos que ajudem\n- Envie à **DIPA (11.01.08.02.07)**\n\nInforme os números de tombo dos bens. Depois da baixa, a apuração segue na sua unidade, com o gestor de patrimônio local.", modelo: "ocorrencia" },
      { rotulo: "Fora da UFPB", termos: ["fora", "rua", "casa", "viagem", "evento", "carro", "onibus"], resposta: "Fora da UFPB:||- Registre um **boletim de ocorrência**. O POP indica a **Polícia Federal**, por se tratar de bem da União\n- Abra um processo no SIPAC (**Tipo:** COMUNICAÇÃO; **Assunto:** 033.6) com: ofício relatando o fato e pedindo a baixa, o **B.O.** e outros documentos pertinentes\n- Envie à **DIPA (11.01.08.02.07)**\n\nSe o bem estava acautelado com você, informe também o número do Termo de Acautelamento.", modelo: "ocorrencia" }
    ]
  },
  fonte: "POP PRA/CAD/DIPA/08 – Desfazimento por extravio, dano ou sinistro",
  relacionadas: ["responsabilizacao", "bem-nao-localizado"]
},
{
  id: "bem-nao-localizado",
  categoria: "Ocorrências",
  titulo: "Bem não localizado / sumiu",
  exemplos: ["não encontro um bem da minha carga", "o servidor diz que perdeu o bem em casa", "o acautelante não lembra onde deixou", "servidor não devolveu o bem acautelado", "o bem sumiu", "o computador desapareceu", "bem não localizado no inventário", "perdi um bem patrimonial", "o bem está no sipac mas não acho", "como dar baixa em bem desaparecido", "extravio de bem", "não sei onde está o equipamento", "ninguém sabe onde foi parar o bem", "o bem está no sipac mas não está na sala", "consta no sistema mas não achamos"],
  palavras: ["sumiu", "desapareceu", "localizado", "encontro", "acho", "encontrar", "achar", "perdi", "cade", "nao sei onde", "onde esta", "onde foi parar", "nao acho", "nao encontro", "nao aparece", "lugar nenhum", "sumido", "nao achamos", "ninguem sabe"],
  respostas: [
    "Calma! Antes de tudo, **não dê baixa nem conclua que o bem foi perdido**. Muitos sumiços se resolvem na busca. 🔍 Faça assim:||**1.** Anote o número de tombo e a última localização conhecida.\n**2.** Confira movimentações recentes, empréstimos e acautelamentos no SIPAC.\n**3.** Procure nas salas vizinhas e pergunte a outras unidades.\n**4.** Se não aparecer, **comunique por escrito** o responsável pela carga e a DIPA, relatando as buscas feitas.\n\nSe houve **furto ou roubo**, o caminho é outro: registre a ocorrência (SSI ou boletim de ocorrência) e abra o processo de comunicação."
  ],
  modelo: "ocorrencia",
  fonte: "FAQ do Inventário (2026); POP PRA/CAD/DIPA/08",
  relacionadas: ["furto", "responsabilizacao"]
},
{
  id: "bem-danificado",
  categoria: "Ocorrências",
  titulo: "Bem quebrado ou com defeito",
  exemplos: ["o equipamento quebrou o que faço", "o equipamento caiu e quebrou", "equipamento parou depois de atualização", "o equipamento quebrou na mão do usuário", "móvel com rachadura", "cadeira com o pé quebrado", "equipamento fazendo barulho estranho", "o ar condicionado parou de funcionar", "a cadeira quebrou", "computador com defeito", "como consertar um bem patrimonial", "posso mandar consertar por conta própria", "bem danificado"],
  palavras: ["quebrado", "conserto", "consertar", "manutencao", "reparo", "funciona", "funcionar", "defeito", "estragou", "pifou", "nao liga", "nao funciona", "parou de funcionar", "apita", "apitando", "barulho", "esquentando", "travando", "rachou", "rachada", "trincou"],
  respostas: [
    "Primeiro, não mande consertar por conta própria nem descarte. 🙂 Registre o defeito, guarde o bem e comunique o responsável pela carga."
  ],
  pergunta: {
    primeiro: true,
    intro: "Vamos resolver. 🔧 Antes, preciso saber uma coisa, porque muda o caminho:",
    texto: "O bem ainda está na **garantia**?",
    opcoes: [
      { rotulo: "Sim, está na garantia", termos: ["sim", "ainda", "novo", "recente", "comprado"], ir: "garantia" },
      { rotulo: "Não está mais", termos: ["nao", "vencida", "venceu", "antigo", "velho", "acabou"], resposta: "Sem garantia, avalie se o conserto compensa:||- **Conserto orçado em até 50% do valor de mercado:** a unidade pode contratar a manutenção, avaliando caso a caso se vale a pena. Se o bem precisar **sair da UFPB** para conserto, envie antes a **Declaração de Remessa para Conserto** à DIPA\n- **Acima de 50%**, ou sem conserto: o bem vira **inservível** e deve ser **recolhido** pela DIPA\n\nQuer saber como pedir o recolhimento?", oferta: "recolhimento" },
      { rotulo: "Não sei", termos: ["sei", "duvida", "talvez", "ideia"], resposta: "Fácil de descobrir: envie à DIPA um ofício (ou e-mail para **divisaodepatrimonio@pra.ufpb.br**) com o **número de tombo** e o defeito. A equipe verifica a garantia e, se ainda estiver valendo, envia a nota fiscal e o empenho para a sua unidade acionar o fornecedor." }
    ]
  },
  fonte: "POP PRA/CAD/DIPA/14; Decreto nº 12.785/2025, art. 3º",
  relacionadas: ["garantia", "conserto-externo", "recolhimento"]
},
{
  id: "garantia",
  categoria: "Ocorrências",
  titulo: "Acionar a garantia",
  exemplos: ["como acionar a garantia", "quem aciona a garantia", "como saber se o bem está na garantia", "posso levar o equipamento na assistência técnica", "preciso da nota fiscal para a garantia", "o fornecedor quer levar o equipamento", "quem fala com o fornecedor da garantia", "equipamento novo com defeito ainda na garantia", "a empresa que vendeu o computador quer levar ele para consertar na loja dela", "o ar condicionado novo veio com defeito e ainda está na garantia"],
  palavras: ["garantia", "assistencia", "tecnica", "fornecedor", "autorizada", "fabricante", "ainda na garantia", "dentro da garantia", "prazo de garantia"],
  respostas: [
    "Para acionar a garantia:||**1.** Envie à **DIPA** um **ofício** (ou e-mail para divisaodepatrimonio@pra.ufpb.br) com o **número de tombo** e o defeito.\n\n**2.** A DIPA confere se o bem ainda está na garantia e te manda a **nota fiscal** e a **nota de empenho**.\n\n**3.** Com esses documentos, **a sua unidade** abre a ordem de serviço com a assistência do fornecedor ou fabricante. Todo o contato com o fornecedor é feito por vocês.\n\n**4.** Se houver troca de peça ou do equipamento, envie a **nova nota fiscal** à DIPA.||⚠️ O conserto em garantia deve ser feito **nas dependências da UFPB** (Instrução nº 1/2024-PRA-SCP)."
  ],
  detalhes: "Se não for possível consertar o equipamento dentro da UFPB, a Instrução nº 1/2024-PRA-SCP recomenda a **troca** por outro de igual marca e modelo, ou equivalente, nunca inferior ao que foi licitado. Defeito causado por mau uso, omissão ou negligência deve ser apurado por comissão especial.",
  modelo: "garantia",
  fonte: "POP PRA/CAD/DIPA/14; Instrução nº 1/2024-PRA-SCP",
  relacionadas: ["bem-danificado", "conserto-externo"]
},
{
  id: "garantia-sem-resposta",
  acoesDosExemplos: true,
  categoria: "Ocorrências",
  titulo: "Fornecedor não atende a garantia",
  exemplos: ["a empresa não respondeu o chamado da garantia", "já acionei a garantia e o fornecedor não aparece", "o fornecedor não deu prazo para atender a garantia", "acionei a garantia e nada aconteceu", "a assistência da garantia não resolve o defeito", "a empresa da garantia está enrolando", "o fornecedor se recusa a cumprir a garantia", "em quanto tempo a empresa tem que atender a garantia"],
  palavras: ["nao respondeu", "nao responde", "nao deu prazo", "nao aparece", "nao atende", "sem resposta", "sem retorno", "enrolando", "se recusa", "descumpr", "ja acionei", "acionei a garantia"],
  respostas: ["Se você já acionou a garantia e o fornecedor **não responde, não dá prazo ou não resolve**, faça assim:||**1.** Reúna o histórico: data do chamado, protocolo, e-mails e as respostas (ou a falta delas).\n\n**2.** Cobre o fornecedor **por escrito**, pedindo um prazo para o atendimento, e guarde a comprovação do envio.\n\n**3.** Sem retorno, envie à **DIPA** (divisaodepatrimonio@pra.ufpb.br) o número de tombo e esse histórico. A garantia é uma obrigação do contrato: o fornecedor que não cumpre pode ser **notificado** e responder a **processo de apuração de penalidade**.||⚠️ Enquanto isso, não mande o bem por conta própria para a loja. O conserto em garantia deve ser feito **nas dependências da UFPB** (Instrução nº 1/2024-PRA-SCP)."],
  detalhes: "Os POPs da DIPA preveem notificar o fornecedor que não cumpre o que foi contratado e, se ele continuar sem atender, abrir processo para apuração da penalidade (POP PRA/CAD/DIPA/04 e 09). As sanções estão na Lei nº 14.133/2021.\nComo referência, o Código de Defesa do Consumidor (art. 18, §1º) dá ao fornecedor até **30 dias** para sanar o defeito do produto.\nSe o equipamento não puder ser consertado, a Instrução nº 1/2024-PRA-SCP recomenda a **troca** por outro de igual marca e modelo, ou equivalente, nunca inferior ao que foi licitado.",
  fonte: "POP PRA/CAD/DIPA/14; Instrução nº 1/2024-PRA-SCP; POP PRA/CAD/DIPA/04 e 09; Lei nº 14.133/2021",
  relacionadas: ["garantia", "bem-danificado", "conserto-externo"]
},
{
  id: "conserto-externo",
  categoria: "Ocorrências",
  titulo: "Levar bem para conserto fora da UFPB",
  exemplos: ["posso levar o equipamento para consertar fora", "vou mandar a impressora para a assistência", "declaração de remessa para conserto", "o técnico vai levar o computador para a loja", "bem saindo da ufpb para reparo", "como tirar um bem da ufpb para consertar"],
  palavras: ["remessa", "conserto", "consertar", "reparo", "loja", "oficina", "sair", "assistencia tecnica", "levar para consertar", "autorizada"],
  respostas: [
    "Pode, mas formalize **antes** de o bem sair. 🙂||**1.** Preencha a **Declaração de Remessa de Bem para Conserto e/ou Reparo** com:\n- Os bens (descrição, tombo, marca/modelo e defeito)\n- A finalidade (avaliação técnica ou conserto já orçado)\n- A assistência de destino (nome, CNPJ, endereço e contato)\n- Quem vai transportar (nome, SIAPE e lotação) e as datas previstas de saída e retorno\n\n**2.** O servidor responsável pelo bem e a chefia assinam.\n\n**3.** Envie à **DIPA (11.01.08.02.07)** antes da saída.\n\n**4.** Quando o bem voltar, avise a DIPA. Se não tiver conserto, peça o recolhimento.||O bem continua sob responsabilidade da unidade enquanto estiver fora."
  ],
  detalhes: "Se o bem ainda estiver na **garantia**, o fluxo é outro: peça à DIPA a nota fiscal e o empenho e acione o fornecedor. Nesse caso, o conserto deve ser feito, de preferência, dentro da UFPB.",
  modelo: "remessa",
  fonte: "Declaração de Remessa de Bem para Conserto e/ou Reparo (DIPA/PRA)",
  relacionadas: ["garantia", "recolhimento"]
},
{
  id: "conserto-sem-retorno",
  acoesDosExemplos: true,
  categoria: "Ocorrências",
  titulo: "A assistência não devolve o bem",
  exemplos: ["o notebook foi para o conserto externo e a empresa não devolve", "o equipamento está na assistência há meses", "levaram o bem para consertar e não trouxeram de volta", "a oficina não devolve o equipamento", "passou do prazo de retorno do conserto"],
  palavras: ["nao devolve", "nao devolveu", "nao trouxeram", "nao voltou", "ha meses", "prazo de retorno", "assistencia", "oficina", "conserto"],
  respostas: ["O bem foi para conserto fora da UFPB e **não voltou** no prazo? Faça assim:||**1.** Confira na **Declaração de Remessa** a data prevista de retorno e o contato da assistência.\n\n**2.** Cobre a assistência **por escrito**, com prazo para devolver ou informar a situação, e guarde a comprovação.\n\n**3.** Sem retorno, comunique a **chefia** e a **DIPA** (divisaodepatrimonio@pra.ufpb.br) com o tombo, a cópia da Declaração de Remessa e o histórico das cobranças.||⚠️ Enquanto estiver fora, o bem continua sob a responsabilidade da sua unidade. Se ele não for devolvido, o caso passa a ser tratado como **bem não localizado**, com apuração."],
  fonte: "Declaração de Remessa de Bem para Conserto e/ou Reparo (DIPA); Manual de Procedimentos do Inventário Patrimonial",
  relacionadas: ["conserto-externo", "bem-nao-localizado"]
},
{
  id: "etiqueta",
  categoria: "Ocorrências",
  titulo: "Plaqueta caiu, apagou ou está errada",
  exemplos: ["a plaqueta caiu", "a etiqueta está apagada", "não dá para ler o número de tombo", "perdi a plaqueta do bem", "posso tirar a etiqueta do patrimônio", "bem com duas plaquetas", "plaqueta trocada", "número da plaqueta diferente do sipac"],
  palavras: ["plaqueta", "caiu", "apagada", "ilegivel", "descolou", "trocada", "duplicada", "duas", "rasgada", "rasgou", "descolando", "desbotada", "apagou", "soltando", "quase caindo", "saindo", "nao bate", "nao confere", "diferente do sistema"],
  respostas: [
    "Não remova nem substitua a plaqueta por conta própria. 🙂||- **Caiu, descolou ou apagou:** guarde a plaqueta antiga, se tiver, e comunique a DIPA para a **reposição**. Informe a descrição, marca, modelo, número de série e local do bem\n- **Plaqueta errada, trocada ou duplicada:** registre a divergência exata (número na plaqueta × número no SIPAC × características do bem) e encaminhe à DIPA para o ajuste. Cada bem físico deve ter um único registro correto"
  ],
  detalhes: "Onde a plaqueta costuma ficar: mesas, no tampo frontal do lado direito; cadeiras, na coluna dos pés; armários, na parte frontal superior; máquinas, na lateral esquerda; CPU, na lateral esquerda. Livros podem ser carimbados, e obras de arte podem ser marcadas com caneta permanente em local discreto.",
  modelo: "plaqueta",
  fonte: "Manual de Procedimentos Patrimoniais; FAQ do Inventário (2026)",
  relacionadas: ["bem-sem-plaqueta", "divergencia-sipac"]
},
{
  id: "divergencia-sipac",
  categoria: "Inventário",
  titulo: "SIPAC diferente do que está na sala",
  exemplos: ["o sipac mostra uma sala diferente", "divergência entre o físico e o sistema", "o bem está em outro local no sistema", "como corrigir a localização no sipac", "dados do bem errados no sipac", "número de série diferente do sipac", "a descrição do bem no sipac está errada", "o cadastro do bem está errado no sistema", "o modelo do bem no sipac não confere", "o sipac diz que o bem está em outra sala", "no sistema a localização do bem está errada", "o SIPAC diz que a mesa está na sala 12 mas ela está na sala 15", "no sistema o bem aparece em outra sala"],
  palavras: ["divergencia", "diferente", "corrigir", "errado", "localizacao", "conciliacao", "descricao", "cadastrado errado", "cadastro errado", "localizacao errada", "outra sala no sipac"],
  respostas: [
    "Divergência **não é, por si só, irregularidade**: é algo a verificar. Compare o que está na sala (plaqueta, descrição, número de série e local) com o registro no SIPAC. Depois, **documente a divergência** e peça a correção pelo fluxo patrimonial.||Cada ajuste precisa de base documental: corrigir localização, atualizar responsável, incorporar bem sem tombo, registrar baixa apurada ou desfazer tombamento duplicado. Não é \"acertar o sistema no olho\". 😉"
  ],
  fonte: "FAQ do Inventário (2026); Manual de Inventário, cap. 15",
  relacionadas: ["mudanca-sala", "inventario"]
},

/* ============================ SAÍDA DE BENS ============================ */
{
  id: "recolhimento",
  categoria: "Saída de bens",
  titulo: "Pedir recolhimento de bens inservíveis",
  exemplos: ["como pedir para a dipa recolher bens", "quero me desfazer de móveis velhos", "como dar baixa em bem quebrado", "tenho cadeiras quebradas no setor", "recolhimento de bens", "como descartar bens da unidade", "quero tirar uns equipamentos velhos da sala", "a dipa busca os bens", "formulário de recolhimento", "como faço o recolhimento", "como devolver um bem que não uso mais", "quero devolver bens para a dipa", "a dipa recolhe equipamento quebrado", "temos vários equipamentos velhos para descartar", "tem muita coisa velha para jogar fora", "quanto tempo demora o recolhimento depois que eu abro o processo"],
  palavras: ["recolhimento", "recolher", "descartar", "velho", "quebrados", "buscar", "retirar", "baixa", "devolver", "devolucao", "nao uso", "sem uso", "livrar", "velhos", "jogar fora", "de volta", "mandar de volta", "devolver para a dipa"],
  conceito: "**Recolhimento** é a retirada de um bem inservível (ocioso, recuperável, antieconômico ou irrecuperável) da unidade para o depósito da DIPA, que depois dá a destinação legal. A unidade **não pode descartar, doar ou vender bens por conta própria**.",
  respostas: [
    "Para pedir que a DIPA recolha os bens, faça assim:||**1.** O **gestor de patrimônio local** lista os bens e classifica cada um: **1**-Ocioso, **2**-Recuperável, **3**-Antieconômico, **4**-Irrecuperável.\n\n**2.** Preencha o **Formulário de Solicitação de Recolhimento** com descrição, estado, tombo (sem ponto) e localização de cada bem, além do contato de quem vai acompanhar. Ele é assinado pelo gestor de patrimônio local e pelo dirigente da unidade.\n\n**3.** Abra um processo no SIPAC (**Tipo:** Solicitação · **Assunto:** 032.3) e envie para a **SCT (11.00.67)**.\n\n**4.** A SCT liga para agendar a retirada. No dia, um servidor da unidade acompanha.||⚠️ Só é recolhido o que estiver no formulário. Bem sem plaqueta: escreva **SEM TOMBAMENTO** e descreva marca e modelo."
  ],
  detalhes: "Mais dicas:\n- Não use \"bom\" ou \"ruim\" no estado: use só os números de 1 a 4\n- Pode anexar fotos\n- Informe nome, e-mail, ramal e WhatsApp de quem vai acompanhar\n- Junte unidade e subunidades no mesmo pedido, se possível (economiza transporte)\n- A SCT leva em média 1 dia útil para receber o processo; o atendimento segue a ordem de chegada e a disponibilidade de veículos\n- **Prazo da retirada:** o POP não fixa um prazo. Depois que o processo chega, a SCT liga para agendar. Para saber o andamento, consulte o processo no SIPAC ou fale com a DIPA.",
  modelo: "recolhimento",
  fonte: "POP PRA/CAD/DIPA/01 – Recolhimento de bens móveis inservíveis",
  relacionadas: ["classificar-bem", "classificacao-inserviveis", "bens-ociosos"]
},
{
  id: "classificacao-inserviveis",
  categoria: "Saída de bens",
  titulo: "Ocioso, recuperável, antieconômico ou irrecuperável",
  exemplos: ["o que é bem ocioso", "o que é bem inservível", "diferença entre antieconômico e irrecuperável", "como classificar os bens para recolhimento", "o que é bem recuperável", "classificação dos bens inservíveis", "o que significa bem recuperável", "o que é um bem ocioso na classificação"],
  palavras: ["ocioso", "recuperavel", "antieconomico", "irrecuperavel", "inservivel", "classificar", "classificacao"],
  respostas: [
    "Pelo **Decreto nº 12.785/2025**, os bens móveis se classificam assim:||- **Em uso regular:** funciona e está em uso\n- **Ocioso:** funciona, mas não está sendo usado\n- **Recuperável:** não funciona, mas o conserto custa **até 50%** do valor de mercado (ou o custo-benefício compensa)\n- **Antieconômico:** funciona, mas manter custa mais do que vale (uso prolongado, desgaste, ineficiência energética, obsolescência)\n- **Irrecuperável:** não serve mais, ou o conserto passaria de **50%** do valor de mercado\n\nOs quatro últimos são considerados **inservíveis**."
  ],
  fonte: "Decreto nº 12.785/2025, art. 3º (que revogou o Decreto nº 9.373/2018)",
  relacionadas: ["classificar-bem", "recolhimento", "desfazimento"]
},
{
  id: "desfazimento",
  categoria: "Saída de bens",
  titulo: "Como funciona o desfazimento",
  exemplos: ["o que é desfazimento de bens", "como funciona o leilão da ufpb", "a ufpb faz leilão", "o que acontece com os bens recolhidos", "a ufpb doa bens inservíveis", "quem decide o destino dos bens", "inutilização de bens", "podemos vender a sucata dos móveis quebrados", "a UFPB vende os bens velhos?"],
  palavras: ["desfazimento", "leilao", "alienacao", "inutilizacao", "destino", "destinacao", "acontece", "depois"],
  respostas: [
    "**Desfazimento** é a retirada formal do bem do acervo. Só a DIPA pode conduzir, e sempre com autorização da autoridade competente.||Depois do recolhimento, a destinação segue uma ordem:\n- **Reaproveitamento:** bens ociosos e recuperáveis podem ir para outras unidades ou órgãos\n- **Leilão:** é o método preferencial para venda dos inservíveis\n- **Doação:** para fins de interesse social, a entidades previstas em lei, via chamamento público\n- **Disposição final ambientalmente adequada:** quando não há outra saída\n\nAlienações e doações passam pelo **CONSUNI** e pela **Procuradoria Jurídica**. Por fim, a DIPA dá baixa no SIPAC e no SIAFI."
  ],
  fonte: "Manual de Procedimentos Patrimoniais (DIPA, 2022); Decreto nº 12.785/2025; Lei nº 14.133/2021",
  relacionadas: ["recolhimento", "doacao-pela-ufpb", "eletronicos"]
},
{
  id: "doacao-pela-ufpb",
  acoesDosExemplos: true,
  categoria: "Saída de bens",
  titulo: "Instituição quer receber bens da UFPB",
  exemplos: ["minha instituição pode receber doação da ufpb", "a prefeitura quer receber bens doados", "como uma ong recebe bens da ufpb", "cooperativa de catadores pode receber", "quero doar bens da minha unidade para uma escola", "uma ONG pode receber doação de bens da UFPB", "uma associação quer receber os móveis que não usamos"],
  palavras: ["ong", "prefeitura", "cooperativa", "catadores", "escola", "entidade", "instituicao", "associacao", "municipio", "sem fins lucrativos", "receber cadeiras", "receber computadores", "filantropico", "hospital", "receber+ufpb", "pedir+ufpb"],
  respostas: [
    "A doação de bens inservíveis da UFPB é feita **somente pela DIPA**, por **edital de chamamento público**, com aprovação do CONSUNI. Uma unidade não pode doar bens diretamente.||Pelo **Decreto nº 12.785/2025**, podem receber, para fins de interesse social: estados, DF, municípios e suas autarquias e fundações; organizações da sociedade civil, OS e OSCIP; cooperativas e associações de catadores; fundações; e empreendimentos de economia solidária.\n\nFique de olho nos editais. A instituição pode visitar os lotes mediante agendamento, e o transporte fica por conta de quem recebe."
  ],
  fonte: "Decreto nº 12.785/2025, arts. 10–13; Manual de Procedimentos Patrimoniais",
  relacionadas: ["desfazimento", "eletronicos"]
},
{
  id: "eletronicos",
  categoria: "Saída de bens",
  titulo: "Computadores e eletroeletrônicos sem uso",
  exemplos: ["o que fazer com computadores velhos", "descarte de eletrônicos", "lixo eletrônico", "monitores antigos parados", "impressoras quebradas", "o que é a recuperatec"],
  palavras: ["eletronico", "eletroeletronico", "lixo", "recuperatec", "computador", "cpu", "cpus", "informatica", "lixo eletronico", "monitores antigos", "eletroeletronicos"],
  respostas: [
    "Eletroeletrônicos **nunca vão para o lixo comum**. ♻️||- **Com conserto viável:** podem ser avaliados pela **Recuperatec**, que recupera computadores e os redistribui às unidades\n- **Sem uso ou sem conserto:** peça o **recolhimento** à DIPA\n\nPelo **Decreto nº 12.785/2025**, eletroeletrônicos inservíveis têm prioridade de destinação ao **Programa Computadores para Inclusão**. Se não houver resposta em 30 dias, podem seguir outras formas de destinação."
  ],
  fonte: "Manual de Procedimentos Patrimoniais; Decreto nº 12.785/2025, art. 12",
  relacionadas: ["recolhimento", "desfazimento"]
},
{
  id: "doacao-tre",
  categoria: "Entrada de bens",
  titulo: "Bens doados pelo TRE-PB",
  exemplos: ["como minha unidade recebe os bens do tre", "doação do tribunal regional eleitoral", "quero computadores da doação do tre", "como são distribuídos os bens doados pelo tre", "projeto ufpb tre pb", "critérios para receber bens doados"],
  palavras: ["tre", "tribunal", "eleitoral", "distribuicao", "distribuidos", "criterios", "prioridade"],
  respostas: [
    "A UFPB tem um projeto de cooperação com o **Tribunal Regional Eleitoral da Paraíba (TRE-PB)** para receber, incorporar e distribuir bens permanentes doados pelo tribunal. Ele é coordenado pela DIPA.||O processo tem três fases:\n1. **Recebimento e inventário:** conferência, classificação, apagamento seguro dos dados dos computadores e tombamento\n2. **Planejamento da distribuição:** chamada formal às unidades, com prazo e formulário padronizado\n3. **Entrega e acompanhamento:** com Termo de Responsabilidade e orientação de uso||Para ser impessoal, a fila de atendimento segue uma **matriz de priorização pública**:\n- Alinhamento ao PDI: 25%\n- Alcance (usuários beneficiados): 25%\n- Criticidade da carência: 20%\n- Impacto social: 15%\n- Capacidade de guarda: 15%\n\nFique atento à chamada da DIPA para registrar a demanda da sua unidade."
  ],
  fonte: "Projeto de Cooperação Interinstitucional UFPB × TRE-PB (2026)",
  relacionadas: ["doacao-recebida", "bens-ociosos"]
},
{
  id: "bens-ociosos",
  categoria: "Saída de bens",
  titulo: "Bens parados / reaproveitamento",
  exemplos: ["tenho bens parados no setor", "temos móveis sobrando", "preciso de uma mesa existe alguma disponível", "outra unidade tem bens sobrando", "reserva técnica", "como conseguir bens sem comprar", "bens em bom estado sem uso"],
  palavras: ["ocioso", "parado", "sobrando", "disponivel", "reaproveitar", "reserva", "precisando"],
  respostas: [
    "Ótimo pensar em reaproveitar! A **Política de Preservação do Patrimônio Público da UFPB** incentiva remanejar bens sem uso para unidades que precisam, antes de comprar novos.||- **Tem bens parados em bom estado?** Divulgue a disponibilidade ou combine direto com a unidade interessada, e depois formalize a **transferência**. Também dá para pedir o recolhimento como ocioso\n- **Está precisando de algo?** Fale com a DIPA, que pode consultar bens ociosos disponíveis em outras unidades"
  ],
  fonte: "Instrução nº 1/2023-PRA-DP (Política de Preservação); Manual de Procedimentos Patrimoniais",
  relacionadas: ["transferencia", "recolhimento"]
},

/* ============================ INVENTÁRIO ============================ */
{
  id: "inventario",
  categoria: "Inventário",
  titulo: "Inventário: o que minha unidade precisa fazer",
  exemplos: ["o que é inventário patrimonial", "para que serve o inventário", "por que o inventário é obrigatório", "inventário é só burocracia", "quando acontece o inventário", "o inventário é anual", "o que minha unidade precisa fazer no inventário", "como fazer o inventário"],
  palavras: ["inventario", "obrigatorio", "serve", "anual", "quando"],
  conceito: "O **inventário patrimonial** é a conferência entre os bens que existem fisicamente e os registrados no SIPAC. É obrigatório (Lei nº 4.320/1964 e normas contábeis), dá confiabilidade às contas da UFPB perante o TCU e a CGU e **protege o gestor**, porque mostra que houve zelo.",
  respostas: [
    "O que a sua unidade precisa fazer no inventário:||**1.** Quando sair o **Ofício Circular** da PRA, a chefia designa o **APL** por portaria e pede à DIPA, por processo eletrônico, o perfil dele no SIPAC.\n**2.** O APL faz a **capacitação obrigatória**. Se preciso, a unidade monta **comissões locais** para ajudar.\n**3.** O APL faz o **levantamento físico**, sala por sala, e lança no SIPAC.\n**4.** O APL abre o **processo** com o resultado.\n**5.** A DIPA devolve o **Relatório da Unidade**, e a unidade regulariza as pendências apontadas.||Os prazos de cada etapa estão no Ofício Circular. Unidade que não faz o inventário pode ter as movimentações de bens bloqueadas."
  ],
  fonte: "Cartão-Guia; FAQ do Inventário (2026); Manual de Procedimentos Patrimoniais",
  relacionadas: ["inventario-2026", "sipac-levantamento", "apl"]
},
{
  id: "ciclo-inventario",
  categoria: "Inventário",
  titulo: "Etapas do inventário (passo a passo)",
  exemplos: ["quais as etapas do inventário", "passo a passo do inventário", "como funciona o ciclo do inventário", "como realizar o inventário na minha unidade", "quem define os prazos do inventário"],
  palavras: ["etapas", "ciclo", "passos", "fluxo", "prazos", "cronograma"],
  respostas: [
    "O ciclo tem **10 etapas**:||1. A DIPA emite o **Ofício Circular** de início\n2. Cada unidade (UGR) designa seu **APL** por portaria\n3. A DIPA concede as permissões no SIPAC\n4. Os APLs fazem a **capacitação obrigatória**\n5. É feito o **levantamento físico**, sala por sala\n6. Os dados são lançados no SIPAC\n7. O APL abre o **processo eletrônico** com o resultado\n8. A DIPA analisa e emite o **Relatório por UGR**\n9. A UGR atende às disposições do relatório\n10. A DIPA consolida o relatório final||Os prazos de cada etapa estão no Ofício Circular."
  ],
  fonte: "Cartão-Guia de Bolso; Manual de Inventário Patrimonial (2026), cap. 13",
  relacionadas: ["apl", "levantamento"]
},
{
  id: "apl",
  categoria: "Inventário",
  titulo: "Fui designado APL: o que faço?",
  exemplos: ["o que é apl", "agente patrimonial local", "fui designado apl o que faço", "quem é o apl da minha unidade", "o inventário é responsabilidade do chefe ou do apl", "preciso fazer o treinamento do inventário", "a capacitação é obrigatória", "preciso de perfil de apl no sipac", "como pedir o perfil de agente patrimonial", "quem é o APL do meu centro", "como trocar o APL da minha unidade"],
  palavras: ["apl", "agente", "local", "designado", "capacitacao", "treinamento", "perfil", "agente patrimonial"],
  conceito: "O **APL (Agente Patrimonial Local)** é o servidor designado pela unidade para conduzir o levantamento patrimonial. O APL **executa**, e a **chefia responde institucionalmente**: a designação não transfere a responsabilidade do gestor.",
  respostas: [
    "Parabéns pela missão! 😄 Seu roteiro como APL:||**1.** Confira se a portaria de designação foi enviada à DIPA.\n**2.** Faça a **capacitação obrigatória** antes de ir a campo.\n**3.** Confirme que você tem o perfil **Gestor de Patrimônio Local** no SIPAC. Sem ele, você consulta bens mas não cadastra levantamentos. Se não tiver, peça à DIPA por processo eletrônico.\n**4.** Tire do SIPAC a **listagem dos bens** da unidade e monte um roteiro por sala.\n**5.** Faça o levantamento **sala por sala**, lance no SIPAC e abra o processo com o resultado no prazo do Ofício Circular.||Quer dicas de como fazer o levantamento físico?"
  ],
  modelo: "perfilapl",
  detalhes: "**Quem é o APL da minha unidade?** O APL é designado por **portaria** da direção da unidade, enviada à DIPA. Pergunte à secretaria ou à direção do seu centro, ou à DIPA.\n**Trocar o APL:** a direção emite uma nova portaria e envia à DIPA, que ajusta o perfil de Gestor de Patrimônio Local no SIPAC.",
  fonte: "FAQ do Inventário (2026); Ofício Circular nº 33/2026-PRA",
  relacionadas: ["sipac-levantamento", "levantamento-situacoes", "inventario-2026"]
},
{
  id: "inventario-2026",
  categoria: "Inventário",
  titulo: "Inventário 2026: prazos (Ofício Circular 33/2026)",
  exemplos: ["qual o prazo do inventário 2026", "ofício circular 33", "cronograma do inventário", "até quando designar o apl", "quando é o treinamento do inventário", "prazo para enviar o levantamento", "o que acontece se a unidade não fizer o inventário", "levantamento patrimonial 2026"],
  palavras: ["2026", "prazo", "prazos", "cronograma", "oficio", "circular", "ate", "quando", "33", "comeca", "inicio"],
  respostas: [
    "O **Ofício Circular nº 33/2026-PRA**, de 07/05/2026, determinou o Levantamento Patrimonial e Inventário Analítico dos bens móveis de **todas as unidades** da UG 153065. O cronograma é:||- **Designação do APL (portaria):** até 10/06/2026\n- **Permissões no SIPAC (DIPA):** até 25/06/2026\n- **Treinamento:** conforme o calendário da DIPA\n- **Levantamento físico e lançamento no SIPAC:** 60 dias após o treinamento\n- **Envio do processo à DIPA:** 15 dias após o lançamento\n- **Análise e relatório da DIPA:** 30 dias após o recebimento\n- **Atendimento do relatório pela unidade:** 30 dias após o recebimento||⚠️ O ofício avisa que não fazer o levantamento no prazo implica **procedimento para apuração de responsabilidades**. Se a sua unidade atrasou alguma etapa, fale logo com a DIPA."
  ],
  fonte: "Ofício Circular nº 33/2026-PRA (11.00.47), de 07/05/2026",
  relacionadas: ["inventario", "sipac-levantamento", "apl"]
},
{
  id: "sipac-levantamento",
  categoria: "Inventário",
  titulo: "Cadastrar o levantamento no SIPAC (passo a passo)",
  exemplos: ["como cadastrar o levantamento no sipac", "como lançar os bens no sipac", "fui designado apl como lanço os bens no sipac", "como lanço o inventário no sistema", "passo a passo do levantamento no sipac", "onde lanço o inventário no sipac", "como finalizar o levantamento", "como registrar a sala no sipac", "como usar o leitor de código de barras no sipac", "qual finalidade escolher no levantamento", "comprovante do levantamento", "como faço para cadastrar uma sala nova no SIPAC"],
  palavras: ["cadastrar", "lancar", "lanco", "sipac", "levantamento", "finalizar", "gravar", "localidade", "comprovante", "finalidade", "leitor", "lancei", "registrar no sipac", "cadastrar no sipac", "imprimir", "etiquetas do levantamento", "relatorio do levantamento"],
  respostas: [
    "Cada **sala** é um levantamento no SIPAC. Para cada uma:||**1.** Acesse: SIPAC › Portal Administrativo › Patrimônio › Levantamento Patrimonial › **Cadastrar Levantamento**\n**2.** Em **Finalidade**, escolha **Inventário**. Na descrição, ponha o exercício e o número do processo.\n**3.** Marque **Localidade Vinculada à Unidade** e escolha a sala certa. Confira **antes** do primeiro bem.\n**4.** Lance cada bem pelo número de tombo ou com o leitor de código de barras. Escolha o **estado** (Em uso, Ocioso ou Defeituoso) e clique em **Adicionar Bem**.\n**5.** Clique em **Gravar e Continuar** a cada 20 a 30 bens. A sessão expira e o que não foi gravado se perde.\n**6.** Com a sala completa, clique em **Finalizar Levantamento**, informe a senha e salve o **comprovante em PDF** para o processo.||⚠️ O campo de estado vem marcado **EM USO** por padrão. Se você não mudar, bem quebrado ou parado entra como \"em uso\"."
  ],
  detalhes: "Atalhos úteis:\n- **Faixa de Tombamento:** lança de uma vez uma sequência (ex.: 50 cadeiras iguais), mas **só depois de conferir fisicamente cada número**\n- **Bem/Descritor:** para plaqueta antiga, pelo número de tombamento legado\n- Leitor USB ou Bluetooth funciona com a opção \"Usar leitor de código de barras? Sim\"\n- Antes de ir a campo, gere o **Relatório de Inventário da Unidade** ordenado por localidade: SIPAC › Portal Administrativo › Patrimônio › Inventário da Unidade\n- Antes de começar, peça à unidade para **receber no SIPAC as transferências pendentes**, que senão viram falsos \"não localizados\"",
  fonte: "Guia Levantamento Patrimonial no SIPAC (DIPA, out/2026)",
  relacionadas: ["levantamento-situacoes", "levantamento-erros"]
},
{
  id: "levantamento-situacoes",
  categoria: "Inventário",
  titulo: "Levantamento: situações de campo",
  exemplos: ["encontrei um bem que não está na lista da minha sala", "um bem da lista não está na sala", "bem de outra unidade na minha sala", "o bem tem plaqueta antiga", "a plaqueta caiu mas sei o número", "equipamento da fundação no laboratório lanço", "a sala não existe no sipac", "sala trancada sem chave no inventário", "posso usar a faixa de tombamento", "notebook acautelado entra no levantamento", "sala sem nenhum bem", "no levantamento o bem estava sem plaqueta", "durante o levantamento encontrei bem de outra unidade", "no inventário o bem não estava na sala"],
  palavras: ["levantamento+outra unidade", "levantamento+achei", "levantamento+encontrei", "lista", "outra", "antiga", "legado", "caiu", "fundacao", "terceiros", "existe", "trancada", "inacessivel", "faixa", "lanco", "lancar", "durante o levantamento", "no levantamento", "durante o inventario"],
  respostas: [
    "As situações mais comuns no levantamento:||- **Bem que não está na lista da sala:** lance mesmo assim. O SIPAC aponta de qual unidade ele é, e a DIPA faz a transferência\n- **Bem da lista que não está na sala:** não lance nada; anote \"não localizado\" na ficha\n- **Plaqueta antiga:** pesquise o número em **Bem/Descritor**. Se não achar, anote e avise a DIPA, sem registrar como sem tombamento\n- **Plaqueta caiu, mas o número é conhecido:** lance como bem localizado e peça a **2ª via** da etiqueta\n- **Sem plaqueta e sem número:** registre como sem tombamento, com descrição completa e número de série\n- **Bem de fundação ou de projeto de terceiros:** **não lance** como bem da UFPB; relacione como bem de terceiros, com a origem\n- **Notebook acautelado fora:** lance na localidade de registro, conferindo o termo de acautelamento||Mais duas:\n- **Sala sem localidade no SIPAC:** cadastre a localidade (ou peça à DIPA) **antes** de lançar\n- **Sala trancada:** registre o motivo e quem tem a chave e avise a chefia e a DIPA. A sala não pode ficar de fora"
  ],
  fonte: "Guia Levantamento Patrimonial no SIPAC (DIPA, out/2026), cap. 9 e FAQ",
  relacionadas: ["sipac-levantamento", "bem-sem-plaqueta", "levantamento-erros"]
},
{
  id: "levantamento-erros",
  categoria: "Inventário",
  titulo: "Errei no levantamento do SIPAC",
  exemplos: ["finalizei o levantamento com erro", "removi um levantamento por engano", "preciso reabrir o levantamento", "o relatório mostra milhares de bens não inventariados", "não consigo cadastrar levantamento", "o sipac não abre o formulário de levantamento", "quem pode cadastrar levantamento", "lancei a sala errada", "como corrigir o levantamento", "preciso refazer o levantamento"],
  palavras: ["errei", "erro", "engano", "reabrir", "removi", "milhares", "consigo", "abre", "errada", "perfil", "corrigir", "refazer", "errado no levantamento", "esqueci", "faltou lancar", "nao lancei", "esqueci+lancar"],
  respostas: [
    "Calma, quase tudo tem conserto. 🙂||- **Finalizei com erro:** peça à DIPA a **reabertura** dentro do prazo do inventário, informando o número do levantamento, a sala e o motivo\n- **Removi um levantamento:** a remoção é **irreversível**. Cadastre de novo a partir da ficha de campo\n- **Lancei a sala errada (ainda não finalizado):** use os ícones **Alterar** ou **Remover** na lista de bens informados\n- **O relatório mostra milhares de bens não inventariados:** é normal enquanto as outras salas não forem lançadas, porque ele compara a sala com toda a carga da unidade\n- **Não consigo cadastrar:** você precisa do perfil **Gestor de Patrimônio Local**, que é dado pela DIPA. Se o formulário nem abre, a unidade pode estar sem responsável cadastrado; peça à DIPA a atualização"
  ],
  modelo: "perfilapl",
  fonte: "Guia Levantamento Patrimonial no SIPAC (DIPA, out/2026)",
  relacionadas: ["sipac-levantamento", "levantamento-situacoes"]
},
{
  id: "levantamento",
  categoria: "Inventário",
  titulo: "Como fazer o levantamento físico",
  exemplos: ["como fazer o levantamento físico", "o que registrar de cada bem no inventário", "como me preparar para o inventário", "como conferir os bens", "dicas para o levantamento", "como faço o inventário da minha sala", "como conferir os bens da minha sala"],
  palavras: ["levantamento", "registrar", "preparar", "conferir", "dicas", "campo", "por onde comeco", "primeiro passo", "comecar o levantamento"],
  respostas: [
    "Antes de ir a campo, **prepare-se**: tenha em mãos a listagem do SIPAC, monte um roteiro por sala, separe os formulários (e o leitor, se houver) e confirme seu acesso ao sistema.||Em campo, percorra **sala por sala**, sem pular nenhuma e sem conferir de memória. Para cada bem, registre:\n- Número de tombo (ou \"sem plaqueta\")\n- Descrição: marca, modelo e número de série\n- Estado: bom, regular ou inservível\n- Localização atual\n- Responsável pela guarda\n- Divergências em relação ao SIPAC||Percorrer por ambiente, e não pela lista, garante que nenhum bem físico fique de fora. 😉"
  ],
  fonte: "FAQ do Inventário (2026); Cartão-Guia",
  relacionadas: ["bem-sem-plaqueta", "bem-nao-localizado", "situacoes-especiais"]
},
{
  id: "situacoes-especiais",
  categoria: "Inventário",
  titulo: "Bem em manutenção, emprestado ou cedido",
  exemplos: ["o bem está na assistência no dia do inventário", "bem em manutenção externa como contar", "bem emprestado no dia do inventário", "bem cedido a outro órgão", "posso movimentar bens durante o inventário"],
  palavras: ["manutencao", "dia", "cedido", "durante", "contar", "conta"],
  respostas: [
    "Situações especiais no inventário:||- **Em manutenção externa:** conta como \"em manutenção\", com o documento de saída (ordem de serviço ou guia de remessa), e **não** como \"não localizado\"\n- **Acautelado:** confira o Termo de Acautelamento vigente\n- **Cedido ou em comodato:** precisa de instrumento formal. Se for informal, registre e encaminhe para formalização\n\nE atenção: **durante o inventário anual**, as movimentações entre unidades ficam suspensas, exceto as autorizadas pela DIPA."
  ],
  fonte: "FAQ do Inventário (2026); Manual de Procedimentos Patrimoniais",
  relacionadas: ["levantamento", "emprestimo-unidade"]
},
{
  id: "tipos-inventario",
  categoria: "Inventário",
  titulo: "Tipos de inventário",
  exemplos: ["quais os tipos de inventário", "diferença entre inventário anual e rotativo", "o que é inventário de transferência", "inventário de sinistro", "inventário eventual", "precisa de comissão de inventário"],
  palavras: ["tipos", "rotativo", "anual", "setorial", "extraordinario", "sinistro", "comissao", "eventual"],
  respostas: [
    "Os principais tipos são:||- **Geral anual:** todo o acervo, uma vez por exercício\n- **Rotativo:** partes do acervo ao longo do ano\n- **Setorial:** uma unidade específica\n- **Extraordinário:** fora do ciclo, por demanda\n- **De transferência de gestão:** na troca de dirigente ou responsável\n- **De sinistro:** após incêndio, furto ou dano\n- **Por amostragem:** usado em auditorias||Sobre a comissão local: ela vale a pena quando a unidade é grande, tem muitos bens ou está espalhada em vários prédios. Unidades menores podem funcionar só com o APL."
  ],
  fonte: "FAQ do Inventário (2026); Cartão-Guia",
  relacionadas: ["troca-responsavel", "inventario"]
},
{
  id: "relatorio-inventario",
  categoria: "Inventário",
  titulo: "Conciliação e relatório final",
  exemplos: ["o que é conciliação físico contábil", "o que vai no relatório de inventário", "encontrei muitas divergências no inventário", "o que acontece depois do inventário", "a unidade que não fizer o inventário é penalizada"],
  palavras: ["conciliacao", "relatorio", "final", "depois", "penalizada", "divergencias"],
  respostas: [
    "A **conciliação** cruza o levantamento físico com os registros do SIPAC e identifica bens sem registro, registros sem bem e divergências de local ou de estado. É o coração do inventário.||Depois, a DIPA emite o **Relatório de Inventário por UGR**. A unidade atende às disposições (regularizações, transferências, apurações), e a DIPA consolida o relatório final do ciclo.\n\n⚠️ A unidade que não fizer o inventário quando solicitada pode ter as **movimentações de bens bloqueadas** até regularizar."
  ],
  fonte: "FAQ do Inventário (2026); Manual de Procedimentos Patrimoniais",
  relacionadas: ["divergencia-sipac", "ciclo-inventario"]
},

/* ============================ CONTÁBIL E NORMAS ============================ */
{
  id: "conjuntos-componentes",
  categoria: "Entrada de bens",
  titulo: "Kits, conjuntos, peças e upgrades",
  exemplos: ["como tombar um kit", "bem que é um conjunto de peças", "troquei uma peça do computador", "upgrade de memória precisa tombar", "coloquei um hd novo no computador", "placa trocada entre dois equipamentos", "acessórios do equipamento têm tombo", "protótipo montado no projeto", "bens com peças substituídas", "kit de laboratório desmontável", "posso desmontar um equipamento para usar as peças", "peça nova no computador vira patrimônio", "instalei mais memória no computador", "posso tirar peças de um computador quebrado para consertar outro"],
  palavras: ["kit", "kits", "conjunto", "conjuntos", "peca", "pecas", "componente", "componentes", "upgrade", "acessorio", "acessorios", "prototipo", "desmontar", "swap", "placa", "memoria", "hd"],
  respostas: [
    "Regras práticas para conjuntos e componentes:||- **Kit ou conjunto** que funciona como um bem só: recebe **um único tombamento**, mas **todas as partes são emplaquetadas**. Quando a etiqueta é impossível em cada item, o tombamento é por agrupamento\n- **Peça, módulo ou upgrade** (memória, HD, placa) colocado num bem já tombado **não gera tombo novo**. Se aumentar a vida útil ou a capacidade, a DIPA agrega o valor ao bem existente. Mande a nota fiscal da peça à DIPA\n- **Troca de peças entre equipamentos** ou **desmontagem para aproveitar peças:** não faça por conta própria. O cadastro deixa de corresponder ao bem físico. Comunique a DIPA antes\n- **Protótipo montado no projeto:** é registrado com um relatório descritivo do coordenador e as notas dos componentes; o valor é a soma dos componentes permanentes\n- **Acessórios e materiais de reposição** (cabos, reagentes, vidraria) são material de consumo e não são tombados"
  ],
  fonte: "POP PRA/CAD/DIPA/04; Guia de Incorporação – Bens PaqTcPB (situações E6 e E7)",
  relacionadas: ["tombamento", "bem-permanente-consumo"]
},
{
  id: "software-intangivel",
  categoria: "Contábil e normas",
  titulo: "Software e licenças",
  exemplos: ["software precisa ser tombado", "licença de software é patrimônio", "assinatura de software anual tomba", "software desenvolvido na universidade é patrimônio", "como registrar licença perpétua", "bem intangível"],
  palavras: ["software", "licenca", "licencas", "intangivel", "assinatura", "sistema", "programa"],
  respostas: [
    "Depende do tipo de licença:||- **Licença perpétua**, com valor identificável: pode ser registrada como **ativo intangível** e amortizada ao longo da vida útil. Consulte a DIPA e a contabilidade (CCF) antes\n- **Assinatura por prazo determinado** (anual, mensal, SaaS): é **despesa** e **não é tombada**\n- **Software que vem embarcado** num equipamento faz parte do equipamento||Software desenvolvido internamente também pode ser um ativo intangível, mas o reconhecimento depende de análise contábil caso a caso."
  ],
  fonte: "Guia de Incorporação – Bens PaqTcPB (situação E5); MCASP – ativo intangível",
  relacionadas: ["depreciacao", "conjuntos-componentes"]
},
{
  id: "livros-acervo",
  categoria: "Contábil e normas",
  titulo: "Livros e acervo bibliográfico",
  exemplos: ["livro é bem permanente", "livros precisam de tombamento", "como tombar livros", "doação de livros para a biblioteca", "acervo bibliográfico é patrimônio", "revista e periódico tomba"],
  palavras: ["livro", "livros", "biblioteca", "acervo", "bibliografico", "periodico", "revista", "revistas"],
  respostas: [
    "Sobre livros:||- A Lei nº 10.753/2003 (art. 18) diz que, nas **bibliotecas públicas**, o livro **não** é material permanente. Biblioteca universitária **não** é biblioteca pública nesse sentido, então o material bibliográfico das bibliotecas da UFPB segue como **permanente**\n- **Jornais, revistas e periódicos** de defasagem rápida são material de consumo\n- O número de registro de livros pode ser aposto por **carimbo**\n- **Doação de livros:** combine antes com o Sistema de Bibliotecas, que avalia o interesse no acervo, e siga o fluxo de doação||O controle do acervo é feito em conjunto com as bibliotecas. Para o fluxo exato na sua unidade, confirme com a DIPA."
  ],
  fonte: "Lei nº 10.753/2003, art. 18; Portaria STN nº 448/2002; POP PRA/CAD/DIPA/04",
  relacionadas: ["bem-permanente-consumo", "doacao-recebida"]
},
{
  id: "semoventes",
  categoria: "Entrada de bens",
  titulo: "Animais (semoventes)",
  exemplos: ["animal é patrimônio", "nasceu um bezerro na fazenda da universidade", "morreu um animal tombado", "como tombar animais", "semoventes", "gado do centro de ciências agrárias", "brinco de identificação animal"],
  palavras: ["animal", "animais", "semovente", "semoventes", "bezerro", "gado", "bovino", "ovino", "caprino", "equino", "nasceu", "morreu", "obito", "brinco", "rebanho", "cabrito", "cabritos", "cabra", "bode", "ovelha", "carneiro", "porco", "suino", "galinha", "aves", "peixe", "cavalo", "egua", "novilho", "vaca", "boi", "nasceram", "morreram", "caprinocultura", "bovinocultura"],
  respostas: [
    "Animais de produção, trabalho ou reprodução são **semoventes** e entram no patrimônio. Na prática:||- **Identificação:** o número patrimonial pode ser afixado por **brinco** pelos responsáveis\n- **Nascimento:** comunique a DIPA com o atestado do médico veterinário responsável, com o valor de mercado e a fonte, para a incorporação\n- **Morte:** comunique a DIPA com o atestado de óbito ou declaração do responsável (causa e forma de descarte) para a baixa\n- **Compra ou doação:** nota fiscal ou termo de doação com valor individual e documentos sanitários, se houver||Toda ocorrência com semovente deve ser comunicada. Para o fluxo exato, sobretudo no CCA, confirme com a DIPA."
  ],
  fonte: "POP PRA/CAD/DIPA/04 (identificação por brinco); práticas de IFES (Manual de Gestão Patrimonial da UFPel, 2026)",
  relacionadas: ["tombamento", "inventario"]
},
{
  id: "valor-historico",
  categoria: "Contábil e normas",
  titulo: "Obras de arte e bens de valor histórico",
  exemplos: ["como tombar uma obra de arte", "quadro antigo é patrimônio", "bem histórico pode ser descartado", "peças de museu", "objeto de valor cultural", "mobiliário histórico"],
  palavras: ["arte", "obra", "quadro artistico", "pintura", "escultura", "historico", "cultural", "museu", "artistico", "antiguidade"],
  respostas: [
    "Bens de valor histórico, artístico ou cultural têm tratamento próprio:||- **Identificação:** o número pode ser gravado ou escrito com caneta permanente em local que **não comprometa a obra**\n- **Desfazimento:** o Decreto nº 12.785/2025 (art. 3º, § 3º) permite **excepcionar** os critérios de classificação (ocioso, antieconômico etc.) para bens de valor histórico, artístico ou cultural, ou de significado especial para a instituição. Ou seja: não é porque está velho que vai para recolhimento\n- **Conservação:** armazenamento adequado e cuidado redobrado na movimentação||Antes de mover, restaurar ou recolher um bem desse tipo, consulte a DIPA."
  ],
  fonte: "POP PRA/CAD/DIPA/04; Decreto nº 12.785/2025, art. 3º, § 3º",
  relacionadas: ["classificacao-inserviveis", "preservacao"]
},
{
  id: "veiculos",
  categoria: "Entrada de bens",
  titulo: "Veículos oficiais",
  exemplos: ["veículo da universidade é patrimônio", "como tombar um carro", "onde fica a plaqueta do veículo", "como dar baixa em veículo", "doação de veículo para a ufpb", "leilão de carro da ufpb", "transferir veículo para o nome da ufpb"],
  palavras: ["veiculo", "veiculos", "carro", "carros", "onibus", "caminhao", "moto", "detran", "chassi", "frota"],
  respostas: [
    "Veículos são bens permanentes com algumas particularidades:||- **Identificação:** a plaqueta fica ao lado da numeração do chassi\n- **Recebimento por doação** (ex.: de fundação ou outro órgão): além do Termo de Doação, é preciso **transferir o registro no DETRAN** para o CNPJ da UFPB, com o setor de transportes\n- **Alienação (leilão ou doação):** o setor que controla a frota deve comprovar a **comunicação de transferência de propriedade ao DETRAN**, conforme o Código de Trânsito\n- **Uso:** segue as regras de veículos oficiais e do setor de transportes da UFPB"
  ],
  fonte: "POP PRA/CAD/DIPA/04; Manual de Procedimentos Patrimoniais; Guia Bens PaqTcPB (E11)",
  relacionadas: ["desfazimento", "doacao-recebida"]
},
{
  id: "comodato-terceiros",
  categoria: "Responsabilidade",
  titulo: "Bem emprestado à UFPB (comodato) / bem de terceiros",
  exemplos: ["recebemos um equipamento emprestado de uma empresa", "comodato de equipamento", "bem de outra instituição no nosso laboratório", "bem de terceiros tomba", "equipamento cedido por outro órgão", "a empresa deixou um equipamento em teste", "como receber um bem em comodato", "uma empresa emprestou um equipamento para o laboratório", "equipamento de outra instituição está na nossa sala"],
  palavras: ["comodato", "terceiro", "terceiros", "cedido", "teste", "demonstracao", "emprestou", "emprestaram", "de outra instituicao", "outra instituicao", "cedida", "cedeu", "cessao", "cederam", "cedido+empresa", "cedido+laboratorio", "equipamento+cedido"],
  respostas: [
    "Bem que **pertence a outra instituição** e está sob a guarda da UFPB (comodato, cessão, depósito ou equipamento em teste) é **bem de terceiro**:||- Precisa de **instrumento formal** (termo de comodato ou cessão) com o bem, o prazo, o responsável e as obrigações de guarda\n- **Não é tombado** como bem da UFPB e não entra no balanço, mas deve ser **controlado** e informado à DIPA\n- No inventário, relacione como bem de terceiro, com a origem\n- Ao fim do prazo, devolva formalmente e registre a devolução||Comodato informal (\"deixaram aqui\") é uma das maiores fontes de problema. Formalize antes de usar."
  ],
  fonte: "Manual de Procedimentos Patrimoniais (definições); Guia Levantamento no SIPAC (bens de terceiros); FAQ do Inventário",
  relacionadas: ["emprestimo-unidade", "bens-paqtcpb"]
},
{
  id: "uso-terceirizados",
  categoria: "Responsabilidade",
  titulo: "Bolsistas, estagiários, terceirizados e alunos",
  exemplos: ["terceirizado pode ficar responsável por bem", "estagiário quebrou o equipamento", "bolsista pode levar notebook para casa", "aluno danificou um bem", "terceirizado pode assinar termo de responsabilidade", "dano causado por empresa terceirizada", "visitante quebrou equipamento em evento"],
  palavras: ["terceirizado", "terceirizados", "estagiario", "estagiarios", "bolsista", "bolsistas", "aluno", "alunos", "discente", "visitante", "externo", "empresa", "prestador"],
  respostas: [
    "Eles podem **usar** os bens no trabalho, mas **não** podem assumir a responsabilidade formal por eles:||- **Carga patrimonial e acautelamento** são só para **servidores efetivos**. Terceirizado, estagiário, bolsista e aluno não assinam Termo de Responsabilidade nem levam bens para fora\n- Quem responde pelos bens que eles usam é o **servidor detentor da carga** e a chefia\n- **Dano causado por empregado de empresa contratada:** o caso vai ao **fiscal do contrato**, para cobrar o ressarcimento conforme o contrato\n- **Dano por aluno ou visitante:** comunique por escrito a chefia e a DIPA, como em qualquer ocorrência"
  ],
  fonte: "POP PRA/CAD/DIPA/02; POP PRA/CAD/DIPA/04; POP PRA/CAD/DIPA/08",
  relacionadas: ["acautelamento", "responsabilizacao"]
},
{
  id: "uso-pessoal",
  categoria: "Responsabilidade",
  titulo: "Uso pessoal de bem público",
  exemplos: ["posso usar o notebook da ufpb para coisas pessoais", "posso levar uma cadeira da ufpb para casa", "uso particular de equipamento público", "posso emprestar o projetor para um amigo", "achei um bem jogado posso ficar com ele", "bem abandonado no corredor", "bem patrimonial no lixo", "achei um bem com plaqueta no lixo", "encontrei um bem patrimonial abandonado", "tem um equipamento com tombo jogado no lixo", "posso usar o equipamento do laboratório na minha empresa", "posso levar o bem para casa no fim de semana sem termo", "usar bem público para fins particulares"],
  palavras: ["pessoal", "particular", "casa", "amigo", "ficar", "proprio", "minha empresa", "particulares", "privado", "consultoria"],
  respostas: [
    "Bem público é para uso **institucional**:||- Usar bens da repartição em atividades particulares é **proibido** ao servidor (Lei nº 8.112/1990, art. 117, XVI)\n- Emprestar bem público a terceiros por conta própria também não é permitido\n- Para usar fora da UFPB **a serviço**, o caminho é o **acautelamento**||**Achou um bem com plaqueta abandonado, no corredor ou no lixo?** Não leve e não descarte: comunique a DIPA informando o número de tombo e o local. Ele pode estar sendo procurado como \"não localizado\"."
  ],
  fonte: "Lei nº 8.112/1990, art. 117, XVI; POP PRA/CAD/DIPA/02",
  relacionadas: ["acautelamento", "bem-nao-localizado"]
},
{
  id: "dados-sanitizacao",
  categoria: "Saída de bens",
  titulo: "Apagar dados antes de devolver ou descartar",
  exemplos: ["preciso apagar os dados do computador antes do recolhimento", "hd com dados sigilosos vai para leilão", "como apagar dados antes de devolver o notebook", "computador com informações sensíveis", "destruir disco rígido", "lgpd computadores descartados"],
  palavras: ["dados", "apagar", "sigiloso", "sigilosos", "sensiveis", "lgpd", "formatar", "backup", "hd", "disco", "sanitizacao", "informacoes"],
  respostas: [
    "Sim, isso é obrigatório e protege você e a UFPB:||**1.** Faça o **backup** do que for institucional e precisar ser guardado.\n**2.** Peça ao suporte de TI da unidade ou à STI a **remoção segura dos dados** (não basta apagar os arquivos ou mandar para a lixeira).\n**3.** Informe no formulário de recolhimento ou de devolução que a limpeza foi feita.||Isso vale para recolhimento, devolução de acautelamento, transferência e envio para conserto. Equipamento com dado pessoal ou sigiloso que sai sem limpeza é risco de vazamento (LGPD)."
  ],
  fonte: "Projeto UFPB × TRE-PB (protocolo de sanitização); boas práticas de segurança da informação",
  relacionadas: ["recolhimento", "eletronicos"]
},
{
  id: "bem-perigoso",
  categoria: "Ocorrências",
  titulo: "Bem com risco (elétrico, químico, vazamento)",
  exemplos: ["equipamento soltando faísca", "cheiro de queimado no equipamento", "equipamento com vazamento químico", "bem com risco de explosão", "fio desencapado no equipamento", "equipamento contaminado no laboratório", "bem perigoso como descartar", "o equipamento está vazando gás", "a geladeira está dando choque", "saiu fumaça do equipamento"],
  palavras: ["risco", "faisca", "faiscas", "queimado", "vazamento", "explosao", "quimico", "contaminado", "perigoso", "choque", "fogo", "incendio", "toxico", "radioativo", "biologico", "vazando", "gas", "fumaca", "cheiro de queimado"],
  respostas: [
    "Segurança primeiro:||**1.** **Desligue e isole** o equipamento e sinalize que não deve ser usado.\n**2.** Se houver risco imediato (fogo, vazamento, contaminação), acione a **segurança do campus** e os responsáveis técnicos do local.\n**3.** **Comunique por escrito** a chefia e a DIPA, com o tombo, o problema e fotos, se for seguro.\n**4.** Não desmonte nem tente consertar por conta própria.||Se o bem não tiver conserto, peça o recolhimento e **informe o risco no formulário**. Bens equiparados a resíduos perigosos só podem ir para empresas inscritas no Cadastro Nacional de Operadores de Resíduos Perigosos (Decreto nº 12.785/2025, art. 18)."
  ],
  fonte: "Decreto nº 12.785/2025, arts. 17 e 18; POP PRA/CAD/DIPA/01",
  relacionadas: ["bem-danificado", "recolhimento"]
},
{
  id: "obrigacoes-recusa",
  categoria: "Responsabilidade",
  titulo: "Posso me recusar a assinar ou participar?",
  exemplos: ["posso me recusar a assinar o termo de responsabilidade", "a chefia pode se negar a assinar o inventário", "posso recusar participar da comissão de inventário", "servidor se recusa a apresentar o bem", "posso recusar um bem que chegou", "não quero ficar com a carga", "não quero ser responsável pelos bens", "posso recusar a carga patrimonial", "sou obrigado a assinar", "não quero ser responsável pelos bens do setor", "posso não aceitar a carga"],
  palavras: ["recusar", "recusa", "negar", "nega", "negou", "obrigado", "obrigada", "obrigatorio", "recuso", "obrigado a", "nao quero ser responsavel", "nao quero", "nao aceitar"],
  respostas: [
    "Em regra, **não dá para simplesmente se recusar**, mas há caminhos corretos:||- **Termo de Responsabilidade com erro:** você pode e deve **não assinar às cegas**. Aponte por escrito as divergências e peça a correção à DIPA\n- **Bem recebido fora da especificação ou danificado:** recuse no ato da entrega ou reclame ao Almoxarifado em até **5 dias úteis**\n- **Comissão de inventário:** nenhum servidor pode se recusar **sem justificativa** a participar da comissão da sua unidade\n- **Apresentar bens no inventário:** é dever de quem tem a guarda. A omissão pode gerar apuração de responsabilidade, e o Ofício Circular nº 33/2026 prevê isso para a unidade que não fizer o levantamento"
  ],
  fonte: "Manual de Procedimentos Patrimoniais; POP PRA/CAD/DIPA/04; Ofício Circular nº 33/2026-PRA",
  relacionadas: ["carga-patrimonial", "inventario-2026"]
},
{
  id: "comissoes",
  categoria: "Inventário",
  titulo: "Comissões: inventário x avaliação",
  exemplos: ["qual a diferença entre comissão de inventário e comissão de avaliação", "quem participa da comissão de inventário", "como montar a comissão de avaliação de bens", "quantos membros tem a comissão", "quem pode ser da comissão de desfazimento", "responsável pela carga pode ser da comissão de inventário"],
  palavras: ["comissao", "comissoes", "membros", "integrantes", "portaria", "composicao"],
  respostas: [
    "São comissões diferentes:||**Comissão (ou subcomissão) local de inventário**\n- Ajuda o APL na conferência física, quando a unidade é grande ou espalhada\n- É designada por portaria do dirigente da unidade\n- Por segregação de funções, quem tem a **guarda ou gestão dos bens** não deve compor a comissão que os inventaria||**Comissão de classificação e avaliação (desfazimento)**\n- Classifica os bens (ocioso, recuperável, antieconômico, irrecuperável) e emite o laudo\n- Pelo Decreto nº 12.785/2025, tem **no mínimo 3 membros**, servidores efetivos (ou profissionais contratados supervisionados), e pode ser permanente ou especial"
  ],
  fonte: "Decreto nº 12.785/2025, art. 19; Manual de Procedimentos Patrimoniais; Ofício Circular nº 33/2026-PRA",
  relacionadas: ["inventario", "recolhimento"]
},
{
  id: "mobiliario-instalado",
  categoria: "Conceitos",
  titulo: "Bens instalados ou embutidos no prédio",
  exemplos: ["ar condicionado é bem móvel", "armário embutido tem tombo", "bancada fixa é patrimônio", "a sct recolhe armários embutidos", "divisória é bem patrimonial", "elevador tem plaqueta", "mobiliário embutido", "armário embutido precisa ser tombado", "bem fixado na parede tem plaqueta"],
  palavras: ["embutido", "embutidos", "fixo", "fixa", "instalado", "instalada", "bancada", "divisoria", "divisorias", "elevador", "alvenaria", "condicionado", "embutida", "fixado", "parede"],
  respostas: [
    "Em regra:||- **Equipamentos que podem ser retirados sem danificar o prédio** (ar-condicionado split, armários soltos, bancadas móveis) são **bens móveis permanentes**: têm tombo e entram no inventário\n- **Itens incorporados à edificação** (bancada de alvenaria, armário planejado fixo na parede, elevador, instalações) fazem parte do **imóvel**. São controlados pelo registro do imóvel e pela SINFRA, e não pela plaqueta||Antes de **remover** algo instalado, consulte a SINFRA (pela estrutura) e a DIPA (pelo registro patrimonial). Casos limítrofes são decididos caso a caso."
  ],
  fonte: "Conceito de bem móvel (Manual de Procedimentos Patrimoniais) e Manual de Registro de Bem Imóvel (Manual nº 01/2025-PRA-DP)",
  relacionadas: ["imoveis", "recolhimento"]
},
{
  id: "doacao-ano-eleitoral",
  categoria: "Saída de bens",
  titulo: "Doação de bens em ano eleitoral",
  exemplos: ["a ufpb pode doar bens em ano eleitoral", "doação de bens inservíveis em 2026", "eleição impede doação de bens", "pode doar para ong em ano de eleição", "doação para prefeitura em período eleitoral"],
  palavras: ["eleitoral", "eleicao", "eleicoes", "eleitorais"],
  respostas: [
    "Em ano eleitoral há restrições, segundo a Lei nº 9.504/1997 e a Nota Jurídica nº 12/2025 da AGU:||- **Doação a particulares** (OSC, OSCIP, associações e cooperativas) fica, em regra, **vedada durante todo o ano eleitoral**. As exceções são calamidade, emergência ou programa social autorizado em lei e já em execução orçamentária no ano anterior\n- **Doação a estados e municípios** é vedada nos **3 meses que antecedem a eleição**, salvo exceções legais\n- **Transferência e cessão entre órgãos federais** não são atingidas por essas vedações||Em qualquer caso, evite solenidades e publicidade na entrega. Confirme cada caso com a DIPA e a Procuradoria."
  ],
  fonte: "Lei nº 9.504/1997, art. 73, VI, \"a\", e § 10; Nota Jurídica nº 00012/2025/CNDE/CGU/AGU",
  relacionadas: ["doacao-pela-ufpb", "desfazimento"]
},
{
  id: "bens-outros-orgaos",
  categoria: "Entrada de bens",
  titulo: "Conseguir bens de outros órgãos (Doações.gov.br)",
  exemplos: ["como conseguir bens de outro órgão público", "doacoes.gov.br para receber bens", "outro órgão federal está oferecendo computadores", "como pedir bens ociosos de outro órgão", "reuse.gov", "transferência de bens de outro órgão para a ufpb", "doações gov br", "como usar o doacoes.gov.br", "receber bens da receita federal", "a universidade pode pegar bens do doações.gov", "como pedir bens no portal doações.gov.br"],
  palavras: ["doacoes", "reuse", "orgao", "orgaos", "federal", "oferecendo", "disponiveis", "anuncio", "doacoes gov", "doacoesgov", "gov br", "receita federal"],
  respostas: [
    "Pelo Decreto nº 12.785/2025, os bens ociosos e inservíveis dos órgãos federais são divulgados no **Doações.gov.br**, para que outros órgãos os reaproveitem antes de comprar novos:||**1.** Encontrou um anúncio de interesse? Fale com a **DIPA**, que tem o acesso institucional e registra a manifestação de interesse da UFPB.\n**2.** Se a UFPB for escolhida, a transferência ou cessão é formalizada entre os órgãos.\n**3.** Os bens chegam e são incorporados pela DIPA, com Termo de Responsabilidade para a sua unidade.||⚠️ Os custos de transporte, em regra, ficam com **quem recebe** (art. 21)."
  ],
  fonte: "Decreto nº 12.785/2025, arts. 6º, 7º, 20 e 21; Manual de Gestão e Desfazimento de Bens Móveis (PGFN, 2026)",
  relacionadas: ["bens-ociosos", "doacao-recebida"]
},
{
  id: "auditoria",
  categoria: "Inventário",
  titulo: "Auditoria, CGU e TCU",
  exemplos: ["a cgu pode fiscalizar o patrimônio", "auditoria interna pode pedir inventário", "o tcu fiscaliza os bens", "o que a auditoria verifica no patrimônio", "bem sob investigação da auditoria", "como me preparar para uma auditoria patrimonial"],
  palavras: ["auditoria", "cgu", "tcu", "fiscalizacao", "fiscalizar", "controle", "auditor", "auditores", "tribunal de contas", "controladoria"],
  respostas: [
    "Sim, os órgãos de controle (Auditoria Interna, CGU e TCU) podem verificar o patrimônio **a qualquer tempo**, inclusive por amostragem. Para estar tranquilo:||- Termos de Responsabilidade **atualizados e assinados**\n- Movimentações e acautelamentos **registrados no SIPAC**\n- Ocorrências (furto, dano, extravio) **comunicadas por escrito**\n- Inventário anual feito e pendências do relatório atendidas\n- Bens de terceiros e de projetos **identificados**||Bem sob investigação **não deve ser movimentado nem descartado** até orientação. O inventário bem-feito é a sua melhor defesa."
  ],
  fonte: "FAQ do Inventário (2026); Manual de Procedimentos Patrimoniais",
  relacionadas: ["inventario", "carga-patrimonial"]
},
{
  id: "consultar-carga",
  categoria: "Responsabilidade",
  titulo: "Consultar os bens da minha unidade",
  exemplos: ["como vejo os bens da minha unidade no sipac", "como saber quais bens estão no meu nome", "relatório de bens da unidade", "como consultar um número de tombo", "onde vejo minha carga patrimonial", "como imprimir a lista de bens do setor", "quero saber quais bens estão na minha carga", "como ver minha carga no sipac", "quais bens estão sob minha responsabilidade", "como sei os bens em meu nome"],
  palavras: ["consultar", "consulta", "ver", "vejo", "lista", "listagem", "relatorio", "imprimir", "nome", "minha carga", "quais bens", "ver os bens", "meus bens", "conferir meus bens", "bens em meu nome"],
  respostas: [
    "No SIPAC:||- **Bens da unidade:** SIPAC › Portal Administrativo › Patrimônio › **Inventário da Unidade**. Dá para filtrar e ordenar por localidade e gerar em PDF ou planilha\n- **Um bem específico:** pesquise pelo número de tombo na consulta de bens do módulo de Patrimônio\n- **Seus termos:** confira os Termos de Responsabilidade e de Acautelamento emitidos para você||Achou divergência (bem que não está com você, sala errada)? Comunique a DIPA com os números de tombo."
  ],
  fonte: "Guia Levantamento Patrimonial no SIPAC (DIPA, out/2026), seção 6.1",
  relacionadas: ["carga-patrimonial", "divergencia-sipac"]
},
{
  id: "laudo-vistoria",
  categoria: "Saída de bens",
  titulo: "Laudo técnico e vistoria",
  exemplos: ["quem faz o laudo técnico do bem", "precisa de laudo para recolhimento", "a dipa faz vistoria antes do recolhimento", "como provar que o equipamento não tem conserto", "laudo de avaliação de bens", "vistoria de equipamento de informática"],
  palavras: ["laudo", "laudos", "vistoria", "parecer", "avaliacao", "diagnostico", "orcamento"],
  respostas: [
    "Depende do momento:||- **Para o recolhimento:** quem classifica os bens (ocioso, recuperável, antieconômico, irrecuperável) é a própria unidade, pelo **gestor de patrimônio local**. Para mostrar que não há conserto, ajudam um **orçamento de reparo** (acima de 50% do valor de mercado) ou um parecer técnico\n- **Para o desfazimento:** a **comissão de avaliação** emite o laudo, com descrição, tombo, classificação, valor de aquisição e valor residual\n- **No recebimento de compra:** a conferência técnica gera um **laudo técnico de recebimento**\n- **Informática:** computadores podem ser avaliados pela Recuperatec quanto à viabilidade de recuperação"
  ],
  fonte: "POP PRA/CAD/DIPA/01; POP PRA/CAD/DIPA/04; Manual de Procedimentos Patrimoniais; Decreto nº 12.785/2025",
  relacionadas: ["recolhimento", "classificacao-inserviveis"]
},
{
  id: "leilao-cidadao",
  categoria: "Saída de bens",
  titulo: "Como participar de leilão da UFPB",
  exemplos: ["como comprar bens no leilão da ufpb", "quando tem leilão na ufpb", "posso visitar os lotes do leilão", "cidadão pode comprar bens da universidade", "onde vejo o edital do leilão", "a ufpb vende bens usados", "como comprar bens usados da universidade"],
  palavras: ["leilao", "leiloes", "comprar", "lote", "lotes", "edital", "arrematar", "arrematante", "leiloeiro", "vende", "vender", "venda", "usados", "usado"],
  respostas: [
    "O leilão da UFPB é feito por **leiloeiro oficial**, com **edital público**:||- O edital é publicado no site oficial da UFPB e no da leiloeira, com a descrição dos lotes, o valor mínimo, as condições de pagamento e a data\n- A **visita aos lotes** é feita **com agendamento** junto à DIPA e acompanhada por um servidor\n- O pagamento é feito **ao leiloeiro**\n- A **retirada** é por conta de quem arrematou, no prazo do edital, e é acompanhada pela DIPA||Os bens são vendidos no estado em que se encontram. Leia o edital com atenção."
  ],
  fonte: "Manual de Procedimentos Patrimoniais (Desfazimento por leilão); Lei nº 14.133/2021, art. 31",
  relacionadas: ["desfazimento"]
},
{
  id: "depreciacao",
  categoria: "Contábil e normas",
  titulo: "Depreciação e reavaliação",
  exemplos: ["o que é depreciação", "o que é reavaliação de ativos", "como funciona a reavaliação", "vida útil do bem", "valor residual", "qual norma trata de reavaliação", "o bem perde valor com o tempo", "por que o valor do bem diminuiu no sistema", "bem desvalorizado"],
  palavras: ["depreciacao", "reavaliacao", "vida", "util", "residual", "valor", "ativos", "perde valor", "desvaloriza", "desvalorizacao", "valor contabil", "vida util", "quanto vale", "valor atual", "valor hoje", "vale hoje", "valor de mercado", "valor+caiu", "valor+diminuiu", "valor+sipac", "valor+menor"],
  respostas: [
    "**Depreciação** é a redução sistemática do valor do bem ao longo da vida útil, pelo desgaste, pelo tempo e pela obsolescência. Ela importa no inventário porque o valor contábil dos bens depende desse cálculo.||**Reavaliação** é a adoção do valor de mercado (ou de consenso) para o bem. Na UFPB, o tema é tratado na **Nota/Norma nº 1/2023-PRA-DP**, com referência à **NBC TSP 07**. A reavaliação é feita por comissão de no mínimo 3 servidores ou por profissional habilitado."
  ],
  fonte: "FAQ do Inventário (2026); Norma nº 1/2023-PRA-DP; Manual de Procedimentos Patrimoniais",
  relacionadas: ["normas"]
},
{
  id: "normas",
  categoria: "Contábil e normas",
  titulo: "Normas e base legal",
  exemplos: ["qual a legislação do patrimônio", "quais normas da dipa", "qual a base legal do inventário", "existe instrução normativa sobre garantia", "qual decreto trata de desfazimento", "o decreto 9373 ainda vale"],
  palavras: ["norma", "normas", "lei", "decreto", "legislacao", "instrucao", "portaria", "base", "legal", "leis", "regula", "regulamenta", "instrucao normativa"],
  respostas: [
    "As principais referências:||**Normas internas da UFPB**\n- Instrução nº 1/2024-PRA-SCP: acionamento de garantia\n- Instrução nº 1/2024-PRA-DP: bens particulares\n- Instrução nº 1/2023-PRA-DP: Política de Preservação do Patrimônio\n- Portaria nº 68/2023-PRA: bens de projetos de pesquisa\n- Norma nº 1/2023-PRA-DP: avaliação de ativos\n\n**Federais**\n- Lei nº 4.320/1964 (registro dos bens)\n- **Decreto nº 12.785/2025**: circularidade e desfazimento de bens móveis. Ele **revogou o Decreto nº 9.373/2018**\n- Lei nº 14.133/2021 (alienações e leilão)\n- Lei nº 12.305/2010 (resíduos sólidos)\n- NBC TSP (normas contábeis do setor público)||Quer que eu explique alguma delas?"
  ],
  fonte: "Normativos da PRA/UFPB; legislação federal",
  relacionadas: ["classificacao-inserviveis", "garantia", "bens-projeto"]
},
{
  id: "preservacao",
  categoria: "Contábil e normas",
  titulo: "Política de Preservação do Patrimônio",
  exemplos: ["como preservar o patrimônio público", "o que é a política de preservação do patrimônio", "quais cuidados com os bens", "quem deve cuidar do patrimônio"],
  palavras: ["preservar", "preservacao", "cuidados", "conservacao", "politica"],
  respostas: [
    "A **Política de Preservação do Patrimônio Público da UFPB** (Instrução nº 1/2023-PRA-DP) parte de uma ideia simples: **cuidar do patrimônio é tarefa de todos**, sejam servidores, estudantes ou prestadores de serviço.||Entre os princípios dela:\n- **Manutenção:** consertar em vez de trocar, sempre que possível\n- **Reparação:** todo dano deve ser reparado quando possível\n- **Reaproveitamento:** remanejar bens sem uso para quem precisa, antes de comprar\n- **Sustentabilidade, transparência e controle social**"
  ],
  fonte: "Instrução nº 1/2023-PRA-DP, de 17/08/2023",
  relacionadas: ["bens-ociosos", "bem-danificado"]
},
{
  id: "documentos-processo",
  categoria: "Atendimento",
  titulo: "Assuntos SIPAC e para onde enviar",
  exemplos: ["qual o assunto do processo no sipac", "para onde envio o processo", "qual o código da dipa no sipac", "como abrir processo patrimonial", "quais documentos anexar ao processo"],
  palavras: ["assunto", "codigo", "abrir", "enviar", "anexar", "documentos"],
  respostas: [
    "Guia rápido de processos no SIPAC:||- **Transferência entre unidades:** Solicitação, assunto **032.01**, para a DIPA (11.01.08.02.07)\n- **Acautelamento:** Solicitação, assunto **032.01**, para a DIPA (11.01.08.02.07)\n- **Recolhimento de inservíveis:** Solicitação, assunto **032.3**, para a **SCT (11.00.67)**\n- **Furto, roubo, extravio ou dano:** Comunicação, assunto **033.6**, para a DIPA (11.01.08.02.07)\n- **Recebimento de doação:** Solicitação, assunto **062.12**\n- **Tombamento de bens de projeto:** processo do coordenador para a DIPA (11.01.08.02.07)\n- **Garantia:** ofício à DIPA com tombo e defeito\n- **Conserto fora da UFPB:** Declaração de Remessa para a DIPA (11.01.08.02.07)\n- **Bens da PaqTcPB:** um processo por instrumento, com o Termo de Doação, para a DIPA\n- **Perfil de APL no SIPAC:** processo eletrônico para a DIPA, com a portaria de designação\n\nOs modelos de formulário estão na [página da DIPA](https://www.pra.ufpb.br/divisao-de-patrimonio-dipa/).||Me diz qual é o seu caso que eu detalho os documentos. 🙂"
  ],
  fonte: "POPs PRA/CAD/DIPA 01, 02, 03, 08, 13 e 14 (2026)",
  relacionadas: ["transferencia", "acautelamento", "recolhimento"]
},
{
  id: "bem-no-lixo",
  categoria: "Ocorrências",
  titulo: "Encontrei um bem da UFPB descartado",
  exemplos: ["encontrei um bem da universidade no lixo", "achei um equipamento com plaqueta jogado no lixo", "jogaram um computador tombado no lixo", "bem com plaqueta abandonado no corredor", "acharam móveis da ufpb na calçada", "descartaram um bem sem dar baixa", "posso jogar fora um bem quebrado", "posso descartar um equipamento velho", "bem patrimoniado na caçamba"],
  palavras: ["lixo", "descartado", "descartar", "abandonado", "jogaram", "cacamba", "jogar fora", "jogado", "jogada", "baldio", "abandonada", "calcada", "lixo+achei", "lixo+encontrei", "lixo+bem", "lixo+plaqueta"],
  respostas: [
    "Bem tombado **não pode ir para o lixo**, nem quebrado. Só sai do patrimônio pela baixa, depois do recolhimento pela DIPA. Se você encontrou um bem descartado, faça assim:||1. **Não leve o bem para você** e não o deixe sumir: se puder, guarde-o em local seguro da unidade mais próxima.\n2. **Fotografe** o bem e a plaqueta e anote o **número de tombo**, o local, a data e a hora.\n3. **Comunique por e-mail** a chefia da unidade e a DIPA (**divisaodepatrimonio@pra.ufpb.br**) com essas informações.\n\nA DIPA identifica no SIPAC a unidade responsável e orienta o recolhimento correto.||Se o bem é **seu** e não serve mais, o caminho certo é pedir o **recolhimento** à DIPA. Descartar por conta própria um bem que está na sua carga pode gerar responsabilização."
  ],
  fonte: "Política de Preservação do Patrimônio Público da UFPB; POP PRA/CAD/DIPA/04; Decreto nº 12.785/2025",
  relacionadas: ["recolhimento", "responsabilizacao"]
},
{
  id: "bem-de-outra-unidade",
  categoria: "Ocorrências",
  titulo: "Bem de outra unidade na minha sala",
  exemplos: ["tem um computador aqui que não é da minha carga", "esse bem não é da nossa unidade", "segundo o sipac esse bem é de outra unidade", "tem aqui uma cadeira que é de outro departamento", "um equipamento que não é nosso ficou aqui", "encontrei aqui um bem que não é nosso"],
  palavras: ["nao e nosso", "nao e da minha carga", "nao e da nossa carga", "pertence a outra", "nao e meu", "ficou aqui", "aqui+outro", "carga+nao", "nao e nossa", "sala+setor", "tem+outra unidade", "tem+outro setor"],
  respostas: [
    "Isso é uma **divergência a verificar**, não uma irregularidade: pode ser um empréstimo, uma mudança que não foi registrada ou um erro de cadastro. Faça assim:||1. Anote o **número de tombo**, a descrição e a sala onde o bem está.\n2. Consulte o tombo no SIPAC para ver **de qual unidade** ele é. Se você não tem acesso, o gestor de patrimônio local consulta.\n3. Fale com a unidade dona e combinem o destino:\n- **O bem vai ficar com vocês:** façam a **transferência** pelo fluxo normal\n- **O bem vai voltar:** devolvam e registrem a localização correta\n4. Se ninguém reconhecer o bem, ou se o tombo não aparecer no SIPAC, **comunique a DIPA** com o número e uma foto.||⚠️ Não retire a plaqueta e não leve o bem embora por conta própria antes de combinar."
  ],
  fonte: "Manual de Procedimentos Patrimoniais; FAQ do Inventário (2026)",
  proximo: "consultar o tombo no SIPAC e falar com a unidade dona do bem",
  relacionadas: ["transferencia", "divergencia-sipac", "levantamento-situacoes"]
},
{
  id: "tombamento-duplicado",
  categoria: "Inventário",
  titulo: "Tombamento em duplicidade",
  exemplos: ["o mesmo bem tem dois tombamentos", "dois bens com o mesmo número de tombo", "o bem está cadastrado em duplicidade", "o mesmo número de patrimônio aparece em dois bens", "tombamento duplicado", "o bem foi tombado duas vezes"],
  palavras: ["duplicidade", "duplicado", "duplicada", "duas vezes", "dois tombamentos", "mesmo numero", "dois numeros", "repetido", "dois+tombo", "dois+registro"],
  respostas: [
    "Duplicidade precisa de **análise com documento**: o AGP não pode dizer qual registro está certo, e ninguém deve juntar ou apagar registros por conta própria. Faça assim:||1. **Não retire nenhuma plaqueta** e não dê baixa em nenhum dos registros.\n2. Anote **os dois números**, fotografe as plaquetas e o número de série do bem.\n3. Consulte os dois números no SIPAC e anote o que cada registro diz (descrição, unidade, data de tombamento).\n4. Envie essas informações à **DIPA** para análise. A correção (desfazer o tombamento duplicado) só é feita com base documental, pelo fluxo patrimonial.||Se forem **dois bens diferentes com o mesmo número**, trate cada um separadamente na comunicação, com a descrição e o número de série de cada um."
  ],
  fonte: "FAQ do Inventário (2026); Manual de Inventário, cap. 15",
  proximo: "enviar à DIPA os dois números, as fotos e o que o SIPAC mostra em cada registro",
  relacionadas: ["divergencia-sipac", "etiqueta", "tombamento"]
},
{
  id: "plaqueta-encontrada",
  categoria: "Ocorrências",
  titulo: "Achei uma plaqueta solta",
  exemplos: ["encontrei uma plaqueta solta", "achei uma etiqueta de patrimônio no chão", "achei uma placa com número de tombo o que faço", "tem uma plaqueta sem o bem", "encontrei placas de patrimônio numa gaveta", "encontrei uma etiqueta de patrimônio jogada", "achei uma plaqueta no chão da sala", "achei uma plaqueta jogada no corredor", "encontrei uma plaqueta caída no chão sem o bem"],
  palavras: ["solta", "plaqueta solta", "etiqueta solta", "jogada", "chao", "no lixo", "soltas", "solta+plaqueta"],
  respostas: [
    "**Não jogue a plaqueta fora**, porque ela é a identidade de um bem. Faça assim:||1. Anote o **número** da plaqueta e **onde ela estava**.\n2. Se você tem acesso ao SIPAC, consulte o número para descobrir **qual é o bem** e **de qual unidade**.\n3. Procure o bem por perto. Se encontrar, **guarde a plaqueta** com o pedido de reposição e comunique a DIPA.\n4. Se o bem não aparecer, **entregue a plaqueta à DIPA** ou envie o número por e-mail (**divisaodepatrimonio@pra.ufpb.br**). Plaqueta solta pode indicar um bem descartado ou desaparecido."
  ],
  fonte: "Manual de Procedimentos Patrimoniais; FAQ do Inventário (2026)",
  relacionadas: ["etiqueta", "bem-nao-localizado"]
},
{
  id: "solicitar-compra",
  categoria: "Entrada de bens",
  titulo: "Preciso de um bem novo",
  exemplos: ["como faço para comprar um bem", "preciso de um computador novo", "como pedir um equipamento novo", "a dipa compra bens", "quero comprar móveis para o setor", "como solicitar a compra de um ar condicionado", "como conseguir um notebook novo para o setor", "a dipa pode me dar um bem novo", "a dipa fornece equipamento novo", "onde consigo um equipamento novo", "preciso de um equipamento novo para o setor", "nosso setor precisa de móveis novos"],
  palavras: ["comprar", "compra", "novo", "nova", "adquirir", "aquisicao", "me dar", "fornece", "fornecer", "precisa de", "precisamos de"],
  respostas: [
    "A DIPA **não compra** bens: ela registra o que chega. Para conseguir um bem, siga esta ordem:||1. **Veja primeiro o reaproveitamento.** Pode existir um bem em bom estado sem uso em outra unidade ou na reserva técnica. É mais rápido e econômico.\n2. **Se precisar comprar**, a demanda entra no **planejamento de contratações** da sua unidade. Fale com a direção ou a administração do seu centro ou unidade para incluir o item e abrir o pedido, com justificativa e especificação.\n3. **Quando o bem chegar**, a unidade confere e a DIPA faz o **tombamento**.||Para **material de consumo** (papel, toner, material de limpeza), o caminho é o **almoxarifado**, e não a compra de bem permanente."
  ],
  fonte: "Política de Preservação do Patrimônio Público da UFPB; Lei nº 14.133/2021",
  relacionadas: ["bens-ociosos", "almoxarifado", "recebimento-compra"]
},
{
  id: "almoxarifado",
  categoria: "Atendimento",
  titulo: "Material de consumo e almoxarifado",
  exemplos: ["como pedir material de consumo", "como solicitar papel e toner", "falar com o almoxarifado", "contato do almoxarifado", "onde peço material de escritório", "a dipa entrega material de limpeza", "requisição de material", "como pedir material no sipac", "acabou o material de limpeza onde peço", "faltou papel no setor", "como pedir material de expediente", "pedir papel, caneta e toner para o setor"],
  palavras: ["almoxarifado", "almox", "requisicao", "requisitar", "suprimento", "material de limpeza", "material de escritorio", "acabou", "faltou", "papel", "toner", "caneta", "grampo", "clipe", "cartucho", "copo", "copos", "descartavel", "descartaveis", "cafe", "acucar", "agua mineral", "guardanapo"],
  respostas: [
    "**Material de consumo** (papel, toner, caneta, material de limpeza etc.) **não é com a DIPA**: é com o **Almoxarifado Central**.||- **Contato:** __ALMOX__\n- **Como pedir:** em geral pela **requisição de material no SIPAC**, feita pelo servidor autorizado da sua unidade.||A DIPA cuida só dos **bens permanentes**, os que são tombados. Na dúvida se um item é consumo ou permanente, me diga o nome dele."
  ],
  fonte: "Estrutura da PRA/UFPB",
  relacionadas: ["bem-permanente-consumo", "contato"]
},
{
  id: "trocar-movel-velho",
  categoria: "Movimentação",
  titulo: "Trocar bem velho por um novo",
  exemplos: ["quero trocar minha cadeira por uma nova", "a mesa está feia posso trocar", "a dipa troca bens", "o computador está lento quero outro", "trocar bem antigo por um novo", "pode substituir um móvel desgastado", "a cadeira está velha e quero uma nova", "quero trocar o equipamento antigo por outro"],
  palavras: ["desgastado", "substituir", "substituicao", "feio", "lento", "nova no lugar", "por uma nova", "por um novo", "trocar por um novo", "trocar por uma nova", "velho+trocar", "velha+trocar", "antigo+trocar", "velho+novo", "velha+nova", "desgastado+trocar", "feio+trocar"],
  respostas: [
    "A DIPA **não faz troca** de bem velho por novo. Um bem é usado enquanto cumpre a função, e **aparência sozinha não justifica** a substituição. Veja o seu caso:||- **Funciona, mas está feio ou desgastado:** continua em uso. Se tiver conserto simples, peça a **manutenção**.\n- **Quebrou ou não tem mais conserto:** peça o **recolhimento** à DIPA e informe que é inservível.\n- **Precisa de outro no lugar:** procure um bem **ocioso** em outra unidade ou peça a **compra** pela sua unidade.||Os dois pedidos são separados: o recolhimento do velho e a obtenção do novo."
  ],
  fonte: "Política de Preservação do Patrimônio Público da UFPB; Decreto nº 12.785/2025",
  relacionadas: ["recolhimento", "bens-ociosos", "solicitar-compra"]
},
{
  id: "mudanca-predio",
  categoria: "Movimentação",
  titulo: "Mudança de prédio ou de setor inteiro",
  exemplos: ["o setor vai mudar de prédio", "mudança do departamento para outro bloco", "vamos mudar todos os bens de lugar", "reforma do prédio e vamos tirar tudo", "como fazer a mudança de um setor inteiro", "mudança de sede da unidade", "vamos mudar todos os bens para o prédio novo", "mudar o setor inteiro de lugar", "o departamento vai para outro bloco", "vamos para a sede nova"],
  palavras: ["predio", "bloco", "sede", "mudanca", "reforma", "inteiro", "todos os bens", "setor inteiro", "outro bloco", "outro predio", "sede nova"],
  respostas: [
    "Mudança grande é o momento em que mais bens se perdem. Por isso, faça assim:||**Antes**\n1. Faça um **levantamento** dos bens de cada sala no SIPAC e confira o físico.\n2. Separe o que **não vai** para o novo local e peça o **recolhimento** dos inservíveis.\n3. Defina a **sala de destino** de cada bem.||**Durante e depois**\n4. Acompanhe o transporte. Ele é por conta da unidade, com o setor de transportes e carregadores.\n5. Registre no SIPAC a **transferência interna** de cada bem para a nova sala.\n6. Se os bens mudarem de **unidade** (não só de sala), é **transferência**, com processo para a DIPA.||Ao final, confira tudo de novo. Se algo faltar, comunique logo à chefia e à DIPA."
  ],
  fonte: "POP PRA/CAD/DIPA/03; Guia Levantamento SIPAC",
  relacionadas: ["mudanca-sala", "transferencia", "recolhimento"]
},
{
  id: "dados-patrimoniais",
  categoria: "Atendimento",
  titulo: "Relatórios e dados patrimoniais",
  exemplos: ["como conseguir um relatório dos bens", "quero a lista de bens da minha unidade", "relatório patrimonial da unidade", "como pedir dados do patrimônio", "lei de acesso à informação patrimônio", "quanto vale o patrimônio da ufpb", "relação de bens por sala", "quantos bens a universidade possui", "qual o total de bens da ufpb"],
  palavras: ["relatorio", "lista", "relacao", "dados", "lai", "quantos bens", "total de bens", "numero de bens", "quantidade de bens"],
  respostas: [
    "Depende de quem você é:||- **Servidor ou gestor da unidade:** consulte no **SIPAC** os bens da sua unidade ou da sua carga (consulta de bens por unidade, por responsável ou por localidade). Também dá para gerar a lista para conferência.\n- **Cidadão ou pedido externo:** faça o pedido pela **Lei de Acesso à Informação**, na plataforma **Fala.BR**.\n- **Relatório específico** que o SIPAC não gera: peça à DIPA por e-mail, com a finalidade e o recorte (unidade, período, tipo de bem)."
  ],
  fonte: "Lei nº 12.527/2011 (LAI); Decreto nº 7.724/2012",
  relacionadas: ["consultar-carga", "sipac", "contato"]
},
{
  id: "iptu-imovel",
  categoria: "Contábil e normas",
  titulo: "Cobrança de IPTU ou certidão de imóvel",
  exemplos: ["chegou um boleto de iptu na unidade", "a prefeitura cobrou iptu da ufpb", "cobrança de taxa do imóvel", "preciso da certidão do imóvel", "matrícula do imóvel da universidade", "escritura do terreno da ufpb"],
  palavras: ["iptu", "certidao", "matricula", "escritura", "cartorio", "terreno"],
  respostas: [
    "**Não pague** cobrança de IPTU de imóvel da UFPB. A universidade é autarquia federal e tem **imunidade tributária** sobre o seu patrimônio (Constituição, art. 150, VI, \"a\" e § 2º).||- **Cobrança de IPTU ou taxa:** envie o documento à DIPA (**divisaodepatrimonio@pra.ufpb.br**) para a análise e a resposta ao município.\n- **Certidão, matrícula ou escritura de imóvel:** peça à DIPA, que reúne a documentação dos imóveis, informando o imóvel e a finalidade."
  ],
  fonte: "Constituição Federal, art. 150, VI, a, § 2º; Manual de Registro de Imóvel (01/2025)",
  relacionadas: ["imoveis", "contato"]
},
{
  id: "outros-setores",
  categoria: "Atendimento",
  titulo: "Assuntos de outros setores",
  exemplos: ["como pedir férias", "qual o valor da diária", "meu salário atrasou", "como emitir o contracheque", "como solicitar progressão", "como trancar a matrícula", "qual o cardápio do ru", "a internet da sala caiu", "como abrir um chamado de ti", "o banheiro está entupido", "a lâmpada da sala queimou", "o elevador está quebrado", "a porta da sala está emperrada", "goteira na sala", "quem limpa a minha sala", "preciso de um carro para viajar a serviço", "pedir segurança para um evento", "marcar reunião com o reitor", "preciso de carro para uma viagem a serviço", "como pedir transporte para viagem"],
  palavras: ["ferias", "diaria", "diarias", "salario", "contracheque", "progressao", "matricula", "trancar", "ru", "restaurante universitario", "cardapio", "internet", "wifi", "internet caiu", "sem internet", "chamado de ti", "email institucional", "banheiro", "entupido", "goteira", "vazamento de agua", "elevador", "emperrada", "infiltracao", "limpeza da sala", "faxina", "carro para viajar", "transporte", "motorista", "seguranca", "vigilante", "reitor", "reuniao", "viagem a servico", "carro para viagem", "pedir transporte"],
  respostas: [
    "Esse assunto **não é da Divisão de Patrimônio**, mas te digo onde resolver: 🧭||- **Férias, salário, contracheque, progressão:** PROGEP (SIGEPE/SouGov e SIGRH)\n- **Internet, e-mail, sistemas, chamados de TI:** STI\n- **Prédio (lâmpada, banheiro, goteira, porta, elevador, elétrica):** SINFRA, por chamado de manutenção\n- **Limpeza da sala:** a direção da unidade, que aciona o contrato de limpeza\n- **Carro para viagem a serviço:** setor de transportes da PRA, pela sua unidade\n- **Matrícula e assuntos de curso:** a coordenação do seu curso\n- **Restaurante Universitário:** PRAPE\n- **Material de consumo (papel, toner):** almoxarifado\n- **Segurança e vigilância:** Superintendência de Segurança Institucional (SSI)||Se a sua dúvida envolver um **bem patrimonial** (tombado), aí sim é com a DIPA, e eu posso te ajudar. 🙂"
  ],
  fonte: "Estrutura administrativa da UFPB",
  relacionadas: ["almoxarifado", "contato"]
},
{
  id: "classificar-bem",
  categoria: "Saída de bens",
  titulo: "Classificar um bem (ocioso, recuperável, antieconômico, irrecuperável)",
  exemplos: ["como classifico este bem", "esse bem é ocioso ou irrecuperável", "meu bem é recuperável ou irrecuperável", "me ajuda a classificar um bem", "qual a classificação do meu equipamento para recolhimento", "não sei se o bem é antieconômico", "classificar bem para o formulário de recolhimento"],
  palavras: ["classifico", "classificar+bem", "classificar+equipamento", "meu bem e", "qual a classificacao"],
  assistente: "classificar",
  respostas: ["Vamos classificar o bem."],
  fonte: "Decreto nº 12.785/2025, art. 3º",
  relacionadas: ["recolhimento", "classificacao-inserviveis"]
}
];


/* =====================================================================
   MODELOS DE DOCUMENTOS (assistente de formulários)
   O robô pergunta cada campo e monta o texto pronto para copiar e colar
   no SIPAC ("Escrever documento") ou no e-mail.
   Em "texto", cada {chave} é trocada pela resposta do usuário.
   "lista: true" formata a resposta como lista (itens separados por ";").
   ===================================================================== */
window.MODELOS = {
  acautelamento: {
    titulo: "Formulário de Solicitação de Acautelamento",
    destino: "Processo no SIPAC · Tipo: Solicitação · Assunto: 032.01 · Destino: Divisão de Patrimônio (11.01.08.02.07) · Assinatura: chefia da unidade",
    campos: [
      { chave: "unidade", pergunta: "Qual é a **unidade** que está pedindo o acautelamento?", exemplo: "Departamento de Ciências Contábeis/CCSA" },
      { chave: "servidor", pergunta: "Qual o **nome completo** do servidor que vai ficar com o bem?", exemplo: "Maria da Silva" },
      { chave: "siape", pergunta: "E a **matrícula SIAPE** dele(a)?", exemplo: "1234567" },
      { chave: "funcao", pergunta: "Qual a **função ou cargo** e a **lotação** do servidor?", exemplo: "Professora / DCC-CCSA" },
      { chave: "bens", pergunta: "Agora os **bens**: descrição e número de tombo. Se forem vários, separe por **ponto e vírgula**.", exemplo: "Notebook Dell Latitude – tombo 65120280; Projetor Epson – tombo 65120281", lista: true },
      { chave: "periodo", pergunta: "Qual o **período** do acautelamento? (máximo de 2 anos)", exemplo: "01/12/2026 a 30/11/2027" },
      { chave: "entrega", pergunta: "Qual a **data da entrega física** do(s) bem(ns) ao servidor?", exemplo: "01/12/2026" },
      { chave: "finalidade", pergunta: "Por fim, a **finalidade** (para que o bem será usado fora da UFPB)?", exemplo: "Trabalho remoto e apresentações em eventos acadêmicos" }
    ],
    texto: "À Divisão de Patrimônio (11.01.08.02.07),\n\nSOLICITAÇÃO DE ACAUTELAMENTO DE BENS MÓVEIS PERMANENTES\n\nUnidade solicitante: {unidade}\n\nServidor(a) responsável pela cautela:\nNome: {servidor}\nMatrícula SIAPE: {siape}\nFunção/Lotação: {funcao}\n\nBens a serem acautelados:\n{bens}\n\nPeríodo do acautelamento: {periodo}\nData da entrega física: {entrega}\nFinalidade: {finalidade}\n\nAutorizo a Divisão de Patrimônio a proceder ao acautelamento no SIPAC, ciente de que a cautela somente produzirá efeitos após o recebimento/assinatura do Termo pelo(a) servidor(a).\n\nAtenciosamente,\n\n______________________________\nChefia da unidade"
  },
  transferencia: {
    titulo: "Formulário de Solicitação de Transferência entre Unidades",
    destino: "Processo no SIPAC · Tipo: Solicitação · Assunto: 032.01 · Destino: Divisão de Patrimônio (11.01.08.02.07) · Assinatura: responsável pela unidade dona do bem",
    campos: [
      { chave: "origem", pergunta: "Qual é a **unidade de origem** (onde o bem está hoje)?", exemplo: "Coordenação de Administração/PRA" },
      { chave: "destino", pergunta: "E a **unidade de destino**?", exemplo: "Departamento de Administração/CCSA" },
      { chave: "bens", pergunta: "Liste os **bens**: descrição, tombo e localização física. Separe por **ponto e vírgula**.", exemplo: "Mesa de escritório – 65120280 – Sala 12; Cadeira giratória – 65120281 – Sala 12", lista: true },
      { chave: "motivo", pergunta: "Qual o **motivo** da transferência? (pode ser curto)", exemplo: "Reaproveitamento de bens ociosos" }
    ],
    texto: "À Divisão de Patrimônio (11.01.08.02.07),\n\nSOLICITAÇÃO DE TRANSFERÊNCIA DE BENS MÓVEIS PERMANENTES ENTRE UNIDADES\n\nUnidade de origem: {origem}\nUnidade de destino: {destino}\n\nBens a serem transferidos (descrição – tombamento – localização física):\n{bens}\n\nMotivo: {motivo}\n\nNa qualidade de responsável pela unidade detentora dos bens, autorizo a Divisão de Patrimônio a realizar a transferência no SIPAC, com a emissão da Guia de Movimentação e do Termo de Responsabilidade.\n\nAtenciosamente,\n\n______________________________\nResponsável pela unidade de origem"
  },
  recolhimento: {
    titulo: "Formulário de Solicitação de Recolhimento de Bens Inservíveis",
    destino: "Processo no SIPAC · Tipo: Solicitação · Assunto: 032.3 · Destino: Seção de Classificação e Tombamento – SCT (11.00.67) · Assinaturas: gestor de patrimônio local e dirigente da unidade",
    campos: [
      { chave: "unidade", pergunta: "Qual é a **unidade** que está pedindo o recolhimento?", exemplo: "Centro de Educação" },
      { chave: "bens", pergunta: "Liste os **bens** assim: descrição – estado (1-Ocioso, 2-Recuperável, 3-Antieconômico, 4-Irrecuperável) – tombo – localização. Separe por **ponto e vírgula**. Sem plaqueta? Escreva SEM TOMBAMENTO.", exemplo: "Cadeira fixa – 4 – 65120280 – Sala 3; Monitor LG 19\" – 3 – SEM TOMBAMENTO – Sala 5", lista: true },
      { chave: "contato", pergunta: "Quem vai **acompanhar o recolhimento**? Informe nome, e-mail, ramal e WhatsApp.", exemplo: "João Souza, joao@ce.ufpb.br, ramal 7000, (83) 90000-0000" }
    ],
    texto: "À Seção de Classificação e Tombamento (11.00.67),\n\nSOLICITAÇÃO DE RECOLHIMENTO DE BENS INSERVÍVEIS\n\nUnidade: {unidade}\n\nApós levantamento e classificação, declaro que os bens constantes da listagem abaixo são inservíveis à Unidade, solicitando o seu recolhimento e a baixa no inventário da Unidade.\n\nBens (descrição – estado – tombamento – localização física):\n{bens}\n\nEstado do bem: 1-Ocioso; 2-Recuperável; 3-Antieconômico; 4-Irrecuperável.\n\nPara agendar o recolhimento, entrar em contato com:\n{contato}\n\nAtenciosamente,\n\n______________________________\nGestor(a) de patrimônio local\n\n______________________________\nDirigente da unidade"
  },
  remessa: {
    titulo: "Declaração de Remessa de Bem para Conserto e/ou Reparo",
    destino: "Enviar à Divisão de Patrimônio (11.01.08.02.07) ANTES da saída do bem · Assinaturas: servidor responsável pelo bem e chefia da unidade",
    campos: [
      { chave: "bens", pergunta: "Quais **bens** vão sair? Informe descrição – tombo – marca/modelo – defeito. Separe por **ponto e vírgula**.", exemplo: "Impressora laser – 65120280 – HP LaserJet M404 – não liga", lista: true },
      { chave: "finalidade", pergunta: "Qual a **finalidade**: avaliação técnica ou conserto já orçado?", exemplo: "Avaliação técnica para possível conserto" },
      { chave: "assistencia", pergunta: "Qual a **assistência técnica de destino**? Nome, CNPJ, endereço e telefone/e-mail.", exemplo: "TecInfo Ltda, CNPJ 00.000.000/0001-00, Rua X, 100, João Pessoa, (83) 3000-0000" },
      { chave: "transporte", pergunta: "Quem vai **transportar**? Nome, SIAPE e lotação.", exemplo: "Carlos Lima, SIAPE 1234567, Secretaria do CCSA" },
      { chave: "datas", pergunta: "Quais as **datas previstas** de saída e de retorno?", exemplo: "Saída 20/11/2026 · Retorno 05/12/2026" }
    ],
    texto: "À Divisão de Patrimônio (11.01.08.02.07),\n\nDECLARAÇÃO DE REMESSA DE BEM PARA CONSERTO E/OU REPARO\n\nDeclaro, para fins de controle patrimonial, que o(s) bem(ns) abaixo identificado(s), sob a carga patrimonial desta unidade, será(ão) remetido(s) para fora da Universidade Federal da Paraíba para avaliação técnica e possível conserto e/ou reparo.\n\n1. Bens (descrição – tombamento – marca/modelo – defeito):\n{bens}\n\n2. Finalidade da saída: {finalidade}\n\n3. Local de destino: {assistencia}\n\n4. Responsável pelo transporte: {transporte}\n\n5. Datas previstas: {datas}\n\n6. Justificativa: necessidade de recuperação do(s) bem(ns) para a continuidade das atividades institucionais da unidade.\n\nDeclaro estar ciente de que o(s) bem(ns) permanece(m) sob a responsabilidade desta unidade durante todo o período em que estiver(em) fora da Instituição, comprometendo-me a comunicar à Divisão de Patrimônio o seu retorno ou a eventual impossibilidade de conserto.\n\nJoão Pessoa, ____ de ________________ de ______.\n\n______________________________\nServidor(a)/Docente responsável pelo bem (Nome/SIAPE)\n\n______________________________\nChefia da unidade (Nome/SIAPE)"
  },
  ocorrencia: {
    titulo: "Ofício de comunicação de ocorrência (extravio, furto, roubo ou dano)",
    destino: "Processo no SIPAC · Tipo: COMUNICAÇÃO · Assunto: 033.6 · Destino: Divisão de Patrimônio (11.01.08.02.07) · Anexe: B.O. ou parecer da SSI e a manifestação do servidor envolvido, se houver",
    campos: [
      { chave: "unidade", pergunta: "De qual **unidade** é o bem?", exemplo: "Laboratório de Química/CCEN" },
      { chave: "tipo", pergunta: "O que aconteceu: **extravio**, **furto**, **roubo**, **dano** ou **sinistro**?", exemplo: "Furto" },
      { chave: "bens", pergunta: "Quais os **bens** envolvidos? Descrição e tombo, separados por **ponto e vírgula**.", exemplo: "Notebook Lenovo – 65120280", lista: true },
      { chave: "quando", pergunta: "**Quando e onde** aconteceu (ou quando foi percebido)?", exemplo: "Entre 10 e 11/11/2026, na sala 204 do bloco B" },
      { chave: "relato", pergunta: "Faça um **breve relato** do que aconteceu.", exemplo: "A sala foi encontrada com a porta arrombada e o notebook não estava mais no armário." },
      { chave: "providencias", pergunta: "Que **providências** já foram tomadas? (ex.: comunicação à SSI, boletim de ocorrência nº…)", exemplo: "Comunicação à SSI em 11/11/2026; B.O. nº 123/2026" }
    ],
    texto: "À Divisão de Patrimônio (11.01.08.02.07),\n\nOFÍCIO – COMUNICAÇÃO DE OCORRÊNCIA COM BEM PATRIMONIAL\n\nUnidade: {unidade}\nNatureza da ocorrência: {tipo}\n\nBens envolvidos (descrição – tombamento):\n{bens}\n\nData e local: {quando}\n\nRelato dos fatos: {relato}\n\nProvidências adotadas: {providencias}\n\nDiante do exposto, comunicamos a ocorrência e solicitamos a adoção das providências cabíveis, inclusive a baixa patrimonial do(s) bem(ns), nos termos do Procedimento Operacional PRA/CAD/DIPA/08.\n\nAtenciosamente,\n\n______________________________\nResponsável pela unidade"
  },
  garantia: {
    titulo: "Ofício de solicitação de documentos para acionar a garantia",
    destino: "Enviar à Divisão de Patrimônio por ofício (SIPAC) ou para divisaodepatrimonio@pra.ufpb.br",
    campos: [
      { chave: "unidade", pergunta: "De qual **unidade** é o bem?", exemplo: "Biblioteca Central" },
      { chave: "bens", pergunta: "Qual o **bem**? Descrição e tombo (vários: separe por **ponto e vírgula**).", exemplo: "Computador Positivo Master D – 65120280", lista: true },
      { chave: "defeito", pergunta: "Qual o **defeito** apresentado?", exemplo: "Não liga e apresenta cheiro de queimado" },
      { chave: "contato", pergunta: "Qual o **contato** para retorno? (nome, e-mail e ramal)", exemplo: "Ana Costa, ana@bc.ufpb.br, ramal 7100" }
    ],
    texto: "À Divisão de Patrimônio (11.01.08.02.07),\n\nAssunto: Verificação de garantia e envio de Nota Fiscal e Nota de Empenho\n\nUnidade: {unidade}\n\nComunicamos que o(s) bem(ns) abaixo apresentou(aram) defeito/falha de funcionamento:\n{bens}\n\nDefeito apresentado: {defeito}\n\nSolicitamos a verificação do prazo de garantia e, estando vigente, o envio da Nota Fiscal e da Nota de Empenho, para que esta unidade possa acionar a assistência técnica do fornecedor/fabricante, nos termos do Procedimento Operacional PRA/CAD/DIPA/14.\n\nContato: {contato}\n\nAtenciosamente,\n\n______________________________\nResponsável pela unidade"
  },
  nadaconsta: {
    titulo: "E-mail de solicitação de Nada Consta patrimonial",
    destino: "Enviar para divisaodepatrimonio@pra.ufpb.br",
    campos: [
      { chave: "nome", pergunta: "Qual o seu **nome completo**?", exemplo: "José Pereira" },
      { chave: "siape", pergunta: "Sua **matrícula SIAPE**?", exemplo: "1234567" },
      { chave: "lotacao", pergunta: "Sua **lotação** atual?", exemplo: "Departamento de Física/CCEN" },
      { chave: "motivo", pergunta: "Qual o **motivo** do pedido?", exemplo: "Aposentadoria" }
    ],
    texto: "Assunto: Solicitação de Termo de Nada Consta Patrimonial\n\nPrezados(as), bom dia.\n\nSolicito a emissão do Termo de Nada Consta Patrimonial em meu nome, conforme dados abaixo:\n\nNome: {nome}\nMatrícula SIAPE: {siape}\nLotação: {lotacao}\nMotivo: {motivo}\n\nInformo que verifiquei não possuir carga patrimonial ou acautelamento pendente no SIPAC.\n\nAtenciosamente,\n{nome}"
  },
  perfilapl: {
    titulo: "Ofício de solicitação de perfil de APL no SIPAC",
    destino: "Processo eletrônico no SIPAC para a Divisão de Patrimônio (11.01.08.02.07) · Anexe a portaria de designação do APL · Assinatura: dirigente da unidade",
    campos: [
      { chave: "unidade", pergunta: "Qual é a **unidade** (com o código SIPAC, se souber)?", exemplo: "Centro de Ciências Exatas e da Natureza – CCEN" },
      { chave: "servidor", pergunta: "**Nome completo** do servidor designado como APL?", exemplo: "Ana Paula Souza" },
      { chave: "siape", pergunta: "**SIAPE** e **login do SIPAC** do servidor?", exemplo: "SIAPE 1234567 · login anapsouza" },
      { chave: "portaria", pergunta: "Número e data da **portaria de designação**?", exemplo: "Portaria nº 12/2026-CCEN, de 05/06/2026" },
      { chave: "contato", pergunta: "**Contato** do APL (e-mail e ramal)?", exemplo: "anapaula@ccen.ufpb.br · ramal 7500" }
    ],
    texto: "À Divisão de Patrimônio (11.01.08.02.07),\n\nAssunto: Solicitação de perfil de Gestor de Patrimônio Local (APL) no SIPAC – Inventário Patrimonial\n\nEm atendimento ao Ofício Circular nº 33/2026-PRA, informamos a designação do(a) Agente Patrimonial Local desta unidade e solicitamos a concessão do perfil de Gestor de Patrimônio Local no SIPAC – Módulo Patrimônio Móvel:\n\nUnidade: {unidade}\nServidor(a): {servidor}\nIdentificação: {siape}\nAto de designação: {portaria} (anexa)\nContato: {contato}\n\nAtenciosamente,\n\n______________________________\nDirigente da unidade"
  },
  incorporacaopaq: {
    titulo: "Ofício de solicitação de incorporação de bens (PaqTcPB)",
    destino: "Processo no SIPAC para a Divisão de Patrimônio (11.01.08.02.07) · Um processo por instrumento · Anexe nota fiscal, atesto, Termo de Doação, planilha de bens, aceite de carga e cláusula de bens do instrumento",
    campos: [
      { chave: "coordenador", pergunta: "Nome e **SIAPE do coordenador** do projeto?", exemplo: "Prof. Carlos Mendes, SIAPE 1234567" },
      { chave: "instrumento", pergunta: "Qual o **instrumento** (convênio, contrato ou termo) com a PaqTcPB e o **nome do projeto**?", exemplo: "Convênio UFPB/PaqTcPB nº 15/2024 – Projeto Laboratório de Materiais" },
      { chave: "bens", pergunta: "Liste os **bens**: descrição – marca/modelo – nº de série – quantidade – valor – nota fiscal. Separe por **ponto e vírgula**.", exemplo: "Espectrofotômetro UV-VIS – Marca X Y-2000 – SN 4582 – 1 – R$ 68.450,00 – NF-e 12.345", lista: true },
      { chave: "local", pergunta: "Onde os bens vão ficar? **Unidade, prédio, sala** e o **responsável** (com SIAPE).", exemplo: "CCEN, Bloco A, sala 215 – Prof. Carlos Mendes, SIAPE 1234567" },
      { chave: "doacao", pergunta: "Número e data do **Termo de Doação** da PaqTcPB?", exemplo: "Termo de Doação nº 08/2026, de 10/10/2026" }
    ],
    texto: "À Divisão de Patrimônio (11.01.08.02.07),\n\nAssunto: Solicitação de incorporação patrimonial de bens oriundos de instrumento com a Fundação PaqTcPB\n\nCoordenador(a): {coordenador}\nInstrumento/Projeto: {instrumento}\nTermo de Doação: {doacao}\n\nSolicito a incorporação ao patrimônio da UFPB dos bens abaixo relacionados, adquiridos no âmbito do instrumento acima e doados pela Fundação PaqTcPB:\n{bens}\n\nLocalização física e responsável pela carga: {local}\n\nSeguem anexos: notas fiscais, atesto de recebimento, Termo de Doação, planilha de bens, aceite da direção da unidade e cópia da cláusula de destinação de bens do instrumento.\n\nAtenciosamente,\n\n______________________________\nCoordenador(a) do projeto"
  },
  tombamentoprojeto: {
    titulo: "Ofício de solicitação de tombamento de bens de projeto",
    curto: "ofício de tombamento",
    destino: "Processo eletrônico no SIPAC para a Divisão de Patrimônio (11.01.08.02.07) · Quem assina: coordenador(a) do projeto · Anexe: relação dos bens, nota fiscal, edital/termo de outorga ou contrato, documento do projeto/convênio, atesto de recebimento (e, se for o caso, Termo de Cessão FACEPE, Termo de Entrega CAPES/AUXPE ou documentos de importação)",
    campos: [
      { chave: "coordenador", pergunta: "Qual o **nome** e a **matrícula SIAPE** do(a) coordenador(a) do projeto?", exemplo: "Prof.ª Ana Souza, SIAPE 1234567" },
      { chave: "projeto", pergunta: "Qual o **projeto** e a **agência/fonte do recurso**, com o número do edital, termo de outorga ou contrato?", exemplo: "Projeto Monitoramento da Qualidade da Água – CNPq, Termo de Outorga nº 401234/2025-0" },
      { chave: "unidade", pergunta: "Em qual **unidade, prédio e sala** os bens vão ficar? E quem será o **responsável** pela guarda?", exemplo: "CCEN, Bloco B, Laboratório 104 – Prof.ª Ana Souza, SIAPE 1234567" },
      { chave: "bens", pergunta: "Liste os **bens**: descrição – marca/modelo – nº de série – quantidade – valor unitário – nº da nota fiscal. Separe por **ponto e vírgula**.", exemplo: "Notebook Dell Latitude 5440 – SN ABC123 – 1 – R$ 6.500,00 – NF 4521; Câmera Canon EOS R10 – SN 998877 – 1 – R$ 7.200,00 – NF 4521", lista: true },
      { chave: "aquisicao", pergunta: "A compra foi **nacional** ou **importada**? E qual a **data do recebimento** dos bens?", exemplo: "Nacional, recebidos em 10/11/2026" }
    ],
    texto: "À Divisão de Patrimônio (11.01.08.02.07),\n\nAssunto: Solicitação de tombamento de bens adquiridos com recursos de projeto\n\nCoordenador(a) do projeto: {coordenador}\nProjeto e fonte do recurso: {projeto}\n\nSolicito a incorporação ao patrimônio da UFPB e o tombamento dos bens abaixo relacionados, adquiridos com recursos do projeto acima identificado.\n\nBens (descrição – marca/modelo – nº de série – quantidade – valor unitário – nota fiscal):\n{bens}\n\nAquisição: {aquisicao}\nLocalização e responsável pela guarda: {unidade}\n\nDeclaro que os bens foram recebidos e conferidos conforme a nota fiscal e estão disponíveis para o emplaquetamento.\n\nDocumentos anexos:\n- Relação dos bens\n- Nota(s) fiscal(is)\n- Edital, termo de outorga ou contrato\n- Documento que identifica o projeto/convênio\n- Atesto ou declaração de recebimento\n- (se FACEPE) Termo de Cessão Gratuita de Uso\n- (se CAPES/AUXPE) Termo de Entrega/Recebimento de Bem\n- (se importação) documentos de importação\n\nAtenciosamente,\n\n______________________________\n{coordenador}\nCoordenador(a) do projeto"
  },
  plaqueta: {
    titulo: "Solicitação de reposição ou colocação de plaqueta",
    curto: "pedido de plaqueta",
    destino: "Enviar à Divisão de Patrimônio (divisaodepatrimonio@pra.ufpb.br ou processo no SIPAC para 11.01.08.02.07) · Guarde a plaqueta antiga, se tiver",
    campos: [
      { chave: "unidade", pergunta: "Qual é a **unidade** e a **sala** onde o bem está?", exemplo: "Departamento de Química/CCEN – Laboratório 12" },
      { chave: "bens", pergunta: "Liste os **bens**: descrição – marca/modelo – nº de série – nº de tombo (ou SEM TOMBAMENTO) – situação (caiu, apagou, errada ou nunca teve). Separe por **ponto e vírgula**.", exemplo: "Estante de aço – sem marca – sem série – 65120280 – plaqueta apagada; Balança Shimadzu AUW220 – D45678 – SEM TOMBAMENTO – nunca teve", lista: true },
      { chave: "contato", pergunta: "Quem a DIPA deve **procurar** para ver os bens? Nome, e-mail e telefone.", exemplo: "Rita Lima, rita@ccen.ufpb.br, (83) 3216-0000" }
    ],
    texto: "À Divisão de Patrimônio (11.01.08.02.07),\n\nAssunto: Solicitação de reposição/colocação de plaqueta patrimonial\n\nUnidade e local: {unidade}\n\nSolicito a reposição ou a colocação de plaqueta patrimonial nos bens abaixo, para regularizar a identificação física e o controle no SIPAC.\n\nBens (descrição – marca/modelo – nº de série – tombo – situação):\n{bens}\n\nContato para a vistoria: {contato}\n\nAtenciosamente,\n\n______________________________\nResponsável pela unidade"
  },
  oficio: {
    titulo: "Ofício à Divisão de Patrimônio",
    curto: "ofício",
    destino: "Processo eletrônico no SIPAC para a Divisão de Patrimônio (11.01.08.02.07) ou e-mail divisaodepatrimonio@pra.ufpb.br · Quem assina: a chefia da unidade",
    campos: [
      { chave: "unidade", pergunta: "Qual é a sua **unidade**?", exemplo: "Coordenação do Curso de Arquivologia/CCSA" },
      { chave: "assunto", pergunta: "Qual o **assunto** do ofício, em poucas palavras?", exemplo: "Solicitação de vistoria em bens do laboratório" },
      { chave: "pedido", pergunta: "Agora descreva **o que você está solicitando** à DIPA e o **motivo**.", exemplo: "Solicitamos vistoria em três computadores sem funcionamento para avaliação de recolhimento, pois ocupam espaço necessário ao laboratório." },
      { chave: "bens", pergunta: "Há **bens envolvidos**? Liste descrição – tombo – localização, separados por **ponto e vírgula**. Se não houver, escreva **não se aplica**.", exemplo: "Computador Dell – 65120280 – Lab. 2; Computador HP – 65120281 – Lab. 2", lista: true },
      { chave: "contato", pergunta: "Por fim, o **contato** para retorno: nome, e-mail e telefone.", exemplo: "Paulo Santos, paulo@ccsa.ufpb.br, (83) 3216-0000" }
    ],
    texto: "À Divisão de Patrimônio (11.01.08.02.07),\n\nAssunto: {assunto}\n\nUnidade: {unidade}\n\n{pedido}\n\nBens envolvidos (descrição – tombo – localização):\n{bens}\n\nContato para retorno: {contato}\n\nAtenciosamente,\n\n______________________________\nChefia da unidade"
  }
};

/* =====================================================================
   CLASSIFICADOR: material de CONSUMO (3.3.90.30.xx) x PERMANENTE (4.4.90.52.xx)
   Base: MCASP, MTO, Portaria STN 448/2002 e manuais de despesa de IFES.
   Para incluir um item: copie uma linha e ajuste. tipo "C" = consumo, "P" = permanente;
   sub = subitem da natureza de despesa; sinonimos = outros nomes; obs = exceções.
   ===================================================================== */
window.SUBITENS = {
 "C": {
  "10": "Material odontológico",
  "11": "Material químico",
  "12": "Material de coudelaria ou de uso zootécnico",
  "13": "Material de caça e pesca",
  "14": "Material educativo e esportivo",
  "15": "Material para festividades e homenagens",
  "16": "Material de expediente",
  "17": "Material de TIC (consumo)",
  "19": "Material de acondicionamento e embalagem",
  "20": "Material de cama, mesa e banho",
  "21": "Material de copa e cozinha",
  "22": "Material de limpeza e produtos de higienização",
  "23": "Uniformes, tecidos e aviamentos",
  "24": "Material para manutenção de bens imóveis",
  "25": "Material para manutenção de bens móveis",
  "26": "Material elétrico e eletrônico",
  "28": "Material de proteção e segurança",
  "29": "Material para áudio, vídeo e foto",
  "31": "Sementes, mudas de plantas e insumos",
  "35": "Material laboratorial",
  "36": "Material hospitalar",
  "39": "Material para manutenção de veículos",
  "40": "Material biológico",
  "42": "Ferramentas",
  "43": "Material para reabilitação profissional",
  "44": "Material de sinalização visual e afins",
  "46": "Material bibliográfico não imobilizável",
  "50": "Bandeiras, flâmulas e insígnias",
  "01": "Combustíveis e lubrificantes automotivos",
  "03": "Combustíveis e lubrificantes para outras finalidades",
  "04": "Gás e outros materiais engarrafados",
  "06": "Alimentos para animais",
  "07": "Gêneros de alimentação",
  "08": "Animais para pesquisa e abate",
  "09": "Material farmacológico"
 },
 "P": {
  "10": "Aparelhos e equipamentos para esportes e diversões",
  "12": "Aparelhos e utensílios domésticos",
  "18": "Coleções e materiais bibliográficos",
  "24": "Equipamentos de proteção, segurança e socorro",
  "26": "Instrumentos musicais e artísticos",
  "28": "Máquinas e equipamentos de natureza industrial",
  "30": "Máquinas e equipamentos energéticos",
  "32": "Máquinas e equipamentos gráficos",
  "33": "Equipamentos para áudio, vídeo e foto",
  "34": "Máquinas, utensílios e equipamentos diversos",
  "36": "Máquinas, instalações e utensílios de escritório",
  "37": "Equipamentos de TIC – ativos de rede",
  "38": "Máquinas, ferramentas e utensílios de oficina",
  "39": "Equipamentos e utensílios hidráulicos e elétricos",
  "40": "Máquinas e equipamentos agrícolas e rodoviários",
  "41": "Equipamentos de TIC – computadores",
  "42": "Mobiliário em geral",
  "43": "Equipamentos de TIC – servidores/storage",
  "44": "Obras de arte e peças para exposição",
  "45": "Equipamentos de TIC – impressoras",
  "46": "Semoventes e equipamentos de montaria",
  "47": "Equipamentos de TIC – telefonia",
  "48": "Veículos diversos",
  "51": "Peças não incorporáveis a imóveis",
  "52": "Veículos de tração mecânica",
  "02": "Aeronaves",
  "04": "Aparelhos de medição e orientação",
  "06": "Aparelhos e equipamentos de comunicação",
  "08": "Aparelhos médicos, odontológicos, laboratoriais e hospitalares"
 }
};

window.CLASSIFICADOR = [
  {"item":"gasolina","tipo":"C","sub":"01","sinonimos":["combustível","etanol","álcool combustível","diesel","óleo diesel"]},
  {"item":"óleo lubrificante","tipo":"C","sub":"01","sinonimos":["graxa","aditivo para radiador","fluido de freio","arla 32"]},
  {"item":"lenha","tipo":"C","sub":"03","sinonimos":["carvão","querosene"]},
  {"item":"gás de cozinha (GLP)","tipo":"C","sub":"04","sinonimos":["gás GLP","recarga de gás","gás liquefeito"],"obs":"O botijão (vasilhame) é permanente (4.4.90.52.12)."},
  {"item":"gás para laboratório","tipo":"C","sub":"04","sinonimos":["oxigênio","nitrogênio","argônio","co2","gás carbônico","acetileno","hélio"],"obs":"O cilindro de gás, se adquirido, é permanente."},
  {"item":"recarga de extintor","tipo":"C","sub":"28","sinonimos":["carga para extintor","recarga de extintores"],"obs":"O extintor em si é permanente (4.4.90.52.24)."},
  {"item":"ração","tipo":"C","sub":"06","sinonimos":["alimento para animais","farelo","sal mineral","feno","silagem","suplemento animal"]},
  {"item":"alimentos","tipo":"C","sub":"07","sinonimos":["gêneros alimentícios","café","açúcar","água mineral","biscoito","leite","arroz","feijão","carne","frutas","lanche"]},
  {"item":"animais para pesquisa","tipo":"C","sub":"08","sinonimos":["cobaia","camundongo","rato de laboratório","coelho de laboratório","animais para abate","peixes para pesquisa"],"obs":"Animais de produção, trabalho ou reprodução (gado, equinos) são permanentes: semoventes (4.4.90.52.46)."},
  {"item":"medicamentos","tipo":"C","sub":"09","sinonimos":["remédio","vacina","soro","analgésico","antibiótico humano"]},
  {"item":"material odontológico","tipo":"C","sub":"10","sinonimos":["anestésico odontológico","resina odontológica","amálgama","broca odontológica"],"obs":"Equipamentos odontológicos (cadeira odontológica, fotopolimerizador) são permanentes (4.4.90.52.08)."},
  {"item":"reagentes","tipo":"C","sub":"11","sinonimos":["reagente químico","ácido","solvente","álcool 70","álcool etílico","produto químico","meio de cultura químico","formol","acetona"]},
  {"item":"material zootécnico","tipo":"C","sub":"12","sinonimos":["cabresto","ferradura","arreio","material de apicultura"],"obs":"Selas e arreios de montaria podem ser enquadrados em 4.4.90.52.46 (equipamentos de montaria)."},
  {"item":"material de pesca","tipo":"C","sub":"13","sinonimos":["anzol","rede de pesca","linha de pesca","isca","vara de pesca"]},
  {"item":"bola","tipo":"C","sub":"14","sinonimos":["bolas","apito","raquete","rede de vôlei","rede para esportes","corda de pular","colchonete de ginástica","brinquedo educativo","jogos educativos","joelheira esportiva","tornozeleira"],"obs":"Equipamentos esportivos fixos ou de grande porte (tabela de basquete, trave, mesa de tênis de mesa) são permanentes (4.4.90.52.10)."},
  {"item":"material de festividades","tipo":"C","sub":"15","sinonimos":["decoração de evento","flores","placa comemorativa","arranjo de flores"]},
  {"item":"caneta","tipo":"C","sub":"16","sinonimos":["canetinha","caneta permanente","caneta para cd","canetas","caneta esferográfica","marca-texto","pincel atômico","pincel para quadro branco"]},
  {"item":"papel A4","tipo":"C","sub":"16","sinonimos":["papel","resma","papel ofício","papel sulfite","cartolina","papel cartão"]},
  {"item":"lápis","tipo":"C","sub":"16","sinonimos":["lapiseira","grafite","borracha","apontador de lápis"],"obs":"O apontador fixo de mesa (de manivela) é permanente (4.4.90.52.36)."},
  {"item":"grampeador","tipo":"C","sub":"16","sinonimos":["grampeador de mesa","grampos","extrator de grampos","clipes","clipe"],"obs":"Grampeadeira industrial ou de grande porte é permanente (4.4.90.52.32)."},
  {"item":"perfurador de papel","tipo":"C","sub":"16","sinonimos":["perfurador","furador de papel"]},
  {"item":"tesoura","tipo":"C","sub":"16","sinonimos":["tesoura de escritório","estilete","régua"]},
  {"item":"cola","tipo":"C","sub":"16","sinonimos":["fita dupla face","elástico","elásticos","alfinete","percevejo","tachinha","barbante de escritório","cola branca","cola bastão","fita adesiva","durex","fita crepe"]},
  {"item":"pasta","tipo":"C","sub":"16","sinonimos":["arquivo morto","caixa de arquivo morto","porta-documentos","capa de processo","etiqueta adesiva","etiquetas","bloco post-it","post-it","pastas","pasta suspensa","pasta arquivo","caixa arquivo","envelope","pasta classificadora","fichário de papel"],"obs":"O arquivo de aço/madeira (móvel) é permanente (4.4.90.52.42)."},
  {"item":"carimbo","tipo":"C","sub":"16","sinonimos":["carimbos","almofada para carimbo","tinta para carimbo"],"obs":"Carimbo datador/numerador de metal é permanente (4.4.90.52.36)."},
  {"item":"agenda","tipo":"C","sub":"16","sinonimos":["caderno","bloco de anotações","livro de ata","livro de protocolo","livro de ponto"]},
  {"item":"corretivo","tipo":"C","sub":"16","sinonimos":["mouse pad de mesa","organizador de mesa","suporte para monitor de papelão","descanso de pés","apoio para os pés","apagador","giz","porta-lápis","bandeja para papéis","espátula de escritório"]},
  {"item":"toner","tipo":"C","sub":"17","sinonimos":["fita para impressora","ribbon","rolo de etiqueta térmica","bobina térmica","toner para impressora","cartucho","cartucho de tinta","refil de tinta","recarga de cartucho","cilindro de impressora","fotocondutor"]},
  {"item":"pen drive","tipo":"C","sub":"17","sinonimos":["pendrive","cartão de memória","cartão sd","cd virgem","dvd virgem","mídia virgem"]},
  {"item":"mouse","tipo":"C","sub":"17","sinonimos":["apresentador de slides","passador de slides","laser pointer","mouse sem fio","mouse óptico","mouse pad"],"obs":"Há divergência entre fontes: a Portaria 448 original listava periféricos como permanentes, mas a prática federal atual classifica mouse como consumo (fragilidade e baixa durabilidade). Confirme com a DIPA."},
  {"item":"teclado de computador","tipo":"C","sub":"17","sinonimos":["teclado","teclado usb","kit teclado e mouse"],"obs":"A Portaria 448 original lista \"teclado para micro\" como permanente (4.4.90.52.35); a prática atual de muitas IFES o trata como consumo. Siga a orientação da DIPA e o catálogo do SIPAC."},
  {"item":"cabo de rede","tipo":"C","sub":"17","sinonimos":["adaptador hdmi","conversor usb","cabo de força","cabo de áudio","splitter","dongle","adaptador bluetooth","adaptador wifi usb","antena wifi usb","hub usb","leitor de cartão de memória","cabo usb","cabo hdmi","cabo vga","patch cord","conector rj45","adaptador usb","extensão usb"]},
  {"item":"memória ram","tipo":"C","sub":"17","sinonimos":["pente de memória","hd interno","ssd","disco rígido de reposição","placa de vídeo","fonte de computador","processador avulso","peças de computador"],"obs":"Peça para reposição é consumo (3.3.90.30.17). Se a peça alterar substancialmente a capacidade do bem (upgrade), a despesa pode ser de capital e o valor é agregado ao bem tombado."},
  {"item":"hd externo","tipo":"C","sub":"17","sinonimos":["disco externo","hd portátil","ssd externo"],"obs":"Muitas instituições tombam HD externo de maior valor/capacidade. Confirme com a DIPA."},
  {"item":"webcam","tipo":"C","sub":"17","sinonimos":["câmera usb","headset","fone com microfone"],"obs":"Câmeras de videoconferência de sala são permanentes (4.4.90.52.47)."},
  {"item":"embalagem","tipo":"C","sub":"19","sinonimos":["galão de água","garrafão","caixa de papelão","saco plástico","sacola","barbante","fita para embalagem","papel de embrulho","plástico bolha","caixa plástica","engradado","pote"]},
  {"item":"lençol","tipo":"C","sub":"20","sinonimos":["toalha","fronha","cobertor","travesseiro","colcha","colchonete"]},
  {"item":"colchão","tipo":"C","sub":"20","sinonimos":["colchões"],"obs":"A cama (móvel) é permanente (4.4.90.52.42)."},
  {"item":"prato","tipo":"C","sub":"21","sinonimos":["caneca","garrafa de água","squeeze","porta-copos","porta-guardanapo","guardanapo","copo descartável","prato descartável","filtro de papel","tábua de corte","escorredor","abridor","descascador","concha","espátula de cozinha","forma de bolo","assadeira","leiteira","chaleira","bule","pratos","copo","copos","xícara","talher","talheres","garfo","faca de cozinha","colher","panela","frigideira","garrafa térmica","bandeja","coador","jarra","tigela","açucareiro","pano de prato"],"obs":"Conjunto de chá/café/jantar e faqueiro completos constam como permanentes (4.4.90.52.12)."},
  {"item":"material de limpeza","tipo":"C","sub":"22","sinonimos":["mop","mop giratório","mop pó","mop úmido","refil de mop","esfregão","balde espremedor","balde com espremedor","pá de lixo","pá coletora","escova","escovão","flanela","luva de limpeza","limpa-vidros","rodo de pia","limpador multiuso","cera","lustra-móveis","sabão em pó","amaciante","dispenser de sabonete","dispenser de papel toalha","dispenser de papel higiênico","dispenser de álcool gel","saboneteira","porta-papel","lixeira com pedal","desodorizador","aromatizador","inseticida","raticida","placa de piso molhado","vassoura de pelo","espanador","sacos de lixo","detergente","desinfetante","sabão","sabonete","água sanitária","papel higiênico","papel toalha","vassoura","rodo","pano de chão","balde","esponja","saco de lixo","álcool gel","cesto de lixo","lixeira","capacho","mangueira de jardim"],"obs":"Os equipamentos de limpeza motorizados ou duráveis são permanentes: aspirador de pó, enceradeira, lavadora de piso (4.4.90.52.12) e carrinho funcional de limpeza (4.4.90.52.34). Lixeiras e contêineres grandes de uso externo também podem ser tombados. Confirme com a DIPA."},
  {"item":"uniforme","tipo":"C","sub":"23","sinonimos":["uniformes","jaleco","camiseta","calçado","tecido","linha de costura","botão","zíper","avental"]},
  {"item":"cimento","tipo":"C","sub":"24","sinonimos":["silicone","rejunte","argamassa","gesso","forro de pvc","caixa d'água de reposição","sifão","chuveiro comum","válvula de descarga","boia de caixa d'água","calha","rufo","manta asfáltica","cópia de chave","chave de porta","areia","brita","cal","tijolo","telha","tinta de parede","massa corrida","verniz","cano","tubo pvc","conexões hidráulicas","torneira","registro hidráulico","pia","vaso sanitário","fechadura","dobradiça","parafuso","prego","porta","janela","vidro","cerâmica","piso","azulejo","madeira para obra","impermeabilizante"],"obs":"Material aplicado em manutenção do imóvel é consumo; se for obra/reforma que aumenta o valor do imóvel, a despesa é de obras (4.4.90.51)."},
  {"item":"peças de reposição de equipamentos","tipo":"C","sub":"25","sinonimos":["peça de reposição","compressor de ar condicionado","filtro de ar condicionado","correia","mangueira de fogão","material para manutenção de bens móveis"]},
  {"item":"lâmpada","tipo":"C","sub":"26","sinonimos":["refletor led","arandela","plafon","spot","fita de led","lâmpadas","lâmpada led","reator","luminária de teto","luminárias"],"obs":"A luminária de mesa (quebra-luz) é permanente (4.4.90.52.36)."},
  {"item":"fio elétrico","tipo":"C","sub":"26","sinonimos":["sensor de presença","relé","contator","quadro de distribuição avulso","timer de tomada","campainha","carregador de celular","carregador","lanterna","fios","cabo elétrico","disjuntor","tomada","interruptor","benjamim","extensão elétrica","filtro de linha","régua de tomadas","fita isolante","fusível","plugue","canaleta"]},
  {"item":"pilha","tipo":"C","sub":"26","sinonimos":["pilhas","bateria","baterias","bateria de nobreak","controle remoto","componentes eletrônicos","resistor","capacitor"],"obs":"O nobreak em si é permanente (4.4.90.52.30)."},
  {"item":"cadeado","tipo":"C","sub":"28","sinonimos":["protetor facial","bota de segurança","botina","avental de chumbo","jaleco descartável","touca descartável","propé","cone de sinalização","fita zebrada","luva de proteção","capacete","máscara","óculos de proteção","protetor auricular","colete refletivo","cinto de segurança","guarda-chuva","lona","respirador","epi"]},
  {"item":"material para áudio e vídeo","tipo":"C","sub":"29","sinonimos":["filme fotográfico","moldura","álbum de fotos","antena interna","alto-falante avulso","lâmpada de projetor"]},
  {"item":"sementes","tipo":"C","sub":"31","sinonimos":["semente","mudas","muda de planta","adubo","fertilizante","terra vegetal","substrato","calcário","plantas ornamentais","defensivo agrícola"]},
  {"item":"vidraria","tipo":"C","sub":"35","sinonimos":["microtubo","eppendorf","tubo falcon","cubeta","alça de platina","swab","placa de cultura","estante para tubos","pisseta","dessecador de vidro","cadinho","almofariz","pistilo","béquer","becker","erlenmeyer","proveta","pipeta","bureta","balão volumétrico","tubo de ensaio","placa de petri","lâmina de microscópio","lamínula","funil de vidro","bastão de vidro","frasco de laboratório","ponteira","papel filtro","termômetro de vidro"]},
  {"item":"material hospitalar","tipo":"C","sub":"36","sinonimos":["abaixador de língua","coletor de perfurocortante","descarpack","bolsa coletora","sonda","equipo","scalp","gaze","algodão","esparadrapo","atadura","seringa","agulha","luva de procedimento","luva cirúrgica","cateter","termômetro clínico","bisturi descartável","máscara cirúrgica"]},
  {"item":"pneu","tipo":"C","sub":"39","sinonimos":["pneus","bateria de carro","filtro de óleo","pastilha de freio","peça automotiva","lâmpada de farol"]},
  {"item":"material biológico","tipo":"C","sub":"40","sinonimos":["meio de cultura","ágar","sêmen animal","material para pesquisa biológica"]},
  {"item":"ferramentas manuais","tipo":"C","sub":"42","sinonimos":["chave de boca","jogo de chaves","arco de serra","lima","formão","grosa","torquês","rebitador manual","pistola de cola quente","pistola de silicone","estilete profissional","régua de aço","esquadro","prumo","colher de pedreiro","desempenadeira","alicate","martelo","chave de fenda","chave philips","chave inglesa","serrote","trena","broca","enxada","pá","picareta","tesoura de poda","caixa de ferramentas","espátula","nível de bolha"],"obs":"Ferramentas motorizadas e máquinas de oficina (serra elétrica, compressor, torno) são permanentes (4.4.90.52.38)."},
  {"item":"órtese","tipo":"C","sub":"43","sinonimos":["bengala","prótese","muleta","meia elástica"],"obs":"A cadeira de rodas costuma ser enquadrada como permanente (aparelhos médicos, 4.4.90.52.08). Confirme com a DIPA."},
  {"item":"placa de sinalização","tipo":"C","sub":"44","sinonimos":["placas de sinalização","cone de trânsito","crachá","adesivo de sinalização"]},
  {"item":"revista","tipo":"C","sub":"46","sinonimos":["revistas","jornal","jornais","periódico","periódicos","anuário"],"obs":"Jornais e revistas que constituam documentário/coleção podem ser permanentes (4.4.90.52.18)."},
  {"item":"bandeira","tipo":"C","sub":"50","sinonimos":["bandeiras","flâmula","brasão","insígnia"],"obs":"O mastro e o suporte para bandeira são permanentes (4.4.90.52.42)."},
  {"item":"drone","tipo":"P","sub":"02","sinonimos":["vant","aeronave","avião","helicóptero"]},
  {"item":"balança","tipo":"P","sub":"04","sinonimos":["trena a laser","medidor de distância a laser","luxímetro","decibelímetro","termohigrômetro","bússola profissional","nível a laser","balança analítica","balança de precisão","balança digital","medidor de ph","phmetro","termômetro digital de precisão","receptor gnss","gps topográfico","estação total","teodolito","paquímetro digital","multímetro de precisão","anemômetro","higrômetro"],"obs":"Termômetro de vidro de laboratório e termômetro clínico são consumo."},
  {"item":"telefone","tipo":"P","sub":"06","sinonimos":["celular","aparelho telefônico","telefone fixo","telefone celular","smartphone","rádio comunicador","rádio transceptor","walkie-talkie","interfone","central telefônica","pabx","antena parabólica","fax"]},
  {"item":"microscópio","tipo":"P","sub":"08","sinonimos":["lupa estereoscópica","estereomicroscópio","capela de fluxo laminar","fluxo laminar","mufla","forno mufla","chapa aquecedora","manta aquecedora","agitador de tubos","vortex","evaporador rotativo","rotaevaporador","liofilizador","ph-metro de bancada","condutivímetro","ultrafreezer","geladeira de laboratório","termociclador","pcr","nebulizador","balança antropométrica","negatoscópio","foco cirúrgico","mesa ginecológica","autoclave vertical","centrífuga","autoclave","estufa de laboratório","capela de exaustão","espectrofotômetro","cromatógrafo","agitador magnético","banho-maria","incubadora","freezer de laboratório","deionizador","destilador","cadeira odontológica","cama hospitalar","maca","oxímetro","estetoscópio","esfigmomanômetro","aparelho de pressão","desfibrilador","eletrocardiógrafo","cadeira de rodas","fotopolimerizador"]},
  {"item":"mesa de tênis de mesa","tipo":"P","sub":"10","sinonimos":["cama elástica","rede de proteção esportiva","placar eletrônico","tatame","tabela de basquete","trave de futebol","aparelho de musculação","esteira ergométrica","bicicleta ergométrica","mesa de pebolim","mesa de sinuca"]},
  {"item":"ar-condicionado","tipo":"P","sub":"12","sinonimos":["ar condicionado","condicionador de ar","split","aparelho de ar condicionado"],"obs":"O compressor e o filtro de reposição são consumo (3.3.90.30.25)."},
  {"item":"geladeira","tipo":"P","sub":"12","sinonimos":["lavadora de piso","enceradeira industrial","aspirador de pó industrial","extratora de carpete","secadora","centrífuga de roupas","fritadeira elétrica","air fryer","panela elétrica","panela de pressão elétrica","forno a gás","cooktop","coifa","depurador","ar condicionado de janela","climatizador","aquecedor","desumidificador","cafeteira","chaleira elétrica","ferro de passar","ar condicionado portátil","refrigerador","freezer","frigobar","fogão","forno micro-ondas","micro-ondas","forno elétrico","cafeteira elétrica","liquidificador","batedeira","sanduicheira","torradeira","purificador de água","filtro de água","aspirador de pó","enceradeira","máquina de lavar roupa","máquina de lavar louça","exaustor","umidificador","circulador de ar","chuveiro elétrico","botijão de gás","escada portátil","faqueiro","aparelho de jantar","conjunto de chá"]},
  {"item":"livro","tipo":"P","sub":"18","sinonimos":["livros","dicionário","enciclopédia","mapa","partitura","coleção bibliográfica"],"obs":"Na biblioteca pública o livro é consumo (Lei 10.753/2003, art. 18), mas biblioteca universitária não é biblioteca pública nesse sentido."},
  {"item":"extintor de incêndio","tipo":"P","sub":"24","sinonimos":["hidrante","mangueira de incêndio","sirene","luz de emergência","detector de fumaça","cofre eletrônico","fechadura eletrônica","controle de acesso","extintor","alarme","central de alarme","câmera de segurança","cftv","circuito interno de tv","catraca","cofre","para-raios","detector de metais","porta giratória"],"obs":"A recarga do extintor é consumo (3.3.90.30.28)."},
  {"item":"violão","tipo":"P","sub":"26","sinonimos":["instrumento musical","guitarra","teclado musical","piano","bateria musical","saxofone","trompete","flauta transversal","violino","pandeiro","surdo","contrabaixo"],"obs":"Peças de reposição de instrumentos (cordas, palhetas) são consumo (3.3.90.30.25)."},
  {"item":"máquina industrial","tipo":"P","sub":"28","sinonimos":["caldeira","batedeira industrial","câmara fria","forno industrial","moinho","despolpadeira"]},
  {"item":"gerador","tipo":"P","sub":"30","sinonimos":["quadro de transferência automática","banco de baterias","carregador de bateria automotiva","nobreak","estabilizador","inversor de energia","painel solar","placa fotovoltaica","transformador"],"obs":"A bateria de reposição do nobreak é consumo (3.3.90.30.26)."},
  {"item":"copiadora","tipo":"P","sub":"32","sinonimos":["fotocopiadora","guilhotina","encadernadora","grampeadeira","duplicadora","máquina offset","plastificadora de grande porte"]},
  {"item":"projetor","tipo":"P","sub":"33","sinonimos":["câmera","câmera filmadora","estabilizador de câmera","gimbal","iluminador de led profissional","ring light","mesa de corte de vídeo","receptor de microfone sem fio","microfone sem fio","caixa de som amplificada","soundbar","home theater","dvd player","aparelho de som","rádio","data show","datashow","projetor multimídia","televisor","tv","televisão","smart tv","câmera fotográfica","máquina fotográfica","filmadora","câmera digital","caixa de som","caixa acústica","amplificador","mesa de som","tela de projeção","lousa digital","lousa interativa","tripé profissional"]},
  {"item":"microfone","tipo":"P","sub":"33","sinonimos":["fone de ouvido","microfone de mesa","microfone de lapela"],"obs":"Há divergência: a Portaria 448 lista microfone e fone de ouvido como permanentes, mas modelos simples e baratos costumam ser tratados como consumo (3.3.90.30.29). Confirme com a DIPA."},
  {"item":"bebedouro","tipo":"P","sub":"34","sinonimos":["carrinho de limpeza","carrinho funcional de limpeza","carrinho de serviço","carrinho de transporte","escada de alumínio","andaime","lava-jato","soprador de folhas","máquina de costura industrial","compressor de pintura","gerador de ozônio","ventilador","lavadora de alta pressão","aparador de grama","carrinho de feira","máquina de costura"]},
  {"item":"furadeira","tipo":"P","sub":"34","sinonimos":["furadeira elétrica"],"obs":"Há divergência no enquadramento: pode ser 4.4.90.52.34 ou 38 (ferramentas de oficina). Em todo caso, é permanente."},
  {"item":"máquina de calcular","tipo":"P","sub":"36","sinonimos":["calculadora","calculadora de mesa","luminária de mesa","quebra-luz","apontador de mesa","carimbo datador","caixa registradora","fragmentadora de papel","fragmentadora","relógio de ponto"],"obs":"Calculadoras de bolso muito simples e frágeis podem ser enquadradas como consumo pelo critério de fragilidade. Confirme com a DIPA."},
  {"item":"switch","tipo":"P","sub":"37","sinonimos":["modem","patch panel","roteador 4g","roteador","roteador wireless","access point","ponto de acesso","rack de servidor","firewall","gabinete rack"]},
  {"item":"compressor de ar","tipo":"P","sub":"38","sinonimos":["serra tico-tico","serra mármore","plaina elétrica","parafusadeira","furadeira de impacto","martelete","policorte","tupia","soprador térmico","bancada de marcenaria","morsa","serra elétrica","serra circular","lixadeira","torno mecânico","esmerilhadeira","furadeira de bancada","solda elétrica","máquina de solda","bancada de oficina"]},
  {"item":"bomba d'água","tipo":"P","sub":"39","sinonimos":["bomba submersa","bomba de piscina","pressurizador","bomba de água","motobomba","multímetro","equipamento hidráulico"]},
  {"item":"trator","tipo":"P","sub":"40","sinonimos":["microtrator","carreta agrícola","semeadeira","cortador de grama","roçadeira costal","roçadeira","motosserra","pulverizador motorizado","cortador de grama motorizado","arado","colheitadeira"]},
  {"item":"computador","tipo":"P","sub":"41","sinonimos":["mini pc","estação de trabalho","workstation","thin client","desktop","cpu","notebook","laptop","tablet","ipad","monitor","monitor de vídeo","all in one","chromebook"]},
  {"item":"cadeira","tipo":"P","sub":"42","sinonimos":["cadeira fixa","cadeira de escritório","cadeira longarina","longarina","cadeira universitária","mesa de computador","mesa de centro","rack para tv","painel para tv","cabideiro","porta-revistas de madeira","criado-mudo","mesa de cabeceira","guarda-roupa","arquivo deslizante","armário de aço","armário de madeira","armário vestiário","escaninho","relógio","cadeiras","cadeira giratória","poltrona","sofá","banco","banqueta","mesa","mesa de reunião","mesa de escritório","escrivaninha","armário","arquivo de aço","gaveteiro","estante","prateleira de aço","balcão","cama","beliche","quadro branco","quadro de avisos","quadro de chaves","relógio de parede","espelho com moldura","carteira escolar","mapoteca","roupeiro","guarda-volumes","mastro de bandeira","suporte para tv"]},
  {"item":"servidor de rede","tipo":"P","sub":"43","sinonimos":["storage","servidor rack"]},
  {"item":"impressora","tipo":"P","sub":"45","sinonimos":["leitor biométrico","coletor de dados","relógio biométrico","impressoras","impressora multifuncional","multifuncional","impressora 3d","scanner","leitor de código de barras","impressora térmica","impressora de etiquetas","plotter"],"obs":"O toner e o cartucho são consumo (3.3.90.30.17)."},
  {"item":"obra de arte","tipo":"P","sub":"44","sinonimos":["pintura","quadro artístico","escultura","peça de exposição"]},
  {"item":"semoventes","tipo":"P","sub":"46","sinonimos":["bovino","boi","vaca","gado","cavalo","equino","ovino","caprino","suíno","sela de montaria"],"obs":"Animais para pesquisa ou abate são consumo (3.3.90.30.08)."},
  {"item":"telefone ip","tipo":"P","sub":"47","sinonimos":["telefone voip","câmera de videoconferência","sistema de videoconferência"]},
  {"item":"bicicleta","tipo":"P","sub":"48","sinonimos":["carrinho de mão","carrinho de carga","empilhadeira","reboque"]},
  {"item":"divisória removível","tipo":"P","sub":"51","sinonimos":["divisória","persiana","cortina","tapete","carpete","biombo","estrado"],"obs":"O carpete só é permanente na primeira instalação; reposição é consumo. Divisória fixa de alvenaria integra o imóvel."},
  {"item":"veículo","tipo":"P","sub":"52","sinonimos":["carro","automóvel","caminhonete","caminhão","ônibus","micro-ônibus","van","motocicleta","moto","ambulância"]}
];

/* =====================================================================
   DEMANDAS: como o AGP confirma o que entendeu, ANTES de responder.
   "Entendi que você quer ... É isso?" Só depois do "sim" vêm a solução e as opções.
   (Perguntas de conceito, como "o que é...", e pedidos de contato são respondidos direto.)
   ===================================================================== */
window.DEMANDAS = {
  "afastamento-responsavel": "saber o que fazer com a carga no **afastamento, licença ou falecimento** do responsável",
  "nota-fiscal-erro": "resolver uma **nota fiscal com erro** ou bem diferente do pedido",
  "conserto-sem-retorno": "reaver um bem que **não voltou do conserto**",
  "garantia-sem-resposta": "resolver um **fornecedor que não atende a garantia**",
  "status-processo": "acompanhar o andamento de um **processo** enviado à DIPA",
  "bem-permanente-consumo": "saber se um item é **material permanente ou de consumo**",
  "tombamento": "**tombar (registrar) um bem** no patrimônio da UFPB",
  "carga-patrimonial": "entender a **carga patrimonial** e o **Termo de Responsabilidade**",
  "nada-consta": "pedir o **Nada Consta patrimonial**",
  "sipac": "resolver o **acesso ao SIPAC**",
  "recebimento-compra": "registrar um **bem comprado** que chegou à unidade",
  "importacao": "registrar um **bem importado**",
  "bens-projeto": "**tombar bens comprados com recurso de projeto** de pesquisa ou convênio",
  "bens-paqtcpb": "incorporar **bens comprados pela Fundação PaqTcPB**",
  "imoveis": "registrar um **imóvel ou uma obra concluída**",
  "doacao-recebida": "**receber uma doação** de bens para a UFPB",
  "bem-sem-plaqueta": "regularizar um **bem que está sem plaqueta**",
  "transferencia": "**transferir bens para outra unidade**",
  "mudanca-sala": "**mudar um bem de sala** dentro da mesma unidade",
  "acautelamento": "**levar um bem para fora da UFPB** (acautelamento)",
  "emprestimo-unidade": "**emprestar um bem** a outra unidade ou órgão",
  "troca-responsavel": "**trocar o responsável** pelos bens (mudança de chefia, saída ou aposentadoria)",
  "bem-compartilhado": "saber quem responde pelos **bens de uso coletivo**",
  "bem-particular": "tratar de um **bem particular** que está no campus",
  "tca": "usar o **TCA (Termo Circunstanciado Administrativo)**",
  "responsabilizacao": "saber se você pode ser **responsabilizado** por um bem",
  "furto": "comunicar o **furto ou roubo** de um bem",
  "bem-nao-localizado": "resolver um **bem que sumiu ou não foi encontrado**",
  "bem-danificado": "resolver um **bem quebrado ou com defeito**",
  "garantia": "**acionar a garantia** de um bem",
  "conserto-externo": "mandar um bem para **conserto fora da UFPB**",
  "etiqueta": "corrigir uma **plaqueta que caiu, apagou ou está errada**",
  "divergencia-sipac": "corrigir uma **divergência entre o SIPAC e o que está na sala**",
  "recolhimento": "solicitar o **recolhimento de bens inservíveis** (sem uso ou sem conserto)",
  "classificacao-inserviveis": "entender a **classificação de bens inservíveis** (ocioso, recuperável, antieconômico, irrecuperável)",
  "desfazimento": "entender como funciona o **desfazimento de bens**",
  "doacao-pela-ufpb": "que uma instituição **receba bens doados pela UFPB**",
  "eletronicos": "dar destino a **computadores e eletroeletrônicos sem uso**",
  "doacao-tre": "regularizar **bens doados pelo TRE-PB**",
  "bens-ociosos": "**reaproveitar bens parados** (de outra unidade ou da reserva técnica)",
  "inventario": "saber o que a sua unidade precisa fazer no **inventário**",
  "ciclo-inventario": "conhecer as **etapas do inventário**",
  "apl": "saber o que faz o **agente patrimonial local (APL)**",
  "inventario-2026": "saber os **prazos do inventário 2026**",
  "sipac-levantamento": "**cadastrar o levantamento no SIPAC**",
  "levantamento-situacoes": "resolver uma **situação encontrada no levantamento**",
  "levantamento-erros": "**corrigir um erro no levantamento** do SIPAC",
  "levantamento": "fazer o **levantamento físico** dos bens",
  "situacoes-especiais": "tratar no inventário um bem **em manutenção, emprestado ou cedido**",
  "tipos-inventario": "conhecer os **tipos de inventário**",
  "relatorio-inventario": "fazer a **conciliação e o relatório final** do inventário",
  "conjuntos-componentes": "registrar **kits, conjuntos, peças ou upgrades**",
  "software-intangivel": "registrar **software ou licenças**",
  "livros-acervo": "registrar **livros e acervo bibliográfico**",
  "semoventes": "registrar ou dar baixa em **animais (semoventes)**",
  "valor-historico": "tratar de **obras de arte ou bens de valor histórico**",
  "veiculos": "tratar de **veículos oficiais**",
  "comodato-terceiros": "registrar um **bem de terceiros emprestado à UFPB** (comodato)",
  "uso-terceirizados": "deixar bens com **bolsistas, estagiários, terceirizados ou alunos**",
  "uso-pessoal": "saber se pode usar um **bem público para fins pessoais**",
  "dados-sanitizacao": "**apagar dados** de um equipamento antes de devolver ou descartar",
  "bem-perigoso": "lidar com um **bem que oferece risco** (elétrico, químico, vazamento)",
  "obrigacoes-recusa": "saber se pode **se recusar a assinar o termo ou a participar de comissão**",
  "comissoes": "entender as **comissões de inventário e de avaliação**",
  "mobiliario-instalado": "saber se **bens instalados ou embutidos no prédio** são tombados",
  "doacao-ano-eleitoral": "saber sobre **doação de bens em ano eleitoral**",
  "bens-outros-orgaos": "**conseguir bens de outros órgãos** (Doações.gov.br)",
  "auditoria": "responder a uma **auditoria (CGU/TCU)**",
  "consultar-carga": "**consultar os bens** da sua unidade ou da sua carga",
  "laudo-vistoria": "pedir **laudo técnico ou vistoria** de bens",
  "leilao-cidadao": "**participar de um leilão** da UFPB",
  "depreciacao": "entender a **depreciação ou reavaliação** de bens",
  "normas": "conhecer as **normas de gestão patrimonial**",
  "preservacao": "conhecer a **Política de Preservação do Patrimônio**",
  "documentos-processo": "saber o **assunto do processo no SIPAC e para onde enviar**",
  "bem-no-lixo": "tratar de um **bem da UFPB encontrado descartado**",
  "plaqueta-encontrada": "saber o que fazer com uma **plaqueta encontrada solta**",
  "bem-de-outra-unidade": "saber o que fazer com um **bem de outra unidade** que está na sua sala",
  "tombamento-duplicado": "resolver um **tombamento em duplicidade** (dois números para um bem, ou um número para dois bens)",
  "solicitar-compra": "**conseguir um bem novo** para o setor",
  "almoxarifado": "pedir **material de consumo** (almoxarifado)",
  "trocar-movel-velho": "**trocar um bem velho por um novo**",
  "mudanca-predio": "fazer a **mudança de um setor inteiro** ou de prédio",
  "dados-patrimoniais": "obter **relatórios ou dados patrimoniais**",
  "classificar-bem": "**classificar um bem** (ocioso, recuperável, antieconômico ou irrecuperável) com um passo a passo"
};

/* =====================================================================
   GLOSSÁRIO: termos técnicos e siglas explicados em linguagem simples.
   Na primeira vez que um termo aparece numa resposta, ele fica sublinhado
   (no máximo 3 por mensagem): tocando nele, aparece a explicação.
   marcar:false = termo comum, que não é sublinhado (mas responde "o que é...").
   Siglas em maiúsculas só são reconhecidas em maiúsculas (ex.: "PRA" não confunde com "pra"). "o que é SCT?" também é respondido daqui.
   "ver" = assunto da base que explica o termo em detalhe (aí o AGP usa o assunto).
   ===================================================================== */
window.GLOSSARIO = [
  { termo:"SIPAC", def:"Sistema Integrado de Patrimônio, Administração e Contratos: o sistema da UFPB onde ficam os processos e o cadastro dos bens", ver:"sipac" },
  { termo:"tombamento", marcar:false, def:"registro do bem no patrimônio da UFPB, com número de tombo e plaqueta", ver:"tombamento" },
  { termo:"número de tombo", marcar:false, sinonimos:["tombo"], def:"número único que identifica o bem no patrimônio; é o que aparece na plaqueta" },
  { termo:"plaqueta", marcar:false, def:"etiqueta fixada no bem com o número de tombo" },
  { termo:"acautelamento", def:"autorização formal para um servidor usar um bem da UFPB fora da instituição, por prazo determinado", ver:"acautelamento" },
  { termo:"carga patrimonial", def:"conjunto de bens sob a responsabilidade de um servidor ou de uma unidade", ver:"carga-patrimonial" },
  { termo:"Termo de Responsabilidade", def:"documento em que o responsável assume a guarda e a conservação dos bens" },
  { termo:"APL", sinonimos:["agente patrimonial local","gestor de patrimônio local"], def:"servidor que cuida do controle patrimonial dentro da sua unidade", ver:"apl" },
  { termo:"DIPA", marcar:false, def:"Divisão de Patrimônio da Pró-Reitoria de Administração (PRA) da UFPB" },
  { termo:"PRA", marcar:false, def:"Pró-Reitoria de Administração da UFPB" },
  { termo:"SCT", def:"Seção de Classificação e Tombamento, da Divisão de Patrimônio" },
  { termo:"SCP", def:"Seção de Controle Patrimonial, da Divisão de Patrimônio" },
  { termo:"SSI", def:"Superintendência de Segurança Institucional da UFPB" },
  { termo:"STI", def:"Superintendência de Tecnologia da Informação da UFPB" },
  { termo:"SINFRA", def:"Superintendência de Infraestrutura da UFPB (manutenção predial)" },
  { termo:"PROGEP", def:"Pró-Reitoria de Gestão de Pessoas da UFPB" },
  { termo:"CONSUNI", def:"Conselho Universitário, órgão superior de deliberação da UFPB" },
  { termo:"SIAPE", marcar:false, def:"matrícula funcional do servidor público federal" },
  { termo:"POP", def:"Procedimento Operacional Padrão: o passo a passo oficial de um procedimento" },
  { termo:"inservível", sinonimos:["inservíveis"], def:"bem que não serve mais à unidade: ocioso, recuperável, antieconômico ou irrecuperável", ver:"classificacao-inserviveis" },
  { termo:"ocioso", def:"bem que funciona, mas não está sendo aproveitado" },
  { termo:"antieconômico", def:"bem cuja manutenção é cara ou cujo rendimento é ruim (desgaste, ineficiência, obsolescência)" },
  { termo:"recuperável", def:"bem que não funciona, mas cujo conserto custa até 50% do valor de mercado" },
  { termo:"irrecuperável", def:"bem que não serve mais para o seu fim ou cujo conserto passaria de 50% do valor de mercado" },
  { termo:"recolhimento", marcar:false, def:"retirada, pela DIPA, de bens que a unidade não usa mais", ver:"recolhimento" },
  { termo:"desfazimento", def:"saída definitiva do bem do patrimônio (por exemplo, doação ou leilão), com baixa no sistema", ver:"desfazimento" },
  { termo:"baixa patrimonial", sinonimos:["baixa"], def:"retirada do registro do bem do patrimônio" },
  { termo:"comodato", def:"empréstimo gratuito de um bem, por prazo determinado, que depois é devolvido ao dono", ver:"comodato-terceiros" },
  { termo:"TCA", def:"Termo Circunstanciado Administrativo: forma simplificada de apurar extravio ou dano de bem de pequeno valor", ver:"tca" },
  { termo:"reserva técnica", def:"estoque de bens recolhidos que podem ser reaproveitados por outras unidades" },
  { termo:"natureza de despesa", def:"código do orçamento que classifica a compra; por exemplo, 3.3.90.30 (consumo) e 4.4.90.52 (permanente)" },
  { termo:"material permanente", def:"item que dura mais de 2 anos e mantém a identidade com o uso; é tombado" },
  { termo:"material de consumo", def:"item que se gasta ou perde a identidade com o uso; não é tombado" },
  { termo:"semoventes", def:"animais que fazem parte do patrimônio (de produção, trabalho ou reprodução)", ver:"semoventes" },
  { termo:"depreciação", def:"redução do valor contábil do bem ao longo da vida útil", ver:"depreciacao" },
  { termo:"PaqTcPB", def:"Fundação Parque Tecnológico da Paraíba, fundação de apoio que executa convênios e projetos com a UFPB", ver:"bens-paqtcpb" },
  { termo:"Guia de Movimentação", def:"documento do SIPAC que registra a mudança do bem de uma unidade para outra" },
  { termo:"minuta", def:"versão preliminar de um documento, que ainda precisa ser conferida e assinada" }
];

/* =====================================================================
   REQUISITOS: lista para conferir se está tudo pronto ANTES de enviar.
   O AGP pergunta item por item e, no fim, diz o que falta e como resolver.
   Fonte: as próprias orientações de cada assunto (POPs e instruções da DIPA).
   ===================================================================== */
window.REQUISITOS = {
  "recolhimento": { enviar:"Abra o processo no SIPAC (Tipo: Solicitação · Assunto: 032.3) e envie para a SCT (11.00.67).", itens:[
    ["Os bens estão classificados (1-Ocioso, 2-Recuperável, 3-Antieconômico, 4-Irrecuperável)?", "Classifique cada bem. Se quiser, eu te ajudo: diga \"classificar um bem\"."],
    ["O Formulário de Solicitação de Recolhimento está preenchido com descrição, estado, tombo e localização de cada bem?", "Preencha o formulário. Eu posso montar com você: diga \"formulário de recolhimento\"."],
    ["Os bens sem plaqueta estão como SEM TOMBAMENTO, com marca e modelo?", "Para bem sem plaqueta, escreva SEM TOMBAMENTO e descreva marca e modelo."],
    ["O formulário está assinado pelo gestor de patrimônio local e pelo dirigente da unidade?", "Colha as duas assinaturas no SIPAC."],
    ["Está indicado o contato de quem vai acompanhar a retirada?", "Inclua nome, e-mail, ramal e WhatsApp de quem vai acompanhar."] ]},
  "transferencia": { enviar:"Abra o processo no SIPAC (Tipo: Solicitação · Assunto: 032.01) e envie para a DIPA (11.01.08.02.07).", itens:[
    ["A unidade de destino já concordou em receber os bens?", "Combine antes com a unidade de destino, por e-mail ou telefone."],
    ["O formulário de transferência tem descrição, tombo e localização dos bens, além da unidade de origem e da de destino?", "Preencha o formulário. Eu posso montar com você: diga \"formulário de transferência\"."],
    ["O responsável pela unidade dona dos bens assinou?", "Colha a assinatura do responsável pela unidade de origem."],
    ["O transporte está combinado (setor de transportes e carregadores)?", "Acione o setor de transportes: o transporte é por conta das unidades."] ]},
  "acautelamento": { enviar:"Abra o processo no SIPAC (Tipo: Solicitação · Assunto: 032.01) e envie para a DIPA (11.01.08.02.07). O bem só sai depois que o servidor assinar a cautela no SIPAC.", itens:[
    ["Quem vai ficar com o bem é servidor efetivo?", "O acautelamento só vale para servidores efetivos. Para bolsistas, estagiários ou terceirizados, o bem fica com um servidor responsável."],
    ["O formulário tem nome, SIAPE, função e lotação do servidor?", "Complete os dados do servidor no formulário."],
    ["Os bens estão listados com descrição e número de tombo?", "Liste os bens com descrição e tombo."],
    ["O período da cautela (até 2 anos) e a data de entrega estão indicados?", "Informe o período (máximo de 2 anos) e a data de entrega."],
    ["A chefia da unidade assinou o formulário?", "Colha a assinatura da chefia da unidade."] ]},
  "bens-projeto": { enviar:"Abra o processo eletrônico no SIPAC e envie à Divisão de Patrimônio (11.01.08.02.07).", itens:[
    ["Você tem o ofício de solicitação de tombamento assinado pelo coordenador do projeto?", "Prepare o ofício. Eu posso montar com você: diga \"ofício de tombamento de bens de projeto\"."],
    ["A relação dos bens está pronta?", "Faça a relação com descrição, marca/modelo, série, quantidade e valor."],
    ["Você tem a nota fiscal?", "Junte a nota fiscal de cada compra."],
    ["Você tem o edital, termo de outorga ou contrato do projeto?", "Junte o instrumento do projeto (edital, termo de outorga ou contrato)."],
    ["Você tem o atesto ou a declaração de recebimento conforme a nota fiscal?", "Faça o atesto de recebimento conferindo os bens com a nota fiscal."],
    ["Se o recurso é da FACEPE ou da CAPES/AUXPE, você tem o termo exigido (Cessão Gratuita de Uso ou Termo de Entrega)?", "Para FACEPE, junte o Termo de Cessão Gratuita de Uso; para CAPES/AUXPE, o Termo de Entrega/Recebimento. Se não for o caso, desconsidere."] ]},
  "nada-consta": { enviar:"Envie o pedido por e-mail para divisaodepatrimonio@pra.ufpb.br.", itens:[
    ["Você conferiu no SIPAC que não tem bens na sua carga?", "Transfira os bens da sua carga antes de pedir: com pendência, o termo não sai."],
    ["Você não tem acautelamento ativo?", "Devolva os bens acautelados e peça o encerramento da cautela."],
    ["O e-mail tem nome, SIAPE, lotação e o motivo do pedido?", "Inclua nome, SIAPE, lotação e o motivo. Eu posso montar o texto: diga \"formulário de nada consta\"."] ]},
  "garantia": { enviar:"Envie o ofício ou e-mail à DIPA (divisaodepatrimonio@pra.ufpb.br).", itens:[
    ["Você tem o número de tombo do bem?", "Localize o número na plaqueta ou consulte no SIPAC."],
    ["O defeito está descrito?", "Descreva o defeito de forma objetiva."],
    ["Você sabe que o contato com o fornecedor é feito pela sua unidade, com a nota fiscal e o empenho que a DIPA envia?", "Depois que a DIPA enviar a nota fiscal e o empenho, a sua unidade abre a ordem de serviço com o fornecedor."] ]},
  "conserto-externo": { enviar:"Envie a Declaração de Remessa à DIPA (11.01.08.02.07) ANTES de o bem sair.", itens:[
    ["A Declaração de Remessa tem os bens (descrição, tombo, marca/modelo e defeito)?", "Preencha os dados dos bens na Declaração de Remessa. Eu posso montar com você: diga \"formulário de remessa para conserto\"."],
    ["A finalidade e a assistência de destino (nome, CNPJ, endereço e contato) estão informadas?", "Informe a finalidade e os dados da assistência."],
    ["Quem vai transportar (nome, SIAPE e lotação) e as datas de saída e de retorno estão indicados?", "Informe quem transporta e as datas previstas."],
    ["O servidor responsável pelo bem e a chefia assinaram?", "Colha as duas assinaturas."] ]}
};


/* =====================================================================
   NORMAS SUBSTITUÍDAS
   Quando a pessoa cita uma norma que já foi revogada, o AGP avisa (uma vez
   por conversa) qual é a norma vigente, antes de responder.
   padrao = expressão regular procurada no texto (sem acentos, minúsculo).
   ===================================================================== */
window.NORMAS_ANTIGAS = [
  { padrao: "\\b(decreto )?(n[ºo°.]? ?)?9\\.?373\\b", aviso: "o **Decreto nº 9.373/2018** foi **revogado** pelo **Decreto nº 12.785/2025**, que é a norma vigente sobre desfazimento e classificação de bens móveis" },
  { padrao: "\\b(decreto )?(n[ºo°.]? ?)?99\\.?658\\b", aviso: "o **Decreto nº 99.658/1990** foi revogado em 2018, e a norma vigente hoje é o **Decreto nº 12.785/2025**" },
  { padrao: "\\b(lei )?(n[ºo°.]? ?)?8\\.?666\\b", aviso: "a **Lei nº 8.666/1993** foi substituída pela **Lei nº 14.133/2021** (nova Lei de Licitações), que é a vigente" }
];

/* =====================================================================
   AUTOTESTE DA BASE (para conferir depois de editar este arquivo)
   Abra o AGP com ?teste no fim do endereço (ex.: .../index.html?teste).
   Ele confere cada pergunta abaixo e mostra quais não foram para o assunto
   esperado, além de erros de digitação na base (ids que não existem).
   Formato: ["pergunta como a pessoa escreveria", "id-do-assunto-esperado"]
   Use "-" quando o AGP NÃO deve responder com certeza (ex.: pergunta fora do tema).
   Ao criar um assunto novo, acrescente 2 ou 3 perguntas aqui.
   ===================================================================== */
window.TESTES = [
  ["o fornecedor da garantia não responde meus e-mails", "garantia-sem-resposta"],
  ["a assistência técnica está com o projetor há três meses e não devolve", "conserto-sem-retorno"],
  ["a nota fiscal do computador veio com o modelo errado", "nota-fiscal-erro"],
  ["vou ficar afastado em licença médica, e os bens da minha carga?", "afastamento-responsavel"],
  ["achei uma plaqueta solta no chão do corredor", "plaqueta-encontrada"],
  ["preciso pedir toner e papel para o setor", "almoxarifado"],
  ["quero levar o notebook para casa porque estou em teletrabalho", "acautelamento"],
  ["uma associação de moradores pode receber nossos móveis velhos?", "doacao-pela-ufpb"],

  ["meu computador foi roubado na sala", "furto"],
  ["roubaram meu notebook da ufpb no ônibus", "furto"],
  ["o notebook sumiu e não sei onde está", "bem-nao-localizado"],
  ["não acho uma cadeira que está no sipac", "bem-nao-localizado"],
  ["o ar condicionado parou de funcionar", "bem-danificado"],
  ["a impressora quebrou", "bem-danificado"],
  ["como aciono a garantia do monitor", "garantia"],
  ["a plaqueta da mesa caiu", "etiqueta"],
  ["a etiqueta está apagada não da pra ler o numero", "etiqueta"],
  ["achei um armário sem plaqueta", "bem-sem-plaqueta"],
  ["quero mandar 3 cadeiras para o departamento de história", "transferencia"],
  ["como transfiro um bem para outro setor", "transferencia"],
  ["vamos mudar a mesa de sala", "mudanca-sala"],
  ["posso levar o notebook para casa", "acautelamento"],
  ["vou viajar para um congresso com o projetor", "acautelamento"],
  ["como renovo minha cautela", "acautelamento"],
  ["vou me aposentar e tenho bens no meu nome", "troca-responsavel"],
  ["o novo diretor assumiu o centro", "troca-responsavel"],
  ["preciso do nada consta", "nada-consta"],
  ["quero me desfazer de umas cadeiras velhas", "recolhimento"],
  ["como pedir pra dipa buscar móveis quebrados", "recolhimento"],
  ["o que é bem antieconômico", "classificacao-inserviveis"],
  ["a ufpb faz leilão?", "desfazimento"],
  ["o que faço com computadores velhos", "eletronicos"],
  ["temos mesas sobrando no setor", "bens-ociosos"],
  ["comprei equipamento com recurso do cnpq", "bens-projeto"],
  ["quais documentos para tombar bem de projeto", "bens-projeto"],
  ["uma empresa quer doar computadores", "doacao-recebida"],
  ["chegou um equipamento novo do fornecedor", "recebimento-compra"],
  ["o que é tombamento", "tombamento"],
  ["isso é material permanente ou consumo", "bem-permanente-consumo"],
  ["o que é carga patrimonial", "carga-patrimonial"],
  ["quem assina o termo de responsabilidade", "carga-patrimonial"],
  ["o que é apl", "apl"],
  ["fui designado apl e agora", "apl"],
  ["quais as etapas do inventário", "ciclo-inventario"],
  ["como fazer o levantamento físico", "levantamento"],
  ["o bem está na assistência no dia do inventario", "situacoes-especiais"],
  ["quais os tipos de inventário", "tipos-inventario"],
  ["o que é inventário", "inventario"],
  ["onde fica a dipa", "contato"],
  ["qual o telefone", "contato"],
  ["quero falar com uma pessoa", "falar-servidor"],
  ["meu processo está parado", "status-processo"],
  ["qual o assunto do processo de recolhimento no sipac", "documentos-processo"],
  ["o que é depreciação", "depreciacao"],
  ["qual decreto trata de desfazimento", "normas"],
  ["meu celular pessoal foi furtado no campus", "bem-particular"],
  ["posso ser punido se o bem sumir", "responsabilizacao"],
  ["o que é tca", "tca"],
  ["preciso de acesso ao sipac", "sipac"],
  ["a prefeitura quer receber bens da ufpb", "doacao-pela-ufpb"],
  ["inventaro anual", "inventario"],
  ["transferencai de bens", "transferencia"],
  ["acautelameto", "acautelamento"],
  ["qual o salário do reitor", "outros-setores"],
  ["quero pedir férias", "outros-setores"],
  ["cadê o projetor da sala 3?", "bem-nao-localizado"],
  ["o monitor tá piscando e desligando", "bem-danificado"],
  ["a fundação paqtcpb comprou equipamentos pro laboratório", "bens-paqtcpb"],
  ["preciso tirar umas mesas quebradas daqui", "recolhimento"],
  ["quem é responsável pelos bens do laboratório que todo mundo usa", "bem-compartilhado"],
  ["quero levar o computador pra trabalhar de casa", "acautelamento"],
  ["a dipa fica perto de onde?", "contato"],
  ["qual o horário de vocês", "contato"],
  ["o que acontece com as coisas que vocês recolhem", "desfazimento"],
  ["uma ong pode receber os computadores velhos da ufpb", "doacao-pela-ufpb"],
  ["o decreto 9373 ainda vale?", "normas"],
  ["como saber se o bem ainda está na garantia", "garantia"],
  ["o sipac diz que a mesa está em outra sala", "divergencia-sipac"],
  ["o fornecedor entregou direto aqui no setor", "recebimento-compra"],
  ["o bem foi importado", "importacao"],
  ["existe alguma política de cuidado com o patrimônio", "preservacao"],
  ["o inventário pode me prejudicar?", "responsabilizacao"],
  ["vou mandar a impressora para consertar numa loja", "conserto-externo"],
  ["o técnico vai levar o computador para a assistência", "conserto-externo"],
  ["como minha unidade recebe computadores do tre", "doacao-tre"],
  ["quais os critérios para receber bens doados", "doacao-tre"],
  ["quem é o diretor da dipa", "equipe"],
  ["quem trabalha na dipa", "equipe"],
  ["onde encontro os formulários", "falar-servidor"],
  ["o equipamento importado chegou", "importacao"],
  ["quem fala com o fornecedor da garantia", "garantia"],
  ["terceirizado pode receber material", "recebimento-compra"],
  ["quem conduz o tca", "tca"],
  ["formulário de recolhimento", "recolhimento"],
  ["como faço para acautelar um bem?", "acautelamento"],
  ["quero acautelar um notebook", "acautelamento"],
  ["como solicitar acautelamento", "acautelamento"],
  ["como faço uma transferência", "transferencia"],
  ["como pedir o nada consta", "nada-consta"],
  ["qual o prazo do inventário 2026", "inventario-2026"],
  ["até quando designar o apl", "inventario-2026"],
  ["como lançar os bens no sipac", "sipac-levantamento"],
  ["como finalizar o levantamento no sipac", "sipac-levantamento"],
  ["encontrei um bem que não está na lista da minha sala", "levantamento-situacoes"],
  ["o bem tem plaqueta antiga", "levantamento-situacoes"],
  ["equipamento da fundação no laboratório, lanço?", "levantamento-situacoes"],
  ["finalizei o levantamento com erro", "levantamento-erros"],
  ["não consigo cadastrar levantamento", "levantamento-erros"],
  ["a nota fiscal está em nome da paqtcpb", "bens-paqtcpb"],
  ["bem comprado pela fundação de apoio", "bens-paqtcpb"],
  ["o projeto com a fundação acabou e os bens não foram doados", "bens-paqtcpb"],
  ["a obra terminou, como registrar o prédio", "imoveis"],
  ["registro no spiunet", "imoveis"],
  ["troquei a memória do computador, precisa tombar?", "conjuntos-componentes"],
  ["como tombar um kit de laboratório", "conjuntos-componentes"],
  ["licença de software é patrimônio?", "software-intangivel"],
  ["livro precisa de tombamento?", "livros-acervo"],
  ["nasceu um bezerro na fazenda do CCA", "semoventes"],
  ["como tombar uma obra de arte", "valor-historico"],
  ["como dar baixa em veículo", "veiculos"],
  ["uma empresa deixou um equipamento em teste no laboratório", "comodato-terceiros"],
  ["o estagiário quebrou o equipamento", "uso-terceirizados"],
  ["posso usar o notebook da ufpb para coisas pessoais", "uso-pessoal"],
  ["achei um bem com plaqueta no lixo", "bem-no-lixo"],
  ["preciso apagar os dados do computador antes do recolhimento", "dados-sanitizacao"],
  ["o equipamento está soltando faísca", "bem-perigoso"],
  ["posso me recusar a assinar o termo de responsabilidade", "obrigacoes-recusa"],
  ["quantos membros tem a comissão de avaliação", "comissoes"],
  ["ar condicionado é bem móvel?", "mobiliario-instalado"],
  ["a ufpb pode doar bens em ano eleitoral?", "doacao-ano-eleitoral"],
  ["como conseguir bens de outro órgão público", "bens-outros-orgaos"],
  ["a cgu pode fiscalizar o patrimônio?", "auditoria"],
  ["como vejo os bens da minha unidade no sipac", "consultar-carga"],
  ["quem faz o laudo técnico do bem", "laudo-vistoria"],
  ["como comprar bens no leilão da ufpb", "leilao-cidadao"],
  ["qual o valor do tca hoje", "tca"],
  ["encontrei um computador da ufpb no lixo", "bem-no-lixo"],
  ["posso jogar fora um bem quebrado", "bem-no-lixo"],
  ["achei uma plaqueta solta no chão", "plaqueta-encontrada"],
  ["como faço para comprar um computador novo", "solicitar-compra"],
  ["preciso de um ar condicionado novo para a sala", "solicitar-compra"],
  ["como pedir papel e toner", "almoxarifado"],
  ["contato do almoxarifado", "almoxarifado"],
  ["quero trocar minha cadeira velha por uma nova", "trocar-movel-velho"],
  ["o setor vai mudar de prédio", "mudanca-predio"],
  ["quero a lista de bens da minha unidade", "dados-patrimoniais"],
  ["chegou um boleto de iptu na unidade", "iptu-imovel"],
  ["preciso da certidão do imóvel", "iptu-imovel"],
  ["mudou o chefe do setor", "troca-responsavel"],
  ["quero trocar o responsável pelos bens", "troca-responsavel"],
  ["o que é bem patrimonial", "bem-permanente-consumo"],
  ["onde entrego o formulário de transferência", "transferencia"],
  ["tem um bem de outro setor na minha sala", "bem-de-outra-unidade"],
  ["achei um computador que não é da minha carga", "bem-de-outra-unidade"],
  ["o mesmo bem tem dois tombamentos", "tombamento-duplicado"],
  ["dois bens com o mesmo número de tombo", "tombamento-duplicado"]
];
