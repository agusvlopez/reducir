import User from '../models/User.js';

// Datos del autor tomados de la base, nunca de lo que manda el cliente
export const getUserInfo = async (userId) => {
  const user = await User.findById(userId, 'name username image').lean();
  return { name: user?.name, username: user?.username, profileImage: user?.image };
};
