import { API_CONFIG } from './config';
import { get } from './api';

export interface Profile {
  id: string;
  name: string;
  email: string;
  department: string;
  role: string;
}


export async function getProfile(): Promise<Profile> {
  const path = API_CONFIG.baseURL + API_CONFIG.endpoints.auth.me;
  const data = await get(path);

  if (!data || typeof data !== 'object') {
    throw new Error('Unexpected profile response from server.');
  }

  return data as Profile;
}



export type ProfileStore = {
  setProfileLoading: (v: boolean) => void;
  setProfileData: (v: any) => void;
  setProfileError: (v: string | null) => void;
};

export async function loadProfile(
  store: ProfileStore,
): Promise<void> {
  store.setProfileLoading(true);
  store.setProfileError(null);
  try {
    const data = await getProfile();
    store.setProfileData(data);
  } catch (err: any) {
    store.setProfileError(
      err?.message || 'Could not load profile from server.',
    );
  } finally {
    store.setProfileLoading(false);
  }
}
