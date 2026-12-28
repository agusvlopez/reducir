import jwt from 'jsonwebtoken';
import { ACCESS_TOKEN_SECRET, REFRESH_TOKEN_SECRET } from '../config.js';
import { AuthRepository } from '../repositories/auth.repository.js';
import { TokenService } from './token.service.js';

export class AuthService {
  static async handleGoogleAuth(profile) {
    try {
      const email = profile.emails[0].value;

      if (profile._json?.email_verified === false) {
        return { error: 'email_not_verified' };
      }

      let user = await AuthRepository.findByGoogleId(profile.id);

      if (user?.isDeleted) {
        return { error: 'account_deleted' };
      }

      if (!user) {
        // No se vincula automáticamente: el registro no verifica emails, así que
        // la cuenta existente podría haberla creado otra persona
        if (await AuthRepository.findActiveByEmail(email)) {
          return { error: 'account_exists' };
        }

        user = await AuthRepository.createGoogleUser({
          name: profile.displayName,
          username: email.split('@')[0],
          email,
          googleId: profile.id,
          image: profile.photos[0]?.value,
        });
      }
      
      // Generar tokens JWT
      const tokens = this.generateTokens(user);
      
      // Guardar refresh token en la BD
      await TokenService.create({
        refreshToken: tokens.refreshToken,
        userId: user._id,
        userEmail: user.email
      });

      return {
        user,
        accessToken: tokens.accessToken,
        refreshToken: tokens.refreshToken
      };
      
    } catch (error) {
      throw error;
    }
  }

  static generateTokens(user) {
    const accessToken = jwt.sign(
      { id: user._id, email: user.email }, 
      ACCESS_TOKEN_SECRET, 
      { expiresIn: '1h' }
    );

    const refreshToken = jwt.sign(
      { id: user._id, email: user.email }, 
      REFRESH_TOKEN_SECRET,
      { expiresIn: '7d' }
    );

    return { accessToken, refreshToken };
  }
}