'use client';

import { useState } from 'react';
import { VideoUpload } from '@/components/VideoUpload';
import { ContentCalendar } from '@/components/ContentCalendar';
import { AutomationScript } from '@/components/AutomationScript';
import { StrategyDashboard } from '@/components/StrategyDashboard';
import { Video, Calendar, Code, BarChart3 } from 'lucide-react';

type TabType = 'upload' | 'calendar' | 'automation' | 'dashboard';

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabType>('upload');
  const [videoData, setVideoData] = useState<any>(null);

  const tabs = [
    { id: 'upload' as TabType, label: 'Upload Vidéo', icon: Video },
    { id: 'calendar' as TabType, label: 'Calendrier 30 Jours', icon: Calendar },
    { id: 'automation' as TabType, label: 'Script Automation', icon: Code },
    { id: 'dashboard' as TabType, label: 'Tableau de Bord', icon: BarChart3 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent mb-4">
            Automatisation Réseaux Sociaux
          </h1>
          <p className="text-xl text-gray-600">
            Stratégie complète de publication vidéo sur TikTok, YouTube, Instagram
          </p>
        </header>

        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="border-b border-gray-200">
            <nav className="flex -mb-px">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-1 py-4 px-6 text-center border-b-2 font-medium transition-all ${
                      activeTab === tab.id
                        ? 'border-purple-600 text-purple-600 bg-purple-50'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <Icon className="inline-block w-5 h-5 mr-2" />
                    {tab.label}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="p-8">
            {activeTab === 'upload' && <VideoUpload onVideoProcessed={setVideoData} />}
            {activeTab === 'calendar' && <ContentCalendar videoData={videoData} />}
            {activeTab === 'automation' && <AutomationScript videoData={videoData} />}
            {activeTab === 'dashboard' && <StrategyDashboard />}
          </div>
        </div>

        <footer className="mt-12 text-center text-gray-500 text-sm">
          <p>© 2024 Automatisation Réseaux Sociaux - Optimisé pour l'engagement maximal</p>
        </footer>
      </div>
    </div>
  );
}
