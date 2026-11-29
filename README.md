# English Pro - Inglés para Programadores

App de Android para aprender inglés de programación y testing. Es una web app (HTML, CSS y JavaScript en `www/index.html`) empaquetada con Capacitor 6.

## Cómo conseguir el APK (sin instalar nada en tu compu)

1. Creá un repositorio nuevo en GitHub (puede ser privado).
2. Subí todo el contenido de esta carpeta, **incluida la carpeta oculta `.github`**. Lo más seguro es hacerlo con git:

   ```bash
   git init
   git add .
   git commit -m "English Pro"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/TU_REPO.git
   git push -u origin main
   ```

   Si subís los archivos arrastrándolos en la web de GitHub, revisá después que exista `.github/workflows/build-apk.yml`.
3. Entrá a la pestaña **Actions** del repositorio. El flujo **Build APK** corre solo con cada push. También podés lanzarlo a mano con **Run workflow**.
4. Cuando termine (tarda unos 5 a 10 minutos), abrí la ejecución y bajá el archivo **english-pro-apk** desde la sección *Artifacts*. Adentro está `app-debug.apk`.
5. Copiá el APK al celular e instalalo. Android te va a pedir permiso para instalar apps de fuentes desconocidas.

## Qué hace el flujo de GitHub Actions

Usa Node 20, Java 17 (Temurin) y **Gradle 8.9**. Instala las dependencias, crea el proyecto Android con `npx cap add android`, genera íconos y pantalla de carga desde `assets/`, agrega el permiso de micrófono (`scripts/patch-android.js`), sincroniza y compila con `gradle assembleDebug`. Al final sube el APK con `actions/upload-artifact@v4`.

## Micrófono

Para practicar hablando se usa el plugin `@capacitor-community/speech-recognition`, que depende del reconocimiento de voz de Google del celular. La primera vez Android pide permiso de micrófono. Si no funciona, la app permite escribir la frase.

## Cambiar la app

- Editá `www/index.html` y hacé push: GitHub vuelve a compilar el APK.
- Nombre e identificador: `capacitor.config.json` (`appName` y `appId`).
- Íconos: reemplazá los PNG de `assets/` (1024 px; la pantalla de carga, 2732 px).

## Probarla en tu compu (opcional)

Con Node 20 y Android Studio instalados:

```bash
npm install
npx cap add android
npm run android:assets
npm run android:patch
npx cap sync android
npx cap open android
```

## Límites

- El APK es de **debug**: sirve para instalar en tu celular. Para publicarlo en Google Play hace falta un APK o AAB firmado con tu propia clave.
- Tu progreso (puntos, racha, palabras guardadas) queda en el almacenamiento de la app. Si la desinstalás, se borra.
- La búsqueda de palabras fuera de la lista incluida (unos 40 términos de QA, Salesforce y Agentforce) no está disponible en el APK.
- Los avisos de llamada y de ofertas aparecen dentro de la app; no son notificaciones del sistema.
- Las tipografías se bajan de Google Fonts. Sin internet se usa la tipografía del sistema.
