import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import * as Location from 'expo-location';

import { ActionButton } from '@/components/ActionButton';
import { AppScreen } from '@/components/AppScreen';
import { InfoCard, InfoRow, Notice } from '@/components/InfoCard';
import { colors } from '@/constants/theme';

export default function LocationScreen() {
  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function getLocation() {
    setIsLoading(true);
    setLocation(null);
    setErrorMessage(null);

    try {
      const { status, canAskAgain } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setErrorMessage(
          canAskAgain
            ? 'Izin lokasi ditolak. Izinkan akses lokasi untuk mencoba kembali.'
            : 'Izin lokasi ditolak. Aktifkan akses lokasi melalui pengaturan perangkat.',
        );
        return;
      }

      const currentLocation = await Location.getCurrentPositionAsync({});
      setLocation(currentLocation);
    } catch (error) {
      const detail = error instanceof Error ? error.message : 'Kesalahan tidak diketahui.';
      setErrorMessage(`Lokasi tidak dapat diambil: ${detail}`);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <AppScreen
      description="Minta foreground permission, ambil posisi perangkat, lalu tampilkan koordinatnya."
      eyebrow="Codelab 1 · expo-location"
      title="Lokasi perangkat"
    >
      <View style={styles.content}>
        <InfoCard>
          <Text style={styles.panelTitle}>Periksa lokasi Anda</Text>
          <Text style={styles.panelDescription}>
            Ambil posisi perangkat dan tampilkan koordinat GPS terbaru.
          </Text>
          <ActionButton
            label="Ambil Lokasi"
            loading={isLoading}
            loadingLabel="Mengambil lokasi..."
            onPress={() => void getLocation()}
          />
          {errorMessage ? <Notice message={errorMessage} tone="error" /> : null}
        </InfoCard>
        {location ? (
          <InfoCard>
            <InfoRow label="Latitude" value={location.coords.latitude.toFixed(6)} />
            <InfoRow label="Longitude" value={location.coords.longitude.toFixed(6)} />
            <InfoRow
              label="Accuracy"
              value={
                location.coords.accuracy === null
                  ? 'Tidak tersedia'
                  : `${location.coords.accuracy.toFixed(1)} meter`
              }
            />
          </InfoCard>
        ) : !errorMessage && !isLoading ? (
          <Notice message="Koordinat akan muncul di sini setelah lokasi berhasil diambil." />
        ) : null}
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: 16,
  },
  panelTitle: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '800',
  },
  panelDescription: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 20,
  },
});
