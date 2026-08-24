// SLI.raw/service/service.js

// ===== SLI‑KERN =====
const SLI = {
  ix: 0, xi: 0, boost: 0, wloch: 0, active: false,
  cosmat: { qi: 0, iqq: 0, quuee: 0, tiiummm: 0 },
  ufo: { anomaly: false, resonance: 0 },
  bil: { mind: 0, fork: 0 }
};

// ===== SLI‑SERVICE =====
export const SLI_SERVICE = {
  get() {
    return { ...SLI };
  },
  set(key, value) {
    if (key in SLI) {
      SLI[key] = value;
      return { status: 'ok', key, value };
    }
    return { status: 'error', message: `Key ${key} nicht gefunden` };
  },
  action(action, payload) {
    switch(action) {
      case 'BOOST': SLI.boost += 10; break;
      case 'UFO': SLI.ufo.anomaly = !SLI.ufo.anomaly; break;
      case 'BIL': SLI.bil.mind += 5; break;
      default: return { status: 'error', message: `Action ${action} unbekannt` };
    }
    return { status: 'ok', action, newState: { ...SLI } };
  },
  raw() {
    return SLI;
  }
};
