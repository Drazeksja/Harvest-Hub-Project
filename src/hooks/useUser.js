import { useAuth } from '../contexts/AuthContext';

/**
 * Re-export useAuth as useUser for semantic clarity
 * Can be extended with additional user-related logic
 */
export const useUser = () => {
  return useAuth();
};

export default useUser;