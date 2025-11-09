import React, { useState } from 'react';
import { Patient, Appointment } from '../../utils/storage';

interface AppointmentFormProps {
  patients: Patient[];
  onSubmit: (appointment: Omit<Appointment, 'id' | 'createdAt'>) => void;
  initialData?: Appointment;
  isLoading?: boolean;
  preselectedPatientId?: string;
  preselectedDate?: string;
}

export const AppointmentForm: React.FC<AppointmentFormProps> = ({
  patients,
  onSubmit,
  initialData,
  isLoading,
  preselectedPatientId,
  preselectedDate,
}) => {
  const [formData, setFormData] = useState({
    patientId: initialData?.patientId || preselectedPatientId || '',
    date: initialData?.date || preselectedDate || '',
    time: initialData?.time || '',
    duration: initialData?.duration || '60 min',
    modality: initialData?.modality || 'presencial' as const,
    status: initialData?.status || 'programada' as const,
  });
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.patientId) {
      setError('Selecciona un paciente');
      return;
    }
    if (!formData.date) {
      setError('La fecha es requerida');
      return;
    }
    if (!formData.time) {
      setError('La hora es requerida');
      return;
    }

    const today = new Date();
    const appointmentDate = new Date(formData.date + 'T' + formData.time);
    if (!initialData && appointmentDate < today) {
      setError('No puedes crear citas en el pasado');
      return;
    }

    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          {error}
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Paciente</label>
        <select
          name="patientId"
          value={formData.patientId}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:border-teal-600 focus:ring-1 focus:ring-teal-600"
        >
          <option value="">Selecciona un paciente</option>
          {patients.map(patient => (
            <option key={patient.id} value={patient.id}>
              {patient.fullName}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Fecha</label>
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:border-teal-600 focus:ring-1 focus:ring-teal-600"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Hora</label>
          <input
            type="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:border-teal-600 focus:ring-1 focus:ring-teal-600"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Duración</label>
          <select
            name="duration"
            value={formData.duration}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:border-teal-600 focus:ring-1 focus:ring-teal-600"
          >
            <option value="30 min">30 min</option>
            <option value="45 min">45 min</option>
            <option value="60 min">60 min</option>
            <option value="90 min">90 min</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Modalidad</label>
          <select
            name="modality"
            value={formData.modality}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:border-teal-600 focus:ring-1 focus:ring-teal-600"
          >
            <option value="presencial">Presencial</option>
            <option value="online">Online</option>
          </select>
        </div>
        {initialData && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Estado</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:border-teal-600 focus:ring-1 focus:ring-teal-600"
            >
              <option value="programada">Programada</option>
              <option value="completada">Completada</option>
              <option value="cancelada">Cancelada</option>
            </select>
          </div>
        )}
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-teal-600 hover:bg-teal-700 disabled:bg-gray-400 text-white font-medium py-2.5 rounded-lg transition"
      >
        {isLoading ? 'Guardando...' : (initialData ? 'Actualizar' : 'Crear') + ' Cita'}
      </button>
    </form>
  );
};
