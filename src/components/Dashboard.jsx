import React, { useEffect, useState } from 'react';
import Recommendations from './Recommendations';
import { recommendCareers } from '../utils/recommendation';
import careersData from '../data/careers.json';

export default function Dashboard() {
  const [profile, setProfile] = useState(null);
  const [recs, setRecs] = useState([]);

  useEffect(() => {
    const raw = localStorage.getItem('ai_career_profile_v1');
    if (raw) setProfile(JSON.parse(raw));
  }, []);

  useEffect(() => {
    if (profile) {
      const out = recommendCareers(profile, careersData);
      setRecs(out);
    }
  }, [profile]);

  if (!profile) return <div className="card">Please create your profile first.</div>;

  return (
    <div>
      <div className="card">
        <h2>Welcome, {profile.name}</h2>
        <p className="small">Education: {profile.education}</p>
        <p className="small">Skills: {(profile.skills || []).join(', ')}</p>
      </div>

      <div>
        <h3>Top Recommendations</h3>
        <Recommendations recommendations={recs} userProfile={profile} />
      </div>
    </div>
  );
}