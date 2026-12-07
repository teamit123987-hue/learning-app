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

export const FALLBACK_GRADES_OVERVIEW = [
  { grade: -1, code: 'KG1', shortLabel: 'KG1', label: 'KG 1', band: 'Little Explorers', cefr: 'Pre-A1 Starters', emoji: '🌱', color: '#b8862b' },
  { grade: 0, code: 'KG2', shortLabel: 'KG2', label: 'KG 2', band: 'Little Explorers', cefr: 'Pre-A1 Foundation', emoji: '☀️', color: '#b8862b' },
  { grade: 1, code: 'G1', shortLabel: 'G1', label: 'Grade 1', band: 'Little Explorers', cefr: 'Pre-A1 Movers', emoji: '🐪', color: '#b8862b' },
  { grade: 2, code: 'G2', shortLabel: 'G2', label: 'Grade 2', band: 'Little Explorers', cefr: 'Pre-A1 Flyers', emoji: '🌴', color: '#b8862b' },
  { grade: 3, code: 'G3', shortLabel: 'G3', label: 'Grade 3', band: 'Junior Adventurers', cefr: 'A1 Waystage', emoji: '🏮', color: '#1a5e56' },
  { grade: 4, code: 'G4', shortLabel: 'G4', label: 'Grade 4', band: 'Junior Adventurers', cefr: 'A1 Elementary', emoji: '⛵', color: '#1a5e56' },
  { grade: 5, code: 'G5', shortLabel: 'G5', label: 'Grade 5', band: 'Junior Adventurers', cefr: 'A2 Flyers', emoji: '🏰', color: '#1a5e56' },
  { grade: 6, code: 'G6', shortLabel: 'G6', label: 'Grade 6', band: 'Junior Adventurers', cefr: 'A2+ Bridge', emoji: '🧭', color: '#1a5e56' },
  { grade: 7, code: 'G7', shortLabel: 'G7', label: 'Grade 7', band: 'Young Scholars', cefr: 'A2+ Pre-Int', emoji: '📖', color: '#132645' },
  { grade: 8, code: 'G8', shortLabel: 'G8', label: 'Grade 8', band: 'Young Scholars', cefr: 'B1 Lower', emoji: '⚖️', color: '#132645' },
  { grade: 9, code: 'G9', shortLabel: 'G9', label: 'Grade 9', band: 'Young Scholars', cefr: 'B1 Intermediate', emoji: '🎓', color: '#132645' }
];

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options
  });
  if (!res.ok) {
    const text = await res.text();
    let msg = text || `API error ${res.status}`;
    try {
      const parsed = JSON.parse(text);
      if (parsed?.error) msg = parsed.error;
    } catch {}
    throw new Error(msg);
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
