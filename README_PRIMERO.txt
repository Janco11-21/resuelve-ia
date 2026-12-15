RESUELVE - Proyecto Android + IA real (base preparada)

Qué incluye:
- App Flutter Android con chat, envío de texto y selección de imagen.
- Backend Node.js que conecta con la API de OpenAI de forma segura.
- Análisis de fotos enviadas en el chat.
- Instrucciones para configurar, probar y compilar.

IMPORTANTE:
El proyecto no está online ni tiene una clave API incluida. Para respuestas reales:
1) Crear una cuenta en la plataforma de API de OpenAI y añadir saldo/facturación si corresponde.
2) Configurar OPENAI_API_KEY solo en el backend (nunca en la app).
3) Publicar el backend en un servicio hosting HTTPS.
4) Poner la URL del backend en android_app/lib/main.dart.
5) Compilar la app Flutter como APK o AAB.

Requisitos para compilar:
- Flutter SDK
- Android Studio / Android SDK
- Node.js 20+ para backend

El backend usa el endpoint Responses API. Revisa documentación actual del proveedor antes de producción.

DEPLOY AUTOMATICO EN RENDER:
- Sube el contenido completo de esta carpeta a un repositorio privado de GitHub.
- En Render, crea un Blueprint y conecta ese repositorio; Render detectará render.yaml.
- Cuando te pida OPENAI_API_KEY, pega la clave solo en el panel Environment de Render.
- Tras desplegar, copia la URL HTTPS del servicio y prueba URL/health.
- Sustituye backendUrl en android_app/lib/main.dart por URL + /chat.
- Para Android: desde android_app ejecuta flutter pub get y flutter build apk --release.
Nota: el plan gratuito puede suspender el servicio por inactividad; la primera petición puede tardar.
No publiques el repositorio con una clave real ni la añadas a archivos del proyecto.
