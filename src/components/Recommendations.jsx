import React from 'react';
import SkillChart from './SkillChart';

export default function Recommendations({ recommendations = [], userProfile = { skills: [] } }) {
  if (!recommendations || recommendations.length === 0) return <div className="card">No recommendations yet.</div>;

  return (
    <div className="grid">
      {recommendations.map((rec, idx) => (
        <div key={idx} className="card">
          <h3 style={{ marginBottom: 6 }}>{rec.careerName}</h3>
          <p className="small">{rec.description}</p>
          <div style={{ marginTop: 8 }}>
            <strong>Missing skills:</strong> <span className="skill-list">{rec.missingSkills.join(', ') || 'None'}</span>
          </div>
          <SkillChart requiredSkills={rec.requiredSkills} userSkills={userProfile.skills} />
          <div style={{ marginTop: 8 }}>
            <strong>Resources:</strong>
            <ul style={{ marginTop: 6 }}>
              {rec.resources.length ? rec.resources.map((r, i) => (<li key={i}><a href={r.url} target="_blank" rel="noreferrer">{r.title}</a></li>)) : <li className="small">No external resources provided.</li>}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}