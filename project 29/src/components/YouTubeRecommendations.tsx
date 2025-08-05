import React, { useState } from 'react';

const YOUTUBE_API_KEY = 'AIzaSyAveEuHmMR-r-17ctnxX2v3YBUNqo5Lj0c';

interface Video {
  id: { videoId: string };
  snippet: {
    title: string;
    thumbnails: { medium: { url: string } };
  };
}

const YouTubeSearch: React.FC = () => {
  const [query, setQuery] = useState('');
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchVideos = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setError('');
    setVideos([]);

    try {
      const res = await fetch(
        `https://www.googleapis.com/youtube/v4/search?part=snippet&type=video&maxResults=5&q=${encodeURIComponent(
          query
        )}&key=${YOUTUBE_API_KEY}`
      );

      if (!res.ok) {
        throw new Error(`Erreur API YouTube: ${res.status}`);
      }

      const data = await res.json();

      if (!data.items) {
        throw new Error('Aucune vidéo trouvée.');
      }

      setVideos(data.items);
    } catch (err: any) {
      setError(err.message || 'Erreur lors de la récupération des vidéos.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: 'auto', padding: 20 }}>
      <h2>Recherche de vidéos YouTube</h2>
      <input
        type="text"
        placeholder="Entrez un mot clé"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ width: '100%', padding: 8, fontSize: 16 }}
      />
      <button
        onClick={fetchVideos}
        disabled={loading || !query.trim()}
        style={{ marginTop: 10, padding: '8px 16px', fontSize: 16 }}
      >
        {loading ? 'Recherche...' : 'Rechercher'}
      </button>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {videos.map((video) => (
          <li key={video.id.videoId} style={{ marginTop: 20 }}>
            <a
              href={`https://www.youtube.com/watch?v=${video.id.videoId}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: 'none', color: 'black' }}
            >
              <img
                src={video.snippet.thumbnails.medium.url}
                alt={video.snippet.title}
                style={{ width: '100%', maxWidth: 320 }}
              />
              <p>{video.snippet.title}</p>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default YouTubeSearch;
