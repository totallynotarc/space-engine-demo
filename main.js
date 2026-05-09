import './style.css';
import { SpaceEngine } from './engine/SpaceEngine.js';
import { SpaceUi } from './ui/SpaceUi.js';

const canvas = document.querySelector('#space-canvas');
const uiRoot = document.querySelector('#ui-root');
const labelLayer = document.querySelector('#label-layer');

const engine = new SpaceEngine({ canvas, labelLayer });
const ui = new SpaceUi({ root: uiRoot, engine });

engine.onSelectionChanged = (objectRecord) => ui.setSelected(objectRecord);
engine.onCameraTelemetry = (telemetry) => ui.setTelemetry(telemetry);
engine.onChunkStats = (stats) => ui.setChunkStats(stats);
engine.onObjectRegistryChanged = (knownObjects) => ui.setKnownObjects(knownObjects);
engine.onCreditsRequested = () => ui.openCredits();

ui.onCommand = (command, payload = {}) => {
  switch (command) {
    case 'select':
      engine.selectObject(payload.id);
      break;
    case 'teleport':
      engine.teleportToSelected();
      break;
    case 'reset-camera':
      engine.resetCamera();
      break;
    case 'toggle-labels':
      engine.setLabelsEnabled(payload.enabled);
      break;
    case 'toggle-generated-labels':
      engine.setGeneratedLabelsEnabled(payload.enabled);
      break;
    case 'set-render-distance':
      engine.setRenderDistance(payload.value);
      break;
    case 'set-speed':
      engine.controls.setBaseSpeed(payload.value);
      break;
    case 'credits':
      ui.openCredits();
      break;
    case 'settings':
      ui.openSettings();
      break;
    default:
      break;
  }
};

engine.start();
ui.mount();

const debugSurfaceTarget = new URLSearchParams(window.location.search).get('surface');
if (debugSurfaceTarget) {
  setTimeout(() => engine.descendToObject(debugSurfaceTarget), 800);
}
