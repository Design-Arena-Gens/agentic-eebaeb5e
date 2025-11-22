'use client';

import { useState, useEffect } from 'react';
import { Calendar as CalendarIcon, Clock, TrendingUp, Users } from 'lucide-react';
import { format, addDays } from 'date-fns';
import { fr } from 'date-fns/locale';

interface ContentCalendarProps {
  videoData: any;
}

interface ScheduleItem {
  day: number;
  date: string;
  platform: string;
  time: string;
  contentType: string;
  objective: string;
  engagement: string;
  color: string;
}

export function ContentCalendar({ videoData }: ContentCalendarProps) {
  const [schedule, setSchedule] = useState<ScheduleItem[]>([]);

  useEffect(() => {
    generateSchedule();
  }, [videoData]);

  const generateSchedule = () => {
    const platforms = [
      { name: 'TikTok', color: 'bg-black', times: ['08:00', '12:00', '18:00', '21:00'] },
      { name: 'Instagram', color: 'bg-gradient-to-r from-purple-500 to-pink-500', times: ['09:00', '13:00', '19:00'] },
      { name: 'YouTube', color: 'bg-red-600', times: ['10:00', '14:00', '20:00'] },
    ];

    const contentTypes = [
      'Publication originale',
      'Re-post optimisé',
      'Extraits courts',
      'Version commentée',
      'Behind the scenes',
      'Teaser',
    ];

    const objectives = [
      'Maximiser la portée',
      'Engagement communautaire',
      'Génération de trafic',
      'Conversion followers',
      'Viralité',
      'Notoriété de marque',
    ];

    const newSchedule: ScheduleItem[] = [];
    const startDate = new Date();

    for (let day = 1; day <= 30; day++) {
      const date = addDays(startDate, day - 1);
      const platform = platforms[day % platforms.length];
      const timeSlot = platform.times[Math.floor(day / 3) % platform.times.length];

      newSchedule.push({
        day,
        date: format(date, 'dd MMM yyyy', { locale: fr }),
        platform: platform.name,
        time: timeSlot,
        contentType: contentTypes[day % contentTypes.length],
        objective: objectives[day % objectives.length],
        engagement: `${50 + (day * 2)}%`,
        color: platform.color,
      });
    }

    setSchedule(newSchedule);
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <CalendarIcon className="w-16 h-16 mx-auto text-purple-600 mb-4" />
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Calendrier Stratégique 30 Jours</h2>
        <p className="text-gray-600">Planification automatisée pour maximiser l'engagement sur toutes les plateformes</p>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-8">
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-6 rounded-lg">
          <TrendingUp className="w-8 h-8 mb-2" />
          <div className="text-3xl font-bold">30</div>
          <div className="text-sm opacity-90">Publications planifiées</div>
        </div>
        <div className="bg-gradient-to-br from-pink-500 to-pink-600 text-white p-6 rounded-lg">
          <Users className="w-8 h-8 mb-2" />
          <div className="text-3xl font-bold">3</div>
          <div className="text-sm opacity-90">Plateformes ciblées</div>
        </div>
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-lg">
          <Clock className="w-8 h-8 mb-2" />
          <div className="text-3xl font-bold">100%</div>
          <div className="text-sm opacity-90">Automatisé</div>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Jour</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Plateforme</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Heure</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type de contenu</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Objectif</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Engagement prévu</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {schedule.map((item) => (
                <tr key={item.day} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    Jour {item.day}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {item.date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium text-white ${item.color}`}>
                      {item.platform}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <Clock className="inline w-4 h-4 mr-1" />
                    {item.time}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {item.contentType}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {item.objective}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <div className="flex items-center">
                      <div className="w-full bg-gray-200 rounded-full h-2 mr-2">
                        <div
                          className="bg-green-500 h-2 rounded-full"
                          style={{ width: item.engagement }}
                        ></div>
                      </div>
                      <span className="text-gray-900 font-medium">{item.engagement}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="font-bold text-blue-900 mb-3">📊 Stratégie d'optimisation</h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm text-blue-800">
          <div>
            <h4 className="font-semibold mb-2">Heures de publication optimales:</h4>
            <ul className="space-y-1">
              <li>• <strong>TikTok:</strong> 8h-9h, 12h-13h, 18h-21h</li>
              <li>• <strong>Instagram:</strong> 9h-10h, 13h-14h, 19h-20h</li>
              <li>• <strong>YouTube:</strong> 10h-11h, 14h-15h, 20h-21h</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Rotation du contenu:</h4>
            <ul className="space-y-1">
              <li>• Republication espacée de 7 jours minimum</li>
              <li>• Variations de hashtags pour éviter la saturation</li>
              <li>• A/B testing des titres et descriptions</li>
              <li>• Cross-promotion entre plateformes</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
