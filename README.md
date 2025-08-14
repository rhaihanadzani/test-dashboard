# Next.js Firebase Admin Dashboard

Dashboard admin modern yang dibangun dengan **Next.js**, **Ant Design**, dan **Firebase Authentication**.

## 🚀 Memulai dengan Cepat

### Persyaratan

- Node.js **v18** atau lebih baru
- npm
- Akun Firebase

---

### 1. Setup Project Firebase

1. Buka [Firebase Console](https://console.firebase.google.com/).
2. Buat project baru.
3. Aktifkan Authentication:
   - Masuk ke **Build → Authentication → Sign-in method**.
   - Aktifkan metode **Email/Password**.

---

### 2. Dapatkan Konfigurasi Firebase

1. Masuk ke **Project Settings** di Firebase.
2. Di bagian **Your apps**, pilih **Web App (</>)**.
3. Salin konfigurasi berikut:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID",
};
```

### 3. Konfigurasi Environment Variables

Buat file `.env.local` di root proyek, lalu isi dengan konfigurasi berikut:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=YOUR_API_KEY
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=YOUR_AUTH_DOMAIN
NEXT_PUBLIC_FIREBASE_PROJECT_ID=YOUR_PROJECT_ID
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=YOUR_STORAGE_BUCKET
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=YOUR_SENDER_ID
NEXT_PUBLIC_FIREBASE_APP_ID=YOUR_APP_ID

NEXT_PUBLIC_API_URL=http://localhost:8001
```

### 4. Install Dependencies

Pastikan Anda berada di folder proyek, lalu jalankan:

```bash
npm install
```

### 5. Run the App

Jalankan perintah berikut untuk menjalankan aplikasi:

```bash
npm run dev
```
