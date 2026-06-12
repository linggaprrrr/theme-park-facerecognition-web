export type Lang = 'id' | 'en'

export const translations = {
  id: {
    // App
    app_name: 'Pencari Foto',
    home_label: 'Ke halaman utama',

    // Landing
    hero_title: 'Temukan Fotomu Sekarang',
    hero_subtitle: 'Scan wajahmu dan kami akan membantu menemukan foto-fotomu dari acara ini.',
    cta: 'Cari Fotoku',
    how_to_use: 'Cara Pakai',
    step1_title: 'Ambil selfie',
    step1_desc: 'Foto wajahmu pakai kamera atau unggah dari galeri.',
    step2_title: 'Pilih akurasi pencarian',
    step2_desc: 'Pilih seberapa luas pencarian foto yang kamu mau.',
    step3_title: 'Temukan & unduh',
    step3_desc: 'Foto yang cocok akan muncul. Pilih dan unduh sesukamu.',
    privacy_note: 'Selfiemu hanya digunakan untuk pencarian foto dan tidak disimpan.',

    // Scan screen
    scan_title: 'Foto Selfie',
    scan_subtitle: 'Pegang hp di depan wajahmu, kayak video call.',
    selfie_ready: 'Selfie siap!',
    selfie_good: 'Keren nih!',
    retake: 'Foto ulang',
    camera_starting: 'Mulai kamera...',
    camera_unavailable: 'Kamera nggak bisa dipakai. Upload selfie aja ya.',
    take_selfie: 'Ambil Selfie',
    upload_selfie: 'Upload Selfie',
    privacy_selfie: 'Selfiemu cuma buat nyari fotomu, aman kok.',

    // Accuracy
    accuracy_heading: 'Mau cari fotonya gimana?',
    high_accuracy_title: 'Akurasi Tinggi',
    high_accuracy_desc: 'Lebih sedikit foto, tapi kami sangat yakin itu kamu.',
    balanced_title: 'Seimbang',
    balanced_desc: 'Perpaduan antara akurasi dan hasil. Cocok untuk kebanyakan orang.',
    balanced_badge: 'Disarankan',
    wide_title: 'Pencarian Luas',
    wide_desc: 'Lebih banyak foto untuk dilihat. Beberapa mungkin menampilkan wajah mirip.',

    // Search button
    search_btn: 'Cari Foto',
    search_btn_disabled: 'Foto Selfie Dulu',

    // Progress
    progress_1: 'Lagi upload selfiemu...',
    progress_2: 'Lagi nyari di foto-foto acara...',
    progress_3: 'Bentar lagi nih...',
    progress_note: 'Biasanya cuma butuh beberapa detik kok.',

    // Results
    found_title: 'Ketemu nih!',
    found_subtitle_one: '1 foto ditemukan. Ketuk untuk pilih.',
    found_subtitle: (n: number) => `${n} foto ditemukan. Ketuk untuk pilih.`,
    search_again: 'Cari Lagi',

    // Match labels
    match_best: 'Paling Cocok',
    match_similar: 'Mirip',
    match_possible: 'Mungkin Cocok',

    // Download bar
    downloading: 'Lagi mengunduh...',
    download_selected: (n: number) => `Unduh yang Dipilih (${n})`,
    download_hint: 'Pilih foto dulu buat diunduh',
    download_all: (n: number) => `Semua (${n})`,

    // Empty state
    empty_title: 'Fotomu belum ketemu nih.',
    empty_subtitle: 'Tenang, coba beberapa hal ini ya:',
    tip_selfie: 'Coba selfie lagi',
    tip_wider: 'Pakai Pencarian Luas',
    tip_clear: 'Pastiin wajahmu kelihatan jelas dan terang',
    btn_wider: 'Cari Lagi dengan Pencarian Luas',
    btn_selfie: 'Coba Selfie Lagi',

    // Error state
    error_title: 'Ada yang error nih',
    error_subtitle: 'Pencariannya gagal. Cek koneksi internetmu terus coba lagi ya.',
    retry: 'Coba Lagi',
    start_over: 'Mulai dari Awal',

    // WhatsApp
    wa_message: 'Halo! Aku butuh bantuan buat nemuin foto acaraku.',
    wa_label: 'Butuh bantuan? Chat kami di WhatsApp',
  },

  en: {
    // App
    app_name: 'Photo Finder',
    home_label: 'Go to home',

    // Landing
    hero_title: 'Find Your Photos Instantly',
    hero_subtitle: "Scan your face and we'll help you find your photos from the event.",
    cta: 'Find My Photos',
    how_to_use: 'How to Use',
    step1_title: 'Take a selfie',
    step1_desc: 'Take a photo using your camera or upload from your gallery.',
    step2_title: 'Choose search accuracy',
    step2_desc: 'Choose how wide you want the photo search to be.',
    step3_title: 'Find & download',
    step3_desc: 'Matching photos will appear. Select and download as you like.',
    privacy_note: 'Your selfie is only used to search for photos and is not stored.',

    // Scan screen
    scan_title: 'Take a Selfie',
    scan_subtitle: 'Hold your phone in front of your face, like a video call.',
    selfie_ready: 'Selfie ready!',
    selfie_good: 'Looking good!',
    retake: 'Retake',
    camera_starting: 'Starting camera...',
    camera_unavailable: "Camera not available. Upload a selfie instead.",
    take_selfie: 'Take Selfie',
    upload_selfie: 'Upload Selfie',
    privacy_selfie: 'Your selfie is only used to search your photos.',

    // Accuracy
    accuracy_heading: 'How should we search?',
    high_accuracy_title: 'High Accuracy',
    high_accuracy_desc: "Fewer photos, but we're very sure it's you.",
    balanced_title: 'Balanced',
    balanced_desc: 'A good mix of accuracy and results. Works for most people.',
    balanced_badge: 'Recommended',
    wide_title: 'Wider Search',
    wide_desc: 'More photos to look through. Some may show similar faces.',

    // Search button
    search_btn: 'Search Photos',
    search_btn_disabled: 'Take a Selfie First',

    // Progress
    progress_1: 'Uploading your selfie...',
    progress_2: 'Looking through the event photos...',
    progress_3: 'Almost there...',
    progress_note: 'This usually takes a few seconds.',

    // Results
    found_title: 'Found you!',
    found_subtitle_one: '1 photo matched. Tap to select.',
    found_subtitle: (n: number) => `${n} photos matched. Tap to select.`,
    search_again: 'Search Again',

    // Match labels
    match_best: 'Best Match',
    match_similar: 'Similar',
    match_possible: 'Possible Match',

    // Download bar
    downloading: 'Downloading...',
    download_selected: (n: number) => `Download Selected (${n})`,
    download_hint: 'Select Photos to Download',
    download_all: (n: number) => `All (${n})`,

    // Empty state
    empty_title: "We couldn't find your photos yet.",
    empty_subtitle: "Don't worry — here are a few things that usually help:",
    tip_selfie: 'Try another selfie',
    tip_wider: 'Use Wider Search',
    tip_clear: 'Make sure your face is clear and well lit',
    btn_wider: 'Search Again with Wider Search',
    btn_selfie: 'Try Another Selfie',

    // Error state
    error_title: 'Something went wrong',
    error_subtitle: "We couldn't finish your search. Please check your connection and try again.",
    retry: 'Try Again',
    start_over: 'Start Over',

    // WhatsApp
    wa_message: 'Hi! I need help with finding my event photos.',
    wa_label: 'Need help? Chat with us on WhatsApp',
  },
} as const

export type Translations = typeof translations.id
