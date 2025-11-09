import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Header } from '../components/layout/Header';
import { Sidebar } from '../components/layout/Sidebar';
import { Modal } from '../components/ui/Modal';
import { AppointmentForm } from '../components/appointments/AppointmentForm';
import { AppointmentCard } from '../components/appointments/AppointmentCard';
import { SessionNoteCard } from '../components/sessions/SessionNoteCard';
import { useAuth } from '../contexts/AuthContext';
import { storage, Patient, Appointment, SessionNote } from '../utils/storage';
import { Mail, Phone, Plus, Calendar, FileText, ChevronLeft } from 'lucide-react';

export const PatientDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [sessionNotes, setSessionNotes] = useState<SessionNote[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingAppointment, setEditingAppointment] = useState<Appointment | undefined>();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (currentUser && id) {
      loadPatientData();
    }
  }, [currentUser, id]);

  const loadPatientData = () => {
    if (!currentUser || !id) return;
    const p = storage.patients.getById(currentUser.id, id);
    setPatient(p || null);
    if (p) {
      const appts = storage.appointments.getByPatient(currentUser.id, id).sort((a, b) => {
        if (a.date !== b.date) return b.date.localeCompare(a.date);
        return b.time.localeCompare(a.time);
      });
      setAppointments(appts);

      const notes = storage.sessionNotes.getByPatient(currentUser.id, id);
      setSessionNotes(notes);
    }
  };

  const handleAddAppointment = (formData: any) => {
    if (!currentUser || !id) return;
    if (editingAppointment) {
      storage.appointments.update(currentUser.id, editingAppointment.id, formData);
    } else {
      storage.appointments.add(currentUser.id, formData);
    }
    loadPatientData();
    setIsFormOpen(false);
    setEditingAppointment(undefined);
  };

  const handleEditAppointment = (appointment: Appointment) => {
    setEditingAppointment(appointment);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingAppointment(undefined);
  };

  const handleEditNote = (note: SessionNote) => {
    if (!currentUser || !id) return;
  };

  if (!patient) {
    return (
      <div className="flex h-screen bg-gray-50">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <div className="flex-1 flex flex-col">
          <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
          <main className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <p className="text-gray-600">Paciente no encontrado</p>
              <button
                onClick={() => navigate('/patients')}
                className="mt-4 text-teal-600 font-medium hover:text-teal-700"
              >
                Volver a Pacientes
              </button>
            </div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col">
        <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        <main className="flex-1 overflow-auto">
          <div className="max-w-7xl mx-auto px-4 py-8">
            <button
              onClick={() => navigate('/patients')}
              className="flex items-center gap-2 text-teal-600 hover:text-teal-700 mb-6 font-medium"
            >
              <ChevronLeft size={20} />
              Volver a Pacientes
            </button>

            <div className="bg-white rounded-xl border border-gray-200 p-8 mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{patient.fullName}</h1>
              <p className="text-gray-600 mb-6">{patient.reason}</p>

              <div className="grid gap-6 grid-cols-2 md:grid-cols-3">
                <div>
                  <div className="flex items-center gap-2 text-gray-600 mb-1">
                    <Mail size={18} />
                    <span className="text-sm font-medium">Email</span>
                  </div>
                  <p className="text-gray-900 ml-7">{patient.email}</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-gray-600 mb-1">
                    <Phone size={18} />
                    <span className="text-sm font-medium">Teléfono</span>
                  </div>
                  <p className="text-gray-900 ml-7">{patient.phone}</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-gray-600 mb-1">
                    <Calendar size={18} />
                    <span className="text-sm font-medium">Citas</span>
                  </div>
                  <p className="text-gray-900 ml-7">{appointments.length} total</p>
                </div>
              </div>
            </div>

            <div className="grid gap-8 grid-cols-1 lg:grid-cols-3 mb-8">
              <div className="lg:col-span-2">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                    <Calendar size={24} className="text-teal-600" />
                    Citas
                  </h2>
                  <button
                    onClick={() => {
                      setEditingAppointment(undefined);
                      setIsFormOpen(true);
                    }}
                    className="flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-4 py-2.5 rounded-lg font-medium transition"
                  >
                    <Plus size={18} />
                    Nueva Cita
                  </button>
                </div>

                {appointments.length === 0 ? (
                  <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
                    <p className="text-gray-600">No hay citas registradas</p>
                  </div>
                ) : (
                  <div className="grid gap-4">
                    {appointments.map(appointment => (
                      <AppointmentCard
                        key={appointment.id}
                        appointment={appointment}
                        patient={patient}
                        onEdit={() => handleEditAppointment(appointment)}
                      />
                    ))}
                  </div>
                )}
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2 mb-6">
                  <FileText size={24} className="text-teal-600" />
                  Notas
                </h2>

                {sessionNotes.length === 0 ? (
                  <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
                    <p className="text-gray-600 text-sm">Sin notas de sesión</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {sessionNotes.map(note => (
                      <SessionNoteCard
                        key={note.id}
                        note={note}
                        onEdit={() => handleEditNote(note)}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>

      <Modal
        isOpen={isFormOpen}
        onClose={handleCloseForm}
        title={editingAppointment ? 'Editar Cita' : 'Nueva Cita'}
        size="md"
      >
        <AppointmentForm
          patients={[patient]}
          onSubmit={handleAddAppointment}
          initialData={editingAppointment}
          preselectedPatientId={patient.id}
        />
      </Modal>
    </div>
  );
};
