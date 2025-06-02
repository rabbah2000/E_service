import React, { useState, useEffect } from 'react';
import { Youtube, ExternalLink } from 'lucide-react';
import { YOUTUBE_API_KEY } from '../config';
import { extractSearchKeywords } from '../lib/gemini';

interface Video {
  id: string;
  title: string;
  thumbnail: string;
  channelTitle: string;
  publishedAt: string;
}

interface YouTubeRecommendationsProps {
  analysis: string;
  type: string;
}

const YouTubeRecommendations: React.FC<YouTubeRecommendationsProps> = ({ analysis, type }) => {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchVideos = async () => {
      if (!analysis) {
        console.log('Pas d\'analyse disponible');
        return;
      }

      setLoading(true);
      setError(null);

      try {
        // Extraire les mots-clés générés par l'IA
        const aiKeywords = extractSearchKeywords(analysis);
        console.log('Mots-clés IA:', aiKeywords);

        // Si pas de mots-clés IA, utiliser les mots-clés par défaut
        const keywords = aiKeywords.length > 0 ? aiKeywords : getDefaultKeywords(type);
        console.log('Mots-clés utilisés:', keywords);
        
        const searchQuery = encodeURIComponent(keywords.join(' '));
        console.log('Requête de recherche:', searchQuery);

        const apiUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${searchQuery}&type=video&maxResults=3&key=${YOUTUBE_API_KEY}`;
        console.log('URL de l\'API:', apiUrl);

        const response = await fetch(apiUrl);

        if (!response.ok) {
          const errorData = await response.json();
          console.error('Erreur API YouTube:', errorData);
          throw new Error(`Erreur API YouTube: ${errorData.error?.message || 'Erreur inconnue'}`);
        }

        const data = await response.json();
        console.log('Réponse API YouTube:', data);

        if (!data.items || data.items.length === 0) {
          console.log('Aucune vidéo trouvée');
          setVideos([]);
          return;
        }

        const formattedVideos = data.items.map((item: any) => ({
          id: item.id.videoId,
          title: item.snippet.title,
          thumbnail: item.snippet.thumbnails.high.url,
          channelTitle: item.snippet.channelTitle,
          publishedAt: new Date(item.snippet.publishedAt).toLocaleDateString()
        }));

        console.log('Vidéos formatées:', formattedVideos);
        setVideos(formattedVideos);
      } catch (err) {
        console.error('Erreur complète:', err);
        setError(err instanceof Error ? err.message : 'Une erreur est survenue');
      } finally {
        setLoading(false);
      }
    };

    fetchVideos();
  }, [analysis, type]);

  const getDefaultKeywords = (type: string): string[] => {
    const typeKeywords = {
      interior: ['interior design', 'home decoration', 'room makeover'],
      garden: ['garden design', 'landscaping', 'garden maintenance'],
      building: ['building renovation', 'construction', 'architecture']
    };

    return typeKeywords[type as keyof typeof typeKeywords] || ['home improvement'];
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-4">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        <span className="ml-2">Recherche de tutoriels...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 text-red-600 p-4 rounded-lg">
        <p className="font-semibold">Erreur lors de la recherche des vidéos :</p>
        <p>{error}</p>
      </div>
    );
  }

  if (videos.length === 0) {
    return (
      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <p className="text-gray-600">Aucun tutoriel trouvé pour cette analyse.</p>
      </div>
    );
  }

  return (
    <div className="mt-6">
      <h3 className="text-xl font-semibold mb-4 flex items-center">
        <Youtube className="w-6 h-6 mr-2 text-red-600" />
        Tutoriels recommandés
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {videos.map((video) => (
          <div key={video.id} className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="relative pb-[56.25%]">
              <img
                src={video.thumbnail}
                alt={video.title}
                className="absolute top-0 left-0 w-full h-full object-cover"
              />
            </div>
            <div className="p-4">
              <h4 className="font-medium text-sm mb-2 line-clamp-2">{video.title}</h4>
              <p className="text-gray-600 text-xs mb-2">{video.channelTitle}</p>
              <p className="text-gray-500 text-xs mb-3">{video.publishedAt}</p>
              <div className="flex space-x-2">
                <a
                  href={`https://www.youtube.com/watch?v=${video.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center text-sm text-red-600 hover:text-red-700"
                >
                  <ExternalLink className="w-4 h-4 mr-1" />
                  Voir sur YouTube
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default YouTubeRecommendations; 