import React from 'react';
import { Appointment, Patient } from '../../utils/storage';
import { formatTime } from '../../utils/dateUtils';
import { Clock, MapPin, Video } from 'lucide-react';

interface AppointmentCardProps {
  appointment: Appointment;
  patient: Patient | undefined;
  onEdit: () => void;
  onCancel?: () => void;
  onComplete?: () => void;
  isCompletable?: boolean;
  isCancelable?: boolean;
}

export const AppointmentCard: React.FC<AppointmentCardProps> = ({
  appointment,
  patient,
  onEdit,
  onCancel,
  onComplete,
  isCompletable,
  isCancelable,
}) => {
  const statusConfig = {
    programada: { bg: 'bg-yellow-100', text: 'text-yellow-800', label: 'Programada' },
    completada: { bg: 'bg-green-100', text: 'text-green-800', label: 'Completada' },
    cancelada: { bg: 'bg-red-100', text: 'text-red-800', label: 'Cancelada' },
  };

  const config = statusConfig[appointment.status];

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-sm text-gray-600">{patient?.fullName || 'Paciente no encontrado'}</p>
          <div className={`inline-block mt-2 px-3 py-1 rounded-lg text-sm font-medium ${config.bg} ${config.text}`}>
            {config.label}
          </div>
        </div>
      </div>

      <div className="space-y-2 mb-4 border-t border-gray-100 pt-4">
        <div className="flex items-center gap-2 text-sm text-gray-700">
          <Clock size={16} className="text-teal-600" />
          <span className="font-medium">{formatTime(appointment.time)}</span>
          <span className="text-gray-600">({appointment.duration})</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-700">
          {appointment.modality === 'online' ? (
            <Video size={16} className="text-teal-600" />
          ) : (
            <MapPin size={16} className="text-teal-600" />
          )}
          <span className="capitalize">{appointment.modality}</span>
        </div>
      </div>

      <div className="flex gap-2">
        <button
          onClick={onEdit}
          className="flex-1 px-3 py-2 border border-teal-300 bg-teal-50 text-teal-700 rounded-lg font-medium hover:bg-teal-100 transition text-sm"
        >
          Editar
        </button>
        {isCompletable && onComplete && (
          <button
            onClick={onComplete}
            className="flex-1 px-3 py-2 border border-green-300 bg-green-50 text-green-700 rounded-lg font-medium hover:bg-green-100 transition text-sm"
          >
            Completar
          </button>
        )}
        {isCancelable && onCancel && (
          <button
            onClick={onCancel}
            className="flex-1 px-3 py-2 border border-red-300 bg-red-50 text-red-700 rounded-lg font-medium hover:bg-red-100 transition text-sm"
          >
            Cancelar
          </button>
        )}
      </div>
    </div>
  );
};
