(function () {
  "use strict";

  if (window.__walaceInglesPraticoLoaded) return;
  window.__walaceInglesPraticoLoaded = true;

  var READINGS = [
    {
      id: "read_a1_cafe",
      level: "A1",
      category: "Diálogo • Dia a Dia",
      title: "Morning Coffee at the Corner Café",
      ptTitle: "Café da Manhã na Cafeteria da Esquina",
      text: "Good morning! I usually {{order}} a medium coffee before work. Today I am {{tired}}, so I also want a warm {{croissant}}. The barista smiles and asks: 'For here or {{to go}}?' I say: 'To go, please.'",
      words: {
        "order": { pt: "pedir / fazer pedido", rule: "Verbo regular usado em restaurantes e cafés.", ex: "Can I order a tea, please?" },
        "tired": { pt: "cansado(a)", rule: "Adjetivo usado sempre com o verbo 'be' (I am tired).", ex: "She is tired after class." },
        "croissant": { pt: "croissant (pão folhado)", rule: "Substantivo contável: usa-se 'a croissant'.", ex: "I'd like a warm croissant." },
        "to go": { pt: "para viagem / para levar", rule: "Expressão americana (no Reino Unido usa-se 'takeaway').", ex: "One iced coffee to go, please." }
      },
      questions: [
        { q: "Por que a pessoa pediu também um croissant hoje?", opts: ["Porque estava atrasada", "Porque estava cansada", "Porque era grátis", "Porque o café acabou"], ans: 1, exp: "O texto diz: 'Today I am tired, so I also want a warm croissant.'" },
        { q: "O que significa 'To go, please' no diálogo?", opts: ["Para comer aqui", "Para viagem, por favor", "Sem açúcar, por favor", "Pode cancelar"], ans: 1, exp: "'To go' indica que o pedido é para levar." }
      ]
    },
    {
      id: "read_a1_routine",
      level: "A1",
      category: "Rotina • Hábitos",
      title: "Ten Minutes of English Every Day",
      ptTitle: "Dez Minutos de Inglês Todo Dia",
      text: "Lucas studies English for ten minutes every {{morning}}. He does not try to {{memorize}} long lists. Instead, he listens to one short audio and {{repeats}} three phrases aloud. Small {{habits}} make a big difference.",
      words: {
        "morning": { pt: "manhã", rule: "'Every morning' indica rotina diária (Simple Present).", ex: "I drink water every morning." },
        "memorize": { pt: "decorar / memorizar", rule: "Verbo regular (memorize -> memorized).", ex: "Don't memorize without context." },
        "repeats": { pt: "repete", rule: "No Simple Present, he/she/it recebe '-s' no verbo.", ex: "He repeats the sentence twice." },
        "habits": { pt: "hábitos", rule: "Plural regular com '-s' (habit -> habits).", ex: "Good study habits help your focus." }
      },
      questions: [
        { q: "Quanto tempo Lucas estuda inglês por dia?", opts: ["Uma hora", "Dez minutos", "Meia hora", "Duas horas"], ans: 1, exp: "'for ten minutes every morning' = dez minutos toda manhã." },
        { q: "Por que o verbo 'repeats' termina com -s?", opts: ["Está no passado", "É plural", "Concorda com 'he' no presente simples", "É uma gíria"], ans: 2, exp: "Na 3ª pessoa do singular (he/she/it) no Simple Present, adicionamos '-s'." }
      ]
    },
    {
      id: "read_a2_email",
      level: "A2",
      category: "E-mail • Trabalho",
      title: "Rescheduling a Team Meeting",
      ptTitle: "Reagendando uma Reunião da Equipe",
      text: "Hi Ana, could we {{reschedule}} our 3 PM meeting to tomorrow morning? I need to finish an urgent {{report}} for the client. Please let me know what time {{works best}} for you. Thanks for your {{understanding}}!",
      words: {
        "reschedule": { pt: "reagendar / remarcar", rule: "Verbo formal e muito comum em e-mails de trabalho.", ex: "Let's reschedule the call for Friday." },
        "report": { pt: "relatório", rule: "Substantivo comum no ambiente corporativo.", ex: "I sent the weekly report." },
        "works best": { pt: "funciona melhor / fica melhor", rule: "Expressão natural para combinar horários.", ex: "Tuesday at 10 AM works best for me." },
        "understanding": { pt: "compreensão", rule: "Usado em agradecimentos educados: 'Thanks for your understanding'.", ex: "Thank you for your patience and understanding." }
      },
      questions: [
        { q: "Qual é o objetivo principal desse e-mail?", opts: ["Cancelar um contrato", "Remarcar a reunião das 15h para amanhã de manhã", "Pedir férias", "Enviar um currículo"], ans: 1, exp: "'could we reschedule our 3 PM meeting to tomorrow morning?'" },
        { q: "Qual expressão significa 'fica melhor para você'?", opts: ["urgent report", "works best for you", "for the client", "tomorrow morning"], ans: 1, exp: "'What time works best for you?' é a forma mais natural de perguntar o melhor horário." }
      ]
    },
    {
      id: "read_a2_travel",
      level: "A2",
      category: "Viagem • Aeroporto",
      title: "At the Boarding Gate",
      ptTitle: "No Portão de Embarque",
      text: "Excuse me, is this the {{boarding gate}} for flight 402 to London? Yes, it is, but the flight is {{delayed}} by twenty minutes. Please keep your {{boarding pass}} and passport ready. We will announce boarding {{shortly}}.",
      words: {
        "boarding gate": { pt: "portão de embarque", rule: "Substantivo composto usado em aeroportos.", ex: "Gate 12 is our boarding gate." },
        "delayed": { pt: "atrasado", rule: "Adjetivo/particípio muito comum para voos e trens.", ex: "The train was delayed due to rain." },
        "boarding pass": { pt: "cartão de embarque", rule: "Documento impresso ou no celular para entrar no avião.", ex: "Show your boarding pass at the gate." },
        "shortly": { pt: "em breve / logo", rule: "Advérbio educado muito usado em avisos públicos.", ex: "The doctor will see you shortly." }
      },
      questions: [
        { q: "O que aconteceu com o voo 402?", opts: ["Foi cancelado", "Está atrasado 20 minutos", "Mudou de cidade", "Já decolou"], ans: 1, exp: "'the flight is delayed by twenty minutes'." },
        { q: "O que o passageiro deve deixar à mão?", opts: ["Apenas a mala", "Cartão de embarque e passaporte", "Um mapa", "O comprovante do hotel"], ans: 1, exp: "'keep your boarding pass and passport ready'." }
      ]
    },
    {
      id: "read_b1_interview",
      level: "B1",
      category: "Entrevista • Carreira",
      title: "Talking About Your Strengths",
      ptTitle: "Falando Sobre Seus Pontos Fortes",
      text: "In my previous role, I {{handled}} customer support tickets and improved our response time. I enjoy {{solving}} practical problems and learning new tools quickly. Right now, I am looking for a team where I can {{contribute}} and grow {{steadily}}.",
      words: {
        "handled": { pt: "lidei com / gerenciei", rule: "Passado simples de 'handle' — ótimo verbo de ação para entrevistas.", ex: "I handled daily client requests." },
        "solving": { pt: "resolver", rule: "Após 'enjoy', o verbo seguinte vai sempre com '-ing'.", ex: "I enjoy solving puzzles." },
        "contribute": { pt: "contribuir", rule: "Verbo usado após 'can' no infinitivo sem 'to'.", ex: "I want to contribute to this project." },
        "steadily": { pt: "de forma constante / contínua", rule: "Advérbio de modo (steady -> steadily).", ex: "My English is improving steadily." }
      },
      questions: [
        { q: "Por que 'solving' está com -ing após 'enjoy'?", opts: ["Porque indica passado", "Porque o verbo 'enjoy' exige gerúndio (-ing)", "Porque é um substantivo plural", "Porque está na voz passiva"], ans: 1, exp: "Em inglês, 'enjoy' é sempre seguido de verbo com '-ing' (enjoy solving, enjoy reading)." },
        { q: "O que 'handled customer support tickets' quer dizer?", opts: ["Vendeu ingressos de show", "Atendeu chamados de suporte ao cliente", "Criou anúncios", "Fechou a empresa"], ans: 1, exp: "'support tickets' são chamados de atendimento/suporte." }
      ]
    },
    {
      id: "read_b2_focus",
      level: "B2",
      category: "Artigo Curto • Foco & TDAH",
      title: "Why Short Study Blocks Work Better",
      ptTitle: "Por Que Blocos Curtos de Estudo Funcionam Melhor",
      text: "Research shows that {{breaking}} a big goal into small, clear steps reduces mental {{overload}}. When you focus on one task at a time for fifteen minutes, your brain stays {{engaged}} without burning out. Consistency {{outperforms}} occasional marathons.",
      words: {
        "breaking": { pt: "dividir / quebrar em partes", rule: "Gerúndio como sujeito da frase ('breaking a big goal...').", ex: "Breaking tasks down makes starting easier." },
        "overload": { pt: "sobrecarga", rule: "'Mental overload' = sobrecarga mental/cognitiva.", ex: "Too many tabs cause mental overload." },
        "engaged": { pt: "engajado / envolvido", rule: "Adjetivo que descreve atenção ativa e interesse.", ex: "Interactive quizzes keep learners engaged." },
        "outperforms": { pt: "supera / rende mais que", rule: "Verbo B2 muito útil para comparações de desempenho.", ex: "Daily practice outperforms cramming." }
      },
      questions: [
        { q: "Qual é a ideia central do texto?", opts: ["Estudar 5 horas seguidas é sempre melhor", "Constância em blocos curtos supera maratonas ocasionais", "Não se deve fazer pausas", "Listas longas reduzem sobrecarga"], ans: 1, exp: "'Consistency outperforms occasional marathons.'" },
        { q: "O que significa 'reduces mental overload'?", opts: ["Aumenta o estresse", "Reduz a sobrecarga mental", "Apaga a memória", "Exige mais tempo"], ans: 1, exp: "'overload' significa sobrecarga." }
      ]
    }
  ];

  var VERB_GROUPS = [
    {
      id: "vg_abc",
      badge: "Irregulares A-B-C",
      title: "3 formas diferentes (Presente • Passado • Particípio)",
      rule: "Regra em 20s: nestes verbos cada tempo muda de forma. Tente lembrar o passado e o particípio em voz alta ANTES de clicar em 'Revelar'.",
      verbs: [
        { id: "v_go", base: "go", past: "went", part: "gone", pt: "ir", ex: "I went to the park yesterday." },
        { id: "v_see", base: "see", past: "saw", part: "seen", pt: "ver", ex: "Have you seen that movie?" },
        { id: "v_write", base: "write", past: "wrote", part: "written", pt: "escrever", ex: "She wrote a short email." },
        { id: "v_take", base: "take", past: "took", part: "taken", pt: "pegar / levar", ex: "He took the bus to work." },
        { id: "v_speak", base: "speak", past: "spoke", part: "spoken", pt: "falar", ex: "We spoke in English for ten minutes." },
        { id: "v_give", base: "give", past: "gave", part: "given", pt: "dar", ex: "They gave me great advice." }
      ]
    },
    {
      id: "vg_abb",
      badge: "Irregulares A-B-B",
      title: "Passado e Particípio iguais (mais fácil de fixar!)",
      rule: "Regra em 20s: aqui o passado simples e o particípio são idênticos — aprendendo uma forma, você domina os dois tempos.",
      verbs: [
        { id: "v_make", base: "make", past: "made", part: "made", pt: "fazer / produzir", ex: "I made coffee this morning." },
        { id: "v_buy", base: "buy", past: "bought", part: "bought", pt: "comprar", ex: "We bought a new notebook." },
        { id: "v_think", base: "think", past: "thought", part: "thought", pt: "pensar", ex: "I thought the lesson was clear." },
        { id: "v_keep", base: "keep", past: "kept", part: "kept", pt: "manter / guardar", ex: "She kept practicing every day." },
        { id: "v_have", base: "have", past: "had", part: "had", pt: "ter", ex: "They had a great weekend." },
        { id: "v_find", base: "find", past: "found", part: "found", pt: "encontrar", ex: "He found the right answer." }
      ]
    },
    {
      id: "vg_ed",
      badge: "Regulares (-ed)",
      title: "Como pronunciar o -ed sem errar",
      rule: "Regra em 20s: só pronuncie uma sílaba extra (/ɪd/) quando o verbo termina com som de T ou D (want → wanted, need → needed). Nos demais, o 'e' é mudo!",
      verbs: [
        { id: "v_work", base: "work", past: "worked (/t/)", part: "worked", pt: "trabalhar", ex: "I worked from home today." },
        { id: "v_play", base: "play", past: "played (/d/)", part: "played", pt: "jogar / tocar", ex: "We played a quick game." },
        { id: "v_need", base: "need", past: "needed (/ɪd/)", part: "needed", pt: "precisar", ex: "She needed a short break." }
      ]
    }
  ];

  var VERB_QUIZ = [
    { q: "Complete no passado simples: 'Yesterday I ___ a short message to my manager.' (write)", opts: ["writed", "wrote", "written", "writing"], ans: 1, exp: "'Write' é irregular A-B-C: write → wrote (passado) → written (particípio)." },
    { q: "Complete com Present Perfect: 'Have you ever ___ London?' (see)", opts: ["saw", "see", "seen", "seeing"], ans: 2, exp: "Após 'have/has', usamos o particípio passado: 'seen'." },
    { q: "Qual forma completa: 'Last week we ___ a great book.' (buy)", opts: ["buyed", "bought", "brought", "buys"], ans: 1, exp: "'Buy' é irregular A-B-B: buy → bought → bought." },
    { q: "Em qual verbo o '-ed' ganha uma sílaba extra (/ɪd/) na pronúncia?", opts: ["worked", "played", "needed", "called"], ans: 2, exp: "'Need' termina em som de D, então 'needed' é pronunciado com /ɪd/." }
  ];

  var WORK_MODULES = [
    {
      id: "work_email",
      emoji: "✉️",
      level: "A2–B1",
      title: "E-mails Profissionais Rápidos",
      tip: "Regra em 20s: comece direto com o motivo ('I am writing to...'), seja curto e termine com uma chamada clara ('Please let me know...').",
      phrases: [
        { en: "I am writing to confirm our meeting tomorrow.", pt: "Escrevo para confirmar nossa reunião de amanhã." },
        { en: "Please find the updated file attached.", pt: "Segue em anexo o arquivo atualizado." },
        { en: "Please let me know if you have any questions.", pt: "Por favor, avise-me se tiver qualquer dúvida." }
      ],
      questions: [
        { q: "Como dizer 'Segue o arquivo em anexo' de forma profissional?", opts: ["Look the file here.", "Please find the file attached.", "File is inside.", "Take this file now."], ans: 1, exp: "'Please find the file attached' (ou 'I have attached the file') é o padrão profissional." },
        { q: "Qual frase fecha um e-mail com educação?", opts: ["Answer me fast.", "Please let me know if you have any questions.", "Bye forever.", "Don't ask anything."], ans: 1, exp: "'Please let me know if you have any questions' é claro e cortês." }
      ]
    },
    {
      id: "work_phone",
      emoji: "📞",
      level: "A2–B1",
      title: "Inglês ao Telefone",
      tip: "Regra em 20s: ao telefone, diga 'This is [seu nome]' em vez de 'I am [seu nome]', e não tenha vergonha de pedir para repetir devagar.",
      phrases: [
        { en: "Hello, this is Walace speaking. How can I help you?", pt: "Olá, aqui é o Walace falando. Como posso ajudar?" },
        { en: "Could you speak a bit more slowly, please?", pt: "Você poderia falar um pouco mais devagar, por favor?" },
        { en: "Hold on a moment, I will check that for you.", pt: "Aguarde um momento, vou verificar isso para você." }
      ],
      questions: [
        { q: "Como se identificar naturalmente numa ligação em inglês?", opts: ["I am Walace in the phone.", "This is Walace speaking.", "Me is Walace.", "Here stays Walace."], ans: 1, exp: "Em ligações, 'This is [nome] speaking' é a forma idiomática correta." },
        { q: "O que dizer se a pessoa falar rápido demais?", opts: ["Stop talking!", "Could you speak a bit more slowly, please?", "I don't know English.", "Repeat fast."], ans: 1, exp: "'Could you speak a bit more slowly, please?' é educado e funciona em qualquer contexto." }
      ]
    },
    {
      id: "work_meetings",
      emoji: "💻",
      level: "B1",
      title: "Reuniões Online",
      tip: "Regra em 20s: tenha 3 frases-chave prontas para testar áudio, pedir a palavra com calma e resumir o próximo passo.",
      phrases: [
        { en: "Can everyone hear me clearly?", pt: "Todos conseguem me ouvir com clareza?" },
        { en: "Sorry, you were on mute. Could you repeat that?", pt: "Desculpe, você estava no mudo. Poderia repetir?" },
        { en: "Just to recap, our next step is to test the update.", pt: "Só para recapitular, nosso próximo passo é testar a atualização." }
      ],
      questions: [
        { q: "Como avisar educadamente que alguém falou com o microfone desligado?", opts: ["You have no voice!", "Sorry, you were on mute.", "Turn on the noise.", "Your sound died."], ans: 1, exp: "'Sorry, you were on mute' é a frase padrão em chamadas online." },
        { q: "Qual expressão introduz um resumo final na reunião?", opts: ["Just to recap...", "Never mind...", "By accident...", "Out of nowhere..."], ans: 0, exp: "'Just to recap' = 'Só para recapitular'." }
      ]
    },
    {
      id: "work_interview",
      emoji: "🎯",
      level: "B1–B2",
      title: "Entrevista de Emprego",
      tip: "Regra em 20s: responda no formato curto Presente → Passado → Futuro (o que você faz hoje, o que já entregou e por que quer a vaga).",
      phrases: [
        { en: "I have experience working with teams and solving problems.", pt: "Tenho experiência trabalhando em equipe e resolvendo problemas." },
        { en: "I am eager to learn and take on new challenges.", pt: "Tenho muita vontade de aprender e assumir novos desafios." },
        { en: "Thank you for the opportunity. What are the next steps?", pt: "Obrigado pela oportunidade. Quais são os próximos passos?" }
      ],
      questions: [
        { q: "O que significa 'take on new challenges'?", opts: ["Fugir de desafios", "Assumir novos desafios", "Cancelar tarefas", "Repetir erros"], ans: 1, exp: "'Take on' é um phrasal verb que significa assumir/aceitar responsabilidades ou desafios." },
        { q: "Boa pergunta para fazer no final da entrevista:", opts: ["What are the next steps in the process?", "Can I leave now?", "Why is this taking so long?", "Do I have to work Mondays?"], ans: 0, exp: "Perguntar sobre os próximos passos demonstra interesse e organização." }
      ]
    }
  ];

  var US_UK_PAIRS = [
    { us: "elevator", uk: "lift", pt: "elevador", tip: "Vocabulário do dia a dia" },
    { us: "subway", uk: "underground / tube", pt: "metrô", tip: "Transporte urbano" },
    { us: "apartment", uk: "flat", pt: "apartamento", tip: "Moradia" },
    { us: "truck", uk: "lorry", pt: "caminhão", tip: "Trânsito e logística" },
    { us: "vacation", uk: "holiday", pt: "férias", tip: "Lazer e trabalho" },
    { us: "cookie", uk: "biscuit", pt: "biscoito", tip: "Alimentação" },
    { us: "trash / garbage", uk: "rubbish", pt: "lixo", tip: "Casa e rua" },
    { us: "schedule", uk: "schedule", pt: "agenda / cronograma", tip: "Pronúncia: EUA 'SKÉ-djul' × UK 'SHÉ-dyul'" },
    { us: "water", uk: "water", pt: "água", tip: "Pronúncia: EUA T suave ('wá-rer') × UK T marcado ('wó-tâ')" },
    { us: "can't", uk: "can't", pt: "não consigo / não posso", tip: "Pronúncia: EUA 'ként' × UK 'kânt'" }
  ];

  var DIPLOMAS = [
    { level: "A1", name: "Iniciante • Primeiros Passos", reqXp: 30, reqLessons: 3, color: "#0284c7", desc: "Cumprimentos, rotina, frases essenciais e primeiras leituras." },
    { level: "A2", name: "Básico • Dia a Dia e Viagem", reqXp: 80, reqLessons: 10, color: "#059669", desc: "E-mails simples, aeroporto, verbos irregulares e gírias comuns." },
    { level: "B1", name: "Intermediário • Trabalho e Conversa", reqXp: 140, reqLessons: 20, color: "#d97706", desc: "Reuniões, telefone, entrevista e leitura com autonomia." },
    { level: "B2", name: "Intermediário Alto • Fluência Prática", reqXp: 200, reqLessons: 32, color: "#7c3aed", desc: "Artigos completos, inglês profissional e domínio EUA × Reino Unido." }
  ];

  var localState = {
    selectedWord: {},
    readAns: {},
    revealedVerbs: {},
    verbQuizAns: {},
    workAns: {},
    accent: "en-US"
  };

  function esc(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function injectExtraStyles() {
    if (document.getElementById("walaceInglesPraticoStyles")) return;
    var st = document.createElement("style");
    st.id = "walaceInglesPraticoStyles";
    st.textContent = [
      ".wm-tabs { flex-wrap: nowrap !important; overflow-x: auto !important; -webkit-overflow-scrolling: touch; scrollbar-width: thin; }",
      "@media (min-width: 820px) { .wm-tabs { flex-wrap: wrap !important; overflow-x: visible !important; } }",
      ".wm-tab { flex: 0 0 auto; white-space: nowrap; }",
      ".wm-tab.active { background: #c2410c !important; border-color: #fdba74 !important; color: #ffffff !important; }",
      ".wm-intro { background: #172554; border: 1px solid rgba(56,189,248,0.4); border-radius: 14px; padding: 12px 14px; margin-bottom: 12px; font-size: 13.5px; color: #e2e8f0; line-height: 1.5; }",
      ".wm-intro strong { color: #fde047; }",
      ".wm-accent-bar { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 12px; }",
      ".wm-accent-btn { min-height: 44px; padding: 6px 12px; border-radius: 999px; border: 1px solid rgba(148,163,184,0.4); background: #1e293b; color: #e2e8f0; font-size: 12.5px; font-weight: 700; cursor: pointer; }",
      ".wm-accent-btn.active { background: #0284c7; border-color: #7dd3fc; color: #ffffff; }",
      ".wm-reading-text { background: #0f172a; border: 1px solid rgba(148,163,184,0.28); border-radius: 12px; padding: 12px; font-size: 15px; line-height: 1.75; color: #f8fafc; }",
      ".wm-word { display: inline; padding: 4px 8px; line-height: 2.1; margin: 0 1px; border-radius: 6px; border: 1px dashed #38bdf8; background: rgba(56,189,248,0.16); color: #7dd3fc; font: inherit; font-weight: 800; cursor: pointer; }",
      ".wm-word.selected, .wm-word:hover { background: #0284c7; color: #ffffff; border-style: solid; }",
      ".wm-concept-box { background: #0b2545; border: 1.5px solid #38bdf8; border-radius: 12px; padding: 10px 12px; font-size: 13px; color: #e2e8f0; line-height: 1.45; display: flex; flex-direction: column; gap: 6px; }",
      ".wm-concept-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }",
      ".wm-verb-row { background: #0f172a; border: 1px solid rgba(148,163,184,0.25); border-radius: 12px; padding: 10px 12px; display: flex; flex-direction: column; gap: 6px; }",
      ".wm-verb-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }",
      ".wm-verb-forms { font-size: 14px; font-weight: 800; color: #4ade80; }",
      ".wm-reveal-btn { min-height: 44px; padding: 6px 12px; border-radius: 10px; border: 1px solid rgba(250,204,21,0.55); background: #1e293b; color: #fde047; font-size: 12.5px; font-weight: 800; cursor: pointer; }",
      ".wm-usuk-row { background: #0f172a; border: 1px solid rgba(148,163,184,0.25); border-radius: 12px; padding: 10px 12px; display: flex; flex-direction: column; gap: 6px; }",
      ".wm-usuk-btns { display: flex; gap: 8px; flex-wrap: wrap; }",
      ".wm-dip-card { background: #1e293b; border: 1.5px solid rgba(148,163,184,0.3); border-radius: 16px; padding: 14px; display: flex; flex-direction: column; gap: 8px; }",
      ".wm-dip-card.unlocked { border-color: #4ade80; background: linear-gradient(160deg, #0f172a, #14532d 160%); }",
      ".wm-bar-track { width: 100%; height: 10px; border-radius: 999px; background: #0f172a; overflow: hidden; }",
      ".wm-bar-fill { height: 100%; border-radius: 999px; transition: width .25s ease; }",
      ".wm-print-btn { min-height: 44px; padding: 8px 14px; border-radius: 12px; border: 1px solid #4ade80; background: #15803d; color: #ffffff; font-weight: 800; font-size: 13px; cursor: pointer; }",
      "@media (prefers-reduced-motion: reduce) { .wm-bar-fill, .wm-tab, .wm-word { transition: none !important; animation: none !important; } }"
    ].join("\n");
    document.head.appendChild(st);
  }

  function countCompletedMainLessons() {
    var total = 0;
    try {
      for (var i = 0; i < window.localStorage.length; i++) {
        var k = window.localStorage.key(i);
        if (!k || (k !== "walace-done" && k.indexOf("walace-bot-v11:") !== 0)) continue;
        var raw = window.localStorage.getItem(k);
        if (!raw) continue;
        if (k === "walace-done" || k.indexOf("done") !== -1 || k.indexOf("progress") !== -1 || k.indexOf("state") !== -1) {
          try {
            var parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) total = Math.max(total, parsed.length);
            else if (parsed && typeof parsed === "object") {
              if (Array.isArray(parsed.done)) total = Math.max(total, parsed.done.length);
              else if (parsed.done && typeof parsed.done === "object") total = Math.max(total, Object.keys(parsed.done).filter(function (id) { return !!parsed.done[id]; }).length);
              else if (parsed.completed && typeof parsed.completed === "object") total = Math.max(total, Object.keys(parsed.completed).filter(function (id) { return !!parsed.completed[id]; }).length);
              else total = Math.max(total, Object.keys(parsed).filter(function (id) { return !!parsed[id]; }).length);
            }
          } catch (_) {}
        }
      }
    } catch (_) {}
    return total;
  }

  function renderInteractiveText(reading) {
    var selKey = localState.selectedWord[reading.id] || "";
    return esc(reading.text).replace(/\{\{([^}]+)\}\}/g, function (_, word) {
      var cls = "wm-word" + (selKey === word ? " selected" : "");
      return '<button type="button" class="' + cls + '" data-rid="' + esc(reading.id) + '" data-word="' + esc(word) + '">' + esc(word) + "</button>";
    });
  }

  function plainReadingText(text) {
    return String(text || "").replace(/\{\{([^}]+)\}\}/g, "$1");
  }

  function printDiploma(dip, xp, doneLessons) {
    try {
      var today = new Date().toLocaleDateString("pt-BR");
      var certHtml = [
        "<!doctype html><html lang='pt-BR'><head><meta charset='utf-8'><title>Certificado Walace Bot — " + esc(dip.level) + "</title>",
        "<style>body{font-family:system-ui,-apple-system,sans-serif;background:#f8fafc;color:#0f172a;padding:32px;display:grid;place-items:center;}",
        ".cert{max-width:680px;width:100%;background:#fff;border:6px solid " + dip.color + ";border-radius:20px;padding:36px;text-align:center;box-shadow:0 12px 32px rgba(15,23,42,.12);}",
        ".lvl{display:inline-block;padding:6px 16px;border-radius:999px;background:" + dip.color + ";color:#fff;font-weight:800;font-size:15px;}",
        "h1{margin:16px 0 8px;font-size:28px;}p{color:#334155;font-size:16px;line-height:1.5;}.meta{margin-top:24px;font-size:13px;color:#64748b;}",
        "@media print{body{background:#fff;padding:0;}.noprint{display:none;}}</style></head><body>",
        "<div class='cert'><span class='lvl'>CERTIFICADO DE INGLÊS • NÍVEL " + esc(dip.level) + "</span>",
        "<h1>Walace Bot 2.0</h1>",
        "<p><strong>" + esc(dip.name) + "</strong></p>",
        "<p>" + esc(dip.desc) + "</p>",
        "<p>Progresso registrado: <strong>" + xp + " XP</strong> em Materiais • <strong>" + doneLessons + "</strong> lições concluídas na trilha.</p>",
        "<div class='meta'>Emitido em " + esc(today) + " • Prática focada e acessível em inglês</div>",
        "<p class='noprint' style='margin-top:20px;'><button onclick='window.print()' style='padding:10px 18px;border:0;border-radius:10px;background:#0f172a;color:#fff;font-weight:700;cursor:pointer;'>Imprimir / Salvar em PDF</button></p>",
        "</div></body></html>"
      ].join("");
      var w = window.open("", "_blank", "width=820,height=600");
      if (w) {
        w.document.write(certHtml);
        w.document.close();
      } else {
        var blob = new Blob([certHtml], { type: "text/html;charset=utf-8" });
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = "certificado-walace-bot-" + String(dip.level || "en").toLowerCase() + ".html";
        document.body.appendChild(a);
        a.click();
        setTimeout(function () { URL.revokeObjectURL(url); if (a.parentNode) a.parentNode.removeChild(a); }, 1000);
      }
    } catch (_) {}
  }

  function renderReadings(body, api) {
    var html = [
      '<div class="wm-intro"><strong>📖 Leituras Guiadas (A1–B2):</strong> toque em qualquer palavra destacada em azul para ver tradução, regra de uso e áudio sem sair da tela.</div>',
      '<div class="wm-accent-bar">',
      '  <span style="font-size:12.5px;font-weight:700;color:#cbd5e1;">Sotaque do áudio:</span>',
      '  <button type="button" class="wm-accent-btn' + (localState.accent === "en-US" ? " active" : "") + '" data-accent="en-US">🇺🇸 Inglês EUA</button>',
      '  <button type="button" class="wm-accent-btn' + (localState.accent === "en-GB" ? " active" : "") + '" data-accent="en-GB">🇬🇧 Inglês Reino Unido</button>',
      '</div>',
      '<div class="wm-grid">'
    ];

    for (var i = 0; i < READINGS.length; i++) {
      var r = READINGS[i];
      var selWord = localState.selectedWord[r.id];
      var info = selWord && r.words[selWord] ? r.words[selWord] : null;
      var conceptHtml = info ? [
        '<div class="wm-concept-box" role="status">',
        '  <div class="wm-concept-top">',
        '    <span><strong>' + esc(selWord) + '</strong> → <span style="color:#fde047;font-weight:800;">' + esc(info.pt) + '</span></span>',
        '    <button type="button" class="wm-speak" data-say-accent="' + esc(selWord + ". " + info.ex) + '">🔊 Ouvir palavra</button>',
        '  </div>',
        '  <div><strong>Regra:</strong> ' + esc(info.rule) + '</div>',
        '  <div><strong>Exemplo:</strong> ' + esc(info.ex) + '</div>',
        '</div>'
      ].join("") : '<div class="wm-fb">💡 Dica: toque numa palavra destacada acima para abrir o significado aqui.</div>';

      var qsHtml = r.questions.map(function (q, qi) {
        var key = r.id + "_" + qi;
        var chosen = localState.readAns[key];
        var answered = typeof chosen === "number";
        var opts = q.opts.map(function (o, oi) {
          var cls = "wm-opt";
          if (answered) {
            if (oi === q.ans) cls += " ok";
            else if (oi === chosen) cls += " no";
          }
          return '<button type="button" class="' + cls + '" data-rk="' + key + '" data-ri="' + i + '" data-qi="' + qi + '" data-oi="' + oi + '">' + esc(o) + '</button>';
        }).join("");
        return '<p class="wm-q">' + (qi + 1) + ". " + esc(q.q) + '</p><div class="wm-opts">' + opts + '</div>' +
          (answered ? '<div class="wm-fb">' + (chosen === q.ans ? "✅ Correto! " : "❌ Quase! ") + esc(q.exp) + '</div>' : '');
      }).join("");

      html.push([
        '<div class="wm-card">',
        '  <div class="wm-card-top">',
        '    <span class="wm-badge">' + esc(r.level) + ' • ' + esc(r.category) + '</span>',
        '    <button type="button" class="wm-speak" data-say-accent="' + esc(plainReadingText(r.text)) + '">🔊 Ouvir texto</button>',
        '  </div>',
        '  <p class="wm-en">' + esc(r.title) + '</p>',
        '  <p class="wm-pt">' + esc(r.ptTitle) + '</p>',
        '  <div class="wm-reading-text">' + renderInteractiveText(r) + '</div>',
        conceptHtml,
        qsHtml,
        '</div>'
      ].join(""));
    }
    html.push("</div>");
    body.innerHTML = html.join("");

    body.querySelectorAll("[data-accent]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        localState.accent = this.getAttribute("data-accent") || "en-US";
        api.rerender();
      });
    });
    body.querySelectorAll("[data-word]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var rid = this.getAttribute("data-rid");
        var w = this.getAttribute("data-word");
        localState.selectedWord[rid] = (localState.selectedWord[rid] === w) ? "" : w;
        api.rerender();
      });
    });
    body.querySelectorAll("[data-say-accent]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        api.speak(this.getAttribute("data-say-accent"), localState.accent);
      });
    });
    body.querySelectorAll("[data-rk]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = this.getAttribute("data-rk");
        var ri = Number(this.getAttribute("data-ri"));
        var qi = Number(this.getAttribute("data-qi"));
        var oi = Number(this.getAttribute("data-oi"));
        var already = typeof localState.readAns[key] === "number";
        localState.readAns[key] = oi;
        if (!already && oi === READINGS[ri].questions[qi].ans) api.addXp(10);
        api.rerender();
      });
    });
  }

  function renderVerbs(body, api) {
    var html = [
      '<div class="wm-intro"><strong>🔄 Verbos &amp; Conjugação (Recordação Ativa):</strong> tente lembrar o passado e o particípio antes de revelar. Depois responda ao mini-quiz no fim.</div>',
      '<div class="wm-grid">'
    ];
    VERB_GROUPS.forEach(function (g) {
      var rows = g.verbs.map(function (v) {
        var open = !!localState.revealedVerbs[v.id];
        return [
          '<div class="wm-verb-row">',
          '  <div class="wm-verb-head">',
          '    <span><strong style="font-size:16px;color:#fff;">' + esc(v.base) + '</strong> <span style="color:#fde68a;">(' + esc(v.pt) + ')</span></span>',
          '    <div style="display:flex;gap:6px;">',
          '      <button type="button" class="wm-reveal-btn" data-vrev="' + esc(v.id) + '">' + (open ? "🙈 Ocultar" : "👁️ Revelar formas") + '</button>',
          '      <button type="button" class="wm-speak" data-say-v="' + esc(v.base + ", " + v.past.replace(/\s*\([^)]*\)/g, "") + ", " + v.part + ". " + v.ex) + '">🔊</button>',
          '    </div>',
          '  </div>',
          (open ? '<div class="wm-verb-forms">' + esc(v.base) + ' → ' + esc(v.past) + ' → ' + esc(v.part) + '</div><div class="wm-fb"><strong>Exemplo:</strong> ' + esc(v.ex) + '</div>' : '<div class="wm-fb">Pense no passado e particípio antes de tocar em "Revelar formas".</div>'),
          '</div>'
        ].join("");
      }).join("");
      html.push([
        '<div class="wm-card">',
        '  <div class="wm-card-top"><span class="wm-badge">' + esc(g.badge) + '</span></div>',
        '  <p class="wm-en">' + esc(g.title) + '</p>',
        '  <div class="wm-ex">' + esc(g.rule) + '</div>',
        rows,
        '</div>'
      ].join(""));
    });

    var quizRows = VERB_QUIZ.map(function (q, qi) {
      var chosen = localState.verbQuizAns[qi];
      var answered = typeof chosen === "number";
      var opts = q.opts.map(function (o, oi) {
        var cls = "wm-opt";
        if (answered) {
          if (oi === q.ans) cls += " ok";
          else if (oi === chosen) cls += " no";
        }
        return '<button type="button" class="' + cls + '" data-vqi="' + qi + '" data-voi="' + oi + '">' + esc(o) + '</button>';
      }).join("");
      return '<p class="wm-q">' + (qi + 1) + ". " + esc(q.q) + '</p><div class="wm-opts">' + opts + '</div>' +
        (answered ? '<div class="wm-fb">' + (chosen === q.ans ? "✅ Correto! " : "❌ Quase! ") + esc(q.exp) + '</div>' : '');
    }).join("");

    html.push([
      '<div class="wm-card">',
      '  <div class="wm-card-top"><span class="wm-badge">Prática Rápida • +10 XP</span></div>',
      '  <p class="wm-en">📝 Quiz de Conjugação</p>',
      quizRows,
      '</div>',
      '</div>'
    ].join(""));
    body.innerHTML = html.join("");

    body.querySelectorAll("[data-vrev]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = this.getAttribute("data-vrev");
        localState.revealedVerbs[id] = !localState.revealedVerbs[id];
        api.rerender();
      });
    });
    body.querySelectorAll("[data-say-v]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        api.speak(this.getAttribute("data-say-v"), "en-US");
      });
    });
    body.querySelectorAll("[data-vqi]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var qi = Number(this.getAttribute("data-vqi"));
        var oi = Number(this.getAttribute("data-voi"));
        var already = typeof localState.verbQuizAns[qi] === "number";
        localState.verbQuizAns[qi] = oi;
        if (!already && oi === VERB_QUIZ[qi].ans) api.addXp(10);
        api.rerender();
      });
    });
  }

  function renderWork(body, api) {
    var html = [
      '<div class="wm-intro"><strong>💼 Inglês no Trabalho:</strong> 4 micro-aulas de 2 minutos para situações reais (e-mails, telefone, reuniões online e entrevista).</div>',
      '<div class="wm-grid">'
    ];
    WORK_MODULES.forEach(function (m, mi) {
      var phrasesHtml = m.phrases.map(function (p) {
        return '<div class="wm-ex" style="display:flex;justify-content:space-between;align-items:center;gap:8px;"><span><strong>' + esc(p.en) + '</strong><br>' + esc(p.pt) + '</span><button type="button" class="wm-speak" data-say-w="' + esc(p.en) + '">🔊</button></div>';
      }).join("");
      var qsHtml = m.questions.map(function (q, qi) {
        var key = m.id + "_" + qi;
        var chosen = localState.workAns[key];
        var answered = typeof chosen === "number";
        var opts = q.opts.map(function (o, oi) {
          var cls = "wm-opt";
          if (answered) {
            if (oi === q.ans) cls += " ok";
            else if (oi === chosen) cls += " no";
          }
          return '<button type="button" class="' + cls + '" data-wk="' + key + '" data-mi="' + mi + '" data-qi="' + qi + '" data-oi="' + oi + '">' + esc(o) + '</button>';
        }).join("");
        return '<p class="wm-q">' + (qi + 1) + ". " + esc(q.q) + '</p><div class="wm-opts">' + opts + '</div>' +
          (answered ? '<div class="wm-fb">' + (chosen === q.ans ? "✅ Correto! " : "❌ Quase! ") + esc(q.exp) + '</div>' : '');
      }).join("");
      html.push([
        '<div class="wm-card">',
        '  <div class="wm-card-top">',
        '    <p class="wm-en">' + m.emoji + ' ' + esc(m.title) + '</p>',
        '    <span class="wm-badge">' + esc(m.level) + '</span>',
        '  </div>',
        '  <div class="wm-ex">' + esc(m.tip) + '</div>',
        phrasesHtml,
        qsHtml,
        '</div>'
      ].join(""));
    });
    html.push("</div>");
    body.innerHTML = html.join("");

    body.querySelectorAll("[data-say-w]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        api.speak(this.getAttribute("data-say-w"), "en-US");
      });
    });
    body.querySelectorAll("[data-wk]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = this.getAttribute("data-wk");
        var mi = Number(this.getAttribute("data-mi"));
        var qi = Number(this.getAttribute("data-qi"));
        var oi = Number(this.getAttribute("data-oi"));
        var already = typeof localState.workAns[key] === "number";
        localState.workAns[key] = oi;
        if (!already && oi === WORK_MODULES[mi].questions[qi].ans) api.addXp(10);
        api.rerender();
      });
    });
  }

  function renderExtras(body, api) {
    var xp = api.getXp();
    var doneLessons = countCompletedMainLessons();
    var dipCards = DIPLOMAS.map(function (d, idx) {
      var pctXp = Math.min(100, Math.round((xp / d.reqXp) * 100));
      var pctLes = Math.min(100, Math.round((doneLessons / d.reqLessons) * 100));
      var pct = Math.max(pctXp, pctLes);
      var unlocked = xp >= d.reqXp || doneLessons >= d.reqLessons;
      return [
        '<div class="wm-dip-card' + (unlocked ? " unlocked" : "") + '">',
        '  <div class="wm-card-top">',
        '    <span class="wm-badge" style="background:' + d.color + ';">Nível ' + esc(d.level) + '</span>',
        '    <span style="font-size:12px;font-weight:800;color:' + (unlocked ? "#4ade80" : "#cbd5e1") + ';">' + (unlocked ? "🏆 Desbloqueado" : pct + "% concluído") + '</span>',
        '  </div>',
        '  <p class="wm-en" style="font-size:16px;">🎓 ' + esc(d.name) + '</p>',
        '  <p class="wm-fb">' + esc(d.desc) + '</p>',
        '  <div class="wm-bar-track"><div class="wm-bar-fill" style="width:' + pct + '%;background:' + d.color + ';"></div></div>',
        '  <div class="wm-fb">Meta: <strong>' + d.reqXp + ' XP</strong> em Materiais (atual: ' + xp + ') ou <strong>' + d.reqLessons + '</strong> lições concluídas (atual: ' + doneLessons + ').</div>',
        (unlocked ? '<button type="button" class="wm-print-btn" data-dip="' + idx + '">🖨️ Imprimir / Salvar Certificado ' + esc(d.level) + '</button>' : ''),
        '</div>'
      ].join("");
    }).join("");

    var usUkRows = US_UK_PAIRS.map(function (p) {
      return [
        '<div class="wm-usuk-row">',
        '  <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;">',
        '    <strong style="color:#fde047;">' + esc(p.pt) + '</strong>',
        '    <span style="font-size:12px;color:#94a3b8;">' + esc(p.tip) + '</span>',
        '  </div>',
        '  <div class="wm-usuk-btns">',
        '    <button type="button" class="wm-speak" data-pair-say="' + esc(p.us) + '" data-pair-lang="en-US">🇺🇸 EUA: ' + esc(p.us) + '</button>',
        '    <button type="button" class="wm-speak" data-pair-say="' + esc(p.uk) + '" data-pair-lang="en-GB">🇬🇧 UK: ' + esc(p.uk) + '</button>',
        '  </div>',
        '</div>'
      ].join("");
    }).join("");

    body.innerHTML = [
      '<div class="wm-intro"><strong>🎓 Diplomas por Nível (A1–B2) &amp; 🇺🇸🇬🇧 Comparador EUA × Reino Unido:</strong> acompanhe sua evolução e compare vocabulário e pronúncia dos dois sotaques.</div>',
      '<h3 style="margin:6px 0 10px;font-size:16px;color:#f8fafc;">🎓 Seus Diplomas de Inglês</h3>',
      '<div class="wm-grid" style="margin-bottom:16px;">' + dipCards + '</div>',
      '<h3 style="margin:6px 0 10px;font-size:16px;color:#f8fafc;">🇺🇸🇬🇧 Comparador EUA × Reino Unido (toque para ouvir)</h3>',
      '<div class="wm-grid">' + usUkRows + '</div>'
    ].join("");

    body.querySelectorAll("[data-dip]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var idx = Number(this.getAttribute("data-dip"));
        printDiploma(DIPLOMAS[idx], xp, doneLessons);
      });
    });
    body.querySelectorAll("[data-pair-say]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        api.speak(this.getAttribute("data-pair-say"), this.getAttribute("data-pair-lang") || "en-US");
      });
    });
  }

  window.WalaceInglesPratico = {
    renderTab: function (tab, body, api) {
      injectExtraStyles();
      if (tab === "readings") { renderReadings(body, api); return true; }
      if (tab === "verbs") { renderVerbs(body, api); return true; }
      if (tab === "work") { renderWork(body, api); return true; }
      if (tab === "extras") { renderExtras(body, api); return true; }
      return false;
    }
  };
})();
