import React, { useState, useEffect } from 'react';

const STORAGE_KEY = 'ai_career_profile_v1';

export default function ProfileForm() {
  const [form, setForm] = useState({ name: '', email: '', education: '', interests: '', skills: '' });

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      setForm({
        name: parsed.name || '',
        email: parsed.email || '',
        education: parsed.education || '',
        interests: (parsed.interests || []).join(', '),
        skills: (parsed.skills || []).join(', ')
      });
    }
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const profile = {
      name: form.name.trim(),
      email: form.email.trim(),
      education: form.education.trim(),
      interests: form.interests.split(',').map(s => s.trim()).filter(Boolean),
      skills: form.skills.split(',').map(s => s.trim()).filter(Boolean)
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    alert('Profile saved!');
  }

  return (
    <div className="card">
      <h2>Create Profile</h2>
      <form onSubmit={handleSubmit}>
        <label>Name</label>
        <input name="name" value={form.name} onChange={handleChange} />

        <label>Email</label>
        <input name="email" value={form.email} onChange={handleChange} type="email" />

        <label>Education</label>
        <input name="education" value={form.education} onChange={handleChange} />

        <label>Interests (comma separated)</label>
        <input name="interests" value={form.interests} onChange={handleChange} />

        <label>Skills (comma separated)</label>
        <input name="skills" value={form.skills} onChange={handleChange} />

        <button type="submit">Save Profile</button>
      </form>
    </div>
  );
}