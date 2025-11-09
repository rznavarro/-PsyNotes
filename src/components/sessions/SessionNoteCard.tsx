import React from 'react';
import { SessionNote } from '../../utils/storage';
import { formatDate } from '../../utils/dateUtils';
import { Calendar, Edit2 } from 'lucide-react';

interface SessionNoteCardProps {
  note: SessionNote;
  onEdit: () => void;
}

export const SessionNoteCard: React.FC<SessionNoteCardProps> = ({ note, onEdit }) => {
  const emotionalStateConfig = {
    estable: { bg: 'bg-blue-100', text: 'text-blue-800' },
    ansioso: { bg: 'bg-orange-100', text: 'text-orange-800' },
    deprimido: { bg: 'bg-purple-100', text: 'text-purple-800' },
    positivo: { bg: 'bg-green-100', text: 'text-green-800' },
  };

  const config = emotionalStateConfig[note.emotionalState];

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-2">
          <Calendar size={16} className="text-gray-400" />
          <span className="text-sm text-gray-600">{formatDate(note.date)}</span>
        </div>
        <button
          onClick={onEdit}
          className="p-2 hover:bg-gray-100 rounded-lg text-teal-600 transition"
        >
          <Edit2 size={18} />
        </button>
      </div>

      <div className={`inline-block px-3 py-1 rounded-lg text-sm font-medium mb-4 ${config.bg} ${config.text}`}>
        {note.emotionalState.charAt(0).toUpperCase() + note.emotionalState.slice(1)}
      </div>

      <div className="space-y-4">
        <div>
          <h4 className="text-sm font-semibold text-gray-900 mb-1">Observaciones</h4>
          <p className="text-sm text-gray-700">{note.observations}</p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-gray-900 mb-1">Temas Tratados</h4>
          <p className="text-sm text-gray-700">{note.topicsDiscussed}</p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-gray-900 mb-1">Objetivos Próxima Sesión</h4>
          <p className="text-sm text-gray-700">{note.nextGoals}</p>
        </div>
      </div>
    </div>
  );
};
