import { useState } from 'react';
import { CameraView, type CameraType, useCameraPermissions } from 'expo-camera';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ActionButton } from '@/components/ActionButton';
import { colors } from '@/constants/theme';

export default function CameraScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState<CameraType>('back');
  const { width, height } = useWindowDimensions();
  const isWide = width > 760;
  const isCompactLandscape = width > height && height < 520;

  if (!permission) {
    return (
      <SafeAreaView edges={['top']} style={styles.permissionScreen}>
        <View style={styles.permissionCard}>
          <Text style={styles.permissionEyebrow}>CAMERA ACCESS</Text>
          <Text style={styles.permissionTitle}>Menyiapkan kamera</Text>
          <Text style={styles.permissionDescription}>Memeriksa izin kamera perangkat...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (!permission.granted) {
    return (
      <SafeAreaView edges={['top']} style={styles.permissionScreen}>
        <View style={styles.permissionCard}>
          <Text style={styles.permissionEyebrow}>CAMERA ACCESS</Text>
          <Text style={styles.permissionTitle}>Izinkan akses kamera</Text>
          <Text style={styles.permissionDescription}>
            Berikan izin agar pratinjau kamera dapat ditampilkan.
          </Text>
          <ActionButton
            label="Izinkan Kamera"
            onPress={() => void requestPermission()}
          />
        </View>
      </SafeAreaView>
    );
  }

  function selectFacing(nextFacing: CameraType) {
    setFacing(nextFacing);
  }

  return (
    <SafeAreaView edges={['top']} style={styles.screen}>
      <View style={[styles.content, isWide && styles.wideContent]}>
        <View
          style={[
            styles.preview,
            isWide && styles.widePreview,
            isCompactLandscape && styles.compactPreview,
          ]}
        >
          <CameraView facing={facing} style={styles.camera} />
          <View pointerEvents="none" style={styles.previewLabel}>
            <Text style={styles.previewLabelText}>LIVE PREVIEW</Text>
          </View>
        </View>
        <View
          style={[
            styles.controls,
            isWide && styles.wideControls,
            isCompactLandscape && styles.compactControls,
          ]}
        >
          <Text style={styles.controlsTitle}>Pilih kamera</Text>
          {!isCompactLandscape ? (
            <Text style={styles.controlsDescription}>
              Ganti antara kamera belakang dan depan.
            </Text>
          ) : null}
          <View style={styles.options}>
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ selected: facing === 'back' }}
              onPress={() => selectFacing('back')}
              style={({ pressed }) => [
                styles.option,
                facing === 'back' && styles.optionSelected,
                pressed && styles.optionPressed,
              ]}
            >
              <Text style={[styles.optionText, facing === 'back' && styles.optionTextSelected]}>
                Belakang
              </Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ selected: facing === 'front' }}
              onPress={() => selectFacing('front')}
              style={({ pressed }) => [
                styles.option,
                facing === 'front' && styles.optionSelected,
                pressed && styles.optionPressed,
              ]}
            >
              <Text style={[styles.optionText, facing === 'front' && styles.optionTextSelected]}>
                Depan
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  permissionScreen: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: colors.background,
  },
  permissionCard: {
    width: '100%',
    maxWidth: 440,
    alignSelf: 'center',
    gap: 14,
    padding: 24,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 24,
    backgroundColor: colors.surface,
  },
  permissionEyebrow: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.1,
  },
  permissionTitle: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '800',
  },
  permissionDescription: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 22,
  },
  screen: {
    flex: 1,
    padding: 16,
    backgroundColor: colors.background,
  },
  content: {
    width: '100%',
    flex: 1,
    alignSelf: 'center',
    gap: 16,
  },
  wideContent: {
    maxWidth: 1080,
    flexDirection: 'row',
    alignItems: 'center',
  },
  preview: {
    flex: 1,
    minHeight: 280,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 24,
    backgroundColor: '#14283F',
  },
  widePreview: {
    aspectRatio: 4 / 3,
    minHeight: 360,
    maxHeight: 680,
  },
  compactPreview: {
    minHeight: 180,
  },
  camera: {
    flex: 1,
  },
  previewLabel: {
    position: 'absolute',
    top: 14,
    left: 14,
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: 'rgba(24, 49, 79, 0.72)',
  },
  previewLabelText: {
    color: colors.surface,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  controls: {
    gap: 8,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 22,
    backgroundColor: colors.surface,
  },
  wideControls: {
    width: 270,
    flexShrink: 0,
    justifyContent: 'center',
  },
  compactControls: {
    gap: 5,
    padding: 12,
  },
  controlsTitle: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '800',
  },
  controlsDescription: {
    marginBottom: 4,
    color: colors.muted,
    fontSize: 13,
    lineHeight: 19,
  },
  options: {
    flexDirection: 'row',
    gap: 8,
  },
  option: {
    minHeight: 48,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    backgroundColor: colors.background,
  },
  optionSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  optionPressed: {
    opacity: 0.8,
  },
  optionText: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '700',
  },
  optionTextSelected: {
    color: colors.surface,
  },
});
