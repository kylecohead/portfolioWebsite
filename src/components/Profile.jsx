import { useState, useRef, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getUserProfile, updateUserProfile } from '../data/userData';
import './Profile.css'

function Profile() {
  const { isAuthenticated, user } = useAuth();
  const [profileData, setProfileData] = useState(null);
  const [editing, setEditing] = useState(false);
  const [localDraft, setLocalDraft] = useState({}); // Draft changes before saving
  const [draftPhotoSrc, setDraftPhotoSrc] = useState(null); // Preview new photo
  const fileInputRef = useRef(null);

  // Load profile data when component mounts or user changes
  useEffect(() => {
    const profile = getUserProfile(user?.username);
    setProfileData(profile);
    setLocalDraft(profile);
  }, [user]);

  // Exit edit mode and discard changes when user logs out while editing their profile but does not save the changes
  useEffect(() => {
    if (!isAuthenticated && editing) {
      setEditing(false);
      setLocalDraft({...profileData});
      setDraftPhotoSrc(null);
    }
  }, [isAuthenticated, editing, profileData]);

  // should not happenS
  if (!profileData) {
    return <div className="profile">Loading...</div>;
  }

  const canEdit = isAuthenticated && user?.username;

  const startEdit = () => {
    setLocalDraft({ ...profileData });
    setDraftPhotoSrc(profileData.profileImage);
    setEditing(true);
  };

  const cancelEdit = () => {
    setEditing(false);
    setLocalDraft({ ...profileData });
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
      // Convert image to base64 for preview (Claude)
      const reader = new FileReader();
      reader.onload = (ev) => setDraftPhotoSrc(ev.target.result);
      reader.readAsDataURL(file);
    }
  };

  // Show draft photo while editing, otherwise show saved photo
  const displayImage = editing && draftPhotoSrc ? draftPhotoSrc : profileData.profileImage;

  return (
    <div className="profile">
      <div className="profile-header">
        {/* Profile photo clickable when editing */}
        <div
          className={`profile-photo ${editing ? 'editing' : ''}`}
          onClick={() => editing && fileInputRef.current?.click()}
          title={editing ? 'Click to change photo' : undefined}
          role={editing ? 'button' : undefined}
          aria-label={editing ? 'Change profile photo' : undefined}
        >
          <img src={displayImage} alt={profileData.name} />
          {editing && <input ref={fileInputRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleFileChange} />}
        </div>
        <h2>{profileData.name}</h2>
      </div>

      <div className="profile-content">
        <div className="profile-section">
          <h3>My Interests</h3>
          {/* Display mode split text by newlines */}
          {!editing && profileData.interests.split('\n').map((p, i) => <p key={i}>{p}</p>)}
          {/* Edit mode textarea for multi line input */}
          {editing && (
            <textarea
              className="profile-edit-text"
              value={localDraft.interests || ''}
              onChange={(e) => setLocalDraft(d => ({ ...d, interests: e.target.value }))}
              rows={6}
              placeholder="Tell us about your interests..."
            />
          )}
        </div>

        <div className="profile-section">
          <h3>Plans After Graduation</h3>
          {!editing && profileData.plans.split('\n').map((p, i) => <p key={i}>{p}</p>)}
          {editing && (
            <textarea
              className="profile-edit-text"
              value={localDraft.plans || ''}
              onChange={(e) => setLocalDraft(d => ({ ...d, plans: e.target.value }))}
              rows={6}
              placeholder="Share your future plans..."
            />
          )}
        </div>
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
