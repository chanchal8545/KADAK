import { useEffect } from 'react';

export default function PageMeta({ title, description }) {
  useEffect(() => {
    document.title = title
      ? `${title} | Kashti (कश्ती) by TIVYAAN`
      : 'Kashti (कश्ती) by TIVYAAN — मेहमानो की पसन्द';
    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (meta) meta.setAttribute('content', description);
    }
  }, [title, description]);
  return null;
}
