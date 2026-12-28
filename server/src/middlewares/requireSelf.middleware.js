/**
 * Solo deja pasar si los ids indicados (en params, body o query)
 * coinciden con el usuario del access token.
 */
export const requireSelf = (field = 'userId') => (req, res, next) => {
  const ids = [req.params?.[field], req.body?.[field], req.query?.[field]]
    .filter((id) => id !== undefined);

  if (ids.length === 0 || ids.some((id) => id !== req.user.id)) {
    return res.status(403).json({ message: 'No tenés permiso para realizar esta acción.' });
  }

  next();
};
