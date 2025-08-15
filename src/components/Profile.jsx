import { useState, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import './Profile.css'

function Profile() {
  const { isAuthenticated } = useAuth();
  const [summary, setSummary] = useState({
    interests: `I'm passionate about learning, fitness, and cooking, to name a few. 
I enjoy solving complex problems, coding, and being creative. I also make
an effort to push my body physically, whether it being on a bike, a trail, or in the pool. As a result
of this, I've become quite conscious about what I put into my body, which is what sparked my interest in cooking.`,
    plans: `After graduation, I plan to travel, both to explore the world and to make connections for my career going forward. I'm particularly 
interested in doing a brief stint of work at a ski resort in Colorado or California. I am undecided about
when to do my masters, but it will be before I start working, or while I'm working. I hope
to work for a US or UK based company, and first choice would be one that allows me to work from South Africa.`
  });
  const [editing, setEditing] = useState(false);
  const [localDraft, setLocalDraft] = useState(summary);
  const [photoSrc, setPhotoSrc] = useState('/profile-photo.jpg'); // default profile picture
  const [draftPhotoSrc, setDraftPhotoSrc] = useState(null); // new profile picture draft while editing
  const fileInputRef = useRef(null);

  const startEdit = () => {
    setLocalDraft(summary);
    setDraftPhotoSrc(photoSrc); // start with default photo
    setEditing(true);
  };
  const cancelEdit = () => {
    setEditing(false);
    setLocalDraft(summary);
    setDraftPhotoSrc(null); // discard changes
  };
  const saveEdit = () => {
    setSummary(localDraft);
    if (draftPhotoSrc) setPhotoSrc(draftPhotoSrc); // change photo if saved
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
          <img src={editing && draftPhotoSrc ? draftPhotoSrc : photoSrc} alt="Kyle Cohead" />
          {editing && <input ref={fileInputRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleFileChange} />}
        </div>
        <h2>Kyle Cohead</h2>
      </div>

      <div className="profile-content">
        <div className="profile-section">
          <h3>My Interests</h3>
          {!editing && summary.interests.split('\n').map((p, i) => <p key={i}>{p}</p>)}
          {editing && (
            <textarea
              className="profile-edit-text"
              value={localDraft.interests}
              onChange={(e) => setLocalDraft(d => ({ ...d, interests: e.target.value }))}
              rows={6}
            />
          )}
        </div>

        <div className="profile-section">
          <h3>Plans After Graduation</h3>
          {!editing && summary.plans.split('\n').map((p, i) => <p key={i}>{p}</p>)}
          {editing && (
            <textarea
              className="profile-edit-text"
              value={localDraft.plans}
              onChange={(e) => setLocalDraft(d => ({ ...d, plans: e.target.value }))}
              rows={6}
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