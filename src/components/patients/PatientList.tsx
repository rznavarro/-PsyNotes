import { Patient } from '../../utils/storage';
import { Trash2, ChevronRight } from 'lucide-react';

interface PatientListProps {
  patients: Patient[];
  onEdit: (patient: Patient) => void;
  onDelete: (id: string) => void;
  onSelect: (patient: Patient) => void;
}

export const PatientList = ({ patients, onEdit, onDelete, onSelect }: PatientListProps) => {
  if (patients.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">No hay pacientes registrados</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {patients.map((patient) => (
        <div
          key={patient.id}
          className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow flex items-center justify-between"
        >
          <button
            onClick={() => onSelect(patient)}
            className="flex-1 text-left"
          >
            <div className="flex items-center gap-4">
              <div>
                <h3 className="font-medium text-gray-900">{patient.name}</h3>
                <p className="text-sm text-gray-600">
                  {patient.age} años • {patient.diagnosis}
                </p>
                <p className="text-xs text-gray-500 mt-1">{patient.phone}</p>
              </div>
            </div>
          </button>

          <div className="flex items-center gap-2 ml-4">
            <button
              onClick={() => onSelect(patient)}
              className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              title="Ver paciente"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <button
              onClick={() => onEdit(patient)}
              className="px-3 py-1 text-sm text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            >
              Editar
            </button>
            <button
              onClick={() => {
                if (confirm('¿Estás seguro de que deseas eliminar este paciente?')) {
                  onDelete(patient.id);
                }
              }}
              className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              title="Eliminar paciente"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
