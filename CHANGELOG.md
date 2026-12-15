# Histórico de versões da base do AGP

Registre aqui cada revisão da base: o que mudou, por quê e quem revisou. Atualize também `versaoBase` no `base.js`.

## dezembro/2026 – consulta pública do SIPAC
- "Acompanhar meu processo" e os casos em andamento passam a trazer o link da **consulta pública de processos do SIPAC** (sem login), com o passo a passo (dígitos verificadores desconhecidos: 99) e como ler a situação (voltou para a unidade = ver o despacho; na DIPA = em análise).
- Consulta automática pelo AGP: em estudo (depende de conferir o funcionamento do formulário e da autorização da STI).

## dezembro/2026 – dúvida geral × caso específico em andamento
- O AGP identifica a **natureza da mensagem**: dúvida geral (como funciona), demanda nova (preciso fazer) ou **caso específico já em andamento** (processo devolvido, parado, com pendência, "já enviei e nada").
- **Caso específico** não recebe o passo a passo genérico: o AGP confirma o assunto ("caso seu, já em andamento, sobre…"), a IA orienta a partir da etapa em que o caso está e, se depender de analisar o processo, leva à DIPA com o e-mail já preenchido (situação, assunto e número do processo, quando informado). Há um botão para ver o procedimento geral, se a pessoa quiser.
- "Meu processo de transferência voltou" é tratado como caso da **transferência**, não como dúvida genérica sobre processos.
- **Dúvida geral** é respondida como "De forma geral: …", sem supor um caso da pessoa.
- **Mensagem desconexa ou mista** (relato longo, ou "quero entender em geral, porque meu processo está parado"): o AGP pergunta uma vez se é dúvida geral, algo a fazer agora ou caso em andamento. A pergunta conta como tentativa.
- "Fala sério!" e reações parecidas não são mais lidas como pergunta nova (antes "sério" casava com "número de série").

## dezembro/2026 – encaminhamento na 2ª tentativa
- Se a demanda não for resolvida após a **segunda tentativa**, o AGP indica a DIPA (antes eram 3). A área patrimonial muda com frequência (normas e procedimentos), então, na dúvida, a equipe confirma.
- Passam a contar como tentativa: "não entendi", "me conta com outras palavras" depois de uma recusa e o pedido de esclarecimento feito pela IA.
- Nova mensagem de encaminhamento explica que a área é dinâmica e oferece telefone, e-mail, endereço e e-mail já preenchido.

## dezembro/2026 – lacunas mapeadas e preenchidas
- Bateria de 91 perguntas realistas + 30 frases novas (testes/bateria-lacunas.json) para medir onde o AGP errava ou não tinha resposta.
- **4 assuntos novos**, com base nos POPs, no Manual do Inventário e na legislação: fornecedor não atende a garantia; assistência não devolve o bem; nota fiscal com erro ou bem diferente do pedido; afastamento, licença ou falecimento do responsável.
- **Detalhes novos** em troca de responsável (30 dias de antecedência; quem sai não assina), APL (quem é / como trocar) e recolhimento (prazo da retirada).
- **Novos jeitos de perguntar** em 16 assuntos que o motor confundia (ex.: "material de expediente" ia para carga; "boletim de ocorrência" ia para tombamento).
- Resultado: na bateria, acerto direto de 68% → 96%; em frases novas, 70% direto + 20% com a opção certa entre as sugeridas.

## dezembro/2026 – atenção à mudança de rumo
- No meio de um formulário, "vamos para outra demanda", "outro assunto", "mudar de assunto", "próxima pergunta" e semelhantes são entendidos como mudança de rumo: o AGP pergunta se pode pausar (o preenchido fica guardado) e segue com a nova demanda.
- Resposta de campo que na verdade é um pedido novo ("preciso dar baixa de umas cadeiras…", "quero transferir…") também é percebida.
- Fora do formulário, o pedido de mudar de assunto larga o que estava pendente e pergunta qual é a nova demanda.
- Corrigido: "não é isso" era entendido como "Sim, é isso".
- Depois de um "não", se a IA não achar outra leitura segura, o AGP pede para a pessoa contar com outras palavras (antes encaminhava direto à equipe).

## dezembro/2026 – treino contínuo pelas perguntas reais
- 👍 depois de uma resposta ensina o jeito de perguntar; 👎 e "Não, é outra coisa" contam contra ele.
- **Desaprende sozinho:** exemplo aprendido recusado 2 vezes ou mais (e mais vezes do que foi confirmado) é revogado automaticamente.
- **Análise semanal treina o AGP:** perguntas não reconhecidas cujo assunto já existe viram exemplos na hora; assunto novo e outro setor continuam indo para aprovação da DIPA. O e-mail semanal resume as duas coisas.

## dezembro/2026 – foco em resolver a demanda (orientação geral)
- Quando os documentos da DIPA não cobrem o caso, a IA não para no "encaminhe à equipe": monta uma **orientação geral** para resolver a demanda dentro da legalidade (legislação federal e boas práticas), com **passos concretos para agora**, a **base legal** e, quando útil, um **rascunho de e-mail/ofício** para copiar.
- Sempre rotulada como orientação geral (fora dos documentos da DIPA), sem inventar norma interna, prazo, setor ou contato da UFPB, e com o contato da equipe para confirmar.
- 👍 nessa orientação vira proposta na aba "Sugestões", marcada como "orientação geral — conferir base legal" antes de aprovar.

## dezembro/2026 – conversa que continua (sem repetir a pergunta)
- Quando o AGP pergunta "É isso?" e a pessoa, em vez de sim/não, conta mais da situação ("já acionei, mas não me deram prazo"), isso conta como confirmação: a IA procura nos documentos o que fazer nessa situação; sem base, o AGP diz isso com clareza e passa o contato da equipe.
- O AGP não repete a mesma pergunta de confirmação duas vezes seguidas.
- Mensagem de continuação ("já fiz…", "mas…") é lida junto com a pergunta anterior.

## dezembro/2026 – aprendizado contínuo
- **Jeito de perguntar (automático):** quando a pessoa confirma a demanda depois da IA, depois de recusar a 1ª interpretação ou escolhendo uma opção, a frase dela vira exemplo do assunto (aba "Aprendizado"). Todos os aparelhos baixam o que foi aprendido e o AGP passa a reconhecer essas frases sozinho, sem IA. A resposta continua a aprovada pela DIPA.
  - "Sim, é isso" vale na hora; escolha de opção precisa se repetir em 2 conversas; frase confirmada para assuntos diferentes fica em "conflito" e não é usada; a DIPA desfaz trocando o Status para "revogado".
  - Antes de guardar, saem nomes próprios, números longos, e-mails e telefones.
- **Conteúdo novo (com aprovação):** orientação da IA marcada com 👍 vira proposta de assunto novo na aba "Sugestões", com a fonte; entra no AGP só depois de aprovada no editor.

## dezembro/2026 – IA ligada (teste com Gemini gratuito)
- IA ativa no site com o Gemini 3.5 Flash-Lite (plano gratuito, para teste). A chave fica só no Apps Script.
- A IA agora também entra quando a pessoa recusa a interpretação ("Não, é outra coisa" / "Nenhuma destas") e antes das opções de "qual destas é a sua situação?".
- Pergunta com ponto específico ("bolsista pode atestar?", "qual o prazo?", "o que diz a política…"): depois da resposta aprovada da base, a IA responde o ponto SÓ se achar nos documentos oficiais, citando a fonte. Sem base, fica calada.

## dezembro/2026 – no ar: registro, documentos da IA e análise semanal
- Registro das perguntas ligado à planilha "AGP – Registro de atendimentos" (Apps Script implantado).
- 21 normativos e guias públicos da DIPA/PRA (POPs, INs, portarias, manuais, FAQ) em `docs-ia/`, para a IA citar a fonte.
- A IA passa a ler PDF e Word direto da pasta do Drive (serviço Drive API) e a análise semanal não roda sem chave.

## dezembro/2026 – funcionamento da DIPA e opções mais seguras
- Respostas sobre o funcionamento em qualquer data ("funciona amanhã?", "abre no dia 24?", "está aberta agora?", "e no Natal?"):
  - calcula o dia da semana e a hora de João Pessoa;
  - considera os feriados nacionais fixos e os dias sem expediente registrados;
  - indica quando o atendimento volta.
- Nunca supõe pontos facultativos que não foram registrados.
- Editor: nova lista de "Dias sem expediente" na aba Aviso e versão.
- Quando o AGP oferece opções por não ter certeza, agora há também "Nenhuma destas". Ela descarta aquelas interpretações e pede a demanda com outras palavras.
- Correção: na revisão do formulário, "Para onde vai" aparecia vazio em alguns modelos.

## dezembro/2026 – novo design
- Visual limpo e moderno: paleta azul-tinta, balões arredondados, opções em pílula e caixa de mensagem flutuante.
- Modo escuro automático, segundo a configuração do aparelho.
- Horário só na última bolha de cada sequência, o que deixa a conversa menos poluída.
- Rolagem inteligente: não puxa a tela de quem está relendo. Aparece um botão "ir para a última mensagem", com aviso de mensagem nova.
- Tipografia: Atkinson Hyperlegible no texto e Bricolage Grotesque no nome AGP, as duas hospedadas no site.
- Foco do teclado bem visível, e as animações são desligadas para quem prefere menos movimento.
- A imagem da plaqueta na abertura foi retirada.

## dezembro/2026 – app no celular e avisos
- Visual de app de conversa:
  - cabeçalho com ícones;
  - fundo com textura;
  - balões com horário e confirmação de leitura;
  - separador "Hoje";
  - botão redondo de microfone ou enviar.
- PWA: instala no Android, no computador e no iPhone (com passo a passo), e abre e responde sem internet.
- Avisos da DIPA por notificação (Firebase): sino para ativar e desativar, inscrição anônima do aparelho e envio pelo editor ou pela planilha, com histórico e limpeza automática dos aparelhos que saíram.
- O cabeçalho avisa quando o aparelho está sem internet, e a IA não é chamada nesse caso.

## dezembro/2026 – inteligência artificial com governança (opcional)
- Camada 1: a IA interpreta perguntas que o AGP não entendeu ou entendeu com pouca certeza e escolhe o assunto da base (resposta aprovada, com confirmação da demanda).
- Camada 2: orientação só com base nos documentos oficiais da pasta do Drive, com fonte e trecho. Pede um esclarecimento quando falta informação. Resposta sem fonte é descartada.
- Sem base nos documentos: não improvisa; encaminha à equipe com o resumo da demanda no e-mail.
- Análise semanal: agrupa as perguntas não resolvidas e propõe exemplos, assuntos novos (com rascunho, fonte e base legal) ou o setor certo.
- Editor: nova aba "Sugestões da IA". Ao aceitar, o assunto abre preenchido para revisão; nada entra sem salvar.
- Provedor configurável (Claude, OpenAI ou compatível, Gemini), limites diário e por conversa, mascaramento de dados pessoais e fallback automático.

## dezembro/2026 – editor da base
- Novo `editor.html`: a equipe cria, edita e remove assuntos, edita o glossário, publica avisos e troca a versão sem mexer no código. Ele confere os campos obrigatórios, exemplos repetidos e a política de "nunca dizer que executou".
- Novo `ajustes.js`: as alterações do editor, aplicadas por cima do `base.js`.
- Prévia com `?previa`: autoteste e conversa com as alterações antes de publicar, sem registrar na planilha.
- Faixa de aviso da DIPA no topo do AGP, com data para sair do ar.
- Assuntos novos ou editados passam a valer também quando a pergunta traz um verbo de ação (transferir, levar, consertar…) que aparece nos próprios exemplos.

## novembro/2026 – runtime agentivo, controles aplicáveis (APA Framework v5)
- Retomada de rascunho antigo: mostra as respostas já dadas e pergunta se continuam valendo. Dá para corrigir uma delas e seguir de onde parou.
- Integridade da minuta: não gera com resposta vazia.
- A revisão antes de gerar mostra para onde o documento vai e quem assina.
- Rótulos da revisão mais limpos (só o que foi perguntado, sem as instruções de formato).
- Autoteste com testes de política: coerência dos modelos e proibição de dizer que o AGP executou algo.
- Planilha de registro: aceita só eventos conhecidos e neutraliza fórmulas e caracteres de controle.

## novembro/2026 – investigação e confiabilidade (APA Framework v4)
- Novos assuntos: bem de outra unidade na minha sala e tombamento em duplicidade, ambos com linguagem de "divergência a verificar".
- Aviso de norma revogada (Decreto 9.373/2018, Decreto 99.658/1990, Lei 8.666/1993).
- Minuta repetida: pergunta se é para fazer outra ou ver a anterior.
- Conferência do número de tombo digitado com letra O ou I no meio.
- Autoteste da base (`?teste`), com 148 perguntas e conferência de integridade.
- Correções achadas pelo autoteste: furto de bem particular, assunto do processo de recolhimento, localização divergente no SIPAC e bem com plaqueta no lixo.
- Correção: uma frase nova com a palavra "outro" ou "outra", dita enquanto o AGP esperava "sim" ou "não", era lida como recusa.
- Resumo da planilha: falhas agrupadas, funil de formulários, pendências da conferência, normas citadas e comparação entre versões.
- Contato e "falar com servidor" agora citam a fonte.

## novembro/2026 – explicação e atendimento (APA Framework v3)
- Glossário com 38 termos e siglas: termo técnico sublinhado na 1ª ocorrência, com o significado ao tocar, e respostas a "o que é…".
- Conferência de requisitos antes de enviar, item por item, para 7 procedimentos, dizendo o que falta e o próximo passo.
- Fechamento do atendimento com síntese: assuntos tratados, minutas preparadas e pendências.
- Próximo passo explícito em assuntos que não tinham destino claro.
- Auditoria automática da qualidade das respostas.

## novembro/2026 – inteligência conversacional (APA Framework v2)
- Formulário pausável e retomável, inclusive depois de fechar a página (rascunho local por 7 dias).
- Revisão das respostas antes de gerar o documento, com correção por número.
- Interpretação recusada não é proposta de novo, e demanda já confirmada não é confirmada outra vez.
- Acolhimento breve de urgência e de frustração, e preferência "seja mais breve".
- Um único próximo passo sugerido depois de cada resposta.
- E-mail de encaminhamento com os assuntos já apresentados pelo AGP.

## novembro/2026
- **Conversa guiada pela demanda:** o AGP confirma a demanda ("Entendi que você quer… É isso?") antes de qualquer orientação de procedimento. Antes de a demanda estar clara, não mostra listas de botões. Pergunta quando a pessoa cita só o objeto e não oferece alternativas que ela não pediu.
- **Formulários:** antes de gerar, o AGP identifica e confirma a demanda. Quando há mais de um formulário possível, pergunta qual é. Novos modelos: ofício de tombamento de bens de projeto, pedido de plaqueta e ofício genérico. Todo documento sai marcado como **minuta**.
- **Classificador consumo × permanente:** cerca de 1.100 nomes de itens, com natureza de despesa (3.3.90.30 / 4.4.90.52) e exceções.
- **Assistente de classificação do bem** (ocioso, recuperável, antieconômico, irrecuperável), pelo Decreto nº 12.785/2025, art. 3º.
- **Novos assuntos:** bem no lixo, plaqueta solta, bem novo/compra, almoxarifado, trocar bem velho, mudança de prédio, relatórios patrimoniais, IPTU/certidão de imóvel e assuntos de outros setores.
- **Formulários:** se, no meio do preenchimento, a pessoa disser que mudou de ideia ou fizer outra pergunta, o AGP confirma se ela quer mesmo interromper antes de descartar o que foi preenchido.
- **Atendimento:** encaminhamento para a equipe após 3 tentativas sem solução, avaliação 👍/👎, microfone, VLibras, aviso sobre CPF e validação de SIAPE e e-mail nos formulários.
- **Registro (opcional):** trilha de eventos com sessão e versão, dados pessoais mascarados e aba Resumo para a revisão mensal.
- **Diretrizes:** incorporação da APA Skills Library e do APA Skills Framework v1 (ver `DIRETRIZES.md`).
