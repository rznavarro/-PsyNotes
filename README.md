# FisioTrack

Sistema minimalista de gestión de pacientes para fisioterapeutas. Permite registrar pacientes, sesiones de tratamiento y el seguimiento de la evolución del tratamiento.

## Características

- **Autenticación local**: Registro e inicio de sesión con email y contraseña
- **Gestión de pacientes**: Crear, editar y eliminar pacientes con información básica
- **Registro de sesiones**: Documentar sesiones de tratamiento con fecha, duración, ejercicios y notas
- **Seguimiento de evolución**: Ver el progreso cronológico de los pacientes (mejor, igual, peor)
- **Datos persistentes**: Toda la información se guarda localmente en el navegador

## Tecnología

- Vite + React 18
- TypeScript
- Tailwind CSS
- Lucide React (iconos)
- React Router v6
- localStorage (persistencia de datos)

## Instalación

```bash
npm install
```

## Desarrollo

```bash
npm run dev
```

La aplicación se abrirá en `http://localhost:5173`

## Build

```bash
npm run build
```

Los archivos compilados se encuentran en la carpeta `dist/`

## Estructura de datos

Todos los datos se guardan en localStorage del navegador:

- `fisiotrack_users`: Lista de usuarios registrados
- `fisiotrack_currentUser`: Usuario actualmente autenticado
- `fisiotrack_patients_[userId]`: Pacientes del usuario
- `fisiotrack_sessions_[userId]`: Sesiones del usuario

## Uso

1. **Registro**: Crea una cuenta con tu nombre, email y contraseña
2. **Crear paciente**: Desde el dashboard, agrega un nuevo paciente con datos básicos
3. **Registrar sesión**: Desde el perfil del paciente, documenta cada sesión de tratamiento
4. **Ver evolución**: Consulta la línea de tiempo para ver el progreso del paciente

## Nota de seguridad

Este sistema almacena datos localmente en el navegador del usuario. No está pensado para manejar información sensible real. Las contraseñas se guardan sin hash en localStorage únicamente para esta demostración. Para aplicaciones en producción, siempre usa un backend seguro con autenticación y almacenamiento cifrado.

## Deployment en Vercel

El proyecto está configurado para deployarse en Vercel:

```bash
vercel
```

O conecta tu repositorio de GitHub a Vercel y deployará automáticamente.

## Licencia

MIT
