import { readFileSync } from 'node:fs';

// Único catálogo de acciones: el front lo pide a GET /actions
export const actions = JSON.parse(readFileSync(new URL('../data/actions.json', import.meta.url), 'utf8'));

export const findAction = (actionId) => actions.find((action) => action._id === actionId);
