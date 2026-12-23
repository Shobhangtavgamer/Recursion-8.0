/**
 * RECURSION 8.0: THE FIVE KINGDOMS — Gameplay Orchestrator
 * - Owns E (Kingdom Dossier), T (Sky Preset), C (Camera Mode), and Escape (Close / Realms Atlas).
 * - Tracks 5 Discovery Relics (< 5.5u proximity) with sessionStorage persistence + HUD toast + chime.
 * - Coordinates player control locking during Intro / Dossier / Atlas overlays.
 */

import {
  KINGDOM_DEFS,
  SPAWN_POINT,
  createDiscoveryTracker,
} from './terrain_math.js';
import { SKY_PRESET_LABELS } from './environment.js';
import { createInterface } from './interface.js';

const STORAGE_KEY = 'recursion8_five_kingdoms_relics_v1';
const RELIC_COLLECT_RADIUS = 5.5;

const EMISSIVE_BY_PRESET = {
  STARLIGHT: 1.35,
  DAYLIGHT: 0.7,
  CRIMSON_DUSK: 1.15,
};

function readSavedRelics() {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

function writeSavedRelics(ids) {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

function isEditableElement(target) {
  if (!target || typeof target !== 'object') return false;
  const tag = typeof target.tagName === 'string' ? target.tagName.toUpperCase() : '';
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || Boolean(target.isContentEditable);
}

export function createGameplayController({ world, player, audio }) {
  const kingdoms = world?.kingdomsController?.kingdoms || KINGDOM_DEFS;
  let discoveryTracker = createDiscoveryTracker(readSavedRelics());

  // Sync any previously discovered relics from sessionStorage into 3D world beacons
  discoveryTracker.list().forEach((id) => {
    world?.kingdomsController?.markRelicCollected?.(id);
  });

  let lastNearest = null;
  let lastAnnouncedKingdomId = null;

  function syncControlsEnabled() {
    const blocked = ui.isIntroActive() || ui.isDossierOpen() || ui.isRealmsMenuOpen();
    player?.setControlsEnabled?.(!blocked);
  }

  function applySkyEmissive(presetKey) {
    const boost = EMISSIVE_BY_PRESET[presetKey] ?? 1.0;
    world?.kingdomsController?.setEmissiveBoost?.(boost);
  }

  function enterRealm({ withSound = false } = {}) {
    if (withSound && !audio.isEnabled()) {
      const enabled = audio.unlockAndEnable();
      ui.setSoundState(enabled);
    }
    ui.hideIntro();
    syncControlsEnabled();
    if (audio.isEnabled()) {
      audio.playUiCue('open');
    }
  }

  function toggleSound() {
    const nextEnabled = audio.toggle();
    ui.setSoundState(nextEnabled);
    return nextEnabled;
  }

  function cycleSkyPreset() {
    const nextPreset = world?.environment?.cyclePreset?.() || 'STARLIGHT';
    applySkyEmissive(nextPreset);
    const label =
      world?.environment?.getPresetLabel?.() ||
      SKY_PRESET_LABELS[nextPreset] ||
      nextPreset;
    ui.setSkyLabel(nextPreset, label);
    audio.playSkyShift(nextPreset);
    return nextPreset;
  }

  function applySkyPreset(presetKey) {
    const applied = world?.environment?.applyPreset?.(presetKey) || presetKey;
    applySkyEmissive(applied);
    const label =
      world?.environment?.getPresetLabel?.() ||
      SKY_PRESET_LABELS[applied] ||
      applied;
    ui.setSkyLabel(applied, label);
    audio.playSkyShift(applied);
    return applied;
  }

  function toggleCamera() {
    const nextMode = player?.toggleCameraMode?.() || 'follow';
    ui.setCameraModeLabel(nextMode);
    audio.playUiCue('open');
    return nextMode;
  }

  function openKingdomDossier(kingdomOrId) {
    const kingdom =
      typeof kingdomOrId === 'string'
        ? kingdoms.find((k) => k.id === kingdomOrId)
        : kingdomOrId;
    if (!kingdom) return false;

    ui.openDossier(kingdom, discoveryTracker.has(kingdom.id));
    syncControlsEnabled();
    audio.playUiCue('open');
    return true;
  }

  function closeKingdomDossier() {
    if (!ui.isDossierOpen()) return;
    ui.closeDossier();
    syncControlsEnabled();
    audio.playUiCue('close');
  }

  function openRealmsMenu() {
    if (ui.isIntroActive()) return;
    ui.openRealmsMenu(discoveryTracker.list());
    syncControlsEnabled();
    audio.playUiCue('open');
  }

  function closeRealmsMenu() {
    if (!ui.isRealmsMenuOpen()) return;
    ui.closeRealmsMenu();
    syncControlsEnabled();
    audio.playUiCue('close');
  }

  function closeAllModals() {
    ui.closeDossier();
    ui.closeRealmsMenu();
    syncControlsEnabled();
  }

  function teleportToKingdom(kingdomId) {
    const k = kingdoms.find((item) => item.id === kingdomId);
    if (!k) return false;

    // Place explorer cleanly at gatePosition facing inward toward kingdom center
    const dx = k.center.x - k.gatePosition.x;
    const dz = k.center.z - k.gatePosition.z;
    const yaw = Math.atan2(-dx, -dz);

    if (ui.isIntroActive()) ui.hideIntro();
    ui.closeDossier();
    ui.closeRealmsMenu();
    player?.teleportTo?.(k.gatePosition.x, k.gatePosition.z, yaw);
    syncControlsEnabled();
    audio.playUiCue('teleport');
    audio.playKingdomChime(k.id);
    lastAnnouncedKingdomId = k.id;
    return true;
  }

  function teleportToSpawn() {
    if (ui.isIntroActive()) ui.hideIntro();
    ui.closeDossier();
    ui.closeRealmsMenu();
    player?.teleportTo?.(SPAWN_POINT.x, SPAWN_POINT.z, SPAWN_POINT.yaw);
    syncControlsEnabled();
    audio.playUiCue('teleport');
    lastAnnouncedKingdomId = null;
  }

  function resetDiscoveries() {
    discoveryTracker = createDiscoveryTracker([]);
    writeSavedRelics([]);
    ui.updateDiscoveryCount(0, discoveryTracker.total, []);
    audio.playUiCue('close');
  }

  function registerForTrack(kingdom) {
    if (!kingdom) return;
    const payload = {
      type: 'RECURSION_OPEN_REGISTER',
      trackId: kingdom.id,
      trackLabel: kingdom.trackLabel,
      kingdomNumber: kingdom.number,
    };

    if (window.parent && window.parent !== window) {
      window.parent.postMessage(payload, '*');
    } else {
      window.location.href = `./index.html?register=${encodeURIComponent(kingdom.id)}#register`;
    }
  }

  const ui = createInterface({
    kingdoms,
    skyPresetLabels: SKY_PRESET_LABELS,
    onEnterRealm: enterRealm,
    onToggleSound: toggleSound,
    onCycleSky: cycleSkyPreset,
    onToggleCamera: toggleCamera,
    onOpenKingdomDossier: openKingdomDossier,
    onCloseKingdomDossier: closeKingdomDossier,
    onOpenRealmsMenu: openRealmsMenu,
    onCloseRealmsMenu: closeRealmsMenu,
    onTeleportKingdom: teleportToKingdom,
    onTeleportSpawn: teleportToSpawn,
    onResetDiscoveries: resetDiscoveries,
    onRegisterTrack: registerForTrack,
    onVirtualInput: (input) => player?.setVirtualInput?.(input),
  });

  // Initial HUD state sync
  const initialPreset = world?.environment?.getPreset?.() || 'STARLIGHT';
  applySkyEmissive(initialPreset);
  ui.setSkyLabel(
    initialPreset,
    world?.environment?.getPresetLabel?.() || SKY_PRESET_LABELS[initialPreset]
  );
  ui.setCameraModeLabel(player?.getState?.()?.cameraMode || 'follow');
  ui.setSoundState(audio.isEnabled());
  ui.updateDiscoveryCount(
    discoveryTracker.count(),
    discoveryTracker.total,
    discoveryTracker.list()
  );
  // Controls start disabled until user dismisses Cinematic Intro
  syncControlsEnabled();

  // --- Gameplay Keyboard Shortcuts (Contract: gameplay.js owns KeyE, KeyT, KeyC, Escape) ---
  function onKeyDown(event) {
    if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
    if (isEditableElement(event.target)) return;

    const { code } = event;

    if (code === 'Escape') {
      event.preventDefault();
      if (ui.isIntroActive()) {
        enterRealm({ withSound: false });
      } else if (ui.isDossierOpen()) {
        closeKingdomDossier();
      } else if (ui.isRealmsMenuOpen()) {
        closeRealmsMenu();
      } else {
        openRealmsMenu();
      }
      return;
    }

    if (ui.isIntroActive()) {
      if (code === 'Enter') {
        enterRealm({ withSound: false });
      }
      return;
    }

    if (code === 'KeyE') {
      event.preventDefault();
      if (ui.isDossierOpen()) {
        closeKingdomDossier();
      } else if (!ui.isRealmsMenuOpen() && lastNearest?.kingdom) {
        const k = lastNearest.kingdom;
        const canInspect =
          lastNearest.inGateZone ||
          lastNearest.inTerritory ||
          (Number.isFinite(lastNearest.distanceToGate) &&
            lastNearest.distanceToGate <= (k.triggerRadius || 22) + 6);
        if (canInspect) {
          openKingdomDossier(k);
        }
      }
      return;
    }

    if (code === 'KeyT' && !ui.isDossierOpen() && !ui.isRealmsMenuOpen()) {
      event.preventDefault();
      cycleSkyPreset();
      return;
    }

    if (code === 'KeyC' && !ui.isDossierOpen() && !ui.isRealmsMenuOpen()) {
      event.preventDefault();
      toggleCamera();
    }
  }

  window.addEventListener('keydown', onKeyDown);

  function update(dt) {
    const pos = player?.getPosition?.();
    if (!pos) return;

    const nearest = world?.findNearestKingdom?.(pos.x, pos.z) || null;
    lastNearest = nearest;
    ui.updateTerritory(nearest);

    // Trigger unique Kingdom entrance harmonic chord when crossing into a Kingdom
    if (nearest?.kingdom && (nearest.inGateZone || nearest.inTerritory)) {
      if (lastAnnouncedKingdomId !== nearest.kingdom.id) {
        lastAnnouncedKingdomId = nearest.kingdom.id;
        audio.playKingdomChime(nearest.kingdom.id);
      }
    } else if (
      lastAnnouncedKingdomId &&
      nearest &&
      nearest.distanceToCenter > (nearest.kingdom?.plateauRadius || 32) + 26
    ) {
      lastAnnouncedKingdomId = null;
    }

    // Check 5 Crystalline Discovery Relics (< 5.5 units horizontal proximity)
    for (let i = 0; i < kingdoms.length; i += 1) {
      const k = kingdoms[i];
      if (!k?.relicPosition || discoveryTracker.has(k.id)) continue;
      const dist = Math.hypot(pos.x - k.relicPosition.x, pos.z - k.relicPosition.z);
      if (dist < RELIC_COLLECT_RADIUS) {
        const newlyFound = discoveryTracker.discover(k.id);
        if (newlyFound) {
          const list = discoveryTracker.list();
          writeSavedRelics(list);
          world?.kingdomsController?.markRelicCollected?.(k.id);
          ui.updateDiscoveryCount(discoveryTracker.count(), discoveryTracker.total, list);
          ui.showDiscoveryToast(k, discoveryTracker.count(), discoveryTracker.total);
          audio.playDiscoveryChime();
        }
      }
    }

    // Update continuous wind filter & procedural footsteps
    audio.update(dt, player?.getState?.());
  }

  function getSnapshot() {
    const pos = player?.getPosition?.();
    const pState = player?.getState?.() || {};
    return {
      introActive: ui.isIntroActive(),
      dossierOpen: ui.isDossierOpen(),
      activeDossierId: ui.getActiveDossierKingdom()?.id || null,
      realmsMenuOpen: ui.isRealmsMenuOpen(),
      skyPreset: world?.environment?.getPreset?.() || 'STARLIGHT',
      skyLabel: world?.environment?.getPresetLabel?.() || 'Starlight',
      cameraMode: pState.cameraMode || 'follow',
      soundEnabled: audio.isEnabled(),
      position: pos ? { x: pos.x, y: pos.y, z: pos.z } : { x: 0, y: 0, z: 0 },
      nearestKingdomId: lastNearest?.kingdom?.id || null,
      inGateZone: Boolean(lastNearest?.inGateZone),
      inTerritory: Boolean(lastNearest?.inTerritory),
      relicsDiscovered: discoveryTracker.list(),
      relicCount: discoveryTracker.count(),
      relicTotal: discoveryTracker.total,
    };
  }

  function dispose() {
    window.removeEventListener('keydown', onKeyDown);
    ui.dispose();
  }

  return {
    ui,
    enterRealm,
    toggleSound,
    cycleSkyPreset,
    applySkyPreset,
    toggleCamera,
    openKingdomDossier,
    closeKingdomDossier,
    openRealmsMenu,
    closeRealmsMenu,
    closeAllModals,
    teleportToKingdom,
    teleportToSpawn,
    resetDiscoveries,
    update,
    getSnapshot,
    dispose,
  };
}
