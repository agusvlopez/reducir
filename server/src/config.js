export const {
    PORT = 3000,
    SALT_ROUNDS = 10,
    ACCESS_TOKEN_SECRET,
    REFRESH_TOKEN_SECRET,
    CLIENT_URL = 'http://localhost:5173',
    GOOGLE_CALLBACK_URL
} = process.env;
// CLIENT_URL admite varios orígenes separados por coma; el primero es el de las redirecciones
export const CLIENT_ORIGINS = CLIENT_URL.split(',').map((url) => url.trim().replace(/\/+$/, ''));
export const APP_URL = CLIENT_ORIGINS[0];
export const GOOGLE_REDIRECT_URL = GOOGLE_CALLBACK_URL || `http://localhost:${PORT || 3000}/auth/google/callback`;
