import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';

export default function ProfileView({ currentUser, profile, onProfileUpdated }) {
  const [form, setForm] = useState({
    name: '',
    bio: '',
    hostel_block: '',
    room: '',
    contact: '',
  });
  const [avatarFile, setAvatarFile]   = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [saving, setSaving]           = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [toast, setToast]             = useState('');

  // Populate form when profile loads
  useEffect(() => {
    if (profile) {
      setForm({
        name:         profile.name        || '',
        bio:          profile.bio         || '',
        hostel_block: profile.hostel_block|| '',
        room:         profile.room        || '',
        contact:      profile.contact     || '',
      });
      if (profile.avatar_url) setAvatarPreview(profile.avatar_url);
    }
  }, [profile]);

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleAvatarChange = e => {
    const file = e.target.files[0];
    if (!file) return;
    setAvatarFile(file);
    setAvatarPreview(URL.createObjectURL(file));
  };

  const uploadAvatar = async () => {
    if (!avatarFile || !currentUser) return null;
    setUploadingAvatar(true);
    const ext  = avatarFile.name.split('.').pop();
    const path = `${currentUser.id}/avatar.${ext}`;
    const { error } = await supabase.storage.from('avatars').upload(path, avatarFile, { upsert: true });
    setUploadingAvatar(false);
    if (error) { console.error('Avatar upload error:', error); return null; }
    const { data } = supabase.storage.from('avatars').getPublicUrl(path);
    return data.publicUrl;
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!currentUser) return;
    setSaving(true);

    let avatarUrl = profile?.avatar_url || '';
    if (avatarFile) {
      const url = await uploadAvatar();
      if (url) avatarUrl = url;
    }

    const { error } = await supabase.from('profiles').upsert({
      id:           currentUser.id,
      name:         form.name.trim(),
      bio:          form.bio.trim(),
      hostel_block: form.hostel_block.trim(),
      room:         form.room.trim(),
      contact:      form.contact.trim(),
      avatar_url:   avatarUrl,
      updated_at:   new Date().toISOString(),
    });

    setSaving(false);

    if (error) {
      setToast('❌ Failed to save. Please try again.');
    } else {
      setToast('✅ Profile saved successfully!');
      if (onProfileUpdated) onProfileUpdated();
    }
    setTimeout(() => setToast(''), 3000);
  };

  return (
    <div className="view-content animate-fade-in">
      <div className="view-header" style={{ marginBottom: '28px' }}>
        <h1>My Profile</h1>
        <p>Edit your personal details and profile picture. Changes sync to the database.</p>
      </div>

      <div className="profile-layout">
        {/* Avatar column */}
        <div className="profile-avatar-col">
          <div className="profile-avatar-wrap">
            {avatarPreview
              ? <img src={avatarPreview} alt="Avatar" className="profile-avatar-img" />
              : <div className="profile-avatar-placeholder">
                  {form.name ? form.name.charAt(0).toUpperCase() : '?'}
                </div>
            }
            <label className="avatar-upload-label" title="Change photo">
              {uploadingAvatar ? '⏳' : '📷'}
              <input type="file" accept="image/*" style={{ display: 'none' }} onChange={handleAvatarChange} />
            </label>
          </div>
          <p className="profile-email-display">{currentUser.email}</p>
          <div className="profile-aura-badge">
            <span>✨ {profile?.aura_points || 0}</span>
            <span className="aura-label">Aura Points</span>
          </div>
        </div>

        {/* Form column */}
        <form className="profile-form lender-form" onSubmit={handleSave}>
          <label>Display Name *</label>
          <input
            type="text" name="name" value={form.name} onChange={handleChange}
            placeholder="e.g. Aanya Sharma" required
          />

          <label>Bio</label>
          <textarea
            name="bio" value={form.bio} onChange={handleChange}
            placeholder="Tell the campus who you are — your interests, what you rent out, etc."
            rows={3}
          />

          <div className="form-row-two">
            <div>
              <label>Hostel / Block</label>
              <input
                type="text" name="hostel_block" value={form.hostel_block} onChange={handleChange}
                placeholder="e.g. Hostel Block B"
              />
            </div>
            <div>
              <label>Room Number</label>
              <input
                type="text" name="room" value={form.room} onChange={handleChange}
                placeholder="e.g. Room 214"
              />
            </div>
          </div>

          <label>WhatsApp / Contact Number</label>
          <input
            type="tel" name="contact" value={form.contact} onChange={handleChange}
            placeholder="+91 XXXXXXXXXX"
          />

          {toast && (
            <div className={`profile-toast ${toast.startsWith('✅') ? 'toast-success' : 'toast-error'}`}>
              {toast}
            </div>
          )}

          <div className="modal-actions" style={{ marginTop: '16px' }}>
            <button type="submit" className="confirm-btn" disabled={saving || uploadingAvatar}>
              {saving ? 'Saving…' : 'Save Profile'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
