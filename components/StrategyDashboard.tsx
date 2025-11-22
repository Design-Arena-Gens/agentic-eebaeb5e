'use client';

import { BarChart3, TrendingUp, Users, Eye, Heart, Share2, MessageCircle } from 'lucide-react';

export function StrategyDashboard() {
  const metrics = [
    { label: 'Portée totale', value: '2.5M', icon: Eye, color: 'bg-blue-500', trend: '+45%' },
    { label: 'Engagement', value: '185K', icon: Heart, color: 'bg-pink-500', trend: '+32%' },
    { label: 'Nouveaux followers', value: '12.3K', icon: Users, color: 'bg-purple-500', trend: '+28%' },
    { label: 'Partages', value: '8.9K', icon: Share2, color: 'bg-green-500', trend: '+56%' },
  ];

  const platformStats = [
    { platform: 'TikTok', posts: 12, engagement: '68%', reach: '1.2M', color: 'bg-black' },
    { platform: 'Instagram', posts: 10, engagement: '54%', reach: '850K', color: 'bg-gradient-to-r from-purple-500 to-pink-500' },
    { platform: 'YouTube', posts: 8, engagement: '42%', reach: '450K', color: 'bg-red-600' },
  ];

  const contentPerformance = [
    { type: 'Publication originale', count: 10, avgEngagement: '72%', bestTime: '18:00-21:00' },
    { type: 'Re-post optimisé', count: 8, avgEngagement: '58%', bestTime: '12:00-14:00' },
    { type: 'Extraits courts', count: 6, avgEngagement: '65%', bestTime: '08:00-10:00' },
    { type: 'Behind the scenes', count: 4, avgEngagement: '48%', bestTime: '20:00-22:00' },
  ];

  const optimizationTips = [
    {
      category: '🎯 Ciblage',
      tips: [
        'Publiez aux heures de pointe: 8h-9h, 12h-13h, 18h-21h',
        'Adaptez le contenu à chaque plateforme (format, durée, style)',
        'Utilisez la géolocalisation pour toucher votre audience locale',
      ]
    },
    {
      category: '📝 Contenu',
      tips: [
        'Hook captivant dans les 3 premières secondes',
        'Sous-titres obligatoires (80% regardent sans son)',
        'CTA clair et incitatif à la fin de chaque vidéo',
        'Miniatures personnalisées et attrayantes',
      ]
    },
    {
      category: '🔍 Hashtags',
      tips: [
        'Mix stratégique: 3-5 hashtags populaires + 3-5 hashtags de niche',
        'Créez votre propre hashtag de marque',
        'Suivez les tendances du moment (#fyp, #trending)',
        'Évitez les hashtags bannis ou spammés',
      ]
    },
    {
      category: '📊 Analyse',
      tips: [
        'Analysez les performances hebdomadaires',
        'A/B testing systématique des titres et descriptions',
        'Identifiez vos vidéos les plus performantes et répliquez',
        'Ajustez la stratégie selon les analytics',
      ]
    },
  ];

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <BarChart3 className="w-16 h-16 mx-auto text-purple-600 mb-4" />
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Tableau de Bord Stratégique</h2>
        <p className="text-gray-600">Métriques et recommandations pour maximiser votre engagement</p>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <div key={index} className="bg-white rounded-lg shadow-lg p-6 border-l-4" style={{ borderColor: metric.color.replace('bg-', '') }}>
              <div className="flex justify-between items-start mb-2">
                <Icon className={`w-8 h-8 ${metric.color.replace('bg-', 'text-')}`} />
                <span className="text-green-600 text-sm font-medium flex items-center">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  {metric.trend}
                </span>
              </div>
              <div className="text-3xl font-bold text-gray-800 mb-1">{metric.value}</div>
              <div className="text-sm text-gray-500">{metric.label}</div>
            </div>
          );
        })}
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {platformStats.map((platform, index) => (
          <div key={index} className="bg-white rounded-lg shadow-lg p-6">
            <div className={`inline-block px-4 py-2 rounded-full text-white text-sm font-bold mb-4 ${platform.color}`}>
              {platform.platform}
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Publications</span>
                <span className="font-bold text-gray-800">{platform.posts}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Engagement</span>
                <span className="font-bold text-green-600">{platform.engagement}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Portée</span>
                <span className="font-bold text-blue-600">{platform.reach}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
          <MessageCircle className="w-6 h-6 mr-2 text-purple-600" />
          Performance par type de contenu
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-gray-600 font-medium">Type de contenu</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">Nombre</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">Engagement moyen</th>
                <th className="text-left py-3 px-4 text-gray-600 font-medium">Meilleur horaire</th>
              </tr>
            </thead>
            <tbody>
              {contentPerformance.map((item, index) => (
                <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium text-gray-800">{item.type}</td>
                  <td className="py-3 px-4 text-gray-600">{item.count}</td>
                  <td className="py-3 px-4">
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                      {item.avgEngagement}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-gray-600">{item.bestTime}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {optimizationTips.map((section, index) => (
          <div key={index} className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-6 border border-purple-200">
            <h3 className="text-lg font-bold text-purple-900 mb-4">{section.category}</h3>
            <ul className="space-y-2">
              {section.tips.map((tip, tipIndex) => (
                <li key={tipIndex} className="text-sm text-purple-800 flex items-start">
                  <span className="text-purple-600 mr-2">•</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg p-8 text-white">
        <h3 className="text-2xl font-bold mb-4">🚀 Stratégie de croissance optimale</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <div className="text-3xl font-bold mb-2">Semaine 1-2</div>
            <p className="text-purple-100">Phase d'établissement: publication quotidienne pour tester le marché et identifier les formats gagnants</p>
          </div>
          <div>
            <div className="text-3xl font-bold mb-2">Semaine 3-4</div>
            <p className="text-purple-100">Phase d'optimisation: doublement de la fréquence sur les contenus performants, ajustement des horaires</p>
          </div>
          <div>
            <div className="text-3xl font-bold mb-2">Après 30 jours</div>
            <p className="text-purple-100">Phase de scale: automatisation complète, collaborations, exploitation des tendances virales</p>
          </div>
        </div>
      </div>
    </div>
  );
}
