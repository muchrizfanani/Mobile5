import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';

import { ActionButton } from '@/components/ActionButton';
import { AppScreen } from '@/components/AppScreen';
import { InfoCard, InfoRow, Notice } from '@/components/InfoCard';
import { colors } from '@/constants/theme';

export default function DocumentScreen() {
  const [document, setDocument] = useState<DocumentPicker.DocumentPickerAsset | null>(null);
  const [isPicking, setIsPicking] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  async function pickDocument() {
    setIsPicking(true);
    setErrorMessage(null);
    setNotice(null);

    try {
      const result = await DocumentPicker.getDocumentAsync({
        copyToCacheDirectory: true,
        multiple: false,
      });

      if (result.canceled) {
        setNotice('Pemilihan dibatalkan. Data file sebelumnya tetap dipertahankan.');
        return;
      }

      const selectedDocument = result.assets[0];
      if (!selectedDocument) {
        throw new Error('Document picker tidak mengembalikan data file.');
      }

      setDocument(selectedDocument);
      setNotice('Dokumen berhasil dipilih.');
    } catch (error) {
      const detail = error instanceof Error ? error.message : 'Kesalahan tidak diketahui.';
      setErrorMessage(`Dokumen tidak dapat dipilih: ${detail}`);
    } finally {
      setIsPicking(false);
    }
  }

  return (
    <AppScreen
      description="Pilih satu dokumen melalui system picker dan periksa metadata file yang dikembalikan."
      eyebrow="Codelab 2 · expo-document-picker"
      title="Pilih dokumen"
    >
      <View style={styles.content}>
        <InfoCard>
          <Text style={styles.panelTitle}>Pilih satu file</Text>
          <Text style={styles.panelDescription}>
            Buka pemilih dokumen untuk melihat metadata file yang dipilih.
          </Text>
          <ActionButton
            label="Pilih Dokumen"
            loading={isPicking}
            loadingLabel="Membuka pemilih..."
            onPress={() => void pickDocument()}
          />
          {errorMessage ? <Notice message={errorMessage} tone="error" /> : null}
          {notice ? <Notice message={notice} /> : null}
        </InfoCard>
        {document ? (
          <InfoCard>
            <InfoRow label="Nama File" value={document.name} />
            <InfoRow
              label="Ukuran"
              value={document.size == null ? 'Tidak diketahui' : `${document.size} bytes`}
            />
            <InfoRow label="MIME Type" value={document.mimeType ?? 'Tidak diketahui'} />
            <InfoRow label="URI" selectable value={document.uri} />
          </InfoCard>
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
