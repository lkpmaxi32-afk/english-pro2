// Ajusta el AndroidManifest.xml que genera Capacitor:
// - permiso de micrófono (para practicar hablando)
// - visibilidad del servicio de reconocimiento de voz (Android 11+)
// - orientación vertical
const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, '..', 'android', 'app', 'src', 'main', 'AndroidManifest.xml');
if (!fs.existsSync(file)) {
  console.error('No se encontró ' + file + '. Corré primero: npx cap add android');
  process.exit(1);
}

let xml = fs.readFileSync(file, 'utf8');
const add = [];

['android.permission.RECORD_AUDIO', 'android.permission.MODIFY_AUDIO_SETTINGS'].forEach((p) => {
  if (!xml.includes(p)) add.push('    <uses-permission android:name="' + p + '" />');
});

if (!xml.includes('android.speech.RecognitionService')) {
  add.push(
    '    <queries>\n' +
      '        <intent>\n' +
      '            <action android:name="android.speech.RecognitionService" />\n' +
      '        </intent>\n' +
      '    </queries>'
  );
}

if (add.length) {
  xml = xml.replace('</manifest>', add.join('\n') + '\n</manifest>');
}

if (!xml.includes('android:screenOrientation')) {
  xml = xml.replace('<activity', '<activity\n            android:screenOrientation="portrait"');
}

fs.writeFileSync(file, xml);
console.log('AndroidManifest.xml actualizado.');
