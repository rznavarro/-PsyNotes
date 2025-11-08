export interface User {
  id: string;
  email: string;
  password: string;
  name: string;
  createdAt: string;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  phone: string;
  diagnosis: string;
  createdAt: string;
}

export interface Session {
  id: string;
  patientId: string;
  date: string;
  duration: string;
  notes: string;
  exercises: string;
  progress: 'mejor' | 'igual' | 'peor';
  createdAt: string;
}

export const generateId = (): string => {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
};

export const getUsers = (): User[] => {
  try {
    const data = localStorage.getItem('fisiotrack_users');
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

export const saveUsers = (users: User[]): void => {
  localStorage.setItem('fisiotrack_users', JSON.stringify(users));
};

export const getCurrentUser = (): { id: string; email: string; name: string } | null => {
  try {
    const data = localStorage.getItem('fisiotrack_currentUser');
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
};

export const setCurrentUser = (user: { id: string; email: string; name: string } | null): void => {
  if (user) {
    localStorage.setItem('fisiotrack_currentUser', JSON.stringify(user));
  } else {
    localStorage.removeItem('fisiotrack_currentUser');
  }
};

export const getPatients = (userId: string): Patient[] => {
  try {
    const data = localStorage.getItem(`fisiotrack_patients_${userId}`);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

export const savePatients = (userId: string, patients: Patient[]): void => {
  localStorage.setItem(`fisiotrack_patients_${userId}`, JSON.stringify(patients));
};

export const getSessions = (userId: string): Session[] => {
  try {
    const data = localStorage.getItem(`fisiotrack_sessions_${userId}`);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

export const saveSessions = (userId: string, sessions: Session[]): void => {
  localStorage.setItem(`fisiotrack_sessions_${userId}`, JSON.stringify(sessions));
};

export const addPatient = (userId: string, patient: Omit<Patient, 'id' | 'createdAt'>): Patient => {
  const patients = getPatients(userId);
  const newPatient: Patient = {
    ...patient,
    id: generateId(),
    createdAt: new Date().toISOString(),
  };
  patients.push(newPatient);
  savePatients(userId, patients);
  return newPatient;
};

export const updatePatient = (userId: string, id: string, updates: Partial<Omit<Patient, 'id' | 'createdAt'>>): Patient | null => {
  const patients = getPatients(userId);
  const index = patients.findIndex(p => p.id === id);
  if (index === -1) return null;

  patients[index] = { ...patients[index], ...updates };
  savePatients(userId, patients);
  return patients[index];
};

export const deletePatient = (userId: string, id: string): boolean => {
  const patients = getPatients(userId);
  const filtered = patients.filter(p => p.id !== id);

  if (filtered.length === patients.length) return false;

  savePatients(userId, filtered);

  // Also delete all sessions for this patient
  const sessions = getSessions(userId);
  const filteredSessions = sessions.filter(s => s.patientId !== id);
  saveSessions(userId, filteredSessions);

  return true;
};

export const addSession = (userId: string, session: Omit<Session, 'id' | 'createdAt'>): Session => {
  const sessions = getSessions(userId);
  const newSession: Session = {
    ...session,
    id: generateId(),
    createdAt: new Date().toISOString(),
  };
  sessions.push(newSession);
  saveSessions(userId, sessions);
  return newSession;
};

export const updateSession = (userId: string, id: string, updates: Partial<Omit<Session, 'id' | 'createdAt'>>): Session | null => {
  const sessions = getSessions(userId);
  const index = sessions.findIndex(s => s.id === id);
  if (index === -1) return null;

  sessions[index] = { ...sessions[index], ...updates };
  saveSessions(userId, sessions);
  return sessions[index];
};

export const deleteSession = (userId: string, id: string): boolean => {
  const sessions = getSessions(userId);
  const filtered = sessions.filter(s => s.id !== id);

  if (filtered.length === sessions.length) return false;

  saveSessions(userId, filtered);
  return true;
};

export const getSessionsByPatient = (userId: string, patientId: string): Session[] => {
  const sessions = getSessions(userId);
  return sessions
    .filter(s => s.patientId === patientId)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

export const registerUser = (email: string, password: string, name: string): User | null => {
  const users = getUsers();

  if (users.some(u => u.email === email)) {
    return null;
  }

  const newUser: User = {
    id: generateId(),
    email,
    password,
    name,
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);
  saveUsers(users);
  return newUser;
};

export const loginUser = (email: string, password: string): User | null => {
  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === password);
  return user || null;
};
