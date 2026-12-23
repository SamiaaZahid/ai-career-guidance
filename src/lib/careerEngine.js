/**
 * Weighted hybrid career matching engine:
 * Score = (Interest * 0.35) + (Skill * 0.25) + (Subject * 0.20) + (Preference * 0.10) + (Goal * 0.10)
 */

function computeOverlapScore(userList = [], targetList = [], baseline = 35) {
  if (!userList || userList.length === 0) return baseline;
  const userSet = new Set(userList.map((s) => s.toLowerCase().trim()));
  const matches = targetList.filter((item) => userSet.has(item.toLowerCase().trim()));
  if (matches.length === 0) return 20;
  // Normalize against min(userList.length, targetList.length) so picking fewer focused items isn't penalized
  const denom = Math.max(1, Math.min(userList.length, targetList.length));
  const ratio = Math.min(1, matches.length / denom);
  return Math.round(35 + ratio * 65);
}

export function calculateCareerMatch(career, profile = {}, assessment = {}) {
  const vec = career.profileVector || {};

  const userInterests =
    assessment.interests && assessment.interests.length > 0
      ? assessment.interests
      : profile.interests || [];

  const userSkills =
    assessment.skills && assessment.skills.length > 0
      ? assessment.skills
      : profile.skills || [];

  const userSubjects =
    assessment.subjects && assessment.subjects.length > 0
      ? assessment.subjects
      : profile.favoriteSubjects || [];

  const userWorkStyle = assessment.workStyle || profile.workStyle || "";
  const userWorkStyles = userWorkStyle ? [userWorkStyle] : [];

  const userGoals =
    assessment.goals && assessment.goals.length > 0
      ? assessment.goals
      : profile.careerGoals
      ? [profile.careerGoals]
      : [];

  const interestScore = computeOverlapScore(userInterests, vec.interests || [], 45);
  const skillScore = computeOverlapScore(userSkills, vec.skills || [], 40);
  const subjectScore = computeOverlapScore(userSubjects, vec.subjects || [], 45);
  const preferenceScore =
    userWorkStyles.length === 0
      ? 55
      : (vec.workStyles || []).some(
          (w) => w.toLowerCase() === userWorkStyles[0].toLowerCase()
        )
      ? 96
      : 42;
  const goalScore = computeOverlapScore(userGoals, vec.goals || [], 50);

  const weightedTotal = Math.round(
    interestScore * 0.35 +
      skillScore * 0.25 +
      subjectScore * 0.2 +
      preferenceScore * 0.1 +
      goalScore * 0.1
  );

  // Build plain-language explanation
  const matchedInterests = (vec.interests || []).filter((i) =>
    userInterests.includes(i)
  );
  const matchedSkills = (vec.skills || []).filter((s) => userSkills.includes(s));
  const matchedSubjects = (vec.subjects || []).filter((sub) =>
    userSubjects.includes(sub)
  );

  const reasons = [];
  if (matchedInterests.length > 0) {
    reasons.push(`your interest in ${matchedInterests.slice(0, 2).join(" and ")}`);
  }
  if (matchedSubjects.length > 0) {
    reasons.push(`your background in ${matchedSubjects.slice(0, 2).join(" & ")}`);
  }
  if (matchedSkills.length > 0) {
    reasons.push(`existing strengths in ${matchedSkills.slice(0, 2).join(" and ")}`);
  }

  let explanation = "";
  if (reasons.length > 0) {
    explanation = `Strong alignment driven by ${reasons.join(", ")}.`;
  } else {
    explanation = `${career.title} offers a structured pathway in ${career.category} that complements your broader learning goals.`;
  }

  return {
    career,
    totalScore: Math.min(99, Math.max(25, weightedTotal)),
    breakdown: {
      interest: interestScore,
      skill: skillScore,
      subject: subjectScore,
      preference: preferenceScore,
      goal: goalScore,
    },
    explanation,
  };
}

export function rankCareers(careers, profile, assessment) {
  return careers
    .map((career) => calculateCareerMatch(career, profile, assessment))
    .sort((a, b) => b.totalScore - a.totalScore);
}

export function computeUserSkillLevels(career, profile = {}, assessment = {}) {
  const userSkills = new Set([
    ...(profile.skills || []),
    ...(assessment.skills || []),
  ]);

  return (career.requiredSkills || []).map((req) => {
    const hasSkill = userSkills.has(req.name);
    // If the user selected the skill, estimate current proficiency at ~70-85%; otherwise ~25-35%
    const userLevel = hasSkill ? Math.min(90, Math.max(65, req.level - 10)) : 28;
    return {
      skill: req.name,
      required: req.level,
      current: userLevel,
      gap: Math.max(0, req.level - userLevel),
    };
  });
}
