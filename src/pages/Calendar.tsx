import React, { useState, useEffect } from 'react';
import { Header } from '../components/layout/Header';
import { Sidebar } from '../components/layout/Sidebar';
import { Modal } from '../components/ui/Modal';
import { AppointmentCalendar } from '../components/appointments/AppointmentCalendar';
import { AppointmentForm } from '../components/appointments/AppointmentForm';
import { useAuth } from '../contexts/AuthContext';
import { storage, Appointment } from '../utils/storage';
import { formatTime, formatDate } from '../utils/dateUtils';
import { Plus } from 'lucide-react';

export const Calendar: React.FC = () => {
  const { currentUser } = useAuth();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedAppointments, setSelectedAppointments] = useState<Appointment[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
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
  };

  const handleDateClick = (date: string) => {
    setSelectedDate(date);
    const dayAppointments = storage.appointments.getByDate(currentUser?.id || '', date);
    setSelectedAppointments(dayAppointments);
  };

  const handleAddAppointment = (formData: any) => {
    if (!currentUser) return;
    storage.appointments.add(currentUser.id, formData);
    loadAppointments();
    setIsFormOpen(false);
    if (formData.date === selectedDate) {
      handleDateClick(selectedDate);
    }
  };

  const patients = storage.patients.getAll(currentUser?.id || '');

  const statusConfig = {
    programada: { bg: 'bg-yellow-100', text: 'text-yellow-800', label: 'Programada' },
    completada: { bg: 'bg-green-100', text: 'text-green-800', label: 'Completada' },
    cancelada: { bg: 'bg-red-100', text: 'text-red-800', label: 'Cancelada' },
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
                <h1 className="text-3xl font-bold text-gray-900">Calendario</h1>
                <p className="text-gray-600 mt-1">Vista mensual de tus citas</p>
              </div>
              <button
                onClick={() => setIsFormOpen(true)}
                className="flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-4 py-2.5 rounded-lg font-medium transition"
              >
                <Plus size={20} />
                Nueva Cita
              </button>
            </div>

            <div className="grid gap-8 grid-cols-1 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <AppointmentCalendar
                  appointments={appointments}
                  onDateClick={handleDateClick}
                  selectedDate={selectedDate}
                />
              </div>

              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                  {selectedDate ? formatDate(selectedDate) : 'Selecciona un día'}
                </h2>

                {selectedDate ? (
                  selectedAppointments.length === 0 ? (
                    <p className="text-gray-600 text-sm">No hay citas este día</p>
                  ) : (
                    <div className="space-y-3">
                      {selectedAppointments.map(appointment => {
                        const patient = patients.find(p => p.id === appointment.patientId);
                        const config = statusConfig[appointment.status];
                        return (
                          <div
                            key={appointment.id}
                            className="p-3 border border-gray-200 rounded-lg hover:shadow-sm transition"
                          >
                            <div className="flex items-start justify-between mb-2">
                              <p className="font-semibold text-gray-900 text-sm">
                                {formatTime(appointment.time)}
                              </p>
                              <span className={`text-xs font-medium px-2 py-1 rounded ${config.bg} ${config.text}`}>
                                {config.label}
                              </span>
                            </div>
                            <p className="text-sm text-gray-700 mb-1">
                              {patient?.fullName || 'Paciente no encontrado'}
                            </p>
                            <p className="text-xs text-gray-600">
                              {appointment.duration} • {appointment.modality}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  )
                ) : (
                  <p className="text-gray-500 text-sm">Haz clic en un día para ver las citas</p>
                )}
              </div>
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
          preselectedDate={selectedDate}
        />
      </Modal>
    </div>
  );
};
