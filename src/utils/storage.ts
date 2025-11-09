import { v4 as uuidv4 } from 'crypto';

export interface User {
  id: string;
  email: string;
  password: string;
  name: string;
  specialty: string;
  createdAt: string;
}

export interface Patient {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  reason: string;
  createdAt: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  date: string;
  time: string;
  duration: string;
  modality: 'presencial' | 'online';
  status: 'programada' | 'completada' | 'cancelada';
  createdAt: string;
}

export interface SessionNote {
  id: string;
  appointmentId: string;
  patientId: string;
  date: string;
  observations: string;
  emotionalState: 'estable' | 'ansioso' | 'deprimido' | 'positivo';
  topicsDiscussed: string;
  nextGoals: string;
  createdAt: string;
}

const generateId = (): string => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
};

export const storage = {
  users: {
    getAll: (): User[] => {
      const data = localStorage.getItem('psynotes_users');
      return data ? JSON.parse(data) : [];
    },
    add: (user: Omit<User, 'id' | 'createdAt'>): User => {
      const users = storage.users.getAll();
      const newUser: User = {
        ...user,
        id: generateId(),
        createdAt: new Date().toISOString(),
      };
      users.push(newUser);
      localStorage.setItem('psynotes_users', JSON.stringify(users));
      return newUser;
    },
    findByEmail: (email: string): User | undefined => {
      return storage.users.getAll().find(u => u.email === email);
    },
  },

  currentUser: {
    get: () => {
      const data = localStorage.getItem('psynotes_currentUser');
      return data ? JSON.parse(data) : null;
    },
    set: (user: Omit<User, 'password'> | null) => {
      if (user) {
        localStorage.setItem('psynotes_currentUser', JSON.stringify(user));
      } else {
        localStorage.removeItem('psynotes_currentUser');
      }
    },
  },

  patients: {
    getAll: (userId: string): Patient[] => {
      const data = localStorage.getItem(`psynotes_patients_${userId}`);
      return data ? JSON.parse(data) : [];
    },
    add: (userId: string, patient: Omit<Patient, 'id' | 'createdAt'>): Patient => {
      const patients = storage.patients.getAll(userId);
      const newPatient: Patient = {
        ...patient,
        id: generateId(),
        createdAt: new Date().toISOString(),
      };
      patients.push(newPatient);
      localStorage.setItem(`psynotes_patients_${userId}`, JSON.stringify(patients));
      return newPatient;
    },
    getById: (userId: string, patientId: string): Patient | undefined => {
      return storage.patients.getAll(userId).find(p => p.id === patientId);
    },
    update: (userId: string, patientId: string, updates: Partial<Patient>): Patient | undefined => {
      const patients = storage.patients.getAll(userId);
      const index = patients.findIndex(p => p.id === patientId);
      if (index !== -1) {
        patients[index] = { ...patients[index], ...updates };
        localStorage.setItem(`psynotes_patients_${userId}`, JSON.stringify(patients));
        return patients[index];
      }
      return undefined;
    },
    delete: (userId: string, patientId: string): boolean => {
      const patients = storage.patients.getAll(userId);
      const filtered = patients.filter(p => p.id !== patientId);
      if (filtered.length < patients.length) {
        localStorage.setItem(`psynotes_patients_${userId}`, JSON.stringify(filtered));
        return true;
      }
      return false;
    },
  },

  appointments: {
    getAll: (userId: string): Appointment[] => {
      const data = localStorage.getItem(`psynotes_appointments_${userId}`);
      return data ? JSON.parse(data) : [];
    },
    add: (userId: string, appointment: Omit<Appointment, 'id' | 'createdAt'>): Appointment => {
      const appointments = storage.appointments.getAll(userId);
      const newAppointment: Appointment = {
        ...appointment,
        id: generateId(),
        createdAt: new Date().toISOString(),
      };
      appointments.push(newAppointment);
      localStorage.setItem(`psynotes_appointments_${userId}`, JSON.stringify(appointments));
      return newAppointment;
    },
    getById: (userId: string, appointmentId: string): Appointment | undefined => {
      return storage.appointments.getAll(userId).find(a => a.id === appointmentId);
    },
    update: (userId: string, appointmentId: string, updates: Partial<Appointment>): Appointment | undefined => {
      const appointments = storage.appointments.getAll(userId);
      const index = appointments.findIndex(a => a.id === appointmentId);
      if (index !== -1) {
        appointments[index] = { ...appointments[index], ...updates };
        localStorage.setItem(`psynotes_appointments_${userId}`, JSON.stringify(appointments));
        return appointments[index];
      }
      return undefined;
    },
    getByPatient: (userId: string, patientId: string): Appointment[] => {
      return storage.appointments.getAll(userId).filter(a => a.patientId === patientId);
    },
    getByDate: (userId: string, date: string): Appointment[] => {
      return storage.appointments.getAll(userId).filter(a => a.date === date);
    },
    getUpcoming: (userId: string, limit?: number): Appointment[] => {
      const now = new Date();
      const today = now.toISOString().split('T')[0];
      const currentTime = now.toTimeString().slice(0, 5);

      const appointments = storage.appointments
        .getAll(userId)
        .filter(a => a.status === 'programada' && (a.date > today || (a.date === today && a.time >= currentTime)))
        .sort((a, b) => {
          if (a.date !== b.date) return a.date.localeCompare(b.date);
          return a.time.localeCompare(b.time);
        });

      return limit ? appointments.slice(0, limit) : appointments;
    },
  },

  sessionNotes: {
    getAll: (userId: string): SessionNote[] => {
      const data = localStorage.getItem(`psynotes_sessionNotes_${userId}`);
      return data ? JSON.parse(data) : [];
    },
    add: (userId: string, note: Omit<SessionNote, 'id' | 'createdAt'>): SessionNote => {
      const notes = storage.sessionNotes.getAll(userId);
      const newNote: SessionNote = {
        ...note,
        id: generateId(),
        createdAt: new Date().toISOString(),
      };
      notes.push(newNote);
      localStorage.setItem(`psynotes_sessionNotes_${userId}`, JSON.stringify(notes));
      return newNote;
    },
    getById: (userId: string, noteId: string): SessionNote | undefined => {
      return storage.sessionNotes.getAll(userId).find(n => n.id === noteId);
    },
    update: (userId: string, noteId: string, updates: Partial<SessionNote>): SessionNote | undefined => {
      const notes = storage.sessionNotes.getAll(userId);
      const index = notes.findIndex(n => n.id === noteId);
      if (index !== -1) {
        notes[index] = { ...notes[index], ...updates };
        localStorage.setItem(`psynotes_sessionNotes_${userId}`, JSON.stringify(notes));
        return notes[index];
      }
      return undefined;
    },
    getByAppointment: (userId: string, appointmentId: string): SessionNote | undefined => {
      return storage.sessionNotes.getAll(userId).find(n => n.appointmentId === appointmentId);
    },
    getByPatient: (userId: string, patientId: string): SessionNote[] => {
      return storage.sessionNotes
        .getAll(userId)
        .filter(n => n.patientId === patientId)
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    },
  },
};
