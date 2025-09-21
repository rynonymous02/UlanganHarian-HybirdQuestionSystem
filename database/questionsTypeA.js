// Database for Type A Questions
// Easy to customize questions and answers
const questionsTypeA = [
    {
        id: 1,
        question: "Dalil dari Al-Qur’an tentang keutamaan mencari ilmu terdapat dalam surah berikut, kecuali …",
        options: ["Al-Mujadalah: 11", "Az-Zumar: 9", "Ar-Rahman: 33", "Al-Baqarah: 255"],
        correctAnswer: 'D'
    },
    {
        id: 2,
        question: "Waqaf yang hukumnya harus berhenti adalah …",
        options: ["Waqaf Jaiz", "Waqaf Lazim", "Waqaf Aula", "Washal Aula"],
        correctAnswer: 'A'
    },
    {
        id: 3,
        question: "Fenomena bencana alam sering dianggap “peringatan kecil menuju kiamat”. Pandangan ini sesuai karena …",
        options: ["Bencana adalah bagian dari kiamat kubra", "Bencana tidak ada hubungannya dengan kiamat", "Bencana termasuk tanda kiamat sugra", "Bencana menunjukkan hari kiamat sudah dekat besok"],
        correctAnswer: 'C'
    },
    {
        id: 4,
        question: "Perbedaan antara Yaumul Mahsyar dan Yaumul Hisab adalah",
        options: ["Mahsyar: tempat berkumpul, Hisab: perhitungan amal", "Mahsyar: perhitungan amal, Hisab: berkumpul", "Mahsyar: surga & neraka, Hisab: pembalasan", "Mahsyar: timbangan amal, Hisab: pertanggungjawaban"],
        correctAnswer: 'A'
    },
    {
        id: 5,
        question: "Menurut hadits riwayat Anas bin Malik, siapa yang keluar dalam rangka menuntut ilmu …",
        options: ["Akan dimudahkan rezekinya", "Termasuk berjihad di jalan Allah", "Mendapat pahala shalat", "Dijamin masuk surga"],
        correctAnswer: 'B'
    },
    {
        id: 6,
        question: "Dalil tentang adanya kiamat terdapat dalam surah …",
        options: ["An-Nisa: 78", "Al-Baqarah: 156", "Al-Maidah: 5", "Al-Hajj: 22"],
        correctAnswer: 'D'
    },
    {
        id: 7,
        question: "Pada surat Al-Hajj ayat 22 menjelaskan juga nama hari kiamat yaitu",
        options: ["As-Sa'ah", "Al-Waqiah", "At-Tammah", "Al-Haqqah"],
        correctAnswer: 'A'
    },
    {
        id: 8,
        question: "Apa saja contoh kiamat sugro?",
        options: ["Munculnya Dajjal", "Gempa Bumi", "Matahari Terbit Dari Timur", "Kematian Dajjal"],
        correctAnswer: 'B'
    },
    {
        id: 9,
        question: "Arti kata طَرِيقًا إِلَى الْجَنَّةِ adalah …",
        options: ["Jalan menuju Kesuksesan", "Jalan mencari dunia", "Jalan menuju surga", "Jalan menuju ilmu"],
        correctAnswer: 'C'
    },
    {
        id: 10,
        question: "Dalam tajwid, bacaan mad jaiz munfasil terjadi apabila …",
        options: ["Mad bertemu dengan alif lam qamariyah", "Mad bertemu dengan hamzah pada kalimat yang sama", "Mad bertemu dengan huruf bertasydid", "Mad bertemu dengan hamzah di lain kalimat"],
        correctAnswer: 'D'
    },
    {
        id: 11,
        question: "Perhatikan potongan ayat berikut: يَرْفَعِ اللَّهُ الَّذِينَ آمَنُوا مِنْكُمْ \nHukum bacaan lam jalalah pada lafadz \"اللَّهُ\" adalah …",
        options: ["Lam Tafkhim", "Lam Tarqiq", "Idgham bilaghunnah", "Iqlab"],
        correctAnswer: 'A'
    },
    {
        id: 12,
        question: "Arti kata سَهَّلَ اللَّهُ لَهُ adalah …",
        options: ["Allah memudahkannya", "Allah memberinya ujian", "Allah melarangnya", "Allah membinasakannya"],
        correctAnswer: 'A'
    },
    {
        id: 13,
        question: "Hikmah Allah memberi banyak nama lain untuk hari kiamat adalah …",
        options: ["Agar manusia takut dengan kiamat", "Menunjukkan keseriusan peristiwa kiamat", "Supaya mudah dihafal", "Agar berbeda dengan agama lain"],
        correctAnswer: 'B'
    },
    {
        id: 14,
        question: "Kata يَرْفَعِ اللَّهُ dalam QS. Al-Mujadalah: 11 bermakna …?",
        options: ["Allah memuliakan", "Allah mengangkat", "Allah berbuat baik", "Allah mengampuni"],
        correctAnswer: 'B'
    },
    {
        id: 15,
        question: "Dalil Peristiwa Kematian adalah",
        options: ["Al-Baqarah: 156-157", "An-Nisa':78", "An-Nisa':77", "Al-Baqarah: 155-156"],
        correctAnswer: 'B'
    },
    {
        id: 16,
        question: "Apa itu Yaumul Ba's",
        options: ["Hari Dibalas", "Hari Dihitung", "Hari Alam Kubur", "Hari Kebangkitan"],
        correctAnswer: 'D'
    },
    {
        id: 17,
        question: "Huruf-huruf yang termasuk Alif Lam Syamsiyah adalah",
        options: ["ب، ج، ح، خ", "ت، ث، د، ذ", "ف، ق، ك، م", "و، هـ، ي، ن"],
        correctAnswer: 'B'
    },
    {
        id: 18,
        question: "Seorang siswa berkata: “Hari kiamat pasti datang, jadi belajar sungguh-sungguh itu tidak penting. Ilmu tidak akan menyelamatkan kita.” pernyataan apa yang benar?…",
        options: ["Ilmu memang tidak penting, yang penting amal ibadah", "Benar, karena ilmu dunia akan hancur bersama dunia", "Tidak salah, karena setiap orang bebas memilih pandangan hidup", "Belajar adalah perintah agama, meskipun kiamat tetap datang"],
        correctAnswer: 'D'
    },
    {
        id: 19,
        question: "Nama lain dari hari kiamat yang artinya “hari bencana besar” adalah …",
        options: ["Al-Haqqah", "Az-Zalzalah", "At-Tammah", "Al-Waqi'ah"],
        correctAnswer: 'C'
    },
    {
        id: 20,
        question: "Dalam hadits disebutkan bahwa siapa yang menuntut ilmu, Allah memudahkan jalan menuju surga. Hal ini mengandung makna bahwa …",
        options: ["Menuntut ilmu adalah satu-satunya jalan masuk surga", "Ilmu mempermudah amal ibadah yang benar", "Semua orang berilmu pasti masuk surga", "Surga hanya untuk para ulama"],
        correctAnswer: 'B'
    },

];

// Export for use in browser environment (for standalone HTML)
if (typeof window !== 'undefined') {
    window.questionsTypeA = questionsTypeA;
}

// Export for Node.js environment (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = questionsTypeA;
}