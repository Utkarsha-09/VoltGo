
import {
    CameraView,
    useCameraPermissions,
} from 'expo-camera';
import { useState } from 'react';
import {
    Platform,
    Pressable,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const GREEN = '#B8F34A';
const DARK = '#101812';

export default function ScanScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scannedData, setScannedData] = useState<string | null>(null);

  if (!permission) {
    return (
      <View style={styles.container}>
        <Text style={styles.message}>Checking camera permission...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.permissionContent}>
          <Text style={styles.bolt}>ϟ</Text>
          <Text style={styles.heading}>Camera access needed</Text>
          <Text style={styles.description}>
            VoltGo needs camera access to scan charging station QR codes.
          </Text>

          <Pressable
            style={styles.primaryButton}
            onPress={requestPermission}
          >
            <Text style={styles.primaryButtonText}>
              Allow Camera Access
            </Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.eyebrow}>CONNECT & CHARGE</Text>
        <Text style={styles.heading}>Scan QR Code</Text>
        <Text style={styles.description}>
          Scan the QR code displayed on a compatible charging station.
        </Text>

        <View style={styles.cameraContainer}>
          {Platform.OS !== 'web' ? (
            <CameraView
              style={styles.camera}
              facing="back"
              barcodeScannerSettings={{
                barcodeTypes: ['qr'],
              }}
              onBarcodeScanned={
                scannedData
                  ? undefined
                  : ({ data }) => setScannedData(data)
              }
            />
          ) : (
            <View style={styles.webPlaceholder}>
              <Text style={styles.bolt}>▦</Text>
              <Text style={styles.message}>
                Camera scanning is best tested on a physical device.
              </Text>
            </View>
          )}

          {!scannedData && Platform.OS !== 'web' && (
            <View style={styles.scanFrame} pointerEvents="none">
              <View style={styles.cornerTopLeft} />
              <View style={styles.cornerTopRight} />
              <View style={styles.cornerBottomLeft} />
              <View style={styles.cornerBottomRight} />
            </View>
          )}
        </View>

        {scannedData ? (
          <View style={styles.resultCard}>
            <Text style={styles.resultTitle}>QR code detected!</Text>
            <Text style={styles.resultDescription}>
              Scanned content:
            </Text>
            <Text style={styles.resultData}>{scannedData}</Text>

            <Text style={styles.resultNote}>
              This code has not been verified as a VoltGo charger.
            </Text>

            <Pressable
              style={styles.primaryButton}
              onPress={() => setScannedData(null)}
            >
              <Text style={styles.primaryButtonText}>
                Scan Again
              </Text>
            </Pressable>
          </View>
        ) : (
          <Text style={styles.instruction}>
            Position the QR code inside the scanning frame.
          </Text>
        )}

        <View style={styles.securityNote}>
          <Text style={styles.securityText}>
            Only proceed with verified charging stations.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: DARK,
  },
  content: {
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
    padding: 22,
    paddingBottom: 100,
  },
  permissionContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 25,
  },
  eyebrow: {
    color: GREEN,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  heading: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: '800',
    marginTop: 10,
  },
  description: {
    color: '#A1ADA3',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 10,
    textAlign: 'center',
  },
  bolt: {
    color: GREEN,
    fontSize: 65,
    marginBottom: 15,
  },
  cameraContainer: {
    height: 330,
    marginTop: 28,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#202B23',
    position: 'relative',
  },
  camera: {
    flex: 1,
  },
  scanFrame: {
    position: 'absolute',
    width: 220,
    height: 220,
    alignSelf: 'center',
    top: 55,
  },
  cornerTopLeft: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 35,
    height: 35,
    borderTopWidth: 4,
    borderLeftWidth: 4,
    borderColor: GREEN,
  },
  cornerTopRight: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 35,
    height: 35,
    borderTopWidth: 4,
    borderRightWidth: 4,
    borderColor: GREEN,
  },
  cornerBottomLeft: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: 35,
    height: 35,
    borderBottomWidth: 4,
    borderLeftWidth: 4,
    borderColor: GREEN,
  },
  cornerBottomRight: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 35,
    height: 35,
    borderBottomWidth: 4,
    borderRightWidth: 4,
    borderColor: GREEN,
  },
  webPlaceholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 25,
  },
  message: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontSize: 13,
  },
  instruction: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontSize: 12,
    marginTop: 22,
  },
  primaryButton: {
    backgroundColor: GREEN,
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 12,
    marginTop: 22,
  },
  primaryButtonText: {
    color: DARK,
    fontSize: 13,
    fontWeight: '800',
  },
  resultCard: {
    backgroundColor: '#202B23',
    borderRadius: 15,
    padding: 18,
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#344337',
  },
  resultTitle: {
    color: GREEN,
    fontSize: 17,
    fontWeight: '800',
  },
  resultDescription: {
    color: '#A1ADA3',
    fontSize: 11,
    marginTop: 12,
  },
  resultData: {
    color: '#FFFFFF',
    fontSize: 12,
    marginTop: 8,
  },
  resultNote: {
    color: '#F5B477',
    fontSize: 11,
    marginTop: 12,
  },
  securityNote: {
    backgroundColor: '#202B23',
    padding: 14,
    borderRadius: 12,
    marginTop: 25,
  },
  securityText: {
    color: '#A1ADA3',
    fontSize: 10,
    textAlign: 'center',
  },
});
