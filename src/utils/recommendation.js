
export function recommendCareers(userProfile, careers) {
  if (!userProfile || !userProfile.skills) return [];
  const userSkills = new Set(userProfile.skills.map(s => s.trim().toLowerCase()));
  const userInterests = new Set((userProfile.interests || []).map(i => i.trim().toLowerCase()));

  const scored = careers.map(career => {
    const req = (career.requiredSkills || []).map(r => r.trim().toLowerCase());
    const skillMatches = req.filter(r => userSkills.has(r)).length;
    const interestBoost = Array.from(userInterests).some(i =>
      career.careerName.toLowerCase().includes(i) || (career.description || '').toLowerCase().includes(i)
    ) ? 1 : 0;
    const score = skillMatches + 0.5 * interestBoost;
    const missing = req.filter(r => !userSkills.has(r));
    return { career, score, skillMatches, missing };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, 3).map(s => ({
    careerName: s.career.careerName,
    description: s.career.description,
    requiredSkills: s.career.requiredSkills,
    missingSkills: s.missing,
    resources: s.career.resources || [],
    score: s.score
  }));
}