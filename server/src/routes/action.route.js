import { Router } from 'express';
import { actions } from '../services/actionCatalog.service.js';

const actionsRouter = Router();

// Pública: es solo el catálogo
actionsRouter.get('/', (_req, res) => res.json(actions));

export default actionsRouter;
