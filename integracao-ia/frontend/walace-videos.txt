(function () {
  "use strict";

  if (window.__walaceVideosLoaded) return;
  window.__walaceVideosLoaded = true;

  var STORAGE_KEY = "walace_videos_progress_v2";
  var WORKER_CHAT_URL = ["https:", "", "walace-bot-2-0-definitivo.walace-baieta2017.workers.dev", "api", "chat"].join("/");
  var YT_EMBED_BASE = ["https:", "", "www.youtube-nocookie.com", "embed", ""].join("/");
  var YT_WATCH_BASE = ["https:", "", "www.youtube.com", "watch?v="].join("/");

  var VIDEOS = [
    {
      id: "a1-easy-conv",
      ytId: "VfEnAUDUBz0",
      channel: "Easy English with Daisy",
      level: "A1",
      levelLabel: "A1 Iniciante",
      title: "Easy English Conversation",
      ptTitle: "Conversa Fácil para Iniciantes",
      duration: "0:16",
      category: "Dia a Dia",
      theme: "linear-gradient(135deg, #7c2d12 0%, #c2410c 50%, #f59e0b 100%)",
      icon: "☕",
      vocab: [
        { en: "Can I have...", pt: "Posso pedir..." },
        { en: "To go", pt: "Para viagem" },
        { en: "Anything else?", pt: "Mais alguma coisa?" }
      ],
      scenes: [
        { icon: "👋", speaker: "Barista", en: "Good morning! What can I get for you today?", pt: "Bom dia! O que posso trazer para você hoje?" },
        { icon: "☕", speaker: "Alex", en: "Hi! Can I have a medium iced coffee, please?", pt: "Oi! Posso pedir um café gelado médio, por favor?" },
        { icon: "🥐", speaker: "Barista", en: "Sure! For here or to go? Anything else?", pt: "Claro! Para beber aqui ou para viagem? Mais alguma coisa?" },
        { icon: "💳", speaker: "Alex", en: "To go, please. That is all. Thank you!", pt: "Para viagem, por favor. É só isso. Obrigado!" }
      ],
      questions: [
        {
          q: "Qual é o objetivo principal de vídeos curtos de conversação A1?",
          options: ["Decorar regras complexas", "Treinar frases reais e pronúncia do dia a dia", "Ler textos acadêmicos", "Traduzir contratos"],
          answer: 1,
          explain: "Curtas de conversação A1 focam em frases práticas e pronúncia natural do cotidiano."
        },
        {
          q: "O que significa a expressão 'to go' ao fazer um pedido?",
          options: ["Para consumir ali mesmo", "Para dividir", "Para viagem", "Sem açúcar"],
          answer: 2,
          explain: "'For here or to go?' significa 'Para consumir aqui ou para viagem?'."
        },
        {
          q: "Qual frase encerra um pedido de forma educada em inglês?",
          options: ["Anything else?", "Good morning!", "That is all, thank you.", "For here."],
          answer: 2,
          explain: "'That is all, thank you' significa 'É só isso, obrigado(a)'."
        }
      ]
    },
    {
      id: "a1-daily-routine",
      ytId: "bq6GBbh3uhU",
      channel: "BBC Learning English",
      level: "A1",
      levelLabel: "A1 Iniciante",
      title: "Daily Routine (BBC)",
      ptTitle: "Rotina Diária em Inglês",
      duration: "4:57",
      category: "Rotina",
      theme: "linear-gradient(135deg, #0369a1 0%, #0284c7 50%, #38bdf8 100%)",
      icon: "🌅",
      vocab: [
        { en: "Wake up", pt: "Acordar" },
        { en: "Have breakfast", pt: "Tomar café da manhã" },
        { en: "Go to work", pt: "Ir trabalhar" }
      ],
      scenes: [
        { icon: "⏰", speaker: "Maya", en: "I usually wake up at seven o'clock every morning.", pt: "Eu geralmente acordo às sete horas toda manhã." },
        { icon: "🪥", speaker: "Maya", en: "First, I wash my face and brush my teeth.", pt: "Primeiro, eu lavo o rosto e escovo os dentes." },
        { icon: "🍳", speaker: "Maya", en: "Then I have breakfast and drink orange juice.", pt: "Depois eu tomo café da manhã e bebo suco de laranja." },
        { icon: "🚌", speaker: "Maya", en: "At eight o'clock, I leave home to go to work.", pt: "Às oito horas, eu saio de casa para ir trabalhar." }
      ],
      questions: [
        {
          q: "Qual expressão em inglês significa 'tomar café da manhã'?",
          options: ["Take coffee", "Have breakfast", "Make morning", "Drink lunch"],
          answer: 1,
          explain: "Em inglês usamos 'have breakfast' (e não 'take breakfast')."
        },
        {
          q: "O que significa o phrasal verb 'wake up'?",
          options: ["Ir dormir", "Acordar", "Escovar os dentes", "Sair de casa"],
          answer: 1,
          explain: "'Wake up' significa acordar; 'get up' significa levantar da cama."
        },
        {
          q: "Qual tempo verbal usamos para falar de rotina diária?",
          options: ["Simple Present (I wake up)", "Simple Past (I woke up)", "Future (I will wake)", "Past Continuous"],
          answer: 0,
          explain: "Hábitos e rotinas sempre usam o Simple Present (I wake up, I work, I study)."
        }
      ]
    },
    {
      id: "a2-american-accent",
      ytId: "YP-nfVbjKNs",
      channel: "Speak English Fluently",
      level: "A2",
      levelLabel: "A2 Básico",
      title: "American Pronunciation",
      ptTitle: "Pronúncia Americana Natural",
      duration: "0:14",
      category: "Pronúncia",
      theme: "linear-gradient(135deg, #065f46 0%, #059669 50%, #34d399 100%)",
      icon: "🇺🇸",
      vocab: [
        { en: "Better -> bedder", pt: "T suave entre vogais" },
        { en: "Later -> lay-der", pt: "Mais tarde" },
        { en: "Twenty -> twen-ny", pt: "Vinte (fala rápida)" }
      ],
      scenes: [
        { icon: "🗣️", speaker: "Coach", en: "In American English, T between vowels often sounds like a soft D.", pt: "No inglês americano, o T entre vogais costuma soar como um D suave." },
        { icon: "💧", speaker: "Coach", en: "Words like better, water, and later sound smoother.", pt: "Palavras como better, water e later soam mais fluidas." },
        { icon: "🔢", speaker: "Coach", en: "In fast speech, twenty often sounds like twenny.", pt: "Na fala rápida, twenty costuma soar como twenny." },
        { icon: "✨", speaker: "Coach", en: "Practice these words daily to sound more natural!", pt: "Pratique essas palavras diariamente para soar mais natural!" }
      ],
      questions: [
        {
          q: "Como o som do 'T' em 'better' e 'later' costuma soar no inglês americano?",
          options: ["Como um 'S' forte", "Como um 'D' ou 'R' suave (flap T)", "Mudo em todas as palavras", "Como 'CH'"],
          answer: 1,
          explain: "É o famoso 'Flap T': entre vogais, soa parecido com um D/R rápido ('bedder', 'lay-der')."
        },
        {
          q: "Como nativos costumam pronunciar 'twenty' na fala rápida?",
          options: ["Twen-tee-one", "Twen-ny", "Too-en-ti", "Twee"],
          answer: 1,
          explain: "Após o 'N', o 'T' frequentemente suaviza ou some: 'twen-ny', 'in-er-net'."
        },
        {
          q: "Qual palavra do vídeo segue a mesma regra de 'better'?",
          options: ["Cat", "Matter", "Top", "Stop"],
          answer: 1,
          explain: "'Matter' tem T entre vogais e soa parecido com 'madder' no inglês americano."
        }
      ]
    },
    {
      id: "a2-speak-faster",
      ytId: "WR1HW_DTNgo",
      channel: "Learn with Ashmeet",
      level: "A2",
      levelLabel: "A2 Básico",
      title: "Speak English Faster",
      ptTitle: "Fale Inglês com Mais Fluidez",
      duration: "0:17",
      category: "Fluência",
      theme: "linear-gradient(135deg, #4c1d95 0%, #7c3aed 50%, #a78bfa 100%)",
      icon: "⚡",
      vocab: [
        { en: "Blend words", pt: "Conectar palavras na fala" },
        { en: "Sounds great!", pt: "Parece ótimo!" },
        { en: "What are you doing?", pt: "O que você está fazendo?" }
      ],
      scenes: [
        { icon: "⚡", speaker: "Ashmeet", en: "Native speakers connect words together smoothly.", pt: "Falantes nativos conectam as palavras suavemente." },
        { icon: "🎤", speaker: "Ashmeet", en: "Instead of pausing after every word, link the ending sound to the next vowel.", pt: "Em vez de pausar após cada palavra, ligue o som final à vogal seguinte." },
        { icon: "🗣️", speaker: "Ashmeet", en: "Repeat short phrases aloud to train your rhythm.", pt: "Repita frases curtas em voz alta para treinar seu ritmo." },
        { icon: "🚀", speaker: "Ashmeet", en: "Soon your English will sound much more natural!", pt: "Logo seu inglês vai soar muito mais natural!" }
      ],
      questions: [
        {
          q: "O que ajuda o inglês falado a soar mais fluido e rápido?",
          options: ["Pausar após cada sílaba", "Conectar os sons finais às palavras seguintes (linking)", "Falar sem respirar", "Evitar contrações"],
          answer: 1,
          explain: "O 'connected speech' (ligar sons entre palavras) é o segredo da fluência natural."
        },
        {
          q: "Qual técnica simples melhora ritmo e pronúncia todos os dias?",
          options: ["Apenas ler em silêncio", "Repetir frases curtas em voz alta (shadowing)", "Traduzir palavra por palavra", "Estudar só uma vez por mês"],
          answer: 1,
          explain: "Repetir em voz alta (shadowing) treina ouvido, ritmo e memória muscular."
        },
        {
          q: "O que significa 'Sounds great!' em uma conversa?",
          options: ["O som está alto", "Parece ótimo / Combinado!", "Não entendi", "Repita por favor"],
          answer: 1,
          explain: "'Sounds great!' é uma resposta super natural para concordar com uma ideia ou plano."
        }
      ]
    },
    {
      id: "b1-listening-check",
      ytId: "nh7DNTtiPiM",
      channel: "Fluent English Stories",
      level: "B1",
      levelLabel: "B1 Intermediário",
      title: "B1 Listening Challenge",
      ptTitle: "Desafio de Escuta Nível B1",
      duration: "0:33",
      category: "Escuta Ativa",
      theme: "linear-gradient(135deg, #1e3a8a 0%, #1d4ed8 50%, #60a5fa 100%)",
      icon: "🎧",
      vocab: [
        { en: "Read along", pt: "Ler acompanhando o áudio" },
        { en: "Boost fluency", pt: "Impulsionar a fluência" },
        { en: "Everyday context", pt: "Contexto do dia a dia" }
      ],
      scenes: [
        { icon: "📖", speaker: "Narrator", en: "Listening and reading at the same time strengthens your comprehension.", pt: "Ouvir e ler ao mesmo tempo fortalece sua compreensão." },
        { icon: "🎧", speaker: "Narrator", en: "First, listen once without looking at the translation.", pt: "Primeiro, ouça uma vez sem olhar a tradução." },
        { icon: "🔁", speaker: "Narrator", en: "Then replay the clip and repeat the key expressions out loud.", pt: "Depois repita o vídeo e fale as expressões-chave em voz alta." },
        { icon: "🌟", speaker: "Narrator", en: "Understanding short stories smoothly is a great sign of B1 level!", pt: "Entender histórias curtas com fluidez é um ótimo sinal de nível B1!" }
      ],
      questions: [
        {
          q: "Qual é a melhor ordem para praticar com um vídeo curto de inglês?",
          options: ["Só ler a tradução em português", "Ouvir primeiro, depois checar legenda e repetir em voz alta", "Pular o áudio", "Anotar sem escutar"],
          answer: 1,
          explain: "Ouvir primeiro ativa a escuta real; depois a legenda confirma o que você captou."
        },
        {
          q: "O que significa a expressão 'read along'?",
          options: ["Ler sozinho", "Ler acompanhando o áudio", "Ler muito rápido", "Parar de ler"],
          answer: 1,
          explain: "'Read along' significa acompanhar o texto escrito enquanto escuta a narração."
        },
        {
          q: "O que significa 'boost fluency'?",
          options: ["Atrasar o aprendizado", "Impulsionar/acelerar a fluência", "Esquecer vocabulário", "Trocar de idioma"],
          answer: 1,
          explain: "'Boost' significa impulsionar, dar um salto ou melhorar rapidamente."
        }
      ]
    },
    {
      id: "b1-filler-phrases",
      ytId: "2s7aIRVMkNw",
      channel: "Let's Talk",
      level: "B1",
      levelLabel: "B1 Intermediário",
      title: "Stop Saying Umm...",
      ptTitle: "Fale Sem Travar (Filler Phrases)",
      duration: "0:45",
      category: "Conversação",
      theme: "linear-gradient(135deg, #831843 0%, #be185d 50%, #f472b6 100%)",
      icon: "💬",
      vocab: [
        { en: "Let me think...", pt: "Deixe-me pensar..." },
        { en: "That's a great question", pt: "Essa é uma ótima pergunta" },
        { en: "In other words...", pt: "Em outras palavras..." }
      ],
      scenes: [
        { icon: "🤔", speaker: "Ananya", en: "Do you get stuck saying umm and uhh while speaking English?", pt: "Você trava dizendo 'umm' e 'uhh' quando fala inglês?" },
        { icon: "💡", speaker: "Ananya", en: "Replace hesitation with natural phrases like 'Let me think for a second'.", pt: "Substitua a hesitação por frases naturais como 'Let me think for a second'." },
        { icon: "🗣️", speaker: "Ananya", en: "You can also say 'That's a great question' to buy yourself time.", pt: "Você também pode dizer 'That's a great question' para ganhar tempo." },
        { icon: "🏆", speaker: "Ananya", en: "These smart fillers make you sound calm and confident!", pt: "Essas expressões de transição fazem você soar calmo e confiante!" }
      ],
      questions: [
        {
          q: "Para que servem as 'filler phrases' em inglês?",
          options: ["Para encerrar a conversa", "Para ganhar tempo de forma natural enquanto organiza a ideia", "Para traduzir textos", "Para falar mais baixo"],
          answer: 1,
          explain: "Filler phrases substituem 'umm/uhh' e mantêm a conversa fluindo com confiança."
        },
        {
          q: "Qual frase você pode usar para ganhar uns segundos após uma pergunta difícil?",
          options: ["That's a great question, let me think.", "Goodbye!", "I don't know nothing.", "Stop talking."],
          answer: 0,
          explain: "'That's a great question, let me think' é educada, natural e muito usada até por nativos."
        },
        {
          q: "O que significa 'In other words...'?",
          options: ["Em outro idioma", "Em outras palavras", "Sem palavras", "Última palavra"],
          answer: 1,
          explain: "Usamos 'In other words' para reformular ou esclarecer o que acabamos de dizer."
        }
      ]
    },
    {
      id: "b2-short-story",
      ytId: "Kk-iqR26pM4",
      channel: "Leonardo Dreyer",
      level: "B2",
      levelLabel: "B2–C1 Avançado",
      title: "Short Story (B1/B2)",
      ptTitle: "História Curta em Inglês",
      duration: "3:23",
      category: "História",
      theme: "linear-gradient(135deg, #0f172a 0%, #0e7490 50%, #22d3ee 100%)",
      icon: "📚",
      vocab: [
        { en: "In context", pt: "Dentro do contexto" },
        { en: "Pick up expressions", pt: "Absorver expressões" },
        { en: "Sound like a local", pt: "Soar como um nativo" }
      ],
      scenes: [
        { icon: "📖", speaker: "Narrator", en: "Stories help your brain remember vocabulary far better than isolated word lists.", pt: "Histórias ajudam seu cérebro a lembrar vocabulário muito melhor do que listas soltas." },
        { icon: "🧠", speaker: "Narrator", en: "Notice how connectors and verb tenses flow naturally in the story.", pt: "Perceba como conectores e tempos verbais fluem naturalmente na história." },
        { icon: "🗣️", speaker: "Narrator", en: "Try retelling the main idea in two or three sentences of your own.", pt: "Tente recontar a ideia principal em duas ou três frases suas." },
        { icon: "🏆", speaker: "Narrator", en: "Daily consistency always beats occasional intensity!", pt: "Constância diária sempre vence intensidade ocasional!" }
      ],
      questions: [
        {
          q: "Por que aprender com histórias curtas funciona tão bem nos níveis B1/B2?",
          options: ["Porque evita ouvir inglês", "Porque fixa vocabulário e gramática dentro de um contexto real", "Porque dispensa prática", "Porque usa só palavras difíceis"],
          answer: 1,
          explain: "O contexto narrativo cria associações fortes na memória de longo prazo."
        },
        {
          q: "O que significa 'sound like a local'?",
          options: ["Falar muito alto", "Soar natural como alguém que mora lá", "Usar apenas gírias antigas", "Falar devagar demais"],
          answer: 1,
          explain: "'Local' aqui se refere a um morador/falante nativo do lugar."
        },
        {
          q: "Qual exercício extra potencializa o aprendizado após assistir à história?",
          options: ["Fechar o app imediatamente", "Resumir a história em 2 ou 3 frases em voz alta", "Decorar o dicionário", "Desligar o som"],
          answer: 1,
          explain: "Recontar com suas próprias palavras transforma vocabulário passivo em ativo."
        }
      ]
    },
    {
      id: "b2-listening-time",
      ytId: "tnvj7e1n5xk",
      channel: "Listening Time",
      level: "B2",
      levelLabel: "B2–C1 Avançado",
      title: "American Universities",
      ptTitle: "Listening Avançado — Universidades",
      duration: "5:07",
      category: "Podcast Curto",
      theme: "linear-gradient(135deg, #312e81 0%, #4338ca 50%, #818cf8 100%)",
      icon: "🎓",
      vocab: [
        { en: "Campus life", pt: "Vida no campus" },
        { en: "Major in...", pt: "Formar-se/especializar-se em..." },
        { en: "Tuition fees", pt: "Mensalidades universitárias" }
      ],
      scenes: [
        { icon: "🎓", speaker: "Host", en: "Many students in the United States live on campus during their first year.", pt: "Muitos estudantes nos Estados Unidos moram no campus durante o primeiro ano." },
        { icon: "📘", speaker: "Host", en: "They choose a major, such as computer science, business, or biology.", pt: "Eles escolhem uma área principal, como ciência da computação, negócios ou biologia." },
        { icon: "🏫", speaker: "Host", en: "Listening to clear, natural speech helps you bridge the gap to native speed.", pt: "Ouvir fala clara e natural ajuda você a fazer a ponte para a velocidade nativa." },
        { icon: "🌟", speaker: "Host", en: "Keep listening a few minutes every day to sharpen your ear!", pt: "Continue ouvindo alguns minutos todo dia para afiar o ouvido!" }
      ],
      questions: [
        {
          q: "No contexto universitário americano, o que é um 'major'?",
          options: ["Um cargo militar", "O curso/área principal da graduação", "O prédio da biblioteca", "As férias de verão"],
          answer: 1,
          explain: "'Major' é a área principal de estudo na faculdade (ex.: major in Computer Science)."
        },
        {
          q: "O que significa 'live on campus'?",
          options: ["Morar em outro país", "Morar nos alojamentos dentro da universidade", "Estudar só online", "Trabalhar no aeroporto"],
          answer: 1,
          explain: "'On campus' indica dentro das instalações da universidade."
        },
        {
          q: "O que são 'tuition fees'?",
          options: ["Notas de prova", "Mensalidades/taxas escolares da universidade", "Livros gratuitos", "Passagens de ônibus"],
          answer: 1,
          explain: "'Tuition' refere-se ao valor pago pelo ensino universitário."
        }
      ]
    }
  ];

  var MUSIC_QUESTIONS = [
    {
      q: "🎵 (Catch the Rhythm High) O que significa a expressão 'catch the rhythm'?",
      options: ["Parar a música", "Entrar no ritmo / pegar o embalo", "Mudar o volume", "Escrever a letra"],
      answer: 1,
      explain: "'Catch the rhythm' significa entrar no ritmo/embalo da música."
    },
    {
      q: "🎵 (Home Built of Bricks) O que significa 'built of bricks'?",
      options: ["Construída de tijolos", "Pintada de azul", "Perto da praia", "Cheia de janelas"],
      answer: 0,
      explain: "'Built' é o particípio de 'build' (construir) e 'bricks' significa tijolos."
    },
    {
      q: "🎧 Como combinar música + vídeos curtos para destravar o ouvido em inglês?",
      options: ["Ouvir no mudo", "Ouvir a música para ritmo e assistir a 1 vídeo curto respondendo às questões", "Pular todas as perguntas", "Estudar apenas gramática escrita"],
      answer: 1,
      explain: "A música treina melodia e pronúncia; os vídeos curtos fixam diálogos reais com compreensão ativa."
    }
  ];

  var state = {
    filter: "ALL",
    currentVideoId: VIDEOS[0].id,
    playerMode: "video",
    sceneIndex: 0,
    isPlaying: false,
    speed: 1.0,
    captionMode: "both",
    timer: null,
    selectedAnswers: {},
    musicAnswers: {},
    progress: loadProgress()
  };

  function loadProgress() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      var parsed = raw ? JSON.parse(raw) : null;
      if (parsed && typeof parsed === "object") {
        return {
          completed: parsed.completed || {},
          xp: Number(parsed.xp) || 0
        };
      }
    } catch (_) {}
    return { completed: {}, xp: 0 };
  }

  function saveProgress() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
    } catch (_) {}
  }

  function getVideo(id) {
    for (var i = 0; i < VIDEOS.length; i++) {
      if (VIDEOS[i].id === id) return VIDEOS[i];
    }
    return VIDEOS[0];
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function pickEnglishVoice() {
    try {
      if (!window.speechSynthesis) return null;
      var voices = window.speechSynthesis.getVoices() || [];
      for (var i = 0; i < voices.length; i++) {
        if (/^en[-_]US/i.test(voices[i].lang) && /natural|google|aria|guy|jenny|samantha|daniel/i.test(voices[i].name)) {
          return voices[i];
        }
      }
      for (var j = 0; j < voices.length; j++) {
        if (/^en/i.test(voices[j].lang)) return voices[j];
      }
    } catch (_) {}
    return null;
  }

  function stopPlayback() {
    state.isPlaying = false;
    if (state.timer) {
      clearTimeout(state.timer);
      state.timer = null;
    }
    try {
      if (window.speechSynthesis) window.speechSynthesis.cancel();
    } catch (_) {}
    updatePlayUi();
  }

  function pauseBgMusic() {
    try {
      if (window.WalaceMusicPlayer && typeof window.WalaceMusicPlayer.pause === "function") {
        window.WalaceMusicPlayer.pause();
      }
    } catch (_) {}
  }

  function speakPhrase(text, onEnd) {
    try {
      if (!window.speechSynthesis) {
        if (onEnd) state.timer = setTimeout(onEnd, 3200);
        return;
      }
      window.speechSynthesis.cancel();
      var utter = new SpeechSynthesisUtterance(text);
      utter.lang = "en-US";
      utter.rate = state.speed;
      var voice = pickEnglishVoice();
      if (voice) utter.voice = voice;
      var finished = false;
      function done() {
        if (finished) return;
        finished = true;
        if (onEnd) onEnd();
      }
      utter.onend = done;
      utter.onerror = done;
      window.speechSynthesis.speak(utter);
      var approxMs = Math.max(3200, Math.round((text.length * 90) / state.speed) + 1800);
      state.timer = setTimeout(done, approxMs);
    } catch (_) {
      if (onEnd) state.timer = setTimeout(onEnd, 3200);
    }
  }

  function playCurrentScene() {
    var vid = getVideo(state.currentVideoId);
    if (!vid || !vid.scenes.length) return;
    if (state.sceneIndex >= vid.scenes.length) state.sceneIndex = 0;

    state.isPlaying = true;
    pauseBgMusic();
    renderStage();
    updatePlayUi();

    var scene = vid.scenes[state.sceneIndex];
    speakPhrase(scene.en, function () {
      if (!state.isPlaying) return;
      if (state.sceneIndex < vid.scenes.length - 1) {
        state.sceneIndex += 1;
        state.timer = setTimeout(playCurrentScene, 450);
      } else {
        state.isPlaying = false;
        updatePlayUi();
      }
    });
  }

  function togglePlay() {
    if (state.isPlaying) {
      stopPlayback();
    } else {
      var vid = getVideo(state.currentVideoId);
      if (state.sceneIndex >= vid.scenes.length - 1) state.sceneIndex = 0;
      playCurrentScene();
    }
  }

  function injectStyles() {
    if (document.getElementById("walaceVideosStyles")) return;
    var st = document.createElement("style");
    st.id = "walaceVideosStyles";
    st.textContent = [
      "@media (min-width: 601px) {",
      "  nav.tabs { grid-template-columns: repeat(7, minmax(0, 1fr)) !important; max-width: 960px !important; }",
      "}",
      "@media (min-width: 900px) {",
      "  nav.tabs { max-width: 1080px !important; }",
      "}",
      "@media (max-width: 600px) {",
      "  nav.tabs { display: flex !important; flex-wrap: wrap !important; justify-content: center !important; gap: 8px !important; }",
      "  nav.tabs button.image-tab { flex: 0 0 calc((100% - 24px) / 4) !important; max-width: 104px !important; }",
      "}",
      "@media (max-width: 380px) {",
      "  nav.tabs button.image-tab { flex: 0 0 calc((100% - 16px) / 3) !important; }",
      "}",
      "#tVideos img { width: 100%; height: 100%; object-fit: cover; border-radius: inherit; display: block; }",

      /* Music Panel: Listening Questions + Short Videos Section */
      ".wv-music-section { margin-top: 14px; padding-top: 14px; border-top: 1px solid rgba(148,163,184,0.28); display: flex; flex-direction: column; gap: 12px; }",
      ".wv-music-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }",
      ".wv-music-head h4 { margin: 0; font-size: 15px; font-weight: 800; color: #f8fafc; }",
      ".wv-music-bridge-btn { min-height: 44px; padding: 8px 16px; border-radius: 12px; border: 0; background: linear-gradient(135deg, #f97316, #ea580c); color: #ffffff; font-weight: 800; font-size: 13px; cursor: pointer; }",
      ".wv-music-shorts { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }",
      "@media (max-width: 560px) { .wv-music-shorts { grid-template-columns: minmax(0, 1fr); } }",
      ".wv-music-short-card { display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 12px; border: 1px solid rgba(56,189,248,0.4); background: #1e293b; color: #f8fafc; cursor: pointer; text-align: left; min-height: 56px; }",
      ".wv-music-short-card:hover { border-color: #f97316; }",
      ".wv-music-qbox { background: rgba(2,6,23,0.45); border: 1px solid rgba(148,163,184,0.24); border-radius: 12px; padding: 10px 12px; }",
      ".wv-music-qt { margin: 0 0 8px; font-size: 13px; font-weight: 700; color: #f8fafc; }",
      ".wv-music-opts { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; }",
      "@media (max-width: 560px) { .wv-music-opts { grid-template-columns: minmax(0, 1fr); } }",

      /* Modal Shell */
      "#walaceVideosBackdrop { position: fixed; inset: 0; z-index: 10020; background: rgba(2, 6, 23, 0.84); backdrop-filter: blur(8px); display: none; align-items: center; justify-content: center; padding: calc(10px + env(safe-area-inset-top, 0px)) 10px calc(10px + env(safe-area-inset-bottom, 0px)); box-sizing: border-box; }",
      "#walaceVideosBackdrop.open { display: flex; }",
      "#walaceVideosModal { width: min(100%, 960px); max-height: calc(100dvh - 20px - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px)); background: #0f172a; color: #f8fafc; border: 1.5px solid rgba(56,189,248,0.45); border-radius: 22px; display: flex; flex-direction: column; overflow: hidden; box-shadow: 0 24px 60px rgba(0,0,0,0.65); font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif; }",
      ".wv-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 12px 16px; background: linear-gradient(90deg, #0b2545, #1e3a8a); border-bottom: 1px solid rgba(56,189,248,0.28); flex-shrink: 0; }",
      ".wv-title-wrap { display: flex; align-items: center; gap: 10px; min-width: 0; flex-wrap: wrap; }",
      ".wv-title-wrap h2 { margin: 0; font-size: clamp(16px, 3vw, 20px); font-weight: 800; color: #ffffff; }",
      ".wv-xp-pill { display: inline-flex; align-items: center; gap: 5px; padding: 4px 10px; border-radius: 999px; background: #f59e0b; color: #0f172a; font-weight: 800; font-size: 12px; white-space: nowrap; }",
      ".wv-close { min-width: 44px; min-height: 44px; padding: 0 12px; border-radius: 12px; border: 1.5px solid rgba(255,255,255,0.45); background: #dc2626; color: #ffffff; font-size: 14px; font-weight: 800; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 6px; flex-shrink: 0; }",
      ".wv-close:focus-visible, .wv-btn:focus-visible, .wv-chip:focus-visible, .wv-card:focus-visible, .wv-opt:focus-visible, .wv-music-bridge-btn:focus-visible, .wv-music-short-card:focus-visible { outline: 3px solid #38bdf8; outline-offset: 2px; }",

      ".wv-filters { display: flex; gap: 8px; padding: 10px 16px; overflow-x: auto; background: #111c33; border-bottom: 1px solid rgba(148,163,184,0.18); flex-shrink: 0; }",
      ".wv-chip { min-height: 40px; padding: 6px 14px; border-radius: 999px; border: 1px solid rgba(148,163,184,0.35); background: #1e293b; color: #e2e8f0; font-size: 13px; font-weight: 700; cursor: pointer; white-space: nowrap; }",
      ".wv-chip.active { background: #0284c7; border-color: #38bdf8; color: #ffffff; }",

      ".wv-body { display: grid; grid-template-columns: 270px minmax(0, 1fr); gap: 14px; padding: 14px 16px; overflow-y: auto; flex: 1; min-height: 0; }",
      "@media (max-width: 760px) { .wv-body { grid-template-columns: minmax(0, 1fr); } }",
      ".wv-list { display: flex; flex-direction: column; gap: 8px; }",
      "@media (max-width: 760px) { .wv-list { flex-direction: row; overflow-x: auto; padding-bottom: 4px; } .wv-card { min-width: 220px; flex-shrink: 0; } }",
      ".wv-card { text-align: left; width: 100%; min-height: 64px; padding: 10px 12px; border-radius: 14px; border: 1.5px solid rgba(148,163,184,0.22); background: #1e293b; color: #f8fafc; cursor: pointer; display: flex; align-items: center; gap: 10px; transition: border-color 0.2s; }",
      ".wv-card:hover { border-color: #38bdf8; }",
      ".wv-card.active { border-color: #f97316; box-shadow: 0 0 0 2px rgba(249,115,22,0.35); }",
      ".wv-card-ico { width: 42px; height: 42px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 22px; flex-shrink: 0; }",
      ".wv-card-meta { min-width: 0; flex: 1; }",
      ".wv-card-title { font-weight: 800; font-size: 14px; color: #ffffff; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }",
      ".wv-card-sub { font-size: 12px; color: #cbd5e1; margin-top: 2px; }",

      ".wv-main { display: flex; flex-direction: column; gap: 12px; min-width: 0; }",
      ".wv-mode-bar { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; justify-content: space-between; }",
      ".wv-mode-tabs { display: flex; gap: 6px; flex-wrap: wrap; }",
      ".wv-yt-link { color: #7dd3fc; font-size: 13px; font-weight: 700; text-decoration: none; padding: 8px 10px; border-radius: 10px; border: 1px solid rgba(56,189,248,0.35); }",
      ".wv-yt-wrap { position: relative; width: 100%; aspect-ratio: 16 / 9; border-radius: 16px; overflow: hidden; background: #020617; border: 1px solid rgba(56,189,248,0.35); }",
      ".wv-yt-wrap iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; }",

      ".wv-stage { border-radius: 18px; padding: 16px; color: #ffffff; position: relative; overflow: hidden; min-height: 225px; display: flex; flex-direction: column; justify-content: space-between; box-shadow: 0 12px 28px rgba(0,0,0,0.35); }",
      ".wv-progress { display: flex; gap: 6px; margin-bottom: 10px; }",
      ".wv-seg { flex: 1; height: 5px; border-radius: 999px; background: rgba(255,255,255,0.28); }",
      ".wv-seg.done { background: #ffffff; }",
      ".wv-seg.now { background: #fde047; }",
      ".wv-scene-center { text-align: center; padding: 8px 4px; }",
      ".wv-scene-emoji { font-size: 44px; line-height: 1.1; margin-bottom: 8px; display: inline-block; }",
      ".wv-scene-emoji.speaking { animation: wvPulse 0.9s ease-in-out infinite alternate; }",
      "@keyframes wvPulse { from { transform: scale(1); } to { transform: scale(1.12); } }",
      ".wv-speaker { display: inline-block; padding: 3px 10px; border-radius: 999px; background: rgba(15,23,42,0.55); font-size: 12px; font-weight: 800; letter-spacing: 0.4px; text-transform: uppercase; margin-bottom: 8px; }",
      ".wv-caption-en { font-size: clamp(16px, 2.5vw, 20px); font-weight: 800; line-height: 1.35; background: rgba(2,6,23,0.68); padding: 10px 14px; border-radius: 12px; margin: 0 auto; max-width: 96%; }",
      ".wv-caption-pt { font-size: 14px; color: #fde68a; background: rgba(2,6,23,0.58); padding: 6px 12px; border-radius: 10px; margin: 6px auto 0; max-width: 96%; font-weight: 600; }",
      ".wv-controls { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; align-items: center; }",
      ".wv-btn { min-height: 44px; padding: 8px 14px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.28); background: rgba(15,23,42,0.72); color: #ffffff; font-size: 13px; font-weight: 800; cursor: pointer; }",
      ".wv-btn.primary { background: #f97316; border-color: #fdba74; color: #ffffff; }",
      ".wv-btn.ai { background: #0284c7; border-color: #7dd3fc; color: #ffffff; }",
      ".wv-vocab { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }",
      ".wv-vocab-btn { min-height: 40px; padding: 6px 12px; border-radius: 10px; border: 1px solid rgba(56,189,248,0.4); background: #1e293b; color: #f8fafc; font-size: 13px; cursor: pointer; text-align: left; }",
      ".wv-vocab-btn strong { color: #38bdf8; }",

      ".wv-quiz { background: #1e293b; border: 1px solid rgba(148,163,184,0.24); border-radius: 16px; padding: 14px; display: flex; flex-direction: column; gap: 12px; }",
      ".wv-quiz h3 { margin: 0; font-size: 16px; color: #f8fafc; display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }",
      ".wv-q-block { background: #0f172a; border: 1px solid rgba(148,163,184,0.2); border-radius: 12px; padding: 12px; }",
      ".wv-q-text { font-weight: 700; font-size: 14px; color: #f8fafc; margin: 0 0 10px; }",
      ".wv-opts { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }",
      "@media (max-width: 520px) { .wv-opts { grid-template-columns: minmax(0, 1fr); } }",
      ".wv-opt { min-height: 44px; padding: 9px 12px; border-radius: 10px; border: 1.5px solid rgba(148,163,184,0.3); background: #1e293b; color: #f8fafc; font-size: 13px; font-weight: 600; text-align: left; cursor: pointer; }",
      ".wv-opt.ok { background: #15803d; border-color: #4ade80; color: #ffffff; }",
      ".wv-opt.no { background: #b91c1c; border-color: #f87171; color: #ffffff; }",
      ".wv-fb { margin-top: 8px; font-size: 13px; color: #cbd5e1; line-height: 1.4; }",
      ".wv-ai-box { margin-top: 10px; padding: 12px; border-radius: 12px; background: #0b2545; border: 1px solid rgba(56,189,248,0.45); font-size: 14px; line-height: 1.5; color: #e2e8f0; }",
      "@media (prefers-reduced-motion: reduce) { .wv-scene-emoji.speaking { animation: none !important; } .wv-card { transition: none !important; } }"
    ].join("\n");
    document.head.appendChild(st);
  }

  function injectTabButton() {
    var nav = document.querySelector("nav.tabs");
    if (!nav || document.getElementById("tVideos")) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.id = "tVideos";
    btn.className = "image-tab videos-tab";
    btn.setAttribute("aria-label", "Vídeos Curtos de Inglês");
    btn.setAttribute("title", "Vídeos Curtos de Inglês");
    btn.innerHTML = '<img src="assets/img/nav-videos.jpg" alt="" width="320" height="320" loading="lazy" decoding="async"><span class="sr-only">Vídeos</span>';
    btn.addEventListener("click", function () {
      openModal();
    });
    var gameTab = document.getElementById("tGame");
    if (gameTab && gameTab.parentNode === nav) {
      nav.insertBefore(btn, gameTab.nextSibling);
    } else {
      nav.appendChild(btn);
    }
  }

  function renderMusicSection(container) {
    var html = [
      '<div class="wv-music-head">',
      '  <h4>🎬 Vídeos Curtos + Questões de Escutar Música</h4>',
      '  <button type="button" class="wv-music-bridge-btn" id="wvMusicOpenAll">Abrir Todos os Vídeos</button>',
      '</div>',
      '<div class="wv-music-shorts">'
    ];
    [VIDEOS[0], VIDEOS[2]].forEach(function (v) {
      html.push(
        '<button type="button" class="wv-music-short-card" data-open-vid="' + v.id + '">' +
        '  <span class="wv-card-ico" style="background:' + v.theme + '">' + v.icon + '</span>' +
        '  <span class="wv-card-meta">' +
        '    <div class="wv-card-title">▶ ' + escapeHtml(v.title) + '</div>' +
        '    <div class="wv-card-sub">' + escapeHtml(v.levelLabel) + ' · ' + escapeHtml(v.duration) + '</div>' +
        '  </span>' +
        '</button>'
      );
    });
    html.push('</div>');

    MUSIC_QUESTIONS.forEach(function (mq, qIdx) {
      var chosen = state.musicAnswers[qIdx];
      var answered = typeof chosen === "number";
      html.push('<div class="wv-music-qbox">');
      html.push('<p class="wv-music-qt">' + escapeHtml(mq.q) + '</p>');
      html.push('<div class="wv-music-opts">');
      mq.options.forEach(function (opt, oIdx) {
        var cls = "wv-opt";
        if (answered) {
          if (oIdx === mq.answer) cls += " ok";
          else if (oIdx === chosen) cls += " no";
        }
        html.push('<button type="button" class="' + cls + '" data-mq="' + qIdx + '" data-mo="' + oIdx + '">' + escapeHtml(opt) + '</button>');
      });
      html.push('</div>');
      if (answered) {
        html.push('<div class="wv-fb" aria-live="polite">' + (chosen === mq.answer ? "✅ Correto! " : "❌ Quase! ") + escapeHtml(mq.explain) + '</div>');
      }
      html.push('</div>');
    });

    container.innerHTML = html.join("");

    var openAll = container.querySelector("#wvMusicOpenAll");
    if (openAll) openAll.addEventListener("click", function () { openModal(); });

    var shortBtns = container.querySelectorAll("[data-open-vid]");
    for (var i = 0; i < shortBtns.length; i++) {
      shortBtns[i].addEventListener("click", function () {
        openModal(this.getAttribute("data-open-vid"));
      });
    }

    var optBtns = container.querySelectorAll("[data-mq]");
    for (var j = 0; j < optBtns.length; j++) {
      optBtns[j].addEventListener("click", function () {
        var qIdx = Number(this.getAttribute("data-mq"));
        var oIdx = Number(this.getAttribute("data-mo"));
        var already = typeof state.musicAnswers[qIdx] === "number";
        state.musicAnswers[qIdx] = oIdx;
        if (!already && oIdx === MUSIC_QUESTIONS[qIdx].answer) {
          state.progress.xp += 10;
          saveProgress();
        }
        renderMusicSection(container);
      });
    }
  }

  function injectAuxiliaryLinks() {
    var musicPanel = document.getElementById("walaceMusicPanel");
    if (musicPanel && !musicPanel.querySelector(".wv-music-section")) {
      var sec = document.createElement("div");
      sec.className = "wv-music-section";
      renderMusicSection(sec);
      musicPanel.appendChild(sec);
    }

    var drawer = document.getElementById("wuxDrawer");
    if (drawer && !drawer.querySelector('[data-wv-open="1"]')) {
      var dBtn = document.createElement("button");
      dBtn.type = "button";
      dBtn.className = "wux-drawer-item";
      dBtn.setAttribute("data-wv-open", "1");
      dBtn.textContent = "🎬 Vídeos Curtos";
      dBtn.addEventListener("click", function () {
        var closeBtn = document.getElementById("wuxDrawerClose");
        if (closeBtn) closeBtn.click();
        openModal();
      });
      var musicDrawerBtn = drawer.querySelector('[data-act="tMusic"]');
      if (musicDrawerBtn && musicDrawerBtn.parentNode === drawer) {
        drawer.insertBefore(dBtn, musicDrawerBtn.nextSibling);
      } else {
        drawer.appendChild(dBtn);
      }
    }

    var dockGrid = document.querySelector("#wuxPillDock .wux-pill-expand");
    if (dockGrid && !dockGrid.querySelector('[data-wv-dock="1"]')) {
      var qBtn = document.createElement("button");
      qBtn.type = "button";
      qBtn.className = "wux-qitem";
      qBtn.setAttribute("data-wv-dock", "1");
      qBtn.textContent = "🎬 Vídeos";
      qBtn.addEventListener("click", function () { openModal(); });
      dockGrid.appendChild(qBtn);
    }
  }

  function buildModal() {
    if (document.getElementById("walaceVideosBackdrop")) return;
    var backdrop = document.createElement("div");
    backdrop.id = "walaceVideosBackdrop";
    backdrop.innerHTML = [
      '<div id="walaceVideosModal" role="dialog" aria-modal="true" aria-labelledby="wvModalTitle">',
      '  <div class="wv-head">',
      '    <div class="wv-title-wrap">',
      '      <h2 id="wvModalTitle">🎬 Vídeos Curtos de Inglês</h2>',
      '      <span class="wv-xp-pill" id="wvXpPill">⭐ 0 XP</span>',
      '    </div>',
      '    <button type="button" class="wv-close" id="wvCloseBtn" aria-label="Fechar vídeos curtos">',
      '      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>',
      '      <span>Fechar</span>',
      '    </button>',
      '  </div>',
      '  <div class="wv-filters" id="wvFilters" role="tablist" aria-label="Filtrar vídeos por nível">',
      '    <button type="button" class="wv-chip active" data-lvl="ALL">Todos (8)</button>',
      '    <button type="button" class="wv-chip" data-lvl="A1">A1 Iniciante</button>',
      '    <button type="button" class="wv-chip" data-lvl="A2">A2 Básico</button>',
      '    <button type="button" class="wv-chip" data-lvl="B1">B1 Intermediário</button>',
      '    <button type="button" class="wv-chip" data-lvl="B2">B2–C1 Avançado</button>',
      '  </div>',
      '  <div class="wv-body">',
      '    <div class="wv-list" id="wvList" aria-label="Lista de vídeos curtos"></div>',
      '    <div class="wv-main">',
      '      <div id="wvPlayerWrap"></div>',
      '      <div class="wv-vocab" id="wvVocab" aria-label="Vocabulário do vídeo"></div>',
      '      <div class="wv-quiz" id="wvQuiz"></div>',
      '    </div>',
      '  </div>',
      '</div>'
    ].join("");

    document.body.appendChild(backdrop);

    backdrop.addEventListener("click", function (e) {
      if (e.target === backdrop) closeModal();
    });
    document.getElementById("wvCloseBtn").addEventListener("click", closeModal);
    document.getElementById("wvFilters").addEventListener("click", function (e) {
      var btn = e.target.closest(".wv-chip");
      if (!btn) return;
      state.filter = btn.getAttribute("data-lvl") || "ALL";
      var chips = document.querySelectorAll("#wvFilters .wv-chip");
      for (var i = 0; i < chips.length; i++) {
        chips[i].classList.toggle("active", chips[i] === btn);
      }
      renderList();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && backdrop.classList.contains("open")) {
        closeModal();
      }
    });
  }

  function updateXpUi() {
    var pill = document.getElementById("wvXpPill");
    if (pill) {
      var doneCount = Object.keys(state.progress.completed || {}).length;
      pill.textContent = "⭐ " + state.progress.xp + " XP · " + doneCount + "/" + VIDEOS.length;
    }
  }

  function updatePlayUi() {
    var btn = document.getElementById("wvPlayBtn");
    if (btn) btn.textContent = state.isPlaying ? "⏸️ Pausar" : "▶️ Ouvir Diálogo";
    var ico = document.getElementById("wvSceneEmoji");
    if (ico) ico.classList.toggle("speaking", state.isPlaying);
  }

  function renderList() {
    var listEl = document.getElementById("wvList");
    if (!listEl) return;
    var items = VIDEOS.filter(function (v) {
      return state.filter === "ALL" || v.level === state.filter;
    });
    listEl.innerHTML = items.map(function (v) {
      var isDone = Boolean(state.progress.completed[v.id]);
      var isActive = v.id === state.currentVideoId;
      return [
        '<button type="button" class="wv-card' + (isActive ? " active" : "") + '" data-vid="' + v.id + '">',
        '  <span class="wv-card-ico" style="background:' + v.theme + '">' + v.icon + '</span>',
        '  <span class="wv-card-meta">',
        '    <div class="wv-card-title">' + escapeHtml(v.title) + (isDone ? " ✅" : "") + '</div>',
        '    <div class="wv-card-sub">' + escapeHtml(v.levelLabel) + " · " + escapeHtml(v.duration) + " · " + escapeHtml(v.ptTitle) + '</div>',
        '  </span>',
        '</button>'
      ].join("");
    }).join("");

    var cards = listEl.querySelectorAll(".wv-card");
    for (var i = 0; i < cards.length; i++) {
      cards[i].addEventListener("click", function () {
        selectVideo(this.getAttribute("data-vid"));
      });
    }
  }

  function selectVideo(id) {
    stopPlayback();
    state.currentVideoId = id;
    state.sceneIndex = 0;
    renderList();
    renderStage();
    renderVocab();
    renderQuiz();
  }

  function renderStage() {
    var wrap = document.getElementById("wvPlayerWrap");
    if (!wrap) return;
    var vid = getVideo(state.currentVideoId);

    var modeBar = [
      '<div class="wv-mode-bar">',
      '  <div class="wv-mode-tabs">',
      '    <button type="button" class="wv-chip' + (state.playerMode === "video" ? " active" : "") + '" id="wvModeVideo">📺 Vídeo Real (YouTube)</button>',
      '    <button type="button" class="wv-chip' + (state.playerMode === "dialogue" ? " active" : "") + '" id="wvModeDialogue">🎧 Treino com Legenda EN+PT</button>',
      '  </div>',
      '  <a class="wv-yt-link" href="' + YT_WATCH_BASE + encodeURIComponent(vid.ytId) + '" target="_blank" rel="noopener noreferrer">↗️ Abrir no YouTube</a>',
      '</div>'
    ].join("");

    if (state.playerMode === "video") {
      var embedSrc = YT_EMBED_BASE + encodeURIComponent(vid.ytId) + "?rel=0&modestbranding=1&cc_load_policy=1";
      wrap.innerHTML = modeBar +
        '<div class="wv-yt-wrap" style="margin-top:10px">' +
        '  <iframe src="' + embedSrc + '" title="' + escapeHtml(vid.title) + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>' +
        '</div>' +
        '<div style="margin-top:6px;font-size:12px;color:#cbd5e1;display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;">' +
        '  <span>Canal: <strong>' + escapeHtml(vid.channel) + '</strong> · ' + escapeHtml(vid.levelLabel) + '</span>' +
        '  <span>Dica: ative legendas (CC) no player ou alterne para o modo EN+PT</span>' +
        '</div>';
    } else {
      var scene = vid.scenes[state.sceneIndex] || vid.scenes[0];
      var segs = vid.scenes.map(function (_, idx) {
        var cls = idx < state.sceneIndex ? "done" : (idx === state.sceneIndex ? "now" : "");
        return '<div class="wv-seg ' + cls + '"></div>';
      }).join("");

      var capHtml = "";
      if (state.captionMode === "both") {
        capHtml = '<div class="wv-caption-en">' + escapeHtml(scene.en) + '</div>' +
                  '<div class="wv-caption-pt">' + escapeHtml(scene.pt) + '</div>';
      } else if (state.captionMode === "en") {
        capHtml = '<div class="wv-caption-en">' + escapeHtml(scene.en) + '</div>';
      } else {
        capHtml = '<div class="wv-caption-en">🎧 Modo escuta ativa (legenda oculta)</div>';
      }
      var capLabel = state.captionMode === "both" ? "💬 EN + PT" : (state.captionMode === "en" ? "💬 Só EN" : "🙈 Sem Legenda");

      wrap.innerHTML = modeBar + [
        '<div class="wv-stage" style="margin-top:10px;background:' + vid.theme + '">',
        '  <div>',
        '    <div class="wv-progress" aria-hidden="true">' + segs + '</div>',
        '    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:12px;font-weight:700;opacity:0.95;">',
        '      <span>' + escapeHtml(vid.levelLabel) + ' · ' + escapeHtml(vid.category) + '</span>',
        '      <span>Cena ' + (state.sceneIndex + 1) + '/' + vid.scenes.length + ' (' + escapeHtml(vid.duration) + ')</span>',
        '    </div>',
        '  </div>',
        '  <div class="wv-scene-center">',
        '    <div class="wv-scene-emoji' + (state.isPlaying ? " speaking" : "") + '" id="wvSceneEmoji" aria-hidden="true">' + scene.icon + '</div>',
        '    <div><span class="wv-speaker">' + escapeHtml(scene.speaker) + '</span></div>',
        '    ' + capHtml,
        '  </div>',
        '  <div class="wv-controls">',
        '    <button type="button" class="wv-btn primary" id="wvPlayBtn">' + (state.isPlaying ? "⏸️ Pausar" : "▶️ Ouvir Diálogo") + '</button>',
        '    <button type="button" class="wv-btn" id="wvPrevBtn" aria-label="Cena anterior">⏮️</button>',
        '    <button type="button" class="wv-btn" id="wvNextBtn" aria-label="Próxima cena">⏭️</button>',
        '    <button type="button" class="wv-btn" id="wvSpeedBtn">⚡ ' + state.speed + 'x</button>',
        '    <button type="button" class="wv-btn" id="wvCapBtn">' + capLabel + '</button>',
        '  </div>',
        '</div>'
      ].join("");

      document.getElementById("wvPlayBtn").addEventListener("click", togglePlay);
      document.getElementById("wvPrevBtn").addEventListener("click", function () {
        stopPlayback();
        state.sceneIndex = Math.max(0, state.sceneIndex - 1);
        renderStage();
      });
      document.getElementById("wvNextBtn").addEventListener("click", function () {
        stopPlayback();
        state.sceneIndex = Math.min(vid.scenes.length - 1, state.sceneIndex + 1);
        renderStage();
      });
      document.getElementById("wvSpeedBtn").addEventListener("click", function () {
        state.speed = state.speed === 1.0 ? 0.75 : 1.0;
        renderStage();
      });
      document.getElementById("wvCapBtn").addEventListener("click", function () {
        state.captionMode = state.captionMode === "both" ? "en" : (state.captionMode === "en" ? "off" : "both");
        renderStage();
      });
    }

    document.getElementById("wvModeVideo").addEventListener("click", function () {
      stopPlayback();
      pauseBgMusic();
      state.playerMode = "video";
      renderStage();
    });
    document.getElementById("wvModeDialogue").addEventListener("click", function () {
      stopPlayback();
      state.playerMode = "dialogue";
      renderStage();
    });
  }

  function renderVocab() {
    var el = document.getElementById("wvVocab");
    if (!el) return;
    var vid = getVideo(state.currentVideoId);
    el.innerHTML = vid.vocab.map(function (item, idx) {
      return '<button type="button" class="wv-vocab-btn" data-vidx="' + idx + '" title="Ouvir pronúncia">🔊 <strong>' + escapeHtml(item.en) + '</strong> — ' + escapeHtml(item.pt) + '</button>';
    }).join("");
    var btns = el.querySelectorAll(".wv-vocab-btn");
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function () {
        var idx = Number(this.getAttribute("data-vidx"));
        if (vid.vocab[idx]) {
          pauseBgMusic();
          speakPhrase(vid.vocab[idx].en);
        }
      });
    }
  }

  function renderQuiz() {
    var el = document.getElementById("wvQuiz");
    if (!el) return;
    var vid = getVideo(state.currentVideoId);
    var ansMap = state.selectedAnswers[vid.id] || {};

    var html = [
      '<h3>',
      '  <span>📝 Questões do Vídeo (' + escapeHtml(vid.ptTitle) + ')</span>',
      '  <button type="button" class="wv-btn ai" id="wvAskAiBtn">🤖 Explicar com IA</button>',
      '</h3>'
    ];

    vid.questions.forEach(function (item, qIdx) {
      var chosen = ansMap[qIdx];
      var answered = typeof chosen === "number";
      html.push('<div class="wv-q-block">');
      html.push('<p class="wv-q-text">' + (qIdx + 1) + ". " + escapeHtml(item.q) + '</p>');
      html.push('<div class="wv-opts">');
      item.options.forEach(function (opt, oIdx) {
        var cls = "wv-opt";
        if (answered) {
          if (oIdx === item.answer) cls += " ok";
          else if (oIdx === chosen) cls += " no";
        }
        html.push('<button type="button" class="' + cls + '" data-q="' + qIdx + '" data-o="' + oIdx + '">' + escapeHtml(opt) + '</button>');
      });
      html.push('</div>');
      if (answered) {
        var ok = chosen === item.answer;
        html.push('<div class="wv-fb" aria-live="polite">' + (ok ? "✅ Correto! " : "❌ Quase! ") + escapeHtml(item.explain) + '</div>');
      }
      html.push('</div>');
    });

    html.push('<div id="wvAiReply"></div>');
    el.innerHTML = html.join("");

    var optBtns = el.querySelectorAll(".wv-opt");
    for (var i = 0; i < optBtns.length; i++) {
      optBtns[i].addEventListener("click", function () {
        var qIdx = Number(this.getAttribute("data-q"));
        var oIdx = Number(this.getAttribute("data-o"));
        if (!state.selectedAnswers[vid.id]) state.selectedAnswers[vid.id] = {};
        var alreadyAnswered = typeof state.selectedAnswers[vid.id][qIdx] === "number";
        state.selectedAnswers[vid.id][qIdx] = oIdx;

        if (!alreadyAnswered && oIdx === vid.questions[qIdx].answer) {
          state.progress.xp += 10;
        }
        var totalAnswered = Object.keys(state.selectedAnswers[vid.id]).length;
        if (totalAnswered >= vid.questions.length && !state.progress.completed[vid.id]) {
          state.progress.completed[vid.id] = true;
          state.progress.xp += 20;
        }
        saveProgress();
        updateXpUi();
        renderList();
        renderQuiz();
      });
    }

    var aiBtn = document.getElementById("wvAskAiBtn");
    if (aiBtn) {
      aiBtn.addEventListener("click", function () {
        askAiAboutVideo(vid);
      });
    }
  }

  function askAiAboutVideo(vid) {
    var box = document.getElementById("wvAiReply");
    if (!box) return;
    box.innerHTML = '<div class="wv-ai-box" aria-live="polite">🤖 Professor Walace está preparando uma dica rápida sobre "' + escapeHtml(vid.title) + '"...</div>';
    var dialogue = vid.scenes.map(function (s) { return s.speaker + ": " + s.en; }).join(" ");
    var prompt = "Explique em português de forma curta e amigável (máx 4 linhas) as 2 expressões mais úteis deste vídeo curto de inglês nível " + vid.level + " (" + vid.title + "): " + dialogue;

    fetch(WORKER_CHAT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: prompt, nivel: vid.level })
    })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        var reply = (data && (data.reply || data.resposta || data.text || data.message)) || "";
        if (!reply) throw new Error("empty");
        box.innerHTML = '<div class="wv-ai-box" aria-live="polite"><strong>🤖 Dica do Walace Bot:</strong><br>' + escapeHtml(reply).replace(/\n/g, "<br>") + '</div>';
      })
      .catch(function () {
        var fallback = vid.vocab.map(function (v) { return "• " + v.en + " = " + v.pt; }).join("<br>");
        box.innerHTML = '<div class="wv-ai-box" aria-live="polite"><strong>🤖 Resumo Rápido (' + escapeHtml(vid.levelLabel) + '):</strong><br>' + fallback + '</div>';
      });
  }

  function openModal(videoId) {
    buildModal();
    if (videoId) {
      state.currentVideoId = videoId;
      state.sceneIndex = 0;
    }
    var backdrop = document.getElementById("walaceVideosBackdrop");
    if (!backdrop) return;
    pauseBgMusic();
    updateXpUi();
    renderList();
    renderStage();
    renderVocab();
    renderQuiz();
    backdrop.classList.add("open");
    var closeBtn = document.getElementById("wvCloseBtn");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    stopPlayback();
    var wrap = document.getElementById("wvPlayerWrap");
    if (wrap) wrap.innerHTML = "";
    var backdrop = document.getElementById("walaceVideosBackdrop");
    if (backdrop) backdrop.classList.remove("open");
    var tab = document.getElementById("tVideos");
    if (tab) tab.focus();
  }

  function boot() {
    injectStyles();
    injectTabButton();
    injectAuxiliaryLinks();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
  window.addEventListener("load", function () {
    setTimeout(boot, 400);
    setTimeout(injectAuxiliaryLinks, 1400);
  });

  if (window.MutationObserver) {
    var obs = new MutationObserver(function () {
      var mp = document.getElementById("walaceMusicPanel");
      if (mp && !mp.querySelector(".wv-music-section")) {
        injectAuxiliaryLinks();
      }
    });
    obs.observe(document.documentElement, { childList: true, subtree: true });
  }

  window.WalaceVideos = {
    open: openModal,
    close: closeModal
  };
})();
