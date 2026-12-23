# mpjs-rutinario-app

> 🚧 **Estado del proyecto:** En desarrollo activo.

**mpjs-rutinario-app** es una aplicación móvil para la gestión de **rutinas diarias, hábitos, objetivos personales y eventos importantes**, construida con **React Native, Expo, TypeScript y SQLite**.

El objetivo principal es conectar tus **tareas diarias** con tus **hábitos** y estos con tus **objetivos personales** (`Tareas → Hábitos → Objetivos`) para llevar un seguimiento real de tu constancia: cada vez que completas una tarea vinculada a un hábito, el progreso se registra de forma local en tu dispositivo y actualiza automáticamente el porcentaje de avance del objetivo asociado. Además, incluye un calendario dedicado para eventos importantes con recordatorios mediante notificaciones locales.

## ✨ Funcionalidades

- **Usuario:** Vista modular con tres secciones principales:
  - **Perfil / Lo que pensas de vos:** Nombre y frases personales divididas por saltos de línea, mostrando las primeras 2 con un botón desplegable para ver el resto.
  - **Tareas de hoy:** Resumen en tiempo real (total, hechas, pendientes) y acceso directo a la vista diaria.
  - **Objetivos:** Creación, edición y eliminación de objetivos desde un modal dedicado, con barra de progreso calculada dinámicamente según las tareas completadas vs. totales de los hábitos vinculados.
- **Rutinario:** Calendario para elegir cualquier fecha (actual o futura) y gestionar las tareas del día (nombre, descripción, estado hecha/pendiente y vinculación opcional con un hábito).
- **Hábitos:** Lista de hábitos ordenados por prioridad (Alta, Media, Baja), con pantalla de detalle para editar, eliminar, vincular opcionalmente a un objetivo y consultar el progreso real (tareas completadas, pendientes, última vez realizado e historial).
- **Eventos importantes:** Calendario separado para agendar eventos (con soporte de recurrencia) y recordatorios mediante notificaciones locales.
- **Ajustes:**
  - Edición de nombre y **administrador dinámico de frases** (agregar, editar y quitar frases individuales antes de guardar en SQLite).
  - **Modo oscuro completo** gestionado mediante `ThemeContext`.

## 🛠️ Tecnologías

- **React Native** + **Expo**
- **TypeScript**
- **Expo Router** (navegación por archivos con 5 tabs y pantallas fuera del tab)
- **expo-sqlite** (base de datos local `rutinario.db` con claves foráneas y `ON DELETE SET NULL`)
- **expo-notifications** (notificaciones locales)
- **react-native-calendars** (calendarios visuales)
- **react-native-svg** + **react-native-svg-transformer** (íconos SVG personalizados)


