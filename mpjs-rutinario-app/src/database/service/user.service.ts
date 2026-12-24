import { UserProfile } from '../../types/models';
import { UserRepository } from '../repositories/types';

export const createUserService = (repo: UserRepository) => ({
  getUserProfile: (): Promise<UserProfile | null> => repo.getProfile(),

  saveUserProfile: async (name: string, bio: string): Promise<void> => {
    const cleanName = name.trim();
    if (!cleanName) {
      throw new Error('El nombre es obligatorio.');
    }
    if (repo.updateProfile) {
      await repo.updateProfile(cleanName, bio.trim());
    }
  },
});

export type UserService = ReturnType<typeof createUserService>;