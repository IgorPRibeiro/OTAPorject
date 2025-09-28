import RNFS from 'react-native-fs';
import RNRestart from 'react-native-restart';
import { Alert } from 'react-native';

const SERVER_URL = 'http://192.168.0.26:3000'; // ou IP real
const MANIFEST_URL = `${SERVER_URL}/manifest.json`;

const BUNDLE_FILE = `${RNFS.DocumentDirectoryPath}/index.android.bundle`;

export async function checkForOTAUpdate() {
  try {
    const localVersion = require('./version.json').version;

    const response = await fetch(MANIFEST_URL);

    const manifest = await response.json();
    const remoteVersion = manifest.version;
    const bundleUrl = manifest.bundleUrl;

    if (remoteVersion !== localVersion) {
      const bundleContent = await fetch(bundleUrl).then(res => res.text());

      await RNFS.writeFile(BUNDLE_FILE, bundleContent, 'utf8');

      Alert.alert(
        'Atualização disponível',
        'O app será reiniciado para aplicar a nova versão.',
        [
          {
            text: 'OK',
            onPress: () => {
              RNRestart.Restart();
            },
          },
        ],
      );
    } else {
      console.log('Nenhuma atualização encontrada');
    }
  } catch (err) {
    console.log('Erro ao verificar atualização:', err);
  }
}
