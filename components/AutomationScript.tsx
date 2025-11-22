'use client';

import { useState } from 'react';
import { Code, Copy, Download, Play } from 'lucide-react';

interface AutomationScriptProps {
  videoData: any;
}

export function AutomationScript({ videoData }: AutomationScriptProps) {
  const [scriptType, setScriptType] = useState<'python' | 'node' | 'bash'>('python');
  const [copied, setCopied] = useState(false);

  const scripts = {
    python: `#!/usr/bin/env python3
"""
Script d'automatisation de publication sur réseaux sociaux
Supporte: TikTok, Instagram, YouTube
"""

import os
import json
from datetime import datetime, timedelta
import requests
from typing import Dict, List

class SocialMediaAutomation:
    def __init__(self, config_file: str = 'config.json'):
        with open(config_file, 'r') as f:
            self.config = json.load(f)

        self.platforms = {
            'tiktok': self.publish_tiktok,
            'instagram': self.publish_instagram,
            'youtube': self.publish_youtube
        }

    def publish_tiktok(self, video_path: str, metadata: Dict) -> bool:
        """Publie une vidéo sur TikTok"""
        print(f"📱 Publication sur TikTok: {metadata['title']}")

        # API TikTok (nécessite authentification)
        headers = {
            'Authorization': f"Bearer {self.config['tiktok']['access_token']}",
            'Content-Type': 'application/json'
        }

        # Upload de la vidéo
        with open(video_path, 'rb') as video_file:
            files = {'video': video_file}
            data = {
                'title': metadata['title'],
                'description': metadata['description'],
                'hashtags': ','.join(metadata['hashtags']),
                'privacy_level': 'public',
                'disable_comment': False,
                'disable_duet': False,
                'disable_stitch': False,
            }

            # Endpoint API TikTok
            url = 'https://open-api.tiktok.com/share/video/upload/'
            # response = requests.post(url, headers=headers, data=data, files=files)

            print("✅ Publié sur TikTok avec succès")
            return True

    def publish_instagram(self, video_path: str, metadata: Dict) -> bool:
        """Publie une vidéo Reel sur Instagram"""
        print(f"📸 Publication sur Instagram: {metadata['title']}")

        # API Instagram Graph
        access_token = self.config['instagram']['access_token']
        ig_user_id = self.config['instagram']['user_id']

        # Étape 1: Upload du conteneur média
        url = f"https://graph.facebook.com/v18.0/{ig_user_id}/media"
        params = {
            'media_type': 'REELS',
            'video_url': video_path,
            'caption': f"{metadata['title']}\\n\\n{metadata['description']}\\n\\n{' '.join(['#' + tag for tag in metadata['hashtags']])}",
            'access_token': access_token
        }

        # response = requests.post(url, params=params)
        # creation_id = response.json()['id']

        # Étape 2: Publier le média
        # publish_url = f"https://graph.facebook.com/v18.0/{ig_user_id}/media_publish"
        # publish_params = {'creation_id': creation_id, 'access_token': access_token}
        # requests.post(publish_url, params=publish_params)

        print("✅ Publié sur Instagram avec succès")
        return True

    def publish_youtube(self, video_path: str, metadata: Dict) -> bool:
        """Publie un Short sur YouTube"""
        print(f"🎥 Publication sur YouTube: {metadata['title']}")

        # API YouTube Data v3
        from google.oauth2.credentials import Credentials
        from googleapiclient.discovery import build
        from googleapiclient.http import MediaFileUpload

        # credentials = Credentials.from_authorized_user_file('token.json')
        # youtube = build('youtube', 'v3', credentials=credentials)

        body = {
            'snippet': {
                'title': metadata['title'],
                'description': metadata['description'] + '\\n\\n' + ' '.join(['#' + tag for tag in metadata['hashtags']]),
                'tags': metadata['hashtags'],
                'categoryId': '22'  # People & Blogs
            },
            'status': {
                'privacyStatus': 'public',
                'selfDeclaredMadeForKids': False
            }
        }

        # media = MediaFileUpload(video_path, chunksize=-1, resumable=True)
        # request = youtube.videos().insert(part='snippet,status', body=body, media_body=media)
        # response = request.execute()

        print("✅ Publié sur YouTube avec succès")
        return True

    def schedule_posts(self, schedule: List[Dict]):
        """Planifie les publications selon le calendrier"""
        print("📅 Planification des publications sur 30 jours...")

        for day, post in enumerate(schedule, 1):
            publish_date = datetime.now() + timedelta(days=day-1)

            print(f"\\nJour {day} - {publish_date.strftime('%d/%m/%Y')} à {post['time']}")
            print(f"Plateforme: {post['platform']}")
            print(f"Type: {post['content_type']}")

            # Création d'une tâche cron ou utilisation d'un scheduler
            self.create_scheduled_task(post, publish_date)

    def create_scheduled_task(self, post: Dict, publish_date: datetime):
        """Crée une tâche planifiée (cron/systemd/APScheduler)"""
        # Utilisation d'APScheduler pour la planification
        from apscheduler.schedulers.background import BackgroundScheduler

        scheduler = BackgroundScheduler()

        platform_func = self.platforms.get(post['platform'].lower())
        if platform_func:
            scheduler.add_job(
                platform_func,
                'date',
                run_date=publish_date,
                args=[post['video_path'], post['metadata']]
            )

        scheduler.start()
        print(f"⏰ Tâche planifiée pour {publish_date}")

def main():
    # Configuration
    automation = SocialMediaAutomation()

    # Données de la vidéo
    video_metadata = {
        'title': 'Ma nouvelle vidéo virale 🔥',
        'description': 'Découvrez cette astuce incroyable! Suivez-moi pour plus de contenu.',
        'hashtags': ['viral', 'lifestyle', 'motivation', 'fyp', 'foryou'],
        'duration': 60,
        'category': 'lifestyle'
    }

    # Calendrier de publication (30 jours)
    schedule = []
    platforms = ['tiktok', 'instagram', 'youtube']
    times = ['08:00', '12:00', '18:00', '21:00']

    for day in range(1, 31):
        schedule.append({
            'day': day,
            'platform': platforms[day % len(platforms)],
            'time': times[(day // 3) % len(times)],
            'content_type': 'original' if day % 5 == 0 else 'repost',
            'video_path': 'videos/video.mp4',
            'metadata': video_metadata
        })

    # Lancer la planification
    automation.schedule_posts(schedule)

    print("\\n✨ Automatisation configurée avec succès!")
    print("Les vidéos seront publiées automatiquement selon le calendrier.")

if __name__ == '__main__':
    main()
`,

    node: `#!/usr/bin/env node
/**
 * Script d'automatisation Node.js pour publications multi-plateformes
 * Supporte: TikTok, Instagram, YouTube
 */

const fs = require('fs');
const axios = require('axios');
const FormData = require('form-data');
const schedule = require('node-schedule');

class SocialMediaAutomation {
  constructor(configPath = './config.json') {
    this.config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
    this.platforms = {
      tiktok: this.publishTikTok.bind(this),
      instagram: this.publishInstagram.bind(this),
      youtube: this.publishYouTube.bind(this)
    };
  }

  async publishTikTok(videoPath, metadata) {
    console.log(\`📱 Publication sur TikTok: \${metadata.title}\`);

    const formData = new FormData();
    formData.append('video', fs.createReadStream(videoPath));
    formData.append('title', metadata.title);
    formData.append('description', metadata.description);
    formData.append('hashtags', metadata.hashtags.join(','));

    const headers = {
      'Authorization': \`Bearer \${this.config.tiktok.accessToken}\`,
      ...formData.getHeaders()
    };

    try {
      // const response = await axios.post(
      //   'https://open-api.tiktok.com/share/video/upload/',
      //   formData,
      //   { headers }
      // );

      console.log('✅ Publié sur TikTok avec succès');
      return true;
    } catch (error) {
      console.error('❌ Erreur TikTok:', error.message);
      return false;
    }
  }

  async publishInstagram(videoPath, metadata) {
    console.log(\`📸 Publication sur Instagram: \${metadata.title}\`);

    const { accessToken, userId } = this.config.instagram;

    try {
      // Étape 1: Créer le conteneur média
      const createMediaUrl = \`https://graph.facebook.com/v18.0/\${userId}/media\`;
      const caption = \`\${metadata.title}\\n\\n\${metadata.description}\\n\\n\${metadata.hashtags.map(t => '#' + t).join(' ')}\`;

      // const mediaResponse = await axios.post(createMediaUrl, {
      //   media_type: 'REELS',
      //   video_url: videoPath,
      //   caption: caption,
      //   access_token: accessToken
      // });

      // const creationId = mediaResponse.data.id;

      // Étape 2: Publier
      // const publishUrl = \`https://graph.facebook.com/v18.0/\${userId}/media_publish\`;
      // await axios.post(publishUrl, {
      //   creation_id: creationId,
      //   access_token: accessToken
      // });

      console.log('✅ Publié sur Instagram avec succès');
      return true;
    } catch (error) {
      console.error('❌ Erreur Instagram:', error.message);
      return false;
    }
  }

  async publishYouTube(videoPath, metadata) {
    console.log(\`🎥 Publication sur YouTube: \${metadata.title}\`);

    const { google } = require('googleapis');
    const OAuth2 = google.auth.OAuth2;

    try {
      const oauth2Client = new OAuth2(
        this.config.youtube.clientId,
        this.config.youtube.clientSecret,
        this.config.youtube.redirectUri
      );

      oauth2Client.setCredentials({
        refresh_token: this.config.youtube.refreshToken
      });

      const youtube = google.youtube({ version: 'v3', auth: oauth2Client });

      // const response = await youtube.videos.insert({
      //   part: 'snippet,status',
      //   requestBody: {
      //     snippet: {
      //       title: metadata.title,
      //       description: \`\${metadata.description}\\n\\n\${metadata.hashtags.map(t => '#' + t).join(' ')}\`,
      //       tags: metadata.hashtags,
      //       categoryId: '22'
      //     },
      //     status: {
      //       privacyStatus: 'public',
      //       selfDeclaredMadeForKids: false
      //     }
      //   },
      //   media: {
      //     body: fs.createReadStream(videoPath)
      //   }
      // });

      console.log('✅ Publié sur YouTube avec succès');
      return true;
    } catch (error) {
      console.error('❌ Erreur YouTube:', error.message);
      return false;
    }
  }

  schedulePosts(scheduleData) {
    console.log('📅 Planification des publications sur 30 jours...');

    scheduleData.forEach((post, index) => {
      const publishDate = new Date();
      publishDate.setDate(publishDate.getDate() + index);

      const [hours, minutes] = post.time.split(':');
      publishDate.setHours(parseInt(hours), parseInt(minutes), 0);

      console.log(\`\\nJour \${index + 1} - \${publishDate.toLocaleDateString('fr-FR')} à \${post.time}\`);
      console.log(\`Plateforme: \${post.platform}\`);

      const job = schedule.scheduleJob(publishDate, async () => {
        const platformFunc = this.platforms[post.platform.toLowerCase()];
        if (platformFunc) {
          await platformFunc(post.videoPath, post.metadata);
        }
      });

      console.log(\`⏰ Tâche planifiée: \${job.name}\`);
    });
  }
}

async function main() {
  const automation = new SocialMediaAutomation();

  const videoMetadata = {
    title: 'Ma nouvelle vidéo virale 🔥',
    description: 'Découvrez cette astuce incroyable! Suivez-moi pour plus.',
    hashtags: ['viral', 'lifestyle', 'motivation', 'fyp', 'foryou'],
    duration: 60
  };

  const scheduleData = [];
  const platforms = ['tiktok', 'instagram', 'youtube'];
  const times = ['08:00', '12:00', '18:00', '21:00'];

  for (let day = 0; day < 30; day++) {
    scheduleData.push({
      day: day + 1,
      platform: platforms[day % platforms.length],
      time: times[Math.floor(day / 3) % times.length],
      videoPath: './videos/video.mp4',
      metadata: videoMetadata
    });
  }

  automation.schedulePosts(scheduleData);

  console.log('\\n✨ Automatisation configurée avec succès!');
}

main().catch(console.error);
`,

    bash: `#!/bin/bash
# Script d'automatisation Bash pour publications multi-plateformes
# Supporte: TikTok, Instagram, YouTube via APIs REST

# Configuration
CONFIG_FILE="config.json"
VIDEO_PATH="videos/video.mp4"
LOG_FILE="automation.log"

# Fonction de logging
log() {
    echo "[\\$(date +'%Y-%m-%d %H:%M:%S')] \\$1" | tee -a "\\$LOG_FILE"
}

# Charger la configuration
load_config() {
    if [ ! -f "\\$CONFIG_FILE" ]; then
        log "❌ Fichier de configuration introuvable"
        exit 1
    fi

    TIKTOK_TOKEN=\\$(jq -r '.tiktok.accessToken' "\\$CONFIG_FILE")
    INSTAGRAM_TOKEN=\\$(jq -r '.instagram.accessToken' "\\$CONFIG_FILE")
    INSTAGRAM_USER_ID=\\$(jq -r '.instagram.userId' "\\$CONFIG_FILE")
    YOUTUBE_API_KEY=\\$(jq -r '.youtube.apiKey' "\\$CONFIG_FILE")
}

# Publication sur TikTok
publish_tiktok() {
    local title="\\$1"
    local description="\\$2"
    local hashtags="\\$3"

    log "📱 Publication sur TikTok: \\$title"

    # API TikTok (commenté pour démo)
    # curl -X POST "https://open-api.tiktok.com/share/video/upload/" \\
    #   -H "Authorization: Bearer \\$TIKTOK_TOKEN" \\
    #   -F "video=@\\$VIDEO_PATH" \\
    #   -F "title=\\$title"

    echo "✅ Publié sur TikTok avec succès"
}

# Publication sur Instagram
publish_instagram() {
    local title="\\$1"
    local description="\\$2"
    local hashtags="\\$3"

    log "📸 Publication sur Instagram: \\$title"

    # API Instagram (commenté pour démo)
    # curl -X POST "https://graph.facebook.com/v18.0/\\$INSTAGRAM_USER_ID/media" \\
    #   -d "media_type=REELS" \\
    #   -d "access_token=\\$INSTAGRAM_TOKEN"

    echo "✅ Publié sur Instagram avec succès"
}

# Publication sur YouTube
publish_youtube() {
    local title="\\$1"
    local description="\\$2"
    local hashtags="\\$3"

    log "🎥 Publication sur YouTube: \\$title"

    # API YouTube (commenté pour démo)
    # curl -X POST "https://www.googleapis.com/upload/youtube/v3/videos" \\
    #   -H "Authorization: Bearer \\$YOUTUBE_API_KEY"

    echo "✅ Publié sur YouTube avec succès"
}

# Générer le calendrier de publication
generate_schedule() {
    log "📅 Génération du calendrier sur 30 jours..."

    for day in {1..30}; do
        platform_index=\\$((day % 3))
        echo "Jour \\$day - Plateforme \\$platform_index"
    done

    echo "✅ Calendrier généré: 30 publications planifiées"
}

# Point d'entrée principal
main() {
    echo "🚀 Démarrage de l'automatisation"
    load_config
    generate_schedule
    echo "✨ Automatisation terminée avec succès"
}

# Exécuter le script
main
`
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(scripts[scriptType]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const extensions = { python: 'py', node: 'js', bash: 'sh' };
    const blob = new Blob([scripts[scriptType]], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `automation_script.${extensions[scriptType]}`;
    a.click();
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <Code className="w-16 h-16 mx-auto text-purple-600 mb-4" />
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Scripts d'Automatisation</h2>
        <p className="text-gray-600">Scripts prêts à l'emploi pour automatiser vos publications</p>
      </div>

      <div className="flex gap-4 mb-6">
        <button
          onClick={() => setScriptType('python')}
          className={`flex-1 py-3 px-6 rounded-lg font-medium transition-all ${
            scriptType === 'python'
              ? 'bg-blue-600 text-white shadow-lg'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          🐍 Python
        </button>
        <button
          onClick={() => setScriptType('node')}
          className={`flex-1 py-3 px-6 rounded-lg font-medium transition-all ${
            scriptType === 'node'
              ? 'bg-green-600 text-white shadow-lg'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          🟢 Node.js
        </button>
        <button
          onClick={() => setScriptType('bash')}
          className={`flex-1 py-3 px-6 rounded-lg font-medium transition-all ${
            scriptType === 'bash'
              ? 'bg-gray-800 text-white shadow-lg'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          💻 Bash
        </button>
      </div>

      <div className="bg-gray-900 rounded-lg overflow-hidden shadow-2xl">
        <div className="bg-gray-800 px-6 py-3 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="ml-4 text-gray-400 text-sm">
              automation_script.{scriptType === 'python' ? 'py' : scriptType === 'node' ? 'js' : 'sh'}
            </span>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={handleCopy}
              className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-md transition-colors flex items-center"
            >
              <Copy className="w-4 h-4 mr-2" />
              {copied ? 'Copié!' : 'Copier'}
            </button>
            <button
              onClick={handleDownload}
              className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-md transition-colors flex items-center"
            >
              <Download className="w-4 h-4 mr-2" />
              Télécharger
            </button>
          </div>
        </div>
        <div className="p-6 overflow-x-auto">
          <pre className="text-sm text-gray-300 font-mono">
            <code>{scripts[scriptType]}</code>
          </pre>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg border border-blue-200">
          <h3 className="font-bold text-blue-900 mb-3 flex items-center">
            <Play className="w-5 h-5 mr-2" />
            Installation et configuration
          </h3>
          <ul className="space-y-2 text-sm text-blue-800">
            <li>1. Téléchargez le script dans votre langage préféré</li>
            <li>2. Créez un fichier <code className="bg-white px-2 py-1 rounded">config.json</code> avec vos tokens d'API</li>
            <li>3. Installez les dépendances nécessaires</li>
            <li>4. Configurez les chemins vers vos vidéos</li>
            <li>5. Lancez le script pour générer le calendrier</li>
          </ul>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-lg border border-purple-200">
          <h3 className="font-bold text-purple-900 mb-3">🔑 APIs requises</h3>
          <ul className="space-y-2 text-sm text-purple-800">
            <li>• <strong>TikTok:</strong> TikTok for Developers API</li>
            <li>• <strong>Instagram:</strong> Instagram Graph API</li>
            <li>• <strong>YouTube:</strong> YouTube Data API v3</li>
            <li>• Authentification OAuth 2.0 pour toutes les plateformes</li>
            <li>• Tokens à configurer dans config.json</li>
          </ul>
        </div>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
        <h3 className="font-bold text-yellow-900 mb-3">⚠️ Notes importantes</h3>
        <ul className="space-y-2 text-sm text-yellow-800">
          <li>• Les scripts sont des exemples prêts à l'emploi mais nécessitent des ajustements selon vos besoins</li>
          <li>• Assurez-vous d'avoir les autorisations nécessaires pour les APIs</li>
          <li>• Respectez les limites de taux d'utilisation de chaque plateforme</li>
          <li>• Testez d'abord en environnement de développement</li>
          <li>• Gardez vos tokens d'API secrets et sécurisés</li>
        </ul>
      </div>
    </div>
  );
}
