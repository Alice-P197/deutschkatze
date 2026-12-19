/* ==========================================================================
   Audio Engine · 本地预合成德语 MP3 + Web Speech 回退
   ========================================================================== */
(function () {
  const state = {
    rate: 1.0,
    currentAudio: null,
    currentBtn: null,
    volume: 1.0
  };

  function getRate() {
    try {
      const saved = parseFloat(localStorage.getItem('sk_rate') || '1');
      if ([0.75, 1, 1.25, 1.5].includes(saved)) state.rate = saved;
    } catch (e) {}
    return state.rate;
  }

  function setRate(r) {
    state.rate = r;
    try { localStorage.setItem('sk_rate', String(r)); } catch (e) {}
    if (state.currentAudio) {
      state.currentAudio.playbackRate = r;
    }
  }

  function stopCurrent() {
    if (state.currentAudio) {
      try {
        state.currentAudio.pause();
        state.currentAudio.currentTime = 0;
      } catch (e) {}
      if (state.currentBtn) {
        state.currentBtn.classList.remove('is-playing');
        state.currentBtn.textContent = state.currentBtn.dataset.origIcon || '▶';
      }
      state.currentAudio = null;
      state.currentBtn = null;
    }
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }
  }

  /**
   * Play a local audio file. Returns Promise resolving on end or null if failed.
   */
  function playLocal(src, btnEl) {
    if (!src) return Promise.resolve(false);
    const isSame = state.currentAudio && state.currentAudio.dataset.src === src && !state.currentAudio.paused;
    stopCurrent();
    if (isSame) return Promise.resolve(false);

    const audio = new Audio();
    audio.dataset.src = src;
    audio.preload = 'auto';
    audio.volume = state.volume;
    audio.playbackRate = getRate();

    const restoreBtn = () => {
      if (btnEl) {
        btnEl.classList.remove('is-playing');
        btnEl.textContent = btnEl.dataset.origIcon || '▶';
      }
      if (state.currentAudio === audio) {
        state.currentAudio = null;
        state.currentBtn = null;
      }
    };

    if (btnEl) {
      if (!btnEl.dataset.origIcon) btnEl.dataset.origIcon = btnEl.textContent.trim() || '▶';
      btnEl.classList.add('is-playing');
      btnEl.textContent = '■';
    }
    state.currentAudio = audio;
    state.currentBtn = btnEl || null;

    return new Promise((resolve) => {
      audio.addEventListener('ended', () => { restoreBtn(); resolve(true); });
      audio.addEventListener('error', () => { restoreBtn(); resolve(false); });
      audio.addEventListener('pause', () => {
        if (audio.currentTime === 0 || audio.ended) restoreBtn();
      });
      audio.src = src;
      const p = audio.play();
      if (p && typeof p.then === 'function') {
        p.catch(() => {
          restoreBtn();
          resolve(false);
        });
      }
    });
  }

  /**
   * Play a sequence of audio files (e.g. reading paragraphs) or fallback to Web Speech.
   */
  function playSequence(sources, btnEl) {
    stopCurrent();
    if (!sources || !sources.length) return Promise.resolve(false);

    if (btnEl) {
      if (!btnEl.dataset.origIcon) btnEl.dataset.origIcon = btnEl.textContent.trim() || '▶';
      btnEl.classList.add('is-playing');
      btnEl.textContent = '■';
    }

    const audio = new Audio();
    audio.dataset.src = sources[0];
    audio.volume = state.volume;
    audio.playbackRate = getRate();
    state.currentAudio = audio;
    state.currentBtn = btnEl || null;
    let idx = 0;

    const finish = () => {
      if (btnEl) {
        btnEl.classList.remove('is-playing');
        btnEl.textContent = btnEl.dataset.origIcon || '▶';
      }
      if (state.currentAudio === audio) {
        state.currentAudio = null;
        state.currentBtn = null;
      }
    };

    const playNext = () => {
      if (idx >= sources.length) { finish(); return; }
      audio.src = sources[idx++];
      audio.playbackRate = getRate();
      const p = audio.play();
      if (p && p.catch) p.catch(() => finish());
    };

    audio.addEventListener('ended', playNext);
    audio.addEventListener('error', finish);
    playNext();

    return new Promise((resolve) => {
      audio.addEventListener('ended', () => {
        if (idx >= sources.length) resolve(true);
      });
    });
  }

  /**
   * Web Speech API fallback for arbitrary German text.
   */
  function speakFallback(text, btnEl) {
    if (!('speechSynthesis' in window)) {
      if (window.toast) window.toast('浏览器不支持语音合成，请点击播放本地音频', 'warn');
      return;
    }
    stopCurrent();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'de-DE';
    utter.rate = getRate() * 0.95;
    const voices = window.speechSynthesis.getVoices();
    const deVoice = voices.find(v => /de[-_]DE/i.test(v.lang)) || voices.find(v => /^de/i.test(v.lang));
    if (deVoice) utter.voice = deVoice;

    if (btnEl && !btnEl.dataset.origIcon) btnEl.dataset.origIcon = btnEl.textContent.trim() || '🔊';
    if (btnEl) {
      btnEl.classList.add('is-playing');
      btnEl.textContent = '■';
      utter.onend = () => {
        btnEl.classList.remove('is-playing');
        btnEl.textContent = btnEl.dataset.origIcon || '🔊';
      };
      utter.onerror = utter.onend;
    }
    window.speechSynthesis.speak(utter);
  }

  function playSmart(src, fallbackText, btnEl) {
    if (src && src.trim()) {
      playLocal(src, btnEl).then((ok) => {
        if (!ok && fallbackText && state.currentAudio === null) {
          // If local audio failed to load, try speechSynthesis fallback
        }
      });
    } else if (fallbackText) {
      speakFallback(fallbackText, btnEl);
    }
  }

  // Expose a convenience helper for small inline audio buttons
  function bindAudioButton(btn, src, fallbackText) {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (src) {
        playLocal(src, btn);
      } else if (fallbackText) {
        speakFallback(fallbackText, btn);
      }
    });
  }

  window.AudioEngine = {
    playLocal,
    playSequence,
    speakFallback,
    playSmart,
    bindAudioButton,
    stopCurrent,
    getRate,
    setRate
  };
})();
