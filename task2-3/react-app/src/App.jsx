import './App.css'
import { UserProvider } from './context/UserContext'
import { ItemsProvider } from './context/ItemsContext'
import Profile from './components/Profile'
import ItemList from './components/ItemList'

import React, { useContext, useState } from 'react';
import { UserContext } from './context/UserContext';

function ProfilesSection() {
  const { users, addUser, removeUser, updateUser } = useContext(UserContext);
  const [form, setForm] = useState({ name: '', avatar: '', bio: '' });

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (form.name.trim()) {
      addUser(form);
      setForm({ name: '', avatar: '', bio: '' });
    }
  }

  return (
    <div>
      <form className="add-profile-form" onSubmit={handleSubmit} style={{ marginBottom: '2rem' }}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
        />
        <input
          type="text"
          name="avatar"
          placeholder="Avatar URL"
          value={form.avatar}
          onChange={handleChange}
        />
        <input
          type="text"
          name="bio"
          placeholder="Bio"
          value={form.bio}
          onChange={handleChange}
        />
        <button type="submit">Add Profile</button>
      </form>
      <div className="profiles-grid">
        {users.map((user, idx) => (
          <Profile
            key={idx}
            name={user.name}
            avatar={user.avatar}
            bio={user.bio}
            removeProfile={() => removeUser(idx)}
            updateProfile={(updates) => updateUser(idx, updates)}
          />
        ))}
      </div>
    </div>
  );
}

function App() {
  return (
    <UserProvider>
      <ItemsProvider>
        <div className="app-root">
          <header className="app-header">
            <h1>Lissssssssssstttttttttt</h1>
          </header>

          <main>
            <ProfilesSection />
            <ItemList />
          </main>
        </div>
      </ItemsProvider>
    </UserProvider>
  );
}

export default App
