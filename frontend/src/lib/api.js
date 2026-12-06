const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api';

export function coerceGrade(val, fallback = 4) {
  if (val === undefined || val === null || val === '') return fallback;
  const s = String(val).trim().toUpperCase();
  if (s === 'KG1' || s === 'KG 1' || s === 'EY2') return -1;
  if (s === 'KG2' || s === 'KG 2' || s === 'EY3') return 0;
  const n = Number(val);
  if (Number.isNaN(n)) return fallback;
  return Math.max(-1, Math.min(9, Math.round(n)));
}

export function gradeLabel(grade) {
  const g = coerceGrade(grade, 4);
  if (g === -1) return 'KG 1';
  if (g === 0) return 'KG 2';
  return `Grade ${g}`;
}

export function gradeShort(grade) {
  const g = coerceGrade(grade, 4);
  if (g === -1) return 'KG1';
  if (g === 0) return 'KG2';
  return `G${g}`;
}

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

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Failed to read selected file.'));
    reader.readAsDataURL(file);
  });
}

export const api = {
  health: () => request('/health'),
  getOverview: () => request('/curriculum'),
  getGradeCurriculum: (grade) => request(`/curriculum/${coerceGrade(grade, 4)}`),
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
    request(`/notes/${coerceGrade(grade, 4)}`, {
      method: 'PUT',
      body: JSON.stringify({ content })
    }),
  resetProgress: () =>
    request('/student/reset', {
      method: 'POST'
    }),

  // Admin Live Supabase Upload API
  getAdminUploads: (grade = 'all') =>
    request(`/admin/uploads?grade=${encodeURIComponent(grade === 'all' ? 'all' : coerceGrade(grade, 4))}`),

  uploadFileToStorage: async (file, folder = 'learning-materials') => {
    try {
      const signed = await request('/admin/upload-url', {
        method: 'POST',
        body: JSON.stringify({ fileName: file.name, folder })
      });
      const putRes = await fetch(signed.signedUrl, {
        method: 'PUT',
        headers: {
          'Content-Type': file.type || 'application/octet-stream',
          'x-upsert': 'true'
        },
        body: file
      });
      if (putRes.ok) {
        return {
          publicUrl: signed.publicUrl,
          storagePath: signed.path,
          fileSizeBytes: file.size,
          mimeType: file.type
        };
      }
    } catch {
      // Fallback via Express base64 upload endpoint if direct PUT isn't reachable
    }

    const base64Data = await fileToBase64(file);
    const up = await request('/admin/upload-file', {
      method: 'POST',
      body: JSON.stringify({
        fileName: file.name,
        mimeType: file.type,
        base64Data,
        folder
      })
    });
    return {
      ...up,
      mimeType: file.type
    };
  },

  createResource: (payload) =>
    request('/admin/resources', {
      method: 'POST',
      body: JSON.stringify(payload)
    }),
  createCustomQuestion: (payload) =>
    request('/admin/questions', {
      method: 'POST',
      body: JSON.stringify(payload)
    }),
  createCustomEnglishItem: (payload) =>
    request('/admin/english', {
      method: 'POST',
      body: JSON.stringify(payload)
    }),
  createCustomStudioItem: (payload) =>
    request('/admin/studio', {
      method: 'POST',
      body: JSON.stringify(payload)
    }),
  createCustomSkill: (payload) =>
    request('/admin/skills', {
      method: 'POST',
      body: JSON.stringify(payload)
    }),
  deleteAdminUpload: (kind, id) =>
    request(`/admin/uploads/${kind}/${id}`, {
      method: 'DELETE'
    })
};
