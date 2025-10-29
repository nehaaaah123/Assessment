import React, { useState, useEffect } from 'react';
import './Profile.css';

function Profile({ name, avatar, bio, index, removeProfile, updateProfile }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name, avatar, bio });

  useEffect(() => {
    setForm({ name, avatar, bio });
  }, [name, avatar, bio]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (typeof updateProfile === 'function') {
      updateProfile({ name: form.name, avatar: form.avatar, bio: form.bio });
    }
    setEditing(false);
  }

  function handleRemove() {
    if (removeProfile) {
      removeProfile();
    }
  }

  return (
    <div className="profile-card">
      <div className="profile-display">
        <img
          src={avatar || 'https://randomuser.me/api/portraits/lego/1.jpg'}
          alt={`${name} avatar`}
          className="avatar"
        />
        <div className="info">
          <h2>{name}</h2>
          <p className="bio">{bio}</p>
          <div className="actions">
            <button className="btn" onClick={() => setEditing(true)}>Edit</button>
            <button className="btn btn-danger" onClick={handleRemove}>Remove</button>
          </div>
        </div>
      </div>

      {editing && (
        <form className="profile-form" onSubmit={handleSubmit}>
          <label>
            Name
            <input name="name" value={form.name} onChange={handleChange} />
          </label>

          <label>
            Avatar URL
            <input name="avatar" value={form.avatar} onChange={handleChange} />
          </label>

          <label>
            Bio
            <textarea name="bio" value={form.bio} onChange={handleChange} />
          </label>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary">Save</button>
            <button type="button" className="btn" onClick={() => setEditing(false)}>Cancel</button>
          </div>
        </form>
      )}
    </div>
  );
}

export default Profile;
