// Helpers for detecting and displaying uploaded media types consistently across Admin & Student modules

export function inferMediaTypeFromMeta(fileUrl = '', mimeType = '', fallback = 'pdf') {
  const mime = String(mimeType || '').toLowerCase();
  const url = String(fileUrl || '').trim();
  const pathPart = url.split(/[?#]/)[0].toLowerCase();

  if (mime.startsWith('video/') || /\.(mp4|webm|mov|m4v|ogv|3gp)$/.test(pathPart)) {
    return 'video';
  }
  if (/youtube\.com\/watch|youtu\.be\/|youtube\.com\/shorts\//i.test(url)) {
    return 'youtube';
  }
  if (mime.startsWith('audio/') || /\.(mp3|wav|m4a|aac|oga|ogg)$/.test(pathPart)) {
    return 'audio';
  }
  if (mime.startsWith('image/') || /\.(png|jpe?g|webp|gif|svg|avif)$/.test(pathPart)) {
    return 'image';
  }
  if (mime === 'application/pdf' || /\.pdf$/.test(pathPart)) {
    return 'pdf';
  }
  return fallback || 'pdf';
}

export function resolveResourceMediaType(resource) {
  if (!resource) return 'pdf';
  return inferMediaTypeFromMeta(resource.file_url, resource.mime_type, resource.resource_type || 'pdf');
}

export function getYouTubeEmbedUrl(url = '') {
  try {
    const u = new URL(url);
    if (u.hostname.includes('youtu.be')) {
      const id = u.pathname.replace(/^\/+/, '').split('/')[0];
      return id ? `https://www.youtube-nocookie.com/embed/${id}?rel=0` : null;
    }
    if (u.hostname.includes('youtube.com')) {
      const v = u.searchParams.get('v');
      if (v) return `https://www.youtube-nocookie.com/embed/${v}?rel=0`;
      const parts = u.pathname.split('/').filter(Boolean);
      const shortsIdx = parts.indexOf('shorts');
      if (shortsIdx !== -1 && parts[shortsIdx + 1]) {
        return `https://www.youtube-nocookie.com/embed/${parts[shortsIdx + 1]}?rel=0`;
      }
    }
  } catch {
    // Ignore invalid URL
  }
  return null;
}
