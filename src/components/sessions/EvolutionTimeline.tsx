import { Session } from '../../utils/storage';
import { TrendingUp, TrendingDown, Minus, Calendar } from 'lucide-react';

interface EvolutionTimelineProps {
  sessions: Session[];
}

const getProgressIcon = (progress: 'mejor' | 'igual' | 'peor') => {
  switch (progress) {
    case 'mejor':
      return <TrendingUp className="w-5 h-5 text-green-600" />;
    case 'peor':
      return <TrendingDown className="w-5 h-5 text-red-600" />;
    case 'igual':
      return <Minus className="w-5 h-5 text-gray-600" />;
  }
};

const getProgressColor = (progress: 'mejor' | 'igual' | 'peor') => {
  switch (progress) {
    case 'mejor':
      return 'bg-green-50 border-green-200';
    case 'peor':
      return 'bg-red-50 border-red-200';
    case 'igual':
      return 'bg-gray-50 border-gray-200';
  }
};

export const EvolutionTimeline = ({ sessions }: EvolutionTimelineProps) => {
  if (sessions.length === 0) {
    return (
      <div className="text-center py-12">
        <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <p className="text-gray-500">No hay evolución registrada aún</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {sessions.map((session, index) => {
        const sessionDate = new Date(session.date);
        const formattedDate = sessionDate.toLocaleDateString('es-ES', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        });

        return (
          <div key={session.id} className="relative">
            <div className={`border rounded-lg p-4 ${getProgressColor(session.progress)}`}>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  {getProgressIcon(session.progress)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900">{formattedDate}</p>
                  <p className="text-sm text-gray-600 mt-1">{session.duration}</p>
                  <div className="mt-3 space-y-2 text-sm">
                    <div>
                      <p className="font-medium text-gray-700">Ejercicios:</p>
                      <p className="text-gray-600">{session.exercises}</p>
                    </div>
                    <div>
                      <p className="font-medium text-gray-700">Observaciones:</p>
                      <p className="text-gray-600">{session.notes}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {index !== sessions.length - 1 && (
              <div className="w-1 h-4 bg-gray-300 mx-auto" />
            )}
          </div>
        );
      })}
    </div>
  );
};
