import { useState } from 'react';
import { Session } from '../../utils/storage';
import { AlertCircle } from 'lucide-react';

interface SessionFormProps {
  initialData?: Session;
  onSubmit: (data: Omit<Session, 'id' | 'createdAt' | 'patientId'>) => void;
  onCancel: () => void;
  loading?: boolean;
}

export const SessionForm = ({ initialData, onSubmit, onCancel, loading = false }: SessionFormProps) => {
  const [date, setDate] = useState(initialData?.date || '');
  const [duration, setDuration] = useState(initialData?.duration || '');
  const [notes, setNotes] = useState(initialData?.notes || '');
  const [exercises, setExercises] = useState(initialData?.exercises || '');
  const [progress, setProgress] = useState<'mejor' | 'igual' | 'peor'>(initialData?.progress || 'igual');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!date || !duration || !notes || !exercises) {
      setError('Por favor completa todos los campos');
      return;
    }

    const selectedDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate > today) {
      setError('La fecha no puede ser futura');
      return;
    }

    onSubmit({
      date,
      duration,
      notes,
      exercises,
      progress,
    });
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-md flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">
            Fecha
          </label>
          <input
            id="date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            max={today}
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={loading}
          />
        </div>

        <div>
          <label htmlFor="duration" className="block text-sm font-medium text-gray-700 mb-1">
            Duración
          </label>
          <input
            id="duration"
            type="text"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="60 min"
            disabled={loading}
          />
        </div>

        <div>
          <label htmlFor="progress" className="block text-sm font-medium text-gray-700 mb-1">
            Progreso
          </label>
          <select
            id="progress"
            value={progress}
            onChange={(e) => setProgress(e.target.value as 'mejor' | 'igual' | 'peor')}
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={loading}
          >
            <option value="mejor">Mejor</option>
            <option value="igual">Igual</option>
            <option value="peor">Peor</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="exercises" className="block text-sm font-medium text-gray-700 mb-1">
          Ejercicios realizados
        </label>
        <textarea
          id="exercises"
          value={exercises}
          onChange={(e) => setExercises(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Describe los ejercicios realizados en la sesión"
          rows={3}
          disabled={loading}
        />
      </div>

      <div>
        <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">
          Notas de la sesión
        </label>
        <textarea
          id="notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Observaciones, recomendaciones o evolución del paciente"
          rows={4}
          disabled={loading}
        />
      </div>

      <div className="flex gap-3 justify-end pt-4">
        <button
          type="button"
          onClick={onCancel}
          disabled={loading}
          className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50"
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white rounded-lg transition-colors"
        >
          {loading ? 'Guardando...' : initialData ? 'Actualizar sesión' : 'Crear sesión'}
        </button>
      </div>
    </form>
  );
};
