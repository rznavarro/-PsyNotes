import React from 'react';
import { Link } from 'react-router-dom';
import { Patient } from '../../utils/storage';
import { Mail, Phone, ChevronRight } from 'lucide-react';

interface PatientCardProps {
  patient: Patient;
  onEdit: () => void;
  onDelete: () => void;
}

export const PatientCard: React.FC<PatientCardProps> = ({ patient, onEdit, onDelete }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{patient.fullName}</h3>
          <p className="text-sm text-gray-600 mt-1">{patient.reason}</p>
        </div>
        <Link
          to={`/patient/${patient.id}`}
          className="p-2 hover:bg-teal-50 rounded-lg text-teal-600 transition"
        >
          <ChevronRight size={20} />
        </Link>
      </div>

      <div className="space-y-2 mb-4 border-t border-gray-100 pt-4">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Mail size={16} />
          <span>{patient.email}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Phone size={16} />
          <span>{patient.phone}</span>
        </div>
      </div>

      <div className="flex gap-2">
        <button
          onClick={onEdit}
          className="flex-1 px-3 py-2 border border-teal-300 bg-teal-50 text-teal-700 rounded-lg font-medium hover:bg-teal-100 transition text-sm"
        >
          Editar
        </button>
        <button
          onClick={onDelete}
          className="flex-1 px-3 py-2 border border-red-300 bg-red-50 text-red-700 rounded-lg font-medium hover:bg-red-100 transition text-sm"
        >
          Eliminar
        </button>
      </div>
    </div>
  );
};
