# PsyNotes - Sistema de Gestión de Citas y Notas de Sesión

Un SaaS minimalista y profesional para psicólogos y terapeutas que permite gestionar citas con pacientes y mantener notas confidenciales de cada sesión.

## Características

### Autenticación
- Registro e inicio de sesión seguros
- Especialidades profesionales
- Datos almacenados localmente en el navegador

### Gestión de Pacientes
- Crear, editar y eliminar pacientes
- Información de contacto (email y teléfono)
- Motivo de consulta
- Historial completo de citas y notas

### Gestión de Citas
- Crear, editar y cancelar citas
- Calendario mensual interactivo
- Estados: Programada, Completada, Cancelada
- Modalidad: Presencial u Online
- Duración configurable (30, 45, 60, 90 minutos)
- Vista de citas del día con acciones rápidas

### Notas de Sesión
- Crear notas después de completar citas
- Campos estructurados:
  - Observaciones generales
  - Estado emocional (Estable, Ansioso, Deprimido, Positivo)
  - Temas tratados
  - Objetivos para próxima sesión
- Historial cronológico por paciente

### Dashboard
- Resumen del día
- Próxima cita programada
- Total de citas y completadas hoy
- Acceso rápido a funciones principales

## Tecnología

- **Frontend:** React 18 + TypeScript + Vite
- **Estilos:** Tailwind CSS
- **Iconos:** Lucide React
- **Enrutamiento:** React Router
- **Almacenamiento:** LocalStorage (datos solo en el navegador)

## Requisitos

- Node.js 16+
- npm o yarn

## Instalación

```bash
# Clonar repositorio
git clone <repo-url>
cd psynotes

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview
```

## Uso

1. **Registrarse:** Crea una cuenta con tu nombre profesional, especialidad y email
2. **Agregar Pacientes:** Crea tu lista de pacientes con información de contacto
3. **Programar Citas:** Crea citas desde el dashboard o calendario
4. **Completar Sesiones:** Marca citas como completadas y agrega notas
5. **Ver Historial:** Accede al perfil de cada paciente para ver toda la información

## Seguridad y Confidencialidad

### Importante - Disclaimer

⚠️ **Los datos se guardan de forma local en el navegador.**

- No sincroniza entre dispositivos
- Los datos se pierden si se limpia la caché del navegador
- No está respaldado en servidores remotos
- Usar solo para: Demostración, práctica privada pequeña, educación
- **NO usar para información clínica real sin respaldo**
- Se recomienda realizar copias de seguridad manuales

### Datos Protegidos

- Cada usuario solo puede acceder a sus propios datos
- Los datos se organizan por ID de usuario
- Las contraseñas se almacenan localmente (sin encriptación)
- Las notas de sesión son confidenciales y solo accesibles por el terapeuta

### Recomendaciones de Seguridad

1. Usa contraseñas seguras (mínimo 8 caracteres)
2. No compartas tu navegador con otros usuarios
3. Realiza backup periódico exportando tus datos
4. Limpia la caché solo cuando intentes eliminar datos permanentemente
5. Considera usar este software solo en dispositivos personales seguros

## Estructura de Datos

Los datos se almacenan en LocalStorage con las siguientes claves:

```
psynotes_users              - Lista de usuarios
psynotes_currentUser        - Usuario autenticado actual
psynotes_patients_[userId]  - Pacientes del usuario
psynotes_appointments_[userId] - Citas del usuario
psynotes_sessionNotes_[userId] - Notas de sesión del usuario
```

## Limitaciones Conocidas

- No hay sincronización entre dispositivos
- Los datos se pierden al limpiar el caché del navegador
- No hay recuperación de contraseñas
- No hay verificación de email
- No hay backup automático en la nube
- No hay videollamadas integradas
- No hay recordatorios por email/SMS
- No hay integración con calendarios externos

## Desarrollo

### Scripts Disponibles

```bash
npm run dev        # Inicia servidor de desarrollo
npm run build      # Build para producción
npm run preview    # Vista previa del build
npm run lint       # Verificar linting
npm run typecheck  # Verificar tipos TypeScript
```

### Estructura del Proyecto

```
src/
├── components/
│   ├── auth/
│   ├── patients/
│   ├── appointments/
│   ├── sessions/
│   ├── ui/
│   └── layout/
├── contexts/
│   └── AuthContext.tsx
├── pages/
│   ├── Login.tsx
│   ├── Register.tsx
│   ├── Dashboard.tsx
│   ├── Calendar.tsx
│   ├── Patients.tsx
│   └── PatientDetail.tsx
├── utils/
│   ├── storage.ts
│   └── dateUtils.ts
├── App.tsx
└── main.tsx
```

## Despliegue en Vercel

1. Push del código a GitHub
2. Conectar repositorio en Vercel
3. Vercel detectará automáticamente Vite
4. Deploy automático completado

No requiere variables de entorno especiales.

## Licencia

Este proyecto es de código abierto y está disponible bajo licencia MIT.

## Soporte

Para reportar problemas o sugerencias, contactar al desarrollador.

---

**Versión:** 1.0.0
**Última actualización:** Noviembre 2025
**Estado:** Producción
