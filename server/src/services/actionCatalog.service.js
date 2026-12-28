import { readFileSync } from 'node:fs';

// Fuente de verdad del CO₂ y la categoría de cada acción.
// Debe tener las mismas acciones que client/src/assets/data/actions.json
const actions = JSON.parse(readFileSync(new URL('../data/actions.json', import.meta.url), 'utf8'));

export const findAction = (actionId) => actions.find((action) => action._id === actionId);
