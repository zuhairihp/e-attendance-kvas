# e-Attendance KVAS

Aplikasi web (PWA) untuk portal kehadiran Kolej Vokasional Alor Setar. Boleh dipasang pada Android.

Repo ini mengandungi antaramuka sahaja. Data pelajar, kata laluan dan kod pelayan kekal dalam Google Sheets dan Apps Script.

## Sambungkan kepada sistem
1. Pasang `Code.gs` dan `Index.html` V2.10 dalam Apps Script, kemudian deploy sebagai Web app (Execute as: Me, Who has access: Anyone).
2. Tampal URL `/exec` dalam `config.js`.
3. Settings > Pages > Deploy from a branch > `main` / root.

## Pasang pada Android
1. Buka pautan GitHub Pages dalam Chrome.
2. Tekan **Pasang aplikasi**, atau menu ⋮ > **Tambah pada skrin utama** > **Pasang**.
3. Benarkan kamera semasa imbasan pertama.
