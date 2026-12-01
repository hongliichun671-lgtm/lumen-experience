/* ============================================
   LUMEN v2.0 — Advanced Features Module
   Zen Mode + Photo Mode + Share Journey
   + Fullscreen + Ambient Soundscapes
   + Scene Transition Effects
   ============================================ */

(function() {
  'use strict';

  // ============================================
  // 1. ZEN MODE — Minimalist meditation mode
  // ============================================
  let zenMode = false;

  function initZenMode() {
    const btn = document.createElement('button');
    btn.id = 'zenModeBtn';
    btn.className = 'zen-mode-btn';
    btn.setAttribute('aria-label', 'Toggle Zen Mode');
    btn.title = 'Zen Mode (Z)';
    btn.innerHTML = '<span class="zen-icon" aria-hidden="true">☯</span>';
    document.body.appendChild(btn);

    btn.addEventListener('click', toggleZenMode);

    // Keyboard shortcut
    document.addEventListener('keydown', (e) => {
      if (e.key.toLowerCase() === 'z' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const tag = document.activeElement.tagName;
        if (tag !== 'INPUT' && tag !== 'TEXTAREA') {
          toggleZenMode();
        }
      }
    });
  }

  function toggleZenMode() {
    zenMode = !zenMode;
    document.body.classList.toggle('zen-mode', zenMode);
    const btn = document.getElementById('zenModeBtn');
    if (btn) btn.classList.toggle('active', zenMode);

    if (zenMode) {
      // Dim everything except particles
      document.querySelector('.nav')?.classList.add('zen-hidden');
      document.querySelector('.journey-tracker')?.classList.add('zen-hidden');
      document.querySelectorAll('.scene-content').forEach(el => el.classList.add('zen-dimmed'));

      // Slow down particles
      if (window.LUMEN) window.LUMEN.setParticleSpeed(0.3);

      // Play gentle chime
      playZenChime();

      showV2Toast('☯', 'Zen Mode', 'Breathe. Observe the light.');
    } else {
      document.querySelector('.nav')?.classList.remove('zen-hidden');
      document.querySelector('.journey-tracker')?.classList.remove('zen-hidden');
      document.querySelectorAll('.scene-content').forEach(el => el.classList.remove('zen-dimmed'));

      if (window.LUMEN) window.LUMEN.setParticleSpeed(1);
    }
  }

  function playZenChime() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const notes = [523.25, 659.25, 783.99]; // C5, E5, G5
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0, ctx.currentTime + i * 0.3);
        gain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + i * 0.3 + 0.1);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.3 + 2);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.3);
        osc.stop(ctx.currentTime + i * 0.3 + 2);
      });
      setTimeout(() => ctx.close(), 4000);
    } catch(e) {}
  }

  // ============================================
  // 2. PHOTO MODE — Capture the current view
  // ============================================
  function initPhotoMode() {
    const btn = document.createElement('button');
    btn.id = 'photoModeBtn';
    btn.className = 'photo-mode-btn';
    btn.setAttribute('aria-label', 'Capture screenshot');
    btn.title = 'Photo Mode (P)';
    btn.innerHTML = '<span aria-hidden="true">📷</span>';
    document.body.appendChild(btn);

    btn.addEventListener('click', capturePhoto);

    document.addEventListener('keydown', (e) => {
      if (e.key.toLowerCase() === 'p' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const tag = document.activeElement.tagName;
        if (tag !== 'INPUT' && tag !== 'TEXTAREA') {
          capturePhoto();
        }
      }
    });
  }

  function capturePhoto() {
    // Flash effect
    const flash = document.createElement('div');
    flash.className = 'photo-flash';
    document.body.appendChild(flash);
    setTimeout(() => flash.remove(), 500);

    // Use html2canvas if available, otherwise use native canvas
    if (typeof html2canvas !== 'undefined') {
      html2canvas(document.body, {
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#050508'
      }).then(canvas => {
        downloadCanvas(canvas, 'lumen-capture');
      }).catch(() => {
        // Fallback: capture just the WebGL canvas
        captureWebGL();
      });
    } else {
      captureWebGL();
    }
  }

  function captureWebGL() {
    const webglCanvas = document.getElementById('webglCanvas');
    if (!webglCanvas) return;

    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = webglCanvas.width;
    tempCanvas.height = webglCanvas.height;
    const ctx = tempCanvas.getContext('2d');

    // Draw background
    ctx.fillStyle = '#050508';
    ctx.fillRect(0, 0, tempCanvas.width, tempCanvas.height);

    // Draw WebGL content
    ctx.drawImage(webglCanvas, 0, 0);

    // Add LUMEN watermark
    ctx.font = '24px Space Grotesk, sans-serif';
    ctx.fillStyle = 'rgba(255,255,255,0.3)';
    ctx.textAlign = 'right';
    ctx.fillText('LUMEN ✦ ' + new Date().toLocaleDateString(), tempCanvas.width - 20, tempCanvas.height - 20);

    downloadCanvas(tempCanvas, 'lumen-capture');
  }

  function downloadCanvas(canvas, name) {
    const link = document.createElement('a');
    link.download = name + '-' + Date.now() + '.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
    showV2Toast('📷', 'Photo Captured', 'Saved to your downloads');
  }

  // ============================================
  // 3. SHARE JOURNEY — Copy/share progress
  // ============================================
  function initShareJourney() {
    const btn = document.createElement('button');
    btn.id = 'shareJourneyBtn';
    btn.className = 'share-journey-btn';
    btn.setAttribute('aria-label', 'Share your journey');
    btn.title = 'Share Journey (S)';
    btn.innerHTML = '<span aria-hidden="true">🔗</span>';
    document.body.appendChild(btn);

    btn.addEventListener('click', shareJourney);

    document.addEventListener('keydown', (e) => {
      if (e.key.toLowerCase() === 's' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const tag = document.activeElement.tagName;
        if (tag !== 'INPUT' && tag !== 'TEXTAREA') {
          shareJourney();
        }
      }
    });
  }

  function shareJourney() {
    const scenes = document.querySelectorAll('.scene');
    const visited = document.querySelectorAll('.journey-dot.visited');
    const progress = Math.round((visited.length / scenes.length) * 100);
    const achievements = JSON.parse(localStorage.getItem('lumen-achievements') || '[]');

    const shareText = `✨ LUMEN — A Journey Through Light
📍 Progress: ${visited.length}/${scenes.length} scenes (${progress}%)
🏆 Achievements: ${achievements.length}
🌐 ${window.location.href}`;

    if (navigator.share) {
      navigator.share({
        title: 'LUMEN — A Journey Through Light',
        text: shareText,
        url: window.location.href
      }).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(shareText).then(() => {
        showV2Toast('🔗', 'Copied!', 'Journey details copied to clipboard');
      }).catch(() => {
        // Fallback: show in prompt
        prompt('Copy your journey:', shareText);
      });
    } else {
      prompt('Copy your journey:', shareText);
    }
  }

  // ============================================
  // 4. FULLSCREEN MODE
  // ============================================
  function initFullscreen() {
    const btn = document.createElement('button');
    btn.id = 'fullscreenBtn';
    btn.className = 'fullscreen-btn';
    btn.setAttribute('aria-label', 'Toggle fullscreen');
    btn.title = 'Fullscreen (F)';
    btn.innerHTML = '<span aria-hidden="true">⛶</span>';
    document.body.appendChild(btn);

    btn.addEventListener('click', toggleFullscreen);

    document.addEventListener('keydown', (e) => {
      if (e.key.toLowerCase() === 'f' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const tag = document.activeElement.tagName;
        if (tag !== 'INPUT' && tag !== 'TEXTAREA') {
          toggleFullscreen();
        }
      }
    });

    // Update icon on fullscreen change
    document.addEventListener('fullscreenchange', () => {
      btn.innerHTML = document.fullscreenElement
        ? '<span aria-hidden="true">⛶</span>'
        : '<span aria-hidden="true">⛶</span>';
      btn.classList.toggle('active', !!document.fullscreenElement);
    });
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  }

  // ============================================
  // 5. AMBIENT SOUNDSCAPES — 4 moods
  // ============================================
  const SOUNDSCAPES = {
    'cosmic': {
      name: 'Cosmic',
      icon: '🌌',
      baseFreq: 55,
      harmonics: [1, 1.5, 2, 3],
      filterFreq: 600,
      lfoRate: 0.1
    },
    'ocean': {
      name: 'Ocean',
      icon: '🌊',
      baseFreq: 40,
      harmonics: [1, 2, 3, 4],
      filterFreq: 400,
      lfoRate: 0.05
    },
    'forest': {
      name: 'Forest',
      icon: '🌲',
      baseFreq: 80,
      harmonics: [1, 1.25, 1.5, 2],
      filterFreq: 1000,
      lfoRate: 0.08
    },
    'crystal': {
      name: 'Crystal',
      icon: '💎',
      baseFreq: 110,
      harmonics: [1, 1.5, 2, 2.5],
      filterFreq: 2000,
      lfoRate: 0.15
    }
  };

  let currentSoundscape = null;
  let soundscapeNodes = [];

  function initSoundscapes() {
    const container = document.createElement('div');
    container.id = 'soundscapePanel';
    container.className = 'soundscape-panel';
    container.setAttribute('aria-label', 'Ambient soundscapes');

    const title = document.createElement('div');
    title.className = 'soundscape-title';
    title.textContent = '🎵 Soundscapes';
    container.appendChild(title);

    Object.entries(SOUNDSCAPES).forEach(([key, sc]) => {
      const btn = document.createElement('button');
      btn.className = 'soundscape-btn';
      btn.dataset.soundscape = key;
      btn.setAttribute('aria-label', `Play ${sc.name} soundscape`);
      btn.innerHTML = `<span class="sc-icon">${sc.icon}</span><span class="sc-name">${sc.name}</span>`;
      btn.addEventListener('click', () => playSoundscape(key));
      container.appendChild(btn);
    });

    const stopBtn = document.createElement('button');
    stopBtn.className = 'soundscape-btn stop-btn';
    stopBtn.setAttribute('aria-label', 'Stop soundscape');
    stopBtn.innerHTML = '<span class="sc-icon">⏹</span><span class="sc-name">Stop</span>';
    stopBtn.addEventListener('click', stopSoundscape);
    container.appendChild(stopBtn);

    document.body.appendChild(container);
  }

  function playSoundscape(key) {
    stopSoundscape();
    const sc = SOUNDSCAPES[key];
    if (!sc) return;

    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const masterGain = ctx.createGain();
      masterGain.gain.value = 0.04;
      masterGain.connect(ctx.destination);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = sc.filterFreq;
      filter.connect(masterGain);

      // LFO for subtle modulation
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = sc.lfoRate;
      lfoGain.gain.value = sc.filterFreq * 0.3;
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);
      lfo.start();

      sc.harmonics.forEach((h, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = i === 0 ? 'sine' : 'triangle';
        osc.frequency.value = sc.baseFreq * h;
        osc.detune.value = (Math.random() - 0.5) * 10;
        gain.gain.value = 0.5 / (i + 1);
        osc.connect(gain);
        gain.connect(filter);
        osc.start();
        soundscapeNodes.push(osc, gain);
      });

      soundscapeNodes.push(ctx, masterGain, filter, lfo, lfoGain);
      currentSoundscape = key;

      // Update UI
      document.querySelectorAll('.soundscape-btn').forEach(b => b.classList.remove('active'));
      const activeBtn = document.querySelector(`[data-soundscape="${key}"]`);
      if (activeBtn) activeBtn.classList.add('active');

      showV2Toast(sc.icon, sc.name + ' Soundscape', 'Ambient audio playing');
    } catch(e) {
      console.warn('Soundscape error:', e);
    }
  }

  function stopSoundscape() {
    soundscapeNodes.forEach(node => {
      try {
        if (node.stop) node.stop();
        if (node.disconnect) node.disconnect();
        if (node.close) node.close();
      } catch(e) {}
    });
    soundscapeNodes = [];
    currentSoundscape = null;
    document.querySelectorAll('.soundscape-btn').forEach(b => b.classList.remove('active'));
  }

  // ============================================
  // 6. SCENE TRANSITION EFFECTS
  // ============================================
  function initSceneTransitions() {
    const scenes = document.querySelectorAll('.scene');
    if (scenes.length === 0) return;

    let lastScene = null;

    const transitionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
          const currentScene = entry.target;
          if (lastScene && lastScene !== currentScene) {
            triggerSceneTransition(currentScene);
          }
          lastScene = currentScene;
        }
      });
    }, { threshold: [0.5] });

    scenes.forEach(s => transitionObserver.observe(s));
  }

  function triggerSceneTransition(scene) {
    // Create a light burst effect at the transition
    const burst = document.createElement('div');
    burst.className = 'scene-transition-burst';

    // Position at top of viewport
    burst.style.top = '0';
    burst.style.left = '50%';

    document.body.appendChild(burst);

    // Animate
    requestAnimationFrame(() => {
      burst.classList.add('active');
    });

    setTimeout(() => {
      burst.classList.add('fade');
      setTimeout(() => burst.remove(), 800);
    }, 600);

    // Subtle haptic feedback on mobile
    if (navigator.vibrate) {
      navigator.vibrate(30);
    }
  }

  // ============================================
  // V2 TOAST NOTIFICATIONS
  // ============================================
  function showV2Toast(icon, title, desc) {
    const toast = document.createElement('div');
    toast.className = 'v2-toast';
    toast.innerHTML = `
      <div class="v2-toast-icon">${icon}</div>
      <div class="v2-toast-text">
        <strong>${title}</strong>
        <span>${desc}</span>
      </div>
    `;
    document.body.appendChild(toast);

    requestAnimationFrame(() => toast.classList.add('show'));

    setTimeout(() => {
      toast.classList.remove('show');
      toast.classList.add('hide');
      setTimeout(() => toast.remove(), 400);
    }, 3000);
  }

  // ============================================
  // INITIALIZATION
  // ============================================
  function onReady(fn) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn);
    } else {
      fn();
    }
  }

  onReady(() => {
    setTimeout(() => {
      initZenMode();
      initPhotoMode();
      initShareJourney();
      initFullscreen();
      initSoundscapes();
      initSceneTransitions();
    }, 200);
  });

  // ============================================
  // EXPOSE V2 API
  // ============================================
  if (!window.LUMEN) window.LUMEN = {};
  Object.assign(window.LUMEN, {
    toggleZenMode,
    capturePhoto,
    shareJourney,
    toggleFullscreen,
    playSoundscape,
    stopSoundscape,
    setParticleSpeed: (speed) => {
      // Hook for particle speed control
      document.dispatchEvent(new CustomEvent('lumen:particle-speed', { detail: { speed } }));
    },
    v2: true,
    version: '2.0.0'
  });

  console.log('%c✨ LUMEN v2.0 — Advanced Features Loaded', 'color: #88ddff; font-size: 14px; font-weight: bold;');
  console.log('%cShortcuts: Z=Zen | P=Photo | S=Share | F=Fullscreen', 'color: rgba(255,255,255,0.5); font-size: 11px;');

})();
