import React, { useState, useEffect } from 'react';
import { Header } from '../components/layout/Header';
import { Sidebar } from '../components/layout/Sidebar';
import { Modal } from '../components/ui/Modal';
import { ConfirmDialog } from '../components/ui/ConfirmDialog';
import { PatientForm } from '../components/patients/PatientForm';
import { PatientCard } from '../components/patients/PatientCard';
import { useAuth } from '../contexts/AuthContext';
import { storage, Patient } from '../utils/storage';
import { Plus } from 'lucide-react';

export const Patients: React.FC = () => {
  const { currentUser } = useAuth();
  const [patients, setPatients] = useState<Patient[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingPatient, setEditingPatient] = useState<Patient | undefined>();
  const [deleteConfirm, setDeleteConfirm] = useState<{ open: boolean; patientId?: string }>({ open: false });
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (currentUser) {
      loadPatients();
    }
  }, [currentUser]);

  const loadPatients = () => {
    if (!currentUser) return;
    const allPatients = storage.patients.getAll(currentUser.id);
    setPatients(allPatients);
  };

  const handleAddPatient = (formData: Omit<Patient, 'id' | 'createdAt'>) => {
    if (!currentUser) return;

    if (editingPatient) {
      storage.patients.update(currentUser.id, editingPatient.id, formData);
    } else {
      storage.patients.add(currentUser.id, formData);
    }

    loadPatients();
    setIsFormOpen(false);
    setEditingPatient(undefined);
  };

  const handleDeletePatient = (patientId: string) => {
    if (!currentUser) return;
    storage.patients.delete(currentUser.id, patientId);
    loadPatients();
    setDeleteConfirm({ open: false });
  };

  const handleEdit = (patient: Patient) => {
    setEditingPatient(patient);
    setIsFormOpen(true);
  };

  const handleDeleteClick = (patientId: string) => {
    setDeleteConfirm({ open: true, patientId });
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingPatient(undefined);
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col">
        <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        <main className="flex-1 overflow-auto">
          <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Pacientes</h1>
                <p className="text-gray-600 mt-1">Gestiona tu lista de pacientes</p>
              </div>
              <button
                onClick={() => {
                  setEditingPatient(undefined);
                  setIsFormOpen(true);
                }}
                className="flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-4 py-2.5 rounded-lg font-medium transition"
              >
                <Plus size={20} />
                Nuevo Paciente
              </button>
            </div>

            {patients.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-gray-400 mb-4">
                  <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.856-1.487M15 10a3 3 0 11-6 0 3 3 0 016 0zM6 20a9 9 0 0118 0v-2a9 9 0 00-18 0v2z" />
                  </svg>
                </div>
                <p className="text-gray-600 text-lg">No tienes pacientes aún</p>
                <p className="text-gray-500 text-sm mt-1">Crea tu primer paciente para comenzar</p>
              </div>
            ) : (
              <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                {patients.map(patient => (
                  <PatientCard
                    key={patient.id}
                    patient={patient}
                    onEdit={() => handleEdit(patient)}
                    onDelete={() => handleDeleteClick(patient.id)}
                  />
                ))}
              </div>
            )}
          </div>
        </main>
      </div>

      <Modal
        isOpen={isFormOpen}
        onClose={handleCloseForm}
        title={editingPatient ? 'Editar Paciente' : 'Nuevo Paciente'}
        size="md"
      >
        <PatientForm
          onSubmit={handleAddPatient}
          initialData={editingPatient}
        />
      </Modal>

      <ConfirmDialog
        isOpen={deleteConfirm.open}
        title="Eliminar Paciente"
        message="¿Estás seguro de que quieres eliminar este paciente? Esta acción no se puede deshacer."
        confirmText="Eliminar"
        cancelText="Cancelar"
        isDangerous={true}
        onConfirm={() => {
          if (deleteConfirm.patientId) {
            handleDeletePatient(deleteConfirm.patientId);
          }
        }}
        onCancel={() => setDeleteConfirm({ open: false })}
      />
    </div>
  );
};
