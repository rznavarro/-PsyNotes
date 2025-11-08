import { Session } from '../../utils/storage';
import { Trash2, Edit2, TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface SessionListProps {
  sessions: Session[];
  onEdit: (session: Session) => void;
  onDelete: (id: string) => void;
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

const getProgressLabel = (progress: 'mejor' | 'igual' | 'peor') => {
  switch (progress) {
    case 'mejor':
      return 'Mejor';
    case 'peor':
      return 'Peor';
    case 'igual':
      return 'Igual';
  }
};

export const SessionList = ({ sessions, onEdit, onDelete }: SessionListProps) => {
  if (sessions.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">No hay sesiones registradas</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {sessions.map((session) => {
        const sessionDate = new Date(session.date);
        const formattedDate = sessionDate.toLocaleDateString('es-ES', {
          weekday: 'short',
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        });

        return (
          <div key={session.id} className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div>
                  <p className="font-medium text-gray-900">{formattedDate}</p>
                  <p className="text-sm text-gray-600">{session.duration}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 px-3 py-1 bg-gray-50 rounded-lg">
                  {getProgressIcon(session.progress)}
                  <span className="text-sm font-medium text-gray-700">{getProgressLabel(session.progress)}</span>
                </div>
                <button
                  onClick={() => onEdit(session)}
                  className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  title="Editar sesión"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => {
                    if (confirm('¿Estás seguro de que deseas eliminar esta sesión?')) {
                      onDelete(session.id);
                    }
                  }}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  title="Eliminar sesión"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="space-y-3 text-sm">
              <div>
                <p className="font-medium text-gray-700 mb-1">Ejercicios:</p>
                <p className="text-gray-600">{session.exercises}</p>
              </div>
              <div>
                <p className="font-medium text-gray-700 mb-1">Notas:</p>
                <p className="text-gray-600">{session.notes}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
