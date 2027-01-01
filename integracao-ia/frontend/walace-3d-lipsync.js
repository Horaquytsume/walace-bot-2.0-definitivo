(function () {
  "use strict";
  if (window.__WALACE_3D_LIPSYNC_LOADED__) return;
  window.__WALACE_3D_LIPSYNC_LOADED__ = true;

  var state = {
    mv: null,
    speaking: false,
    morphMeshes: [],
    animations: [],
    blinkTimer: null,
    talkRaf: null,
    currentMouth: 0
  };

  function findModelViewer() {
    return document.querySelector("model-viewer.walace-glb, model-viewer");
  }

  function scanScene(mv) {
    state.morphMeshes = [];
    state.animations = Array.isArray(mv.availableAnimations) ? mv.availableAnimations.slice() : [];
    try {
      var sym = Object.getOwnPropertySymbols(mv).find(function (s) {
        return String(s).indexOf("scene") !== -1;
      });
      var scene = sym ? mv[sym] : null;
      if (scene && typeof scene.traverse === "function") {
        scene.traverse(function (node) {
          if (node && node.isMesh && node.morphTargetDictionary && node.morphTargetInfluences) {
            state.morphMeshes.push(node);
          }
        });
      }
    } catch (_) {}
  }

  function setMorph(names, value) {
    var clamped = Math.max(0, Math.min(1, value));
    for (var i = 0; i < state.morphMeshes.length; i++) {
      var mesh = state.morphMeshes[i];
      var dict = mesh.morphTargetDictionary;
      var infl = mesh.morphTargetInfluences;
      for (var j = 0; j < names.length; j++) {
        var idx = dict[names[j]];
        if (idx !== undefined && infl[idx] !== undefined) {
          infl[idx] = clamped;
        }
      }
    }
  }

  function playClip(preferredNames) {
    var mv = state.mv;
    if (!mv || !state.animations.length) return;
    for (var i = 0; i < preferredNames.length; i++) {
      var target = preferredNames[i].toLowerCase();
      var match = state.animations.find(function (a) {
        return a.toLowerCase().indexOf(target) !== -1;
      });
      if (match) {
        if (mv.animationName !== match) {
          mv.animationName = match;
          if (typeof mv.play === "function") mv.play();
        }
        return;
      }
    }
  }

  function startBlinking() {
    if (state.blinkTimer) clearInterval(state.blinkTimer);
    state.blinkTimer = setInterval(function () {
      if (document.hidden || !state.morphMeshes.length) return;
      setMorph(["eyeBlinkLeft", "eyeBlinkRight", "blink", "Blink"], 1);
      setTimeout(function () {
        setMorph(["eyeBlinkLeft", "eyeBlinkRight", "blink", "Blink"], 0);
      }, 130);
    }, 3800);
  }

  function updateMouthLoop() {
    if (!state.speaking) {
      state.currentMouth *= 0.72;
      if (state.currentMouth < 0.02) {
        state.currentMouth = 0;
        setMorph(["jawOpen", "mouthOpen", "viseme_aa", "JawOpen"], 0);
        state.talkRaf = null;
        return;
      }
    } else {
      var target = 0.25 + Math.abs(Math.sin(performance.now() * 0.018)) * 0.6;
      state.currentMouth += (target - state.currentMouth) * 0.35;
    }
    setMorph(["jawOpen", "mouthOpen", "viseme_aa", "JawOpen"], state.currentMouth);
    state.talkRaf = requestAnimationFrame(updateMouthLoop);
  }

  function setSpeaking(active) {
    state.speaking = !!active;
    if (active) {
      playClip(["talk", "speak", "idle"]);
      if (!state.talkRaf) updateMouthLoop();
    } else {
      playClip(["idle", "breathe"]);
    }
  }

  function reactEmotion(kind) {
    if (kind === "happy") {
      setMorph(["mouthSmile", "smile", "MouthSmile"], 0.85);
      playClip(["happy", "wave", "idle"]);
      setTimeout(function () { setMorph(["mouthSmile", "smile", "MouthSmile"], 0); }, 2000);
    } else if (kind === "oops") {
      playClip(["oops", "think", "idle"]);
    } else if (kind === "think") {
      playClip(["think", "idle"]);
    }
  }

  function attachAudioRms(audioEl) {
    if (!audioEl || audioEl.__walaceRmsAttached) return;
    audioEl.__walaceRmsAttached = true;
    audioEl.addEventListener("play", function () { setSpeaking(true); });
    audioEl.addEventListener("ended", function () { setSpeaking(false); });
    audioEl.addEventListener("pause", function () { setSpeaking(false); });
  }

  function observeRobotPose() {
    var robot = document.getElementById("robot");
    if (!robot || !window.MutationObserver) return;
    var obs = new MutationObserver(function () {
      var pose = (robot.getAttribute("data-pose") || "").toLowerCase();
      if (pose === "talk" || pose === "talkc") setSpeaking(true);
      else {
        setSpeaking(false);
        if (pose === "happy" || pose === "wave") reactEmotion("happy");
        else if (pose === "oops") reactEmotion("oops");
        else if (pose === "think") reactEmotion("think");
      }
    });
    obs.observe(robot, { attributes: true, attributeFilter: ["data-pose"] });
  }

  function init() {
    var mv = findModelViewer();
    if (mv) {
      state.mv = mv;
      var onLoad = function () {
        scanScene(mv);
        startBlinking();
        playClip(["idle"]);
      };
      if (mv.loaded) onLoad();
      else mv.addEventListener("load", onLoad, { once: true });
    }
    observeRobotPose();

    window.Walace3D = {
      setSpeaking: setSpeaking,
      react: reactEmotion,
      attachAudio: attachAudioRms, setPose: function (p) { state.pose = String(p || 'idle'); reactEmotion(state.pose); }, setLipSync: function (on) { setSpeaking(!!on); },
      getReport: function () {
        var morphNames = [];
        state.morphMeshes.forEach(function (m) {
          Object.keys(m.morphTargetDictionary || {}).forEach(function (k) {
            if (morphNames.indexOf(k) === -1) morphNames.push(k);
          });
        });
        return {
          hasModelViewer: !!state.mv,
          animations: state.animations,
          morphTargets: morphNames
        };
      }
    };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
