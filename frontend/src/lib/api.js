const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `API error ${res.status}`);
  }
  return res.json();
}

export const api = {
  health: () => request('/health'),
  getOverview: () => request('/curriculum'),
  getGradeCurriculum: (grade) => request(`/curriculum/${grade}`),
  getSkillQuestions: (skillId, count = 12) => request(`/skills/${skillId}/questions?count=${count}`),
  getNextQuestion: (skillId, index) => request(`/skills/${skillId}/question/${index}`),
  search: (q) => request(`/search?q=${encodeURIComponent(q)}`),
  getStudent: () => request('/student'),
  updatePreferences: (prefs) =>
    request('/student/preferences', {
      method: 'PATCH',
      body: JSON.stringify(prefs)
    }),
  submitPractice: (payload) =>
    request('/practice/submit', {
      method: 'POST',
      body: JSON.stringify(payload)
    }),
  completeVideo: (skillId, bonusStars = 2) =>
    request(`/videos/${skillId}/complete`, {
      method: 'POST',
      body: JSON.stringify({ bonusStars })
    }),
  submitQuiz: (payload) =>
    request('/quizzes/submit', {
      method: 'POST',
      body: JSON.stringify(payload)
    }),
  submitGame: (payload) =>
    request('/games/submit', {
      method: 'POST',
      body: JSON.stringify(payload)
    }),
  awardStar: (payload) =>
    request('/activity/star', {
      method: 'POST',
      body: JSON.stringify(payload)
    }),
  saveNote: (grade, content) =>
    request(`/notes/${grade}`, {
      method: 'PUT',
      body: JSON.stringify({ content })
    }),
  resetProgress: () =>
    request('/student/reset', {
      method: 'POST'
    })
};
