import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { SessionList } from '../components/sessions/SessionList';
import { SessionForm } from '../components/sessions/SessionForm';
import { EvolutionTimeline } from '../components/sessions/EvolutionTimeline';
import {
  Patient,
  Session,
  getPatients,
  getSessionsByPatient,
  addSession,
  updateSession,
  deleteSession,
} from '../utils/storage';
import { Plus, X, ArrowLeft, Calendar, TrendingUp } from 'lucide-react';

export const PatientDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [sessions, setSessions] = useState<Session[]>([]);
  const [activeTab, setActiveTab] = useState<'sessions' | 'evolution'>('sessions');
  const [showSessionForm, setShowSessionForm] = useState(false);
  const [editingSession, setEditingSession] = useState<Session | null>(null);

  useEffect(() => {
    if (!currentUser || !id) {
      navigate('/dashboard');
      return;
    }
    loadData();
  }, [currentUser, id, navigate]);

  const loadData = () => {
    if (!currentUser || !id) return;

    const patients = getPatients(currentUser.id);
    const found = patients.find(p => p.id === id);
    setPatient(found || null);

    if (found) {
      const patientSessions = getSessionsByPatient(currentUser.id, id);
      setSessions(patientSessions);
    }
  };

  const handleAddSession = (data: Omit<Session, 'id' | 'createdAt' | 'patientId'>) => {
    if (!currentUser || !id) return;
    addSession(currentUser.id, {
      ...data,
      patientId: id,
    });
    loadData();
    setShowSessionForm(false);
  };

  const handleUpdateSession = (data: Omit<Session, 'id' | 'createdAt' | 'patientId'>) => {
    if (!currentUser || !editingSession) return;
    updateSession(currentUser.id, editingSession.id, data);
    loadData();
    setEditingSession(null);
  };

  const handleDeleteSession = (sessionId: string) => {
    if (!currentUser) return;
    deleteSession(currentUser.id, sessionId);
    loadData();
  };

  if (!patient) {
    return (
      <div className="max-w-6xl mx-auto px-6 py-8 text-center">
        <p className="text-gray-500">Paciente no encontrado</p>
        <button
          onClick={() => navigate('/dashboard')}
          className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
        >
          Volver a pacientes
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <button
        onClick={() => navigate('/dashboard')}
        className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Volver a pacientes
      </button>

      <div className="bg-white border border-gray-200 rounded-lg p-6 mb-8">
        <h1 className="text-3xl font-semibold text-gray-900 mb-2">{patient.name}</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
          <div>
            <span className="font-medium">Edad:</span> {patient.age} años
          </div>
          <div>
            <span className="font-medium">Teléfono:</span> {patient.phone}
          </div>
          <div>
            <span className="font-medium">Diagnóstico:</span> {patient.diagnosis}
          </div>
        </div>
        <p className="text-xs text-gray-500 mt-4">
          Registrado el {new Date(patient.createdAt).toLocaleDateString('es-ES')}
        </p>
      </div>

      <div className="mb-6 flex gap-2 border-b border-gray-200">
        <button
          onClick={() => setActiveTab('sessions')}
          className={`flex items-center gap-2 px-4 py-3 font-medium transition-colors border-b-2 ${
            activeTab === 'sessions'
              ? 'text-blue-600 border-blue-600'
              : 'text-gray-600 border-transparent hover:text-gray-900'
          }`}
        >
          <Calendar className="w-5 h-5" />
          Sesiones ({sessions.length})
        </button>
        <button
          onClick={() => setActiveTab('evolution')}
          className={`flex items-center gap-2 px-4 py-3 font-medium transition-colors border-b-2 ${
            activeTab === 'evolution'
              ? 'text-blue-600 border-blue-600'
              : 'text-gray-600 border-transparent hover:text-gray-900'
          }`}
        >
          <TrendingUp className="w-5 h-5" />
          Evolución
        </button>
      </div>

      {activeTab === 'sessions' && (
        <div>
          {!showSessionForm && !editingSession && (
            <button
              onClick={() => setShowSessionForm(true)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors mb-6"
            >
              <Plus className="w-5 h-5" />
              Nueva sesión
            </button>
          )}

          {(showSessionForm || editingSession) && (
            <div className="mb-8 bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">
                  {editingSession ? 'Editar sesión' : 'Nueva sesión'}
                </h2>
                <button
                  onClick={() => {
                    setShowSessionForm(false);
                    setEditingSession(null);
                  }}
                  className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <SessionForm
                initialData={editingSession || undefined}
                onSubmit={editingSession ? handleUpdateSession : handleAddSession}
                onCancel={() => {
                  setShowSessionForm(false);
                  setEditingSession(null);
                }}
              />
            </div>
          )}

          <SessionList
            sessions={sessions}
            onEdit={(session) => {
              setEditingSession(session);
              setShowSessionForm(false);
            }}
            onDelete={handleDeleteSession}
          />
        </div>
      )}

      {activeTab === 'evolution' && (
        <EvolutionTimeline sessions={sessions} />
      )}
    </div>
  );
};
