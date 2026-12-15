# RESUELVE — Android MVP

Proyecto Flutter inicial para una app de asistente cotidiano.

## Incluye
- Inicio con acceso a IA, foto, servicios, recordatorios y ahorro
- Chat visual de asistente (demo local)
- Recordatorios de ejemplo
- Pantalla de servicios cercanos (demo)
- Logo simple vectorial dibujado en la interfaz

## Para ejecutar
1. Instala Flutter: https://flutter.dev
2. En terminal: `flutter create resuelve`
3. Sustituye `resuelve/lib/main.dart` por el `lib/main.dart` de este proyecto.
4. Ejecuta: `flutter run`

## Para publicar en Google Play
- Necesitas una cuenta de desarrollador de Google Play Console y completar sus requisitos.
- Configurar icono, privacidad, permisos, clasificación por edades y ficha de tienda.
- Crear una compilación firmada AAB con `flutter build appbundle`.
- La IA real, análisis de fotos y datos sincronizados requieren conectar un backend/API y revisar costes y privacidad.

Este proyecto es un prototipo funcional de interfaz; no incluye todavía un proveedor de IA ni un directorio real de profesionales.
