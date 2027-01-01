(function () {
  "use strict";

  if (window.__walaceMateriaisLoaded) return;
  window.__walaceMateriaisLoaded = true;

  var STORAGE_KEY = "walace_materiais_progress_v1";

  var SLANGS = [
    {
      id: "slang_01", en: "What's up?", pt: "E aí? / Tudo certo?", level: "A1",
      exEn: "Hey, Sam! What's up? Ready for the game?",
      exPt: "Ei, Sam! E aí? Pronto para o jogo?",
      q: "Quando alguém diz \"What's up?\" no dia a dia, o que normalmente quer dizer?",
      opts: ["O que tem lá em cima?", "E aí, como estão as coisas?", "Que horas são agora?", "Você pode repetir mais alto?"],
      ans: 1, exp: "\"What's up?\" é um cumprimento informal equivalente a \"E aí?\" ou \"Tudo certo?\"."
    },
    {
      id: "slang_02", en: "No problem!", pt: "Sem problema! / De nada!", level: "A1",
      exEn: "Thanks for helping me carry the bags. — No problem!",
      exPt: "Obrigado por me ajudar a carregar as sacolas. — Sem problema!",
      q: "Qual é a melhor resposta informal para \"Thank you for the ride!\"?",
      opts: ["No problem!", "Excuse me!", "Watch out!", "Never again!"],
      ans: 0, exp: "\"No problem!\" funciona como \"Sem problema\" ou \"Imagina / De nada\"."
    },
    {
      id: "slang_03", en: "Piece of cake", pt: "Moleza / Mamão com açúcar", level: "A2",
      exEn: "The English quiz was a piece of cake!",
      exPt: "O quiz de inglês foi moleza!",
      q: "Se alguém diz \"That test was a piece of cake\", o que ela achou da prova?",
      opts: ["Muito longa e cansativa", "Muito difícil", "Muito fácil", "Muito saborosa"],
      ans: 2, exp: "Literalmente \"pedaço de bolo\", mas na prática significa algo muito fácil — \"moleza\"."
    },
    {
      id: "slang_04", en: "Call it a day", pt: "Encerrar por hoje / Parar por aqui", level: "A2",
      exEn: "We have finished three lessons. Let's call it a day.",
      exPt: "Já terminamos três lições. Vamos encerrar por hoje.",
      q: "No trabalho, \"Let's call it a day\" significa:",
      opts: ["Vamos marcar uma reunião amanhã", "Vamos encerrar as atividades por hoje", "Vamos ligar para o cliente agora", "Vamos fazer hora extra"],
      ans: 1, exp: "Usa-se \"call it a day\" quando você decide parar de trabalhar ou estudar por hoje."
    },
    {
      id: "slang_05", en: "Break a leg!", pt: "Boa sorte! / Arrasa!", level: "B1",
      exEn: "You're going to do great in the interview. Break a leg!",
      exPt: "Você vai mandar muito bem na entrevista. Boa sorte!",
      q: "Antes de uma apresentação importante, ouvir \"Break a leg!\" significa:",
      opts: ["Tenha cuidado para não cair", "Boa sorte / Arrasa", "Descanse bastante antes", "Desista dessa ideia"],
      ans: 1, exp: "Expressão idiomática de boa sorte, muito usada antes de shows, provas e entrevistas."
    },
    {
      id: "slang_06", en: "Hit the road", pt: "Cair na estrada / Ir embora", level: "B1",
      exEn: "It's getting late, so I'm going to hit the road.",
      exPt: "Está ficando tarde, então vou indo embora.",
      q: "Qual frase tem o mesmo sentido de \"We need to hit the road early\"?",
      opts: ["Precisamos sair cedo para pegar a estrada", "Precisamos consertar a rua cedo", "Precisamos dormir mais cedo", "Precisamos cancelar a viagem"],
      ans: 0, exp: "\"Hit the road\" significa partir, sair de um lugar ou começar uma viagem."
    },
    {
      id: "slang_07", en: "Under the weather", pt: "Meio indisposto(a) / Mal", level: "B1",
      exEn: "I'm feeling a bit under the weather today, so I'll stay home.",
      exPt: "Estou me sentindo meio indisposto hoje, então vou ficar em casa.",
      q: "Quando alguém diz \"I'm under the weather\", essa pessoa está:",
      opts: ["Tomando chuva na rua", "Com um pouco de mal-estar ou doente", "Muito animada para viajar", "Atrasada para o trabalho"],
      ans: 1, exp: "Expressão comum para dizer que não está se sentindo 100% bem de saúde."
    },
    {
      id: "slang_08", en: "Play it by ear", pt: "Deixar acontecer / Ver na hora", level: "B2",
      exEn: "We don't have a fixed plan for Saturday — let's play it by ear.",
      exPt: "Não temos um plano fixo para sábado — vamos vendo na hora.",
      q: "Se um amigo sugere \"Let's play it by ear\", o que ele propõe?",
      opts: ["Ouvir música juntos", "Seguir um roteiro rígido", "Decidir conforme a situação acontecer", "Falar mais baixo"],
      ans: 2, exp: "\"Play it by ear\" significa improvisar e decidir o próximo passo sem plano rígido."
    },
    {
      id: "slang_09", en: "Cut corners", pt: "Pegar atalho / Fazer de qualquer jeito", level: "B2",
      exEn: "If we cut corners on testing, the app will crash later.",
      exPt: "Se a gente pular etapas nos testes, o app vai travar depois.",
      q: "No contexto profissional, \"cut corners\" significa:",
      opts: ["Pular etapas importantes sacrificando a qualidade", "Organizar melhor o escritório", "Chegar mais cedo ao trabalho", "Entregar acima do esperado"],
      ans: 0, exp: "Geralmente tem sentido negativo: economizar tempo ou dinheiro sacrificando a qualidade."
    },
    {
      id: "slang_10", en: "On the same page", pt: "Alinhado(a) / Pensando igual", level: "B2",
      exEn: "Before we start, let's make sure we're on the same page.",
      exPt: "Antes de começar, vamos garantir que estamos alinhados.",
      q: "O que significa \"We are on the same page\" em uma reunião?",
      opts: ["Estamos lendo o mesmo livro", "Temos o mesmo entendimento sobre o assunto", "Vamos encerrar a apresentação", "Não chegamos a acordo"],
      ans: 1, exp: "Muito usada no trabalho para confirmar que todos entenderam o plano do mesmo jeito."
    },
    {
      id: "slang_11", en: "Take it with a grain of salt", pt: "Ver com ressalvas", level: "C1",
      exEn: "He exaggerates a lot, so take his story with a grain of salt.",
      exPt: "Ele exagera muito, então leve a história dele com ressalvas.",
      q: "Se alguém diz \"Take that rumor with a grain of salt\", você deve:",
      opts: ["Acreditar imediatamente em tudo", "Espalhar o rumor", "Encarar a informação com cautela", "Fazer uma reclamação"],
      ans: 2, exp: "Expressão avançada que pede cautela ao acreditar em algo que pode ser exagerado."
    },
    {
      id: "slang_12", en: "Blessing in disguise", pt: "Um mal que vem para bem", level: "C1",
      exEn: "Losing that old job turned out to be a blessing in disguise.",
      exPt: "Perder aquele emprego antigo acabou sendo um mal que veio para bem.",
      q: "O que é uma \"blessing in disguise\"?",
      opts: ["Algo ruim no início que acaba trazendo um resultado bom", "Um presente caro", "Um erro sem solução", "Uma festa surpresa"],
      ans: 0, exp: "Equivale a \"há males que vêm para bem\" — algo que parecia ruim, mas foi positivo."
    }
  ];

  var MINI_LESSONS = [
    {
      id: "mini_airport", title: "Aeroporto e Viagem", emoji: "✈️", level: "A2–B1",
      goal: "Fazer check-in, localizar o portão de embarque e pedir assento.",
      phrases: [
        { en: "Where can I check in for my flight to London?", pt: "Onde posso fazer o check-in para o meu voo para Londres?" },
        { en: "Has boarding started at gate twelve yet?", pt: "O embarque no portão doze já começou?" },
        { en: "I'd like a window seat, if possible.", pt: "Eu gostaria de um assento na janela, se possível." }
      ],
      questions: [
        {
          q: "Como perguntar educadamente onde fazer o check-in do seu voo?",
          opts: ["Where can I check in for my flight?", "When did I buy my suitcase?", "Who is flying today?", "How much is this airport?"],
          ans: 0, exp: "\"Check in for my flight\" é a forma natural de dizer \"fazer check-in para o meu voo\"."
        },
        {
          q: "Se o atendente disser \"Boarding starts in 20 minutes at gate 12\", você deve:",
          opts: ["Voltar para a entrada", "Ir até o portão 12 em breve para embarcar", "Retirar a mala na esteira", "Cancelar a passagem"],
          ans: 1, exp: "\"Boarding\" significa embarque e \"gate 12\" é o portão 12."
        }
      ]
    },
    {
      id: "mini_restaurant", title: "Restaurante", emoji: "🍽️", level: "A1–A2",
      goal: "Pedir mesa, fazer um pedido educado e solicitar a conta.",
      phrases: [
        { en: "Could we have a table for two, please?", pt: "Poderia nos dar uma mesa para dois, por favor?" },
        { en: "I'll have the grilled chicken with salad.", pt: "Vou querer o frango grelhado com salada." },
        { en: "Could we get the check, please?", pt: "Pode trazer a conta, por favor?" }
      ],
      questions: [
        {
          q: "Qual expressão é a mais natural para fazer seu pedido ao garçom?",
          opts: ["I want you to cook now.", "I'll have the grilled chicken, please.", "Give me the menu tomorrow.", "I am paying the table."],
          ans: 1, exp: "\"I'll have...\" é a forma padrão e educada de pedir comida ou bebida."
        },
        {
          q: "O que significa \"Could we get the check, please?\"?",
          opts: ["Podemos ver a sobremesa?", "Onde fica o banheiro?", "Pode trazer a conta, por favor?", "A cozinha já fechou?"],
          ans: 2, exp: "Nos EUA usa-se \"the check\" para a conta (no Reino Unido, também \"the bill\")."
        }
      ]
    },
    {
      id: "mini_work", title: "Trabalho e Entrevista", emoji: "💼", level: "B1–B2",
      goal: "Falar de experiência, pontos fortes e fazer perguntas ao recrutador.",
      phrases: [
        { en: "I have three years of experience in customer support.", pt: "Tenho três anos de experiência em atendimento ao cliente." },
        { en: "I work well under pressure and enjoy solving problems.", pt: "Trabalho bem sob pressão e gosto de resolver problemas." },
        { en: "What does a typical day in this role look like?", pt: "Como é um dia típico nessa função?" }
      ],
      questions: [
        {
          q: "Como dizer que você trabalha bem sob pressão em uma entrevista?",
          opts: ["I work well under pressure.", "I am sleeping on the deadline.", "I do not like problems.", "I quit when things get busy."],
          ans: 0, exp: "\"Under pressure\" significa \"sob pressão\" — frase clássica para entrevistas."
        },
        {
          q: "Qual pergunta é mais adequada para fazer ao entrevistador no final?",
          opts: ["When can I go home early?", "What does a typical day in this role look like?", "Do you hate working here?", "Why is this so long?"],
          ans: 1, exp: "Perguntar sobre a rotina da vaga mostra interesse genuíno e preparo."
        }
      ]
    },
    {
      id: "mini_shopping", title: "Compras Online", emoji: "🛒", level: "A2–B1",
      goal: "Confirmar frete, rastrear pedido e lidar com trocas ou devoluções.",
      phrases: [
        { en: "Does this item qualify for free shipping?", pt: "Este item tem direito a frete grátis?" },
        { en: "Could you send me the tracking number?", pt: "Você poderia me enviar o código de rastreamento?" },
        { en: "What is your return policy for damaged items?", pt: "Qual é a política de devolução para itens danificados?" }
      ],
      questions: [
        {
          q: "O que significa \"free shipping\" em um site de compras?",
          opts: ["Pagamento parcelado", "Frete grátis", "Desconto para primeira compra", "Produto fora de estoque"],
          ans: 1, exp: "\"Shipping\" é envio/entrega; \"free shipping\" significa frete grátis."
        },
        {
          q: "Qual termo você pede para acompanhar a entrega do pacote?",
          opts: ["Tracking number", "Password reset", "Gift card", "Billing address"],
          ans: 0, exp: "\"Tracking number\" é o código de rastreamento do pedido."
        }
      ]
    }
  ];

  var state = {
    tab: "slang",
    slangAns: {},
    lessonAns: {},
    xp: loadXp()
  };

  function loadXp() {
    try { return Number(window.localStorage.getItem(STORAGE_KEY)) || 0; } catch (_) { return 0; }
  }
  function saveXp() {
    try { window.localStorage.setItem(STORAGE_KEY, String(state.xp)); } catch (_) {}
  }

  function esc(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function speakEn(text, lang) {
    try {
      if (window.WalaceMusicPlayer && typeof window.WalaceMusicPlayer.pause === "function") {
        window.WalaceMusicPlayer.pause();
      }
      if (!window.speechSynthesis) return;
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = lang || "en-US";
      u.rate = 0.95;
      window.speechSynthesis.speak(u);
    } catch (_) {}
  }

  function injectStyles() {
    if (document.getElementById("walaceMateriaisStyles")) return;
    var st = document.createElement("style");
    st.id = "walaceMateriaisStyles";
    st.textContent = [
      /* Padronização total dos 8 ícones da barra .tabs (corrige #tGame menor, centraliza e faz 8x1 no PC e 4x2 no celular) */
      "nav.tabs { display: grid !important; grid-template-columns: repeat(8, minmax(0, 1fr)) !important; gap: 8px !important; width: 100% !important; max-width: 1080px !important; margin: 10px auto 14px !important; padding: 8px !important; box-sizing: border-box !important; justify-items: center !important; align-items: center !important; }",
      "nav.tabs button.image-tab, nav.tabs button.game-tab, nav.tabs button.videos-tab, nav.tabs button.girias-tab { width: 100% !important; max-width: 112px !important; min-width: 44px !important; min-height: 44px !important; height: auto !important; aspect-ratio: 1 / 1 !important; padding: 0 !important; margin: 0 !important; border-radius: 18px !important; overflow: hidden !important; display: grid !important; place-items: center !important; justify-self: center !important; box-sizing: border-box !important; line-height: 0 !important; }",
      "nav.tabs button.image-tab img, nav.tabs button.game-tab img { display: block !important; width: 100% !important; height: 100% !important; object-fit: cover !important; border-radius: inherit !important; }",
      "nav.tabs button.on, nav.tabs button.active { border-color: rgba(125,211,252,0.85) !important; box-shadow: 0 0 14px rgba(56,189,248,0.55) !important; }",
      "@media (max-width: 720px) { nav.tabs { grid-template-columns: repeat(4, minmax(0, 1fr)) !important; gap: 8px !important; padding: 6px !important; } nav.tabs button.image-tab, nav.tabs button.game-tab { max-width: 96px !important; } }",

      /* Banners ilustrados 3D nos painéis de Música, Vídeos e Materiais */
      ".wm-hero-banner { width: 100%; border-radius: 14px; overflow: hidden; margin-bottom: 12px; border: 1px solid rgba(56,189,248,0.35); background: #020617; }",
      ".wm-hero-banner img { display: block; width: 100%; height: auto; aspect-ratio: 16 / 9; max-height: 340px; object-fit: cover; object-position: center 20%; }",

      /* Modal de Gírias e Novos Materiais */
      "#walaceMateriaisBackdrop { position: fixed; inset: 0; z-index: 10025; background: rgba(2,6,23,0.84); backdrop-filter: blur(8px); display: none; align-items: center; justify-content: center; padding: calc(10px + env(safe-area-inset-top, 0px)) 10px calc(10px + env(safe-area-inset-bottom, 0px)); box-sizing: border-box; }",
      "#walaceMateriaisBackdrop.open { display: flex; }",
      "#walaceMateriaisModal { width: min(100%, 960px); max-height: calc(100dvh - 20px - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px)); background: #0f172a; color: #f8fafc; border: 1.5px solid rgba(251,146,60,0.55); border-radius: 22px; display: flex; flex-direction: column; overflow: hidden; box-shadow: 0 24px 60px rgba(0,0,0,0.65); font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif; }",
      ".wm-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 12px 16px; background: linear-gradient(90deg, #7c2d12, #c2410c, #0b2545); border-bottom: 1px solid rgba(251,146,60,0.35); flex-shrink: 0; }",
      ".wm-head h2 { margin: 0; font-size: clamp(16px, 3vw, 20px); font-weight: 800; color: #ffffff; }",
      ".wm-xp { display: inline-flex; align-items: center; gap: 4px; padding: 4px 10px; border-radius: 999px; background: #fde047; color: #0f172a; font-weight: 800; font-size: 12px; white-space: nowrap; }",
      ".wm-close { min-width: 44px; min-height: 44px; padding: 0 12px; border-radius: 12px; border: 1.5px solid rgba(255,255,255,0.45); background: #dc2626; color: #ffffff; font-size: 14px; font-weight: 800; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }",
      ".wm-tabs { display: flex; gap: 8px; padding: 10px 16px; background: #111c33; border-bottom: 1px solid rgba(148,163,184,0.2); flex-shrink: 0; flex-wrap: wrap; }",
      ".wm-tab { min-height: 44px; padding: 8px 16px; border-radius: 999px; border: 1px solid rgba(148,163,184,0.35); background: #1e293b; color: #e2e8f0; font-weight: 800; font-size: 13px; cursor: pointer; }",
      ".wm-tab.active { background: #f97316; border-color: #fdba74; color: #ffffff; }",
      ".wm-body { padding: 14px 16px; overflow-y: auto; flex: 1; min-height: 0; }",
      ".wm-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }",
      "@media (max-width: 720px) { .wm-grid { grid-template-columns: minmax(0, 1fr); } }",
      ".wm-card { background: #1e293b; border: 1px solid rgba(148,163,184,0.25); border-radius: 16px; padding: 14px; display: flex; flex-direction: column; gap: 10px; }",
      ".wm-card-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }",
      ".wm-badge { padding: 3px 9px; border-radius: 999px; background: #0369a1; color: #ffffff; font-size: 11px; font-weight: 800; }",
      ".wm-speak { min-height: 44px; padding: 6px 12px; border-radius: 10px; border: 1px solid rgba(56,189,248,0.45); background: #0f172a; color: #38bdf8; font-weight: 800; font-size: 13px; cursor: pointer; }",
      ".wm-en { font-size: 18px; font-weight: 900; color: #ffffff; margin: 0; }",
      ".wm-pt { font-size: 14px; font-weight: 700; color: #fde68a; margin: 0; }",
      ".wm-ex { background: #0f172a; border-radius: 10px; padding: 8px 10px; font-size: 13px; color: #cbd5e1; line-height: 1.45; }",
      ".wm-q { font-size: 13px; font-weight: 700; color: #f8fafc; margin: 4px 0 0; }",
      ".wm-opts { display: grid; grid-template-columns: minmax(0, 1fr); gap: 6px; }",
      ".wm-opt { min-height: 44px; padding: 8px 10px; border-radius: 10px; border: 1px solid rgba(148,163,184,0.3); background: #0f172a; color: #f8fafc; font-size: 13px; font-weight: 600; text-align: left; cursor: pointer; }",
      ".wm-opt.ok { background: #15803d; border-color: #4ade80; color: #ffffff; }",
      ".wm-opt.no { background: #b91c1c; border-color: #f87171; color: #ffffff; }",
      ".wm-fb { font-size: 12.5px; color: #cbd5e1; line-height: 1.4; }",
      "@media (prefers-reduced-motion: reduce) { #walaceMateriaisBackdrop { backdrop-filter: none !important; } }"
    ].join("\n");
    document.head.appendChild(st);
  }

  function injectGiriasTab() {
    var nav = document.querySelector("nav.tabs");
    if (!nav || document.getElementById("tGirias")) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.id = "tGirias";
    btn.className = "image-tab girias-tab";
    btn.setAttribute("aria-label", "Gírias e Novos Materiais de Inglês");
    btn.setAttribute("title", "Gírias e Novos Materiais de Inglês");
    btn.innerHTML = '<img src="assets/img/nav-girias.jpg" alt="" width="320" height="320" loading="lazy" decoding="async"><span class="sr-only">Gírias</span>';
    btn.addEventListener("click", openModal);
    nav.appendChild(btn);
  }

  function injectBannersAndShortcuts() {
    var mp = document.getElementById("walaceMusicPanel");
    if (mp && !mp.querySelector(".wm-music-banner")) {
      var mb = document.createElement("div");
      mb.className = "wm-hero-banner wm-music-banner";
      mb.innerHTML = '<img src="assets/img/banner-musica.jpg" alt="Walace Bot ouvindo músicas em inglês" loading="lazy" decoding="async">';
      var firstChild = mp.firstChild;
      if (firstChild && firstChild.nextSibling) mp.insertBefore(mb, firstChild.nextSibling);
      else mp.appendChild(mb);
    }

    var vm = document.getElementById("wvList");
    if (vm && vm.parentNode && !document.getElementById("wmVideosBanner")) {
      var vb = document.createElement("div");
      vb.id = "wmVideosBanner";
      vb.className = "wm-hero-banner";
      vb.style.margin = "0 16px 8px";
      vb.innerHTML = '<img src="assets/img/banner-videos.jpg" alt="Vídeos curtos de inglês com Walace Bot" loading="lazy" decoding="async">';
      var filters = document.getElementById("wvFilters");
      if (filters && filters.parentNode) filters.parentNode.insertBefore(vb, filters.nextSibling);
    }

    var drawer = document.getElementById("wuxDrawer");
    if (drawer && !drawer.querySelector('[data-wm-open="1"]')) {
      var dBtn = document.createElement("button");
      dBtn.type = "button";
      dBtn.className = "wux-drawer-item";
      dBtn.setAttribute("data-wm-open", "1");
      dBtn.textContent = "⚡ Gírias & Novas Lições";
      dBtn.addEventListener("click", function () {
        var c = document.getElementById("wuxDrawerClose");
        if (c) c.click();
        openModal();
      });
      drawer.appendChild(dBtn);
    }
  }

  function buildModal() {
    if (document.getElementById("walaceMateriaisBackdrop")) return;
    var bg = document.createElement("div");
    bg.id = "walaceMateriaisBackdrop";
    bg.innerHTML = [
      '<div id="walaceMateriaisModal" role="dialog" aria-modal="true" aria-labelledby="wmTitle">',
      '  <div class="wm-head">',
      '    <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">',
      '      <h2 id="wmTitle">⚡ Gírias &amp; Novos Materiais</h2>',
      '      <span class="wm-xp" id="wmXp">⭐ ' + state.xp + ' XP</span>',
      '    </div>',
      '    <button type="button" class="wm-close" id="wmCloseBtn" aria-label="Fechar materiais">',
      '      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>',
      '      <span>Fechar</span>',
      '    </button>',
      '  </div>',
      '  <div class="wm-tabs">',
      '    <button type="button" class="wm-tab active" data-tab="slang">🔥 Gírias (12)</button>',
      '    <button type="button" class="wm-tab" data-tab="lessons">📚 Mini-Lições (4)</button>',
      '    <button type="button" class="wm-tab" data-tab="readings">📖 Leituras A1–B2</button>',
      '    <button type="button" class="wm-tab" data-tab="verbs">🔄 Verbos</button>',
      '    <button type="button" class="wm-tab" data-tab="work">💼 Trabalho</button>',
      '    <button type="button" class="wm-tab" data-tab="extras">🎓 Diplomas &amp; EUA×UK</button>',
      '  </div>',
      '  <div class="wm-body" id="wmBody"></div>',
      '</div>'
    ].join("");
    document.body.appendChild(bg);

    bg.addEventListener("click", function (e) { if (e.target === bg) closeModal(); });
    document.getElementById("wmCloseBtn").addEventListener("click", closeModal);
    bg.querySelector(".wm-tabs").addEventListener("click", function (e) {
      var b = e.target.closest(".wm-tab");
      if (!b) return;
      state.tab = b.getAttribute("data-tab") || "slang";
      var all = bg.querySelectorAll(".wm-tab");
      for (var i = 0; i < all.length; i++) all[i].classList.toggle("active", all[i] === b);
      renderBody();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && bg.classList.contains("open")) closeModal();
    });
  }

  function renderBody() {
    var body = document.getElementById("wmBody");
    var xpEl = document.getElementById("wmXp");
    if (xpEl) xpEl.textContent = "⭐ " + state.xp + " XP";
    if (!body) return;

    if (window.WalaceInglesPratico && typeof window.WalaceInglesPratico.renderTab === "function") {
      var handled = window.WalaceInglesPratico.renderTab(state.tab, body, {
        speak: speakEn,
        getXp: function () { return state.xp; },
        addXp: function (pts) { state.xp += Number(pts) || 0; saveXp(); },
        rerender: renderBody
      });
      if (handled) return;
    }

    var banner = '<div class="wm-hero-banner"><img src="assets/img/banner-girias.jpg" alt="Conversação e gírias em inglês com Walace Bot" loading="lazy" decoding="async"></div>';

    if (state.tab === "slang") {
      var cards = SLANGS.map(function (s, idx) {
        var chosen = state.slangAns[idx];
        var answered = typeof chosen === "number";
        var optsHtml = s.opts.map(function (o, oi) {
          var cls = "wm-opt";
          if (answered) {
            if (oi === s.ans) cls += " ok";
            else if (oi === chosen) cls += " no";
          }
          return '<button type="button" class="' + cls + '" data-si="' + idx + '" data-oi="' + oi + '">' + esc(o) + '</button>';
        }).join("");
        return [
          '<div class="wm-card">',
          '  <div class="wm-card-top">',
          '    <span class="wm-badge">' + esc(s.level) + '</span>',
          '    <button type="button" class="wm-speak" data-say="' + esc(s.en + ". " + s.exEn) + '">🔊 Ouvir</button>',
          '  </div>',
          '  <p class="wm-en">' + esc(s.en) + '</p>',
          '  <p class="wm-pt">' + esc(s.pt) + '</p>',
          '  <div class="wm-ex"><strong>EN:</strong> ' + esc(s.exEn) + '<br><strong>PT:</strong> ' + esc(s.exPt) + '</div>',
          '  <p class="wm-q">📝 ' + esc(s.q) + '</p>',
          '  <div class="wm-opts">' + optsHtml + '</div>',
          (answered ? '<div class="wm-fb">' + (chosen === s.ans ? "✅ Correto! " : "❌ Quase! ") + esc(s.exp) + '</div>' : ''),
          '</div>'
        ].join("");
      }).join("");
      body.innerHTML = banner + '<div class="wm-grid">' + cards + '</div>';
    } else if (state.tab === "lessons") {
      var lCards = MINI_LESSONS.map(function (l, li) {
        var phrasesHtml = l.phrases.map(function (p) {
          return '<div class="wm-ex" style="display:flex;justify-content:space-between;align-items:center;gap:8px;"><span><strong>' + esc(p.en) + '</strong><br>' + esc(p.pt) + '</span><button type="button" class="wm-speak" data-say="' + esc(p.en) + '">🔊</button></div>';
        }).join("");
        var qsHtml = l.questions.map(function (q, qi) {
          var key = li + "_" + qi;
          var chosen = state.lessonAns[key];
          var answered = typeof chosen === "number";
          var opts = q.opts.map(function (o, oi) {
            var cls = "wm-opt";
            if (answered) {
              if (oi === q.ans) cls += " ok";
              else if (oi === chosen) cls += " no";
            }
            return '<button type="button" class="' + cls + '" data-lk="' + key + '" data-li="' + li + '" data-qi="' + qi + '" data-oi="' + oi + '">' + esc(o) + '</button>';
          }).join("");
          return '<p class="wm-q">' + (qi + 1) + ". " + esc(q.q) + '</p><div class="wm-opts">' + opts + '</div>' + (answered ? '<div class="wm-fb">' + (chosen === q.ans ? "✅ Correto! " : "❌ Quase! ") + esc(q.exp) + '</div>' : '');
        }).join("");
        return [
          '<div class="wm-card">',
          '  <div class="wm-card-top">',
          '    <p class="wm-en">' + l.emoji + ' ' + esc(l.title) + '</p>',
          '    <span class="wm-badge">' + esc(l.level) + '</span>',
          '  </div>',
          '  <p class="wm-pt">' + esc(l.goal) + '</p>',
          phrasesHtml,
          qsHtml,
          '</div>'
        ].join("");
      }).join("");
      body.innerHTML = banner + '<div class="wm-grid">' + lCards + '</div>';
    } else {
      body.innerHTML = '<div class="wm-card"><p class="wm-pt">Carregando módulo de prática...</p></div>';
    }

    var sayBtns = body.querySelectorAll("[data-say]");
    for (var i = 0; i < sayBtns.length; i++) {
      sayBtns[i].addEventListener("click", function () { speakEn(this.getAttribute("data-say")); });
    }
    var sOpts = body.querySelectorAll("[data-si]");
    for (var j = 0; j < sOpts.length; j++) {
      sOpts[j].addEventListener("click", function () {
        var si = Number(this.getAttribute("data-si"));
        var oi = Number(this.getAttribute("data-oi"));
        var already = typeof state.slangAns[si] === "number";
        state.slangAns[si] = oi;
        if (!already && oi === SLANGS[si].ans) { state.xp += 10; saveXp(); }
        renderBody();
      });
    }
    var lOpts = body.querySelectorAll("[data-lk]");
    for (var k = 0; k < lOpts.length; k++) {
      lOpts[k].addEventListener("click", function () {
        var lk = this.getAttribute("data-lk");
        var li = Number(this.getAttribute("data-li"));
        var qi = Number(this.getAttribute("data-qi"));
        var oi = Number(this.getAttribute("data-oi"));
        var already = typeof state.lessonAns[lk] === "number";
        state.lessonAns[lk] = oi;
        if (!already && oi === MINI_LESSONS[li].questions[qi].ans) { state.xp += 10; saveXp(); }
        renderBody();
      });
    }
  }

  function openModal() {
    buildModal();
    renderBody();
    var bg = document.getElementById("walaceMateriaisBackdrop");
    if (bg) bg.classList.add("open");
    var c = document.getElementById("wmCloseBtn");
    if (c) c.focus();
  }

  function closeModal() {
    var bg = document.getElementById("walaceMateriaisBackdrop");
    if (bg) bg.classList.remove("open");
    var t = document.getElementById("tGirias");
    if (t) t.focus();
  }

  function boot() {
    injectStyles();
    injectGiriasTab();
    injectBannersAndShortcuts();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
  window.addEventListener("load", function () {
    setTimeout(boot, 500);
    setTimeout(injectBannersAndShortcuts, 1600);
  });

  if (window.MutationObserver) {
    var obs = new MutationObserver(function () { injectBannersAndShortcuts(); });
    obs.observe(document.documentElement, { childList: true, subtree: true });
  }

  window.WalaceMateriais = { open: openModal, close: closeModal };
})();
