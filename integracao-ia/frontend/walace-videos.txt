(function () {
  "use strict";

  if (window.__walaceVideosLoaded) return;
  window.__walaceVideosLoaded = true;

  var STORAGE_KEY = "walace_videos_progress_v1";
  var WORKER_CHAT_URL = ["https:", "", "walace-bot-2-0-definitivo.walace-baieta2017.workers.dev", "api", "chat"].join("/");

  var VIDEOS = [
    {
      id: "a1-coffee-shop",
      level: "A1",
      levelLabel: "A1 Iniciante",
      title: "Ordering Coffee",
      ptTitle: "Pedindo um Café",
      duration: "0:24",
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
          q: "O que Alex pediu na cafeteria?",
          options: ["Um chá quente grande", "Um café gelado médio", "Um suco de laranja", "Dois cafés expressos"],
          answer: 1,
          explain: "Alex disse: 'Can I have a medium iced coffee, please?' (um café gelado médio)."
        },
        {
          q: "O que significa a expressão 'to go' no vídeo?",
          options: ["Para beber ali mesmo", "Para dividir", "Para viagem", "Sem açúcar"],
          answer: 2,
          explain: "'For here or to go?' significa 'Para consumir aqui ou para viagem?'."
        },
        {
          q: "Qual frase Alex usou para dizer 'É só isso'?",
          options: ["Anything else?", "Good morning!", "That is all.", "For here."],
          answer: 2,
          explain: "'That is all' é uma forma educada e muito usada para encerrar o pedido."
        }
      ]
    },
    {
      id: "a1-morning-routine",
      level: "A1",
      levelLabel: "A1 Iniciante",
      title: "My Morning Routine",
      ptTitle: "Minha Rotina Matinal",
      duration: "0:25",
      category: "Rotina",
      theme: "linear-gradient(135deg, #0369a1 0%, #0284c7 50%, #38bdf8 100%)",
      icon: "🌅",
      vocab: [
        { en: "Wake up", pt: "Acordar" },
        { en: "Brush my teeth", pt: "Escovar os dentes" },
        { en: "Leave home", pt: "Sair de casa" }
      ],
      scenes: [
        { icon: "⏰", speaker: "Maya", en: "I usually wake up at seven o'clock every morning.", pt: "Eu geralmente acordo às sete horas toda manhã." },
        { icon: "🪥", speaker: "Maya", en: "First, I wash my face and brush my teeth.", pt: "Primeiro, eu lavo o rosto e escovo os dentes." },
        { icon: "🍳", speaker: "Maya", en: "Then I eat breakfast and drink orange juice.", pt: "Depois eu tomo café da manhã e bebo suco de laranja." },
        { icon: "🚌", speaker: "Maya", en: "At eight o'clock, I leave home to go to work.", pt: "Às oito horas, eu saio de casa para ir trabalhar." }
      ],
      questions: [
        {
          q: "A que horas Maya geralmente acorda?",
          options: ["Às 6 horas", "Às 7 horas", "Às 8 horas", "Às 9 horas"],
          answer: 1,
          explain: "Ela diz: 'I usually wake up at seven o'clock'."
        },
        {
          q: "O que Maya bebe no café da manhã?",
          options: ["Café com leite", "Água gelada", "Suco de laranja", "Chá verde"],
          answer: 2,
          explain: "Ela fala: 'drink orange juice' (bebo suco de laranja)."
        },
        {
          q: "O que significa 'leave home'?",
          options: ["Chegar em casa", "Limpar a casa", "Sair de casa", "Trabalhar em casa"],
          answer: 2,
          explain: "O verbo 'leave' significa sair/partir; 'leave home' = sair de casa."
        }
      ]
    },
    {
      id: "a2-directions",
      level: "A2",
      levelLabel: "A2 Básico",
      title: "Asking for Directions",
      ptTitle: "Pedindo Direções na Rua",
      duration: "0:28",
      category: "Viagem",
      theme: "linear-gradient(135deg, #065f46 0%, #059669 50%, #34d399 100%)",
      icon: "🗺️",
      vocab: [
        { en: "Go straight", pt: "Siga em frente" },
        { en: "Turn left", pt: "Vire à esquerda" },
        { en: "Next to", pt: "Ao lado de" }
      ],
      scenes: [
        { icon: "🧭", speaker: "Lucas", en: "Excuse me, how do I get to the subway station?", pt: "Com licença, como chego até a estação de metrô?" },
        { icon: "➡️", speaker: "Local", en: "Go straight for two blocks until you see a bakery.", pt: "Siga em frente por dois quarteirões até ver uma padaria." },
        { icon: "⬅️", speaker: "Local", en: "Then turn left at the corner. It is next to the bank.", pt: "Depois vire à esquerda na esquina. Fica ao lado do banco." },
        { icon: "😊", speaker: "Lucas", en: "Two blocks straight and turn left. Thanks a lot!", pt: "Dois quarteirões em frente e virar à esquerda. Muito obrigado!" }
      ],
      questions: [
        {
          q: "Para onde Lucas está tentando ir?",
          options: ["Para o aeroporto", "Para a estação de metrô", "Para o hospital", "Para o parque"],
          answer: 1,
          explain: "'How do I get to the subway station?' = Como chego à estação de metrô?"
        },
        {
          q: "Quantos quarteirões ele precisa seguir em frente?",
          options: ["Um quarteirão", "Dois quarteirões", "Três quarteirões", "Quatro quarteirões"],
          answer: 1,
          explain: "'Go straight for two blocks' significa seguir em frente por dois quarteirões."
        },
        {
          q: "Onde fica a estação de metrô?",
          options: ["Em frente à padaria", "Atrás do parque", "Ao lado do banco", "Dentro do shopping"],
          answer: 2,
          explain: "'It is next to the bank' indica que fica ao lado do banco."
        }
      ]
    },
    {
      id: "a2-weekend-plans",
      level: "A2",
      levelLabel: "A2 Básico",
      title: "Weekend Movie Plans",
      ptTitle: "Planos para o Fim de Semana",
      duration: "0:27",
      category: "Conversa",
      theme: "linear-gradient(135deg, #4c1d95 0%, #7c3aed 50%, #a78bfa 100%)",
      icon: "🎬",
      vocab: [
        { en: "Are you free?", pt: "Você está livre?" },
        { en: "Sounds great!", pt: "Parece ótimo!" },
        { en: "Pick you up", pt: "Te buscar" }
      ],
      scenes: [
        { icon: "📱", speaker: "Sam", en: "Hey! Are you free this Saturday evening?", pt: "Ei! Você está livre neste sábado à noite?" },
        { icon: "🍿", speaker: "Nina", en: "Yes, I am! Do you want to watch the new sci-fi movie?", pt: "Sim, estou! Você quer assistir ao novo filme de ficção científica?" },
        { icon: "🚗", speaker: "Sam", en: "Sounds great! I can pick you up at six thirty.", pt: "Parece ótimo! Posso te buscar às seis e meia." },
        { icon: "🎟️", speaker: "Nina", en: "Awesome! I will buy the tickets online right now.", pt: "Incrível! Vou comprar os ingressos online agora mesmo." }
      ],
      questions: [
        {
          q: "Que tipo de filme eles combinaram de assistir?",
          options: ["Comédia romântica", "Documentário", "Ficção científica", "Terror"],
          answer: 2,
          explain: "'Sci-fi movie' é abreviação de science fiction movie (ficção científica)."
        },
        {
          q: "Que horas Sam vai buscar Nina?",
          options: ["Às 18h00", "Às 18h30", "Às 19h00", "Às 19h30"],
          answer: 1,
          explain: "'At six thirty' corresponde a 6:30 (18h30, pois é Saturday evening)."
        },
        {
          q: "O que significa 'pick you up' nesse contexto?",
          options: ["Ligar para você", "Te buscar", "Te esperar na fila", "Escolher o filme"],
          answer: 1,
          explain: "'Pick someone up' é um phrasal verb muito comum para 'buscar alguém' de carro."
        }
      ]
    },
    {
      id: "b1-job-interview",
      level: "B1",
      levelLabel: "B1 Intermediário",
      title: "Quick Job Interview",
      ptTitle: "Entrevista de Emprego Rápida",
      duration: "0:30",
      category: "Carreira",
      theme: "linear-gradient(135deg, #1e3a8a 0%, #1d4ed8 50%, #60a5fa 100%)",
      icon: "💼",
      vocab: [
        { en: "Team player", pt: "Pessoa colaborativa" },
        { en: "Under pressure", pt: "Sob pressão" },
        { en: "Looking forward to", pt: "Ansioso(a) por" }
      ],
      scenes: [
        { icon: "🤝", speaker: "Recruiter", en: "Tell me briefly about your biggest strength at work.", pt: "Me conte brevemente sobre seu maior ponto forte no trabalho." },
        { icon: "💻", speaker: "Leo", en: "I stay calm under pressure and I love solving technical problems.", pt: "Eu mantenho a calma sob pressão e adoro resolver problemas técnicos." },
        { icon: "🌟", speaker: "Leo", en: "I am also a strong team player and communicate clearly.", pt: "Também trabalho muito bem em equipe e me comunico com clareza." },
        { icon: "📋", speaker: "Recruiter", en: "Impressive! We are looking forward to the next step with you.", pt: "Impressionante! Estamos ansiosos pela próxima etapa com você." }
      ],
      questions: [
        {
          q: "Qual ponto forte Leo destacou primeiro?",
          options: ["Falar cinco idiomas", "Manter a calma sob pressão", "Trabalhar sozinho", "Viajar toda semana"],
          answer: 1,
          explain: "Leo disse: 'I stay calm under pressure' (mantenho a calma sob pressão)."
        },
        {
          q: "O que significa ser um 'team player'?",
          options: ["Jogar futebol na empresa", "Competir com colegas", "Trabalhar bem em equipe", "Gerenciar orçamentos"],
          answer: 2,
          explain: "'Team player' descreve alguém colaborativo que trabalha bem em grupo."
        },
        {
          q: "Qual é o sentido de 'looking forward to'?",
          options: ["Olhar para trás", "Cancelar a entrevista", "Estar ansioso/com expectativa positiva por", "Pedir mais prazo"],
          answer: 2,
          explain: "'Looking forward to' expressa expectativa positiva pelo que vai acontecer."
        }
      ]
    },
    {
      id: "b1-music-listening",
      level: "B1",
      levelLabel: "B1 Intermediário",
      title: "Learning with Music",
      ptTitle: "Aprendendo Inglês com Música",
      duration: "0:29",
      category: "Música & Estudo",
      theme: "linear-gradient(135deg, #831843 0%, #be185d 50%, #f472b6 100%)",
      icon: "🎵",
      vocab: [
        { en: "Catchy chorus", pt: "Refrão chiclete" },
        { en: "Sing along", pt: "Cantar junto" },
        { en: "Pick up phrases", pt: "Aprender frases naturalmente" }
      ],
      scenes: [
        { icon: "🎧", speaker: "Chloe", en: "Listening to songs in English improved my pronunciation fast.", pt: "Ouvir músicas em inglês melhorou minha pronúncia rapidamente." },
        { icon: "🎤", speaker: "Chloe", en: "I choose a track with a catchy chorus and sing along.", pt: "Eu escolho uma faixa com um refrão marcante e canto junto." },
        { icon: "📝", speaker: "Chloe", en: "That way, I naturally pick up real everyday phrases.", pt: "Desse jeito, eu absorvo naturalmente frases reais do dia a dia." },
        { icon: "🚀", speaker: "Chloe", en: "Try ten minutes a day and notice the difference!", pt: "Tente dez minutos por dia e perceba a diferença!" }
      ],
      questions: [
        {
          q: "O que melhorou rapidamente para Chloe ouvindo músicas?",
          options: ["A escrita formal", "A pronúncia", "A velocidade de digitação", "A leitura de contratos"],
          answer: 1,
          explain: "Ela afirma: 'improved my pronunciation fast'."
        },
        {
          q: "O que significa 'sing along'?",
          options: ["Cantar sozinho no escuro", "Escrever a letra", "Cantar junto com a música", "Diminuir o volume"],
          answer: 2,
          explain: "'Sing along' significa acompanhar cantando junto enquanto a música toca."
        },
        {
          q: "Quanto tempo por dia Chloe recomenda praticar?",
          options: ["Cinco minutos", "Dez minutos", "Uma hora", "Duas horas"],
          answer: 1,
          explain: "'Try ten minutes a day' = Tente dez minutos por dia."
        }
      ]
    },
    {
      id: "b2-tech-ai",
      level: "B2",
      levelLabel: "B2–C1 Avançado",
      title: "Smart Study Habits",
      ptTitle: "Hábitos Inteligentes de Estudo",
      duration: "0:32",
      category: "Produtividade",
      theme: "linear-gradient(135deg, #0f172a 0%, #0e7490 50%, #22d3ee 100%)",
      icon: "🧠",
      vocab: [
        { en: "Spaced repetition", pt: "Repetição espaçada" },
        { en: "Consistency beats intensity", pt: "Constância vence intensidade" },
        { en: "Retain information", pt: "Reter informação" }
      ],
      scenes: [
        { icon: "📊", speaker: "Dr. Grant", en: "Cramming for four hours rarely helps you retain information.", pt: "Estudar tudo de uma vez por quatro horas raramente ajuda a reter informação." },
        { icon: "🔁", speaker: "Dr. Grant", en: "Instead, use spaced repetition in short, focused sessions.", pt: "Em vez disso, use repetição espaçada em sessões curtas e focadas." },
        { icon: "🗣️", speaker: "Dr. Grant", en: "Always speak new sentences aloud to build muscle memory.", pt: "Sempre fale novas frases em voz alta para criar memória muscular." },
        { icon: "🏆", speaker: "Dr. Grant", en: "Remember: daily consistency always beats occasional intensity.", pt: "Lembre-se: constância diária sempre vence intensidade ocasional." }
      ],
      questions: [
        {
          q: "Qual prática Dr. Grant diz que raramente ajuda a reter informação?",
          options: ["Repetição espaçada", "Falar em voz alta", "Estudar tudo acumulado por 4 horas (cramming)", "Revisar flashcards curtos"],
          answer: 2,
          explain: "'Cramming for four hours' significa acumular/decorar tudo de última hora."
        },
        {
          q: "Por que ele sugere falar novas frases em voz alta?",
          options: ["Para decorar ortografia", "Para criar memória muscular", "Para falar mais devagar", "Para testar o microfone"],
          answer: 1,
          explain: "'To build muscle memory' = para construir memória muscular na fala."
        },
        {
          q: "Qual é a mensagem final do vídeo?",
          options: ["Estude só nos fins de semana", "Constância diária vence intensidade ocasional", "Evite revisões curtas", "Leia apenas textos longos"],
          answer: 1,
          explain: "'Daily consistency always beats occasional intensity'."
        }
      ]
    },
    {
      id: "b2-travel-delay",
      level: "B2",
      levelLabel: "B2–C1 Avançado",
      title: "Handling a Flight Delay",
      ptTitle: "Lidando com Voo Atrasado",
      duration: "0:31",
      category: "Viagem Avançada",
      theme: "linear-gradient(135deg, #312e81 0%, #4338ca 50%, #818cf8 100%)",
      icon: "✈️",
      vocab: [
        { en: "Connecting flight", pt: "Voo de conexão" },
        { en: "Rebook", pt: "Remarcar passagem" },
        { en: "Boarding pass", pt: "Cartão de embarque" }
      ],
      scenes: [
        { icon: "🛫", speaker: "Elena", en: "Excuse me, my flight is delayed and I might miss my connecting flight.", pt: "Com licença, meu voo atrasou e posso perder meu voo de conexão." },
        { icon: "🖥️", speaker: "Agent", en: "Let me check. No worries, I can rebook you on the next departure at no extra cost.", pt: "Deixe-me verificar. Sem problemas, posso remarcar você no próximo voo sem custo extra." },
        { icon: "🎫", speaker: "Agent", en: "Here is your updated boarding pass and a meal voucher.", pt: "Aqui está seu cartão de embarque atualizado e um vale-refeição." },
        { icon: "🙏", speaker: "Elena", en: "Thank you so much for sorting that out so quickly!", pt: "Muito obrigada por resolver isso tão rapidamente!" }
      ],
      questions: [
        {
          q: "Qual era a preocupação de Elena?",
          options: ["Perder a bagagem", "Perder o voo de conexão", "Trocar de assento", "Pagar excesso de peso"],
          answer: 1,
          explain: "'I might miss my connecting flight' = posso perder meu voo de conexão."
        },
        {
          q: "O que o atendente ofereceu além da remarcação gratuita?",
          options: ["Um upgrade para primeira classe", "Um vale-refeição", "Uma diária de hotel", "Um desconto futuro"],
          answer: 1,
          explain: "'A meal voucher' significa um vale-refeição."
        },
        {
          q: "O que significa 'sorting that out' na fala final?",
          options: ["Cancelar a viagem", "Organizar as malas", "Resolver o problema", "Aguardar na fila"],
          answer: 2,
          explain: "'Sort out' é um phrasal verb muito natural para 'resolver/ajustar uma situação'."
        }
      ]
    }
  ];

  var state = {
    filter: "ALL",
    currentVideoId: VIDEOS[0].id,
    sceneIndex: 0,
    isPlaying: false,
    speed: 1.0,
    captionMode: "both",
    timer: null,
    selectedAnswers: {},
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
      ".wv-music-bridge { margin-top: 10px; display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 10px 14px; border-radius: 14px; background: linear-gradient(135deg, #0f172a, #1e3a8a); color: #f8fafc; border: 1px solid rgba(56,189,248,0.45); flex-wrap: wrap; }",
      ".wv-music-bridge-btn { min-height: 44px; padding: 8px 16px; border-radius: 12px; border: 0; background: linear-gradient(135deg, #f97316, #ea580c); color: #ffffff; font-weight: 800; font-size: 14px; cursor: pointer; }",
      ".wv-music-bridge-btn:focus-visible { outline: 3px solid #38bdf8; outline-offset: 2px; }",
      "#walaceVideosBackdrop { position: fixed; inset: 0; z-index: 10020; background: rgba(2, 6, 23, 0.82); backdrop-filter: blur(8px); display: none; align-items: center; justify-content: center; padding: calc(10px + env(safe-area-inset-top, 0px)) 10px calc(10px + env(safe-area-inset-bottom, 0px)); box-sizing: border-box; }",
      "#walaceVideosBackdrop.open { display: flex; }",
      "#walaceVideosModal { width: min(100%, 920px); max-height: calc(100dvh - 20px - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px)); background: #0f172a; color: #f8fafc; border: 1.5px solid rgba(56,189,248,0.45); border-radius: 22px; display: flex; flex-direction: column; overflow: hidden; box-shadow: 0 24px 60px rgba(0,0,0,0.65); font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif; }",
      ".wv-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 14px 16px; background: linear-gradient(90deg, #0b2545, #1e3a8a); border-bottom: 1px solid rgba(56,189,248,0.28); flex-shrink: 0; }",
      ".wv-title-wrap { display: flex; align-items: center; gap: 10px; min-width: 0; }",
      ".wv-title-wrap h2 { margin: 0; font-size: clamp(16px, 3vw, 20px); font-weight: 800; color: #ffffff; }",
      ".wv-xp-pill { display: inline-flex; align-items: center; gap: 5px; padding: 4px 10px; border-radius: 999px; background: #f59e0b; color: #0f172a; font-weight: 800; font-size: 12px; white-space: nowrap; }",
      ".wv-close { min-width: 44px; min-height: 44px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.28); background: rgba(15,23,42,0.7); color: #ffffff; font-size: 20px; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; }",
      ".wv-close:focus-visible, .wv-btn:focus-visible, .wv-chip:focus-visible, .wv-card:focus-visible, .wv-opt:focus-visible { outline: 3px solid #38bdf8; outline-offset: 2px; }",
      ".wv-filters { display: flex; gap: 8px; padding: 10px 16px; overflow-x: auto; background: #111c33; border-bottom: 1px solid rgba(148,163,184,0.18); flex-shrink: 0; }",
      ".wv-chip { min-height: 40px; padding: 6px 14px; border-radius: 999px; border: 1px solid rgba(148,163,184,0.35); background: #1e293b; color: #e2e8f0; font-size: 13px; font-weight: 700; cursor: pointer; white-space: nowrap; }",
      ".wv-chip.active { background: #0284c7; border-color: #38bdf8; color: #ffffff; }",
      ".wv-body { display: grid; grid-template-columns: 270px minmax(0, 1fr); gap: 14px; padding: 14px 16px; overflow-y: auto; flex: 1; min-height: 0; }",
      "@media (max-width: 760px) { .wv-body { grid-template-columns: minmax(0, 1fr); } }",
      ".wv-list { display: flex; flex-direction: column; gap: 8px; }",
      "@media (max-width: 760px) { .wv-list { flex-direction: row; overflow-x: auto; padding-bottom: 4px; } .wv-card { min-width: 210px; flex-shrink: 0; } }",
      ".wv-card { text-align: left; width: 100%; min-height: 64px; padding: 10px 12px; border-radius: 14px; border: 1.5px solid rgba(148,163,184,0.22); background: #1e293b; color: #f8fafc; cursor: pointer; display: flex; align-items: center; gap: 10px; transition: border-color 0.2s, transform 0.2s; }",
      ".wv-card:hover { border-color: #38bdf8; }",
      ".wv-card.active { border-color: #f97316; background: #1e293b; box-shadow: 0 0 0 2px rgba(249,115,22,0.35); }",
      ".wv-card-ico { width: 42px; height: 42px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 22px; flex-shrink: 0; }",
      ".wv-card-meta { min-width: 0; flex: 1; }",
      ".wv-card-title { font-weight: 800; font-size: 14px; color: #ffffff; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }",
      ".wv-card-sub { font-size: 12px; color: #cbd5e1; margin-top: 2px; }",
      ".wv-main { display: flex; flex-direction: column; gap: 14px; min-width: 0; }",
      ".wv-stage { border-radius: 18px; padding: 16px; color: #ffffff; position: relative; overflow: hidden; min-height: 235px; display: flex; flex-direction: column; justify-content: space-between; box-shadow: 0 12px 28px rgba(0,0,0,0.35); }",
      ".wv-progress { display: flex; gap: 6px; margin-bottom: 10px; }",
      ".wv-seg { flex: 1; height: 5px; border-radius: 999px; background: rgba(255,255,255,0.28); overflow: hidden; }",
      ".wv-seg.done { background: #ffffff; }",
      ".wv-seg.now { background: #fde047; }",
      ".wv-scene-center { text-align: center; padding: 8px 4px; }",
      ".wv-scene-emoji { font-size: 46px; line-height: 1.1; margin-bottom: 8px; display: inline-block; }",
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

  function injectAuxiliaryLinks() {
    var musicPanel = document.getElementById("walaceMusicPanel");
    if (musicPanel && !musicPanel.querySelector(".wv-music-bridge")) {
      var bridge = document.createElement("div");
      bridge.className = "wv-music-bridge";
      bridge.innerHTML =
        '<span>🎬 <strong>Treine também com Vídeos Curtos</strong> + questões de escuta em inglês!</span>' +
        '<button type="button" class="wv-music-bridge-btn">Abrir Vídeos Curtos</button>';
      bridge.querySelector("button").addEventListener("click", function () {
        openModal();
      });
      musicPanel.appendChild(bridge);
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
      '    <button type="button" class="wv-close" id="wvCloseBtn" aria-label="Fechar vídeos curtos">✕</button>',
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
      '      <div class="wv-stage" id="wvStage"></div>',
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
    if (btn) btn.textContent = state.isPlaying ? "⏸️ Pausar" : "▶️ Assistir Curta";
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
        var id = this.getAttribute("data-vid");
        selectVideo(id);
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
    var stage = document.getElementById("wvStage");
    if (!stage) return;
    var vid = getVideo(state.currentVideoId);
    var scene = vid.scenes[state.sceneIndex] || vid.scenes[0];
    stage.style.background = vid.theme;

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

    stage.innerHTML = [
      '<div>',
      '  <div class="wv-progress" aria-hidden="true">' + segs + '</div>',
      '  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:12px;font-weight:700;opacity:0.95;">',
      '    <span>' + escapeHtml(vid.levelLabel) + ' · ' + escapeHtml(vid.category) + '</span>',
      '    <span>Cena ' + (state.sceneIndex + 1) + '/' + vid.scenes.length + ' (' + escapeHtml(vid.duration) + ')</span>',
      '  </div>',
      '</div>',
      '<div class="wv-scene-center">',
      '  <div class="wv-scene-emoji' + (state.isPlaying ? " speaking" : "") + '" id="wvSceneEmoji" aria-hidden="true">' + scene.icon + '</div>',
      '  <div><span class="wv-speaker">' + escapeHtml(scene.speaker) + '</span></div>',
      '  ' + capHtml,
      '</div>',
      '<div class="wv-controls">',
      '  <button type="button" class="wv-btn primary" id="wvPlayBtn">' + (state.isPlaying ? "⏸️ Pausar" : "▶️ Assistir Curta") + '</button>',
      '  <button type="button" class="wv-btn" id="wvPrevBtn" aria-label="Cena anterior">⏮️</button>',
      '  <button type="button" class="wv-btn" id="wvNextBtn" aria-label="Próxima cena">⏭️</button>',
      '  <button type="button" class="wv-btn" id="wvSpeedBtn">⚡ ' + state.speed + 'x</button>',
      '  <button type="button" class="wv-btn" id="wvCapBtn">' + capLabel + '</button>',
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

  function openModal() {
    buildModal();
    var backdrop = document.getElementById("walaceVideosBackdrop");
    if (!backdrop) return;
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
    setTimeout(boot, 500);
    setTimeout(injectAuxiliaryLinks, 1500);
  });

  window.WalaceVideos = {
    open: openModal,
    close: closeModal
  };
})();
