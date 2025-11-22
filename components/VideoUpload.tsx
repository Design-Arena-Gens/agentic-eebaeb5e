'use client';

import { useState } from 'react';
import { Upload, Film, Hash, AlignLeft, Clock } from 'lucide-react';

interface VideoUploadProps {
  onVideoProcessed: (data: any) => void;
}

export function VideoUpload({ onVideoProcessed }: VideoUploadProps) {
  const [videoFile, setVideoFile] = useState<string>('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [hashtags, setHashtags] = useState('');
  const [duration, setDuration] = useState('');
  const [category, setCategory] = useState('lifestyle');

  const handleProcess = () => {
    const data = {
      videoFile,
      title,
      description,
      hashtags: hashtags.split(',').map(h => h.trim()),
      duration,
      category,
      processedAt: new Date().toISOString(),
    };
    onVideoProcessed(data);
    alert('Vidéo traitée avec succès! Consultez le calendrier pour voir la planification.');
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <Film className="w-16 h-16 mx-auto text-purple-600 mb-4" />
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Upload & Configuration Vidéo</h2>
        <p className="text-gray-600">Préparez votre contenu pour une diffusion multi-plateformes optimisée</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
              <Upload className="w-4 h-4 mr-2" />
              Fichier Vidéo
            </label>
            <input
              type="text"
              placeholder="chemin/vers/video.mp4"
              value={videoFile}
              onChange={(e) => setVideoFile(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
              <AlignLeft className="w-4 h-4 mr-2" />
              Titre de la vidéo
            </label>
            <input
              type="text"
              placeholder="Titre accrocheur pour votre vidéo"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
              <Hash className="w-4 h-4 mr-2" />
              Hashtags (séparés par virgule)
            </label>
            <input
              type="text"
              placeholder="#lifestyle, #motivation, #viral"
              value={hashtags}
              onChange={(e) => setHashtags(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              placeholder="Description engageante qui incite à l'action..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
              <Clock className="w-4 h-4 mr-2" />
              Durée (secondes)
            </label>
            <input
              type="number"
              placeholder="60"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
              Catégorie
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              <option value="lifestyle">Lifestyle</option>
              <option value="education">Éducation</option>
              <option value="entertainment">Divertissement</option>
              <option value="business">Business</option>
              <option value="tech">Technologie</option>
            </select>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-purple-100 to-pink-100 p-6 rounded-lg">
        <h3 className="font-bold text-gray-800 mb-3">💡 Recommandations d'optimisation</h3>
        <ul className="space-y-2 text-sm text-gray-700">
          <li>✓ <strong>TikTok:</strong> Format vertical 9:16, durée 15-60s, hooks dans les 3 premières secondes</li>
          <li>✓ <strong>Instagram Reels:</strong> Format vertical, durée 15-90s, musique tendance, sous-titres</li>
          <li>✓ <strong>YouTube Shorts:</strong> Format vertical, durée max 60s, CTA en fin de vidéo</li>
          <li>✓ <strong>Hashtags:</strong> Mix de hashtags populaires (1M+) et niches (10K-100K)</li>
        </ul>
      </div>

      <button
        onClick={handleProcess}
        disabled={!videoFile || !title}
        className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-4 px-6 rounded-lg hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105"
      >
        Traiter la vidéo et générer le calendrier
      </button>
    </div>
  );
}
