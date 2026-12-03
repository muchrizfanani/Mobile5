import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { AppScreen } from '@/components/AppScreen';
import { colors } from '@/constants/theme';

const codelabs = [
  {
    description: 'Minta izin lokasi dan tampilkan latitude, longitude, serta accuracy.',
    href: '/location' as const,
    number: '01',
    title: 'Location / GPS',
  },
  {
    description: 'Pilih file dan periksa nama, ukuran, MIME type, serta URI-nya.',
    href: '/document' as const,
    number: '02',
    title: 'Document Picker',
  },
  {
    description: 'Minta izin kamera, lihat preview, dan berganti kamera depan-belakang.',
    href: '/camera' as const,
    number: '03',
    title: 'Camera Access',
  },
];

export default function HomeScreen() {
  const { width } = useWindowDimensions();
  const cardWidth = width >= 960 ? '31.6%' : width >= 640 ? '48.5%' : '100%';

  return (
    <AppScreen
      description="Praktik akses fitur perangkat native menggunakan library Expo, mengikuti Modul 5."
      eyebrow="Pemrograman Mobile · Modul 5"
      title="Device Access"
    >
      <View style={styles.list}>
        {codelabs.map((codelab) => (
          <Link key={codelab.number} href={codelab.href} asChild>
            <Pressable
              accessibilityRole="button"
              style={({ pressed }) => [
                styles.card,
                { width: cardWidth },
                pressed && styles.cardPressed,
              ]}
            >
              <View style={styles.cardHeader}>
                <View style={styles.number}>
                  <Text style={styles.numberText}>{codelab.number}</Text>
                </View>
                <Text style={styles.arrow}>↗</Text>
              </View>
              <Text style={styles.cardTitle}>{codelab.title}</Text>
              <Text style={styles.cardDescription}>{codelab.description}</Text>
            </Pressable>
          </Link>
        ))}
      </View>
      <Text style={styles.footnote}>
        Fitur perangkat akan meminta izin saat diperlukan. Uji kamera pada perangkat fisik.
      </Text>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  list: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  card: {
    minHeight: 158,
    justifyContent: 'space-between',
    gap: 10,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 22,
    backgroundColor: colors.surface,
  },
  cardPressed: {
    borderColor: colors.primary,
    backgroundColor: colors.subtle,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  number: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    backgroundColor: colors.subtle,
  },
  numberText: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: '800',
  },
  cardTitle: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '800',
  },
  cardDescription: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 19,
  },
  arrow: {
    color: colors.primary,
    fontSize: 22,
    fontWeight: '700',
  },
  footnote: {
    marginTop: 18,
    color: colors.muted,
    fontSize: 12,
    lineHeight: 18,
    textAlign: 'center',
  },
});
