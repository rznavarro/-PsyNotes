import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { PatientList } from '../components/patients/PatientList';
import { PatientForm } from '../components/patients/PatientForm';
import { Patient, getPatients, addPatient, updatePatient, deletePatient } from '../utils/storage';
import { Plus, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Dashboard = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [patients, setPatients] = useState<Patient[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingPatient, setEditingPatient] = useState<Patient | null>(null);

  useEffect(() => {
    if (!currentUser) {
      navigate('/login');
      return;
    }
    loadPatients();
  }, [currentUser, navigate]);

  const loadPatients = () => {
    if (currentUser) {
      const loaded = getPatients(currentUser.id);
      setPatients(loaded);
    }
  };

  const handleAddPatient = (data: Omit<Patient, 'id' | 'createdAt'>) => {
    if (!currentUser) return;
    addPatient(currentUser.id, data);
    loadPatients();
    setShowForm(false);
  };

  const handleUpdatePatient = (data: Omit<Patient, 'id' | 'createdAt'>) => {
    if (!currentUser || !editingPatient) return;
    updatePatient(currentUser.id, editingPatient.id, data);
    loadPatients();
    setEditingPatient(null);
  };

  const handleDeletePatient = (id: string) => {
    if (!currentUser) return;
    deletePatient(currentUser.id, id);
    loadPatients();
  };

  const handleSelectPatient = (patient: Patient) => {
    navigate(`/patient/${patient.id}`);
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-gray-900 mb-2">Mis Pacientes</h1>
          <p className="text-gray-600">Total: {patients.length} paciente{patients.length !== 1 ? 's' : ''}</p>
        </div>
        <button
          onClick={() => {
            setEditingPatient(null);
            setShowForm(!showForm);
          }}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
        >
          <Plus className="w-5 h-5" />
          Nuevo paciente
        </button>
      </div>

      {(showForm || editingPatient) && (
        <div className="mb-8 bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">
              {editingPatient ? 'Editar paciente' : 'Crear nuevo paciente'}
            </h2>
            <button
              onClick={() => {
                setShowForm(false);
                setEditingPatient(null);
              }}
              className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <PatientForm
            initialData={editingPatient || undefined}
            onSubmit={editingPatient ? handleUpdatePatient : handleAddPatient}
            onCancel={() => {
              setShowForm(false);
              setEditingPatient(null);
            }}
          />
        </div>
      )}

      <div>
        <PatientList
          patients={patients}
          onEdit={(patient) => {
            setEditingPatient(patient);
            setShowForm(false);
          }}
          onDelete={handleDeletePatient}
          onSelect={handleSelectPatient}
        />
      </div>
    </div>
  );
};
