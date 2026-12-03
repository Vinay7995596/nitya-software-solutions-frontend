import { PanelHead } from '../components/PanelHead';
import { Info } from '../components/Info';
import type { AppState } from '../types';

import { getProfile, type Profile } from '../services/profile';

interface MyProfileProps {
  state: AppState;
}

export function MyProfile({ state }: MyProfileProps) {
  const { user, profileLoading = false, profileData = null, profileError = null } = state;
  if (!user) return null;

  const initials = user.name.split(' ').map((n: string) => n[0]).join('');

  // Use the profile fetched by the sidebar click; fall back to store user if not loaded yet
  const profile = profileData as Profile | null;
  const display = profile ?? user;

  return (
    <div className="panel profile">
      <div className="profile-cover" />
      <div className="profile-head">
        <div className="avatar big">{initials}</div>
        <div>
          <h2>{user.name}</h2>
          <p>{user.title} · {user.department}</p>
        </div>
      </div>
      {(profileLoading || profileError || !display) && (
        <p className="loading" data-debug="profile">{profileLoading ? 'Loading profile…' : (profileError ?? 'No profile data available yet.')}</p>
      )}
      {!profileLoading && !profileError && display && (
        <div className="profile-grid">
          <Info label="Employee ID" value={display.id ?? '-'} />
          <Info label="Work email" value={display.email ?? '-'} />
          <Info label="Department" value={display.department ?? '-'} />
          <Info label="Account role" value={display.role ?? '-'} />
        </div>
      )}
      {!profileLoading && !profileError && !display && (
        <button className="primary" onClick={async () => {
          if (!state.setProfileData) return;
          try {
            const data: Profile = await getProfile();
            state.setProfileData(data);
          } catch (err: any) {
            state.setProfileError?.(err?.message || 'Could not load profile.');
          }
        }}>
          Refresh profile
        </button>
      )}
    </div>
  );
}
