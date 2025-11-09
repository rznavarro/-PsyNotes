import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../components/layout/Header';
import { Sidebar } from '../components/layout/Sidebar';
import { Modal } from '../components/ui/Modal';
import { ConfirmDialog } from '../components/ui/ConfirmDialog';
import { AppointmentForm } from '../components/appointments/AppointmentForm';
import { SessionNoteForm } from '../components/sessions/SessionNoteForm';
import { useAuth } from '../contexts/AuthContext';
import { storage, Appointment } from '../utils/storage';
import { formatTime, formatDate, isToday } from '../utils/dateUtils';
import { Plus, Calendar, Clock, CheckCircle2 } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [todayAppointments, setTodayAppointments] = useState<Appointment[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [sessionNoteModal, setSessionNoteModal] = useState<{ open: boolean; appointmentId?: string }>({ open: false });
  const [cancelConfirm, setCancelConfirm] = useState<{ open: boolean; appointmentId?: string }>({ open: false });
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (currentUser) {
      loadAppointments();
    }
  }, [currentUser]);

  const loadAppointments = () => {
    if (!currentUser) return;
    const allAppointments = storage.appointments.getAll(currentUser.id);
    setAppointments(allAppointments);
    const today = new Date().toISOString().split('T')[0];
    const todayAppts = allAppointments
      .filter(a => a.date === today && a.status !== 'cancelada')
      .sort((a, b) => a.time.localeCompare(b.time));
    setTodayAppointments(todayAppts);
  };

  const handleAddAppointment = (formData: any) => {
    if (!currentUser) return;
    storage.appointments.add(currentUser.id, formData);
    loadAppointments();
    setIsFormOpen(false);
  };

  const handleCompleteAppointment = (appointmentId: string) => {
    if (!currentUser) return;
    storage.appointments.update(currentUser.id, appointmentId, { status: 'completada' });
    setSessionNoteModal({ open: true, appointmentId });
    loadAppointments();
  };

  const handleSaveSessionNote = (note: any) => {
    if (!currentUser) return;
    storage.sessionNotes.add(currentUser.id, note);
    setSessionNoteModal({ open: false });
    loadAppointments();
  };

  const handleCancelAppointment = (appointmentId: string) => {
    if (!currentUser) return;
    storage.appointments.update(currentUser.id, appointmentId, { status: 'cancelada' });
    setCancelConfirm({ open: false });
    loadAppointments();
  };

  const handleCancelClick = (appointmentId: string) => {
    setCancelConfirm({ open: true, appointmentId });
  };

  const upcomingAppointments = storage.appointments.getUpcoming(currentUser?.id || '', 1);
  const completedToday = todayAppointments.filter(a => a.status === 'completada').length;

  const patients = storage.patients.getAll(currentUser?.id || '');

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col">
        <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        <main className="flex-1 overflow-auto">
          <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Hoy</h1>
                <p className="text-gray-600 mt-1">{formatDate(new Date().toISOString().split('T')[0])}</p>
              </div>
              <button
                onClick={() => setIsFormOpen(true)}
                className="flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-4 py-2.5 rounded-lg font-medium transition"
              >
                <Plus size={20} />
                Nueva Cita
              </button>
            </div>

            <div className="grid gap-6 grid-cols-1 md:grid-cols-3 mb-8">
              <div className="bg-white border border-gray-200 rounded-xl p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm mb-1">Citas Hoy</p>
                    <p className="text-3xl font-bold text-gray-900">{todayAppointments.length}</p>
                  </div>
                  <div className="p-3 bg-teal-100 rounded-lg">
                    <Calendar size={24} className="text-teal-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm mb-1">Completadas Hoy</p>
                    <p className="text-3xl font-bold text-gray-900">{completedToday}</p>
                  </div>
                  <div className="p-3 bg-green-100 rounded-lg">
                    <CheckCircle2 size={24} className="text-green-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm mb-1">Próxima Cita</p>
                    <p className="text-lg font-bold text-gray-900 truncate">
                      {upcomingAppointments[0]
                        ? patients.find(p => p.id === upcomingAppointments[0].patientId)?.fullName || 'N/A'
                        : 'Ninguna'}
                    </p>
                    {upcomingAppointments[0] && (
                      <p className="text-sm text-gray-600 mt-1">{formatTime(upcomingAppointments[0].time)}</p>
                    )}
                  </div>
                  <div className="p-3 bg-orange-100 rounded-lg">
                    <Clock size={24} className="text-orange-600" />
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Citas del Día</h2>

              {todayAppointments.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-gray-600">No hay citas programadas para hoy</p>
                  <button
                    onClick={() => setIsFormOpen(true)}
                    className="mt-4 text-teal-600 font-medium hover:text-teal-700"
                  >
                    Crear primera cita
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {todayAppointments.map(appointment => {
                    const patient = patients.find(p => p.id === appointment.patientId);
                    return (
                      <div
                        key={appointment.id}
                        className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition"
                      >
                        <div className="text-center">
                          <p className="text-2xl font-bold text-teal-600">{formatTime(appointment.time).split(':')[0]}</p>
                          <p className="text-xs text-gray-600">{formatTime(appointment.time).split(':')[1]}</p>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-gray-900">{patient?.fullName || 'Paciente no encontrado'}</p>
                          <p className="text-sm text-gray-600">{appointment.duration} • {appointment.modality}</p>
                        </div>
                        <div className="flex gap-2">
                          {appointment.status === 'programada' && (
                            <>
                              <button
                                onClick={() => handleCompleteAppointment(appointment.id)}
                                className="px-3 py-2 bg-green-50 border border-green-300 text-green-700 rounded-lg font-medium hover:bg-green-100 transition text-sm"
                              >
                                Completar
                              </button>
                              <button
                                onClick={() => handleCancelClick(appointment.id)}
                                className="px-3 py-2 bg-red-50 border border-red-300 text-red-700 rounded-lg font-medium hover:bg-red-100 transition text-sm"
                              >
                                Cancelar
                              </button>
                            </>
                          )}
                          {appointment.status === 'completada' && (
                            <div className="px-3 py-2 bg-green-100 text-green-800 rounded-lg text-sm font-medium">
                              Completada
                            </div>
                          )}
                          {appointment.status === 'cancelada' && (
                            <div className="px-3 py-2 bg-red-100 text-red-800 rounded-lg text-sm font-medium">
                              Cancelada
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </main>
      </div>

      <Modal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title="Nueva Cita"
        size="md"
      >
        <AppointmentForm
          patients={patients}
          onSubmit={handleAddAppointment}
        />
      </Modal>

      <Modal
        isOpen={sessionNoteModal.open}
        onClose={() => setSessionNoteModal({ open: false })}
        title="Nota de Sesión"
        size="lg"
      >
        {sessionNoteModal.appointmentId && (
          <SessionNoteForm
            appointmentId={sessionNoteModal.appointmentId}
            patientId={
              storage.appointments.getById(currentUser?.id || '', sessionNoteModal.appointmentId)
                ?.patientId || ''
            }
            onSubmit={handleSaveSessionNote}
          />
        )}
      </Modal>

      <ConfirmDialog
        isOpen={cancelConfirm.open}
        title="Cancelar Cita"
        message="¿Estás seguro de que quieres cancelar esta cita?"
        confirmText="Cancelar Cita"
        cancelText="Volver"
        isDangerous={true}
        onConfirm={() => {
          if (cancelConfirm.appointmentId) {
            handleCancelAppointment(cancelConfirm.appointmentId);
          }
        }}
        onCancel={() => setCancelConfirm({ open: false })}
      />
    </div>
  );
};
