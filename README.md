# Modul 5 — Device Access

Aplikasi latihan mandiri untuk Codelab 1–3 pada PDF Modul 5, dibuat dengan React Native, Expo, TypeScript, dan Expo Router.

## Menjalankan aplikasi

```sh
npm install
npx expo start --go
```

Pindai QR code dengan Expo Go. Alternatifnya, jalankan `npm run android`, `npm run ios`, atau `npm run web`.

## Isi codelab

- **UI responsif:** halaman pilihan codelab menggunakan kartu adaptif, dengan konten yang dibatasi lebarnya pada tablet/web dan warna utama biru muda.
- **Location / GPS:** meminta izin lokasi saat aplikasi digunakan dan menampilkan latitude, longitude, serta accuracy. Hasil hanya dirender sesudah tersedia.
- **Document Picker:** membuka pemilih dokumen sistem, mengabaikan hasil yang dibatalkan tanpa menghapus pilihan sebelumnya, dan menampilkan nama, ukuran (bytes), MIME type, serta URI.
- **Camera:** menangani permission kamera, menampilkan `CameraView` dengan ukuran fleksibel, dan berganti antara kamera belakang dan depan. Preview dilepas ketika layar kamera tidak aktif.

## Pengujian perangkat

Uji lokasi dan kamera pada ponsel atau simulator dengan permission lokasi/kamera diaktifkan. Kamera perangkat tidak tersedia di sebagian besar simulator; perilaku pemilih dokumen bisa berbeda antarplatform. Cobalah juga menolak permission, membatalkan pemilihan dokumen, dan memilih dokumen setelahnya.

Permission iOS/Android dikonfigurasi melalui plugin Expo di `app.json`; perubahan konfigurasi native memerlukan build baru jika menjalankan development build.
