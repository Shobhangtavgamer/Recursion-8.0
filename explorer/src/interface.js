/**
 * RECURSION 8.0: THE FIVE KINGDOMS — Minimal Dark-Navy Glass HUD, Intro Video,
 * Rectangular Architectural Kingdom Dossier Modal, Quick-Travel Atlas & Chamfered Touch Controls.
 */

export function createInterface({
  kingdoms = [],
  skyPresetLabels = {},
  onEnterRealm,
  onToggleSound,
  onCycleSky,
  onToggleCamera,
  onOpenKingdomDossier,
  onCloseKingdomDossier,
  onOpenRealmsMenu,
  onCloseRealmsMenu,
  onTeleportKingdom,
  onTeleportSpawn,
  onResetDiscoveries,
  onRegisterTrack,
  onVirtualInput,
} = {}) {
  const el = {
    introOverlay: document.getElementById('intro-overlay'),
    introVideo: document.getElementById('intro-castle-video'),
    btnEnterRealm: document.getElementById('btn-enter-realm'),
    btnIntroSound: document.getElementById('btn-intro-sound'),
    btnSkipIntro: document.getElementById('btn-skip-intro'),

    btnReturnSite: document.getElementById('btn-return-site'),
    btnOpenRealms: document.getElementById('btn-open-realms'),
    territoryBadge: document.getElementById('hud-territory-badge'),
    territoryKicker: document.getElementById('hud-territory-kicker'),
    territoryName: document.getElementById('hud-territory-name'),

    relicsText: document.getElementById('hud-relics-text'),
    relicPips: document.getElementById('hud-relic-pips'),

    btnSkyPreset: document.getElementById('btn-sky-preset'),
    skyLabel: document.getElementById('hud-sky-label'),

    btnCameraMode: document.getElementById('btn-camera-mode'),
    cameraLabel: document.getElementById('hud-camera-label'),

    btnSoundToggle: document.getElementById('btn-sound-toggle'),
    soundBars: document.getElementById('hud-sound-bars'),
    soundLabel: document.getElementById('hud-sound-label'),

    discoveryToast: document.getElementById('hud-discovery-toast'),
    toastKicker: document.getElementById('toast-kicker'),
    toastTitle: document.getElementById('toast-title'),

    gatePrompt: document.getElementById('hud-gate-prompt'),
    gateKicker: document.getElementById('gate-kicker'),
    gateTitle: document.getElementById('gate-title'),
    gateTrack: document.getElementById('gate-track'),
    btnExploreKingdom: document.getElementById('btn-explore-kingdom'),

    dossierModal: document.getElementById('kingdom-dossier-modal'),
    dossierCode: document.getElementById('dossier-code'),
    dossierTitle: document.getElementById('dossier-kingdom-title'),
    dossierTrackLabel: document.getElementById('dossier-track-label'),
    dossierMotto: document.getElementById('dossier-motto'),
    dossierDesc: document.getElementById('dossier-description'),
    dossierRelicName: document.getElementById('dossier-relic-name'),
    dossierRelicStatus: document.getElementById('dossier-relic-status'),
    dossierThemes: document.getElementById('dossier-themes'),
    dossierStack: document.getElementById('dossier-stack'),
    btnCloseDossier: document.getElementById('btn-close-dossier'),
    btnDossierResume: document.getElementById('btn-dossier-resume'),
    btnDossierRegister: document.getElementById('btn-dossier-register'),

    realmsModal: document.getElementById('realms-drawer-modal'),
    realmsCardsContainer: document.getElementById('realms-cards-container'),
    btnCloseRealms: document.getElementById('btn-close-realms'),
    btnResumeRealms: document.getElementById('btn-resume-realms'),
    btnTeleportSpawn: document.getElementById('btn-teleport-spawn'),
    btnResetRelics: document.getElementById('btn-reset-relics'),

    touchPad: document.getElementById('touch-pad'),
    touchPuck: document.getElementById('touch-puck'),
    btnTouchSprint: document.getElementById('btn-touch-sprint'),
    btnTouchJump: document.getElementById('btn-touch-jump'),
    btnTouchExplore: document.getElementById('btn-touch-explore'),

    webglFallback: document.getElementById('webgl-fallback'),
  };

  let introActive = Boolean(el.introOverlay && !el.introOverlay.classList.contains('is-hidden'));
  let dossierOpen = false;
  let realmsMenuOpen = false;
  let activeDossierKingdom = null;
  let activeGateKingdom = null;
  let toastTimer = null;

  const cleanups = [];
  const listen = (target, type, handler, options) => {
    if (!target) return;
    target.addEventListener(type, handler, options);
    cleanups.push(() => target.removeEventListener(type, handler, options));
  };

  // --- Intro Video Muted Autoplay + Fallback Enforcement ---
  if (el.introVideo) {
    el.introVideo.defaultMuted = true;
    el.introVideo.muted = true;
    el.introVideo.preload = 'auto';

    const markVideoReady = () => {
      el.introVideo.classList.add('is-ready');
    };
    if (el.introVideo.readyState >= 2) {
      markVideoReady();
    }
    listen(el.introVideo, 'loadeddata', markVideoReady);
    listen(el.introVideo, 'canplay', markVideoReady);
    listen(el.introVideo, 'playing', markVideoReady);

    let triedFallback = false;
    listen(el.introVideo, 'error', () => {
      if (triedFallback) return;
      triedFallback = true;
      el.introVideo.src = './src/assets/images/trailer.mp4';
      el.introVideo.load();
      void el.introVideo.play().catch(() => {});
    });

    void el.introVideo.play().catch(() => {});
  }

  function hideIntro() {
    if (!introActive) return;
    introActive = false;
    if (el.introOverlay) {
      el.introOverlay.classList.add('is-hidden');
    }
    if (el.introVideo) {
      el.introVideo.pause();
    }
  }

  function setSoundState(enabled) {
    if (el.btnSoundToggle) {
      el.btnSoundToggle.setAttribute('aria-pressed', String(Boolean(enabled)));
      el.btnSoundToggle.classList.toggle('is-active', Boolean(enabled));
    }
    if (el.soundBars) {
      el.soundBars.classList.toggle('is-muted', !enabled);
    }
    if (el.soundLabel) {
      el.soundLabel.textContent = enabled ? 'Sound On' : 'Sound Off';
    }
    if (el.btnIntroSound) {
      el.btnIntroSound.setAttribute('aria-pressed', String(Boolean(enabled)));
    }
  }

  function setSkyLabel(presetKey, label) {
    const text = label || skyPresetLabels[presetKey] || presetKey || 'Starlight';
    if (el.skyLabel) {
      el.skyLabel.textContent = text;
    }
  }

  function setCameraModeLabel(mode) {
    if (el.cameraLabel) {
      el.cameraLabel.textContent = mode === 'orbit' ? 'Orbit' : 'Follow';
    }
  }

  function updateTerritory(nearestInfo) {
    const kingdom = nearestInfo?.kingdom || null;
    const inTerritory = Boolean(nearestInfo?.inTerritory && kingdom);
    const inGateZone = Boolean(
      kingdom &&
        (nearestInfo?.inGateZone ||
          (Number.isFinite(nearestInfo?.distanceToGate) &&
            nearestInfo.distanceToGate <= (kingdom.triggerRadius || 22)))
    );

    if (el.territoryBadge && el.territoryKicker && el.territoryName) {
      if (inTerritory || inGateZone) {
        const accent = kingdom.colorSecondary || kingdom.colorPrimary || '#38BDF8';
        el.territoryBadge.style.setProperty('--territory-accent', accent);
        el.territoryKicker.textContent = `KINGDOM ${kingdom.number} · ${kingdom.kingdomTitle}`;
        el.territoryName.textContent = kingdom.trackLabel;
      } else {
        el.territoryBadge.style.setProperty('--territory-accent', '#38BDF8');
        el.territoryKicker.textContent = 'CENTRAL CROSSROADS · OVERLOOK';
        el.territoryName.textContent = 'THE FIVE KINGDOMS FRONTIER';
      }
    }

    const showGatePrompt = Boolean(
      !introActive && !dossierOpen && !realmsMenuOpen && (inGateZone || inTerritory) && kingdom
    );

    activeGateKingdom = showGatePrompt ? kingdom : null;

    if (el.gatePrompt) {
      el.gatePrompt.classList.toggle('is-visible', showGatePrompt);
      if (showGatePrompt && kingdom) {
        const accent = kingdom.colorSecondary || kingdom.colorPrimary || '#38BDF8';
        el.gatePrompt.style.setProperty('--gate-accent', accent);
        if (el.gateKicker) {
          el.gateKicker.textContent = inGateZone
            ? `KINGDOM ${kingdom.number} GATEWAY`
            : `INSIDE KINGDOM ${kingdom.number}`;
        }
        if (el.gateTitle) el.gateTitle.textContent = kingdom.kingdomTitle;
        if (el.gateTrack) el.gateTrack.textContent = `OFFICIAL TRACK · ${kingdom.trackLabel}`;
      }
    }

    if (el.btnTouchExplore) {
      el.btnTouchExplore.style.display = showGatePrompt ? 'inline-flex' : 'none';
    }
  }

  function updateDiscoveryCount(count, total = 5, discoveredIds = []) {
    if (el.relicsText) {
      el.relicsText.textContent = `${count} / ${total}`;
    }
    if (el.relicPips) {
      const pips = el.relicPips.querySelectorAll('.diamond-pip');
      kingdoms.forEach((k, idx) => {
        const pip = pips[idx];
        if (!pip) return;
        const found = discoveredIds.includes(k.id);
        pip.classList.toggle('collected', found);
        pip.style.setProperty('--pip-color', k.colorSecondary || k.colorPrimary || '#38BDF8');
      });
    }
    if (realmsMenuOpen) {
      renderRealmsCards(discoveredIds);
    }
  }

  function showDiscoveryToast(kingdom, count, total = 5) {
    if (!el.discoveryToast || !kingdom) return;
    if (toastTimer) {
      window.clearTimeout(toastTimer);
    }
    const accent = kingdom.colorSecondary || kingdom.colorPrimary || '#22D3EE';
    el.discoveryToast.style.setProperty('--toast-accent', accent);
    if (el.toastKicker) {
      el.toastKicker.textContent = `RELIC DISCOVERED · ${count} / ${total} · ${kingdom.kingdomTitle}`;
    }
    if (el.toastTitle) {
      el.toastTitle.textContent = kingdom.relicTitle || 'Crystalline Kingdom Relic';
    }
    el.discoveryToast.classList.add('is-visible');
    toastTimer = window.setTimeout(() => {
      el.discoveryToast?.classList.remove('is-visible');
      toastTimer = null;
    }, 4200);
  }

  function openDossier(kingdom, isRelicFound = false) {
    if (!kingdom || !el.dossierModal) return;
    closeRealmsMenu();
    activeDossierKingdom = kingdom;
    dossierOpen = true;

    const primary = kingdom.colorPrimary || '#38BDF8';
    const secondary = kingdom.colorSecondary || '#8B5CF6';
    const panel = el.dossierModal.querySelector('.dossier-panel');
    if (panel) {
      panel.style.setProperty('--kingdom-primary', primary);
      panel.style.setProperty('--kingdom-secondary', secondary);
    }

    if (el.dossierCode) el.dossierCode.textContent = `KINGDOM ${kingdom.number} // OFFICIAL RECURSION 8.0 REALM`;
    if (el.dossierTitle) el.dossierTitle.textContent = kingdom.kingdomTitle;
    if (el.dossierTrackLabel) el.dossierTrackLabel.textContent = `OFFICIAL TRACK · ${kingdom.trackLabel}`;
    if (el.dossierMotto) el.dossierMotto.textContent = `“${kingdom.motto}”`;
    if (el.dossierDesc) el.dossierDesc.textContent = kingdom.description;
    if (el.dossierRelicName) el.dossierRelicName.textContent = kingdom.relicTitle || 'Crystalline Relic';
    if (el.dossierRelicStatus) {
      el.dossierRelicStatus.textContent = isRelicFound ? 'DISCOVERED' : 'HIDDEN IN REALM';
      el.dossierRelicStatus.style.color = isRelicFound ? secondary : '#9BB4D4';
      el.dossierRelicStatus.style.borderColor = isRelicFound ? secondary : 'rgba(56,189,248,0.3)';
    }

    if (el.dossierThemes) {
      el.dossierThemes.innerHTML = '';
      (kingdom.themes || []).forEach((theme) => {
        const li = document.createElement('li');
        li.textContent = theme;
        el.dossierThemes.appendChild(li);
      });
    }

    if (el.dossierStack) {
      el.dossierStack.innerHTML = '';
      (kingdom.stack || []).forEach((tech) => {
        const span = document.createElement('span');
        span.className = 'stack-tag';
        span.textContent = tech;
        el.dossierStack.appendChild(span);
      });
    }

    el.dossierModal.classList.add('is-open');
    if (el.gatePrompt) el.gatePrompt.classList.remove('is-visible');
  }

  function closeDossier() {
    if (!dossierOpen) return;
    dossierOpen = false;
    activeDossierKingdom = null;
    if (el.dossierModal) {
      el.dossierModal.classList.remove('is-open');
    }
  }

  function renderRealmsCards(discoveredIds = []) {
    if (!el.realmsCardsContainer) return;
    el.realmsCardsContainer.innerHTML = '';

    kingdoms.forEach((k) => {
      const found = discoveredIds.includes(k.id);
      const accent = k.colorSecondary || k.colorPrimary || '#38BDF8';
      const card = document.createElement('div');
      card.className = 'realm-card';
      card.style.setProperty('--card-accent', accent);

      const header = document.createElement('div');
      header.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
          <span style="font-family:var(--font-mono);font-size:10px;letter-spacing:0.2em;text-transform:uppercase;color:${accent}">
            KINGDOM ${k.number}
          </span>
          <span style="font-family:var(--font-mono);font-size:9px;letter-spacing:0.16em;text-transform:uppercase;color:${found ? accent : '#6E89AD'}">
            ${found ? '◆ RELIC FOUND' : '◇ UNDISCOVERED'}
          </span>
        </div>
        <div style="margin-top:6px;font-family:var(--font-display);font-size:15px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#E6F1FF">
          ${k.kingdomTitle}
        </div>
        <div style="margin-top:4px;font-family:var(--font-mono);font-size:10px;letter-spacing:0.14em;text-transform:uppercase;color:#9BB4D4">
          ${k.trackLabel}
        </div>
      `;

      const actions = document.createElement('div');
      actions.className = 'realm-card-actions';

      const btnTeleport = document.createElement('button');
      btnTeleport.type = 'button';
      btnTeleport.className = 'btn-card-small';
      btnTeleport.textContent = 'Teleport to Gate';
      btnTeleport.addEventListener('click', () => {
        onTeleportKingdom?.(k.id);
      });

      const btnInspect = document.createElement('button');
      btnInspect.type = 'button';
      btnInspect.className = 'btn-card-small';
      btnInspect.textContent = 'Track Dossier';
      btnInspect.addEventListener('click', () => {
        onOpenKingdomDossier?.(k);
      });

      actions.appendChild(btnTeleport);
      actions.appendChild(btnInspect);
      card.appendChild(header);
      card.appendChild(actions);
      el.realmsCardsContainer.appendChild(card);
    });
  }

  function openRealmsMenu(discoveredIds = []) {
    if (dossierOpen) closeDossier();
    realmsMenuOpen = true;
    renderRealmsCards(discoveredIds);
    if (el.realmsModal) {
      el.realmsModal.classList.add('is-open');
    }
    if (el.gatePrompt) el.gatePrompt.classList.remove('is-visible');
  }

  function closeRealmsMenu() {
    if (!realmsMenuOpen) return;
    realmsMenuOpen = false;
    if (el.realmsModal) {
      el.realmsModal.classList.remove('is-open');
    }
  }

  function showWebGLFallback() {
    if (el.webglFallback) {
      el.webglFallback.classList.add('is-visible');
    }
  }

  // --- Button Bindings ---
  listen(el.btnEnterRealm, 'click', () => {
    onEnterRealm?.({ withSound: false });
  });

  listen(el.btnIntroSound, 'click', () => {
    onEnterRealm?.({ withSound: true });
  });

  listen(el.btnSkipIntro, 'click', () => {
    onEnterRealm?.({ withSound: false });
  });

  listen(el.btnReturnSite, 'click', () => {
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ type: 'RECURSION_CLOSE_EXPLORER' }, '*');
    } else {
      window.location.href = './index.html';
    }
  });

  listen(el.btnOpenRealms, 'click', () => {
    if (realmsMenuOpen) {
      onCloseRealmsMenu?.();
    } else {
      onOpenRealmsMenu?.();
    }
  });

  listen(el.btnSkyPreset, 'click', () => {
    onCycleSky?.();
  });

  listen(el.btnCameraMode, 'click', () => {
    onToggleCamera?.();
  });

  // Synchronous user-gesture click handler for Web Audio unlock/toggle!
  listen(el.btnSoundToggle, 'click', () => {
    onToggleSound?.();
  });

  listen(el.btnExploreKingdom, 'click', () => {
    if (activeGateKingdom) {
      onOpenKingdomDossier?.(activeGateKingdom);
    }
  });

  listen(el.btnCloseDossier, 'click', () => onCloseKingdomDossier?.());
  listen(el.btnDossierResume, 'click', () => onCloseKingdomDossier?.());
  listen(el.dossierModal, 'click', (event) => {
    if (event.target === el.dossierModal) {
      onCloseKingdomDossier?.();
    }
  });

  listen(el.btnDossierRegister, 'click', () => {
    if (activeDossierKingdom) {
      onRegisterTrack?.(activeDossierKingdom);
    }
  });

  listen(el.btnCloseRealms, 'click', () => onCloseRealmsMenu?.());
  listen(el.btnResumeRealms, 'click', () => onCloseRealmsMenu?.());
  listen(el.realmsModal, 'click', (event) => {
    if (event.target === el.realmsModal) {
      onCloseRealmsMenu?.();
    }
  });

  listen(el.btnTeleportSpawn, 'click', () => onTeleportSpawn?.());
  listen(el.btnResetRelics, 'click', () => onResetDiscoveries?.());

  // --- Mobile Chamfered Virtual Pad & Action Buttons ---
  const virtualState = { moveX: 0, moveZ: 0, sprint: false, jump: false };
  const emitVirtual = () => onVirtualInput?.({ ...virtualState });

  if (el.touchPad && el.touchPuck) {
    let padPointerId = null;
    const maxRadius = 38;

    const updatePadFromClient = (clientX, clientY) => {
      const rect = el.touchPad.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.5;
      let dx = clientX - cx;
      let dy = clientY - cy;
      const dist = Math.hypot(dx, dy);
      if (dist > maxRadius) {
        dx = (dx / dist) * maxRadius;
        dy = (dy / dist) * maxRadius;
      }
      el.touchPuck.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) rotate(45deg)`;
      virtualState.moveX = dx / maxRadius;
      virtualState.moveZ = dy / maxRadius;
      emitVirtual();
    };

    const resetPad = () => {
      padPointerId = null;
      el.touchPuck.style.transform = 'translate3d(0px, 0px, 0) rotate(45deg)';
      virtualState.moveX = 0;
      virtualState.moveZ = 0;
      emitVirtual();
    };

    listen(el.touchPad, 'pointerdown', (e) => {
      if (padPointerId !== null) return;
      padPointerId = e.pointerId;
      el.touchPad.setPointerCapture?.(e.pointerId);
      updatePadFromClient(e.clientX, e.clientY);
    });
    listen(el.touchPad, 'pointermove', (e) => {
      if (e.pointerId !== padPointerId) return;
      updatePadFromClient(e.clientX, e.clientY);
    });
    listen(el.touchPad, 'pointerup', (e) => {
      if (e.pointerId === padPointerId) resetPad();
    });
    listen(el.touchPad, 'pointercancel', (e) => {
      if (e.pointerId === padPointerId) resetPad();
    });
  }

  listen(el.btnTouchSprint, 'pointerdown', () => {
    virtualState.sprint = !virtualState.sprint;
    el.btnTouchSprint?.classList.toggle('is-active', virtualState.sprint);
    emitVirtual();
  });

  listen(el.btnTouchJump, 'pointerdown', () => {
    virtualState.jump = true;
    el.btnTouchJump?.classList.add('is-active');
    emitVirtual();
  });
  listen(el.btnTouchJump, 'pointerup', () => {
    virtualState.jump = false;
    el.btnTouchJump?.classList.remove('is-active');
    emitVirtual();
  });
  listen(el.btnTouchJump, 'pointercancel', () => {
    virtualState.jump = false;
    el.btnTouchJump?.classList.remove('is-active');
    emitVirtual();
  });

  listen(el.btnTouchExplore, 'click', () => {
    if (activeGateKingdom) {
      onOpenKingdomDossier?.(activeGateKingdom);
    }
  });

  function dispose() {
    if (toastTimer) {
      window.clearTimeout(toastTimer);
    }
    cleanups.forEach((fn) => fn());
    cleanups.length = 0;
  }

  return {
    hideIntro,
    isIntroActive: () => introActive,
    setSoundState,
    setSkyLabel,
    setCameraModeLabel,
    updateTerritory,
    updateDiscoveryCount,
    showDiscoveryToast,
    openDossier,
    closeDossier,
    isDossierOpen: () => dossierOpen,
    getActiveDossierKingdom: () => activeDossierKingdom,
    openRealmsMenu,
    closeRealmsMenu,
    isRealmsMenuOpen: () => realmsMenuOpen,
    showWebGLFallback,
    dispose,
  };
}
