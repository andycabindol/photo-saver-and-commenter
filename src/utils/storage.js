const STORAGE_KEY = 'grad-party-comments';

function createId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
}

function readAll() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function writeAll(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}

export function getComments(photoId) {
  const all = readAll();
  return all[photoId] ?? [];
}

export function addComment(photoId, { name, text }) {
  const all = readAll();
  const comments = all[photoId] ?? [];
  const comment = {
    id: createId(),
    name: name.trim() || 'Guest',
    text: text.trim(),
    createdAt: new Date().toISOString(),
  };
  all[photoId] = [...comments, comment];
  if (!writeAll(all)) {
    throw new Error('Could not save comment');
  }
  return comment;
}
