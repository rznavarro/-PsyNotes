import React, { useState } from 'react';
import { SessionNote } from '../../utils/storage';

interface SessionNoteFormProps {
  onSubmit: (note: Omit<SessionNote, 'id' | 'createdAt'>) => void;
  initialData?: SessionNote;
  isLoading?: boolean;
  appointmentId: string;
  patientId: string;
}

export const SessionNoteForm: React.FC<SessionNoteFormProps> = ({
  onSubmit,
  initialData,
  isLoading,
  appointmentId,
  patientId,
}) => {
  const [formData, setFormData] = useState({
    observations: initialData?.observations || '',
    emotionalState: initialData?.emotionalState || 'estable' as const,
    topicsDiscussed: initialData?.topicsDiscussed || '',
    nextGoals: initialData?.nextGoals || '',
  });
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.observations.trim()) {
      setError('Las observaciones generales son requeridas');
      return;
    }
    if (!formData.topicsDiscussed.trim()) {
      setError('Los temas tratados son requeridos');
      return;
    }
    if (!formData.nextGoals.trim()) {
      setError('Los objetivos para la próxima sesión son requeridos');
      return;
    }

    const today = new Date().toISOString().split('T')[0];
    onSubmit({
      appointmentId,
      patientId,
      date: today,
      observations: formData.observations,
      emotionalState: formData.emotionalState,
      topicsDiscussed: formData.topicsDiscussed,
      nextGoals: formData.nextGoals,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          {error}
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Observaciones Generales</label>
        <textarea
          name="observations"
          value={formData.observations}
          onChange={handleChange}
          rows={4}
          className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:border-teal-600 focus:ring-1 focus:ring-teal-600 resize-none"
          placeholder="Describe el estado general del paciente, comportamiento, lenguaje corporal..."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Estado Emocional</label>
        <select
          name="emotionalState"
          value={formData.emotionalState}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:border-teal-600 focus:ring-1 focus:ring-teal-600"
        >
          <option value="estable">Estable</option>
          <option value="ansioso">Ansioso</option>
          <option value="deprimido">Deprimido</option>
          <option value="positivo">Positivo</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Temas Tratados</label>
        <textarea
          name="topicsDiscussed"
          value={formData.topicsDiscussed}
          onChange={handleChange}
          rows={3}
          className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:border-teal-600 focus:ring-1 focus:ring-teal-600 resize-none"
          placeholder="Lista los temas principales abordados en la sesión..."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Objetivos Próxima Sesión</label>
        <textarea
          name="nextGoals"
          value={formData.nextGoals}
          onChange={handleChange}
          rows={3}
          className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:border-teal-600 focus:ring-1 focus:ring-teal-600 resize-none"
          placeholder="Define los objetivos y tareas para la próxima sesión..."
        />
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-teal-600 hover:bg-teal-700 disabled:bg-gray-400 text-white font-medium py-2.5 rounded-lg transition"
      >
        {isLoading ? 'Guardando...' : 'Guardar Nota de Sesión'}
      </button>
    </form>
  );
};
