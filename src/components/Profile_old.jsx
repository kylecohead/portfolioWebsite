import { useState, useRef, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getUserProfile, updateUserProfile } from '../data/userData';
import './Profile.css'

function Profile() {
  const { isAuthenticated, user } = useAuth();
  const [profileData, setProfileData] = useState(null);
  const [editing, setEditing] = useState(false);
  const [localDraft, setLocalDraft] = useState({});
  const [draftPhotoSrc, setDraftPhotoSrc] = useState(null);
  const fileInputRef = useRef(null);

  // Load profile data when component mounts or user changes
  useEffect(() => {
    const profile = getUserProfile(user?.username);
    setProfileData(profile);
    setLocalDraft(profile);
  }, [user]);

  if (!profileData) {
    return <div className="profile">Loading...</div>;
  }

  const canEdit = isAuthenticated && user?.username;

  const startEdit = () => {
    setLocalDraft({...profileData});
    setDraftPhotoSrc(profileData.profileImage);
    setEditing(true);
  };

  const cancelEdit = () => {
    setEditing(false);
    setLocalDraft({...profileData});
    setDraftPhotoSrc(null);
  };

  const saveEdit = () => {
    const updatedProfile = {
      ...localDraft,
      profileImage: draftPhotoSrc || profileData.profileImage
    };
    
    if (user?.username) {
      const saved = updateUserProfile(user.username, updatedProfile);
      if (saved) {
        setProfileData(saved);
      }
    }
    
    setEditing(false);
    setDraftPhotoSrc(null);
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (ev) => setDraftPhotoSrc(ev.target.result);
      reader.readAsDataURL(file);
    }
  };

  const displayImage = editing && draftPhotoSrc ? draftPhotoSrc : profileData.profileImage;

  return (
    <div className="profile">
      <div className="profile-header">
        <div
          className={`profile-photo ${editing ? 'editing' : ''}`}
          onClick={() => editing && fileInputRef.current?.click()}
          title={editing ? 'Click to change photo' : undefined}
          role={editing ? 'button' : undefined}
          aria-label={editing ? 'Change profile photo' : undefined}
        >
          <img src={displayImage} alt={profileData.name} />
          {editing && <span className="edit-photo-emoji">📷</span>}
          {editing && <input ref={fileInputRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleFileChange} />}
        </div>
        <h2>{profileData.name}</h2>
        <p className="profile-title">{profileData.title}</p>
        <p className="profile-location">{profileData.location}</p>
      </div>

      <div className="profile-content">
        <div className="profile-section">
          <h3>About Me</h3>
          {!editing && profileData.bio.split('\n').map((p, i) => <p key={i}>{p}</p>)}
          {editing && (
            <textarea
              className="profile-edit-text"
              value={localDraft.bio || ''}
              onChange={(e) => setLocalDraft(d => ({ ...d, bio: e.target.value }))}
              rows={6}
              placeholder="Tell us about yourself..."
            />
          )}
        </div>

        {editing && (
          <div className="profile-section">
            <h3>Contact Information</h3>
            <div className="profile-edit-fields">
              <input
                type="email"
                placeholder="Email"
                value={localDraft.email || ''}
                onChange={(e) => setLocalDraft(d => ({ ...d, email: e.target.value }))}
                className="profile-edit-input"
              />
              <input
                type="tel"
                placeholder="Phone"
                value={localDraft.phone || ''}
                onChange={(e) => setLocalDraft(d => ({ ...d, phone: e.target.value }))}
                className="profile-edit-input"
              />
            </div>
          </div>
        )}

                {!editing && (profileData.email || profileData.phone) && (
          <div className="profile-section">
            <h3>Contact</h3>
            {profileData.email && <p>📧 {profileData.email}</p>}
            {profileData.phone && <p>📱 {profileData.phone}</p>}
          </div>
        )}
      </div>

      {canEdit && (
        <div className="profile-edit-controls">
          {!editing ? (
            <button onClick={startEdit} className="profile-edit-btn">
              Edit Profile
            </button>
          ) : (
            <div className="profile-edit-actions">
              <button onClick={saveEdit} className="profile-save-btn">
                Save Changes
              </button>
              <button onClick={cancelEdit} className="profile-cancel-btn">
                Cancel
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Profile;
            />
          )}
        </div>
      </div>
      {isAuthenticated && (
        <div className="profile-edit-bar profile-edit-bar-bottom">
          {!editing && <button className="mini-btn mini-btn-wide" onClick={startEdit}>Edit profile</button>}
          {editing && <>
            <button className="mini-btn mini-btn-wide primary" onClick={saveEdit}>Save changes</button>
            <button className="mini-btn mini-btn-wide" onClick={cancelEdit}>Cancel</button>
          </>}
        </div>
      )}
    </div>
  )
}

export default Profile