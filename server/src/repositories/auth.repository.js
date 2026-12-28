import User from '../models/User.js';

export class AuthRepository {
  static async findByGoogleId(googleId) {
    return await User.findOne({ googleId });
  }

  static async findActiveByEmail(email) {
    return await User.exists({ email, isDeleted: false });
  }

  static async createGoogleUser(userData) {
    return await User.create({
      name: userData.name,
      username: userData.username,
      email: userData.email,
      googleId: userData.googleId,
      image: userData.image,
    });
  }
}