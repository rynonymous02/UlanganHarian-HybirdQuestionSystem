// Database for Type B Questions
// Easy to customize questions and answers
const questionsTypeB = [
    {
        id: 1,
        question: "Huruf-huruf yang termasuk Alif Lam Syamsiyah adalah",
        options: ["ب، ج، ح، خ", "ت، ث، د، ذ", "ف، ق، ك، م", "و، هـ، ي، ن"],
        correctAnswer: 'B'
    },
    {
        id: 2,
        question: "Nama lain dari hari kiamat yang artinya 'hari bencana besar' adalah …",
        options: ["Al-Haqqah", "Az-Zalzalah", "At-Tammah", "Al-Waqi'ah"],
        correctAnswer: 'C'
    },
    {
        id: 3,
        question: "Apa itu Yaumul Ba's",
        options: ["Hari Dibalas", "Hari Dihitung", "Hari Alam Kubur", "Hari Kebangkitan"],
        correctAnswer: 'D'
    },
    {
        id: 4,
        question: "Hikmah Allah memberi banyak nama lain untuk hari kiamat adalah …",
        options: ["Agar manusia takut dengan kiamat", "Menunjukkan keseriusan peristiwa kiamat", "Supaya mudah dihafal", "Agar berbeda dengan agama lain"],
        correctAnswer: 'B'
    },
    {
        id: 5,
        question: "Dalil tentang adanya kiamat terdapat dalam surah …",
        options: ["An-Nisa: 78", "Al-Baqarah: 156", "Al-Maidah: 5", "Al-Hajj: 22"],
        correctAnswer: 'D'
    },
    {
        id: 6,
        question: "Waqaf yang hukumnya harus berhenti adalah …",
        options: ["Waqaf Jaiz", "Waqaf Lazim", "Waqaf Aula", "Washal Aula"],
        correctAnswer: 'A'
    },
    {
        id: 7,
        question: "Arti kata سَهَّلَ اللَّهُ لَهُ adalah …",
        options: ["Allah memudahkannya", "Allah memberinya ujian", "Allah melarangnya", "Allah membinasakannya"],
        correctAnswer: 'A'
    },
    {
        id: 8,
        question: "Kata يَرْفَعِ اللَّهُ dalam QS. Al-Mujadalah: 11 bermakna …?",
        options: ["Allah memuliakan", "Allah mengangkat", "Allah berbuat baik", "Allah mengampuni"],
        correctAnswer: 'B'
    },
    {
        id: 9,
        question: "Pada surat Al-Hajj ayat 22 menjelaskan juga nama hari kiamat yaitu",
        options: ["As-Sa'ah", "Al-Waqiah", "At-Tammah", "Al-Haqqah"],
        correctAnswer: 'A'
    },
    {
        id: 10,
        question: "Perhatikan potongan ayat berikut: يَرْفَعِ اللَّهُ الَّذِينَ آمَنُوا مِنْكُمْ \nHukum bacaan lam jalalah pada lafadz \"اللَّهُ\" adalah …",
        options: ["Lam Tafkhim", "Lam Tarqiq", "Idgham bilaghunnah", "Iqlab"],
        correctAnswer: 'A'
    },
    {
        id: 11,
        question: "Apa saja contoh kiamat sugro?",
        options: ["Munculnya Dajjal", "Gempa Bumi", "Matahari Terbit Dari Timur", "Kematian Dajjal"],
        correctAnswer: 'B'
    },
    {
        id: 12,
        question: "Dalil dari Al-Qur'an tentang keutamaan mencari ilmu terdapat dalam surah berikut, kecuali …",
        options: ["Al-Mujadalah: 11", "Az-Zumar: 9", "Ar-Rahman: 33", "Al-Baqarah: 255"],
        correctAnswer: 'D'
    },
    {
        id: 13,
        question: "Menurut hadits riwayat Anas bin Malik, siapa yang keluar dalam rangka menuntut ilmu …",
        options: ["Akan dimudahkan rezekinya", "Termasuk berjihad di jalan Allah", "Mendapat pahala shalat", "Dijamin masuk surga"],
        correctAnswer: 'B'
    },
    {
        id: 14,
        question: "Perbedaan antara Yaumul Mahsyar dan Yaumul Hisab adalah",
        options: ["Mahsyar: tempat berkumpul, Hisab: perhitungan amal", "Mahsyar: perhitungan amal, Hisab: berkumpul", "Mahsyar: surga & neraka, Hisab: pembalasan", "Mahsyar: timbangan amal, Hisab: pertanggungjawaban"],
        correctAnswer: 'A'
    },
    {
        id: 15,
        question: "Dalil Peristiwa Kematian adalah",
        options: ["Al-Baqarah: 156-157", "An-Nisa':78", "An-Nisa':77", "Al-Baqarah: 155-156"],
        correctAnswer: 'B'
    },
    {
        id: 16,
        question: "Dalam tajwid, bacaan mad jaiz munfasil terjadi apabila …",
        options: ["Mad bertemu dengan alif lam qamariyah", "Mad bertemu dengan hamzah pada kalimat yang sama", "Mad bertemu dengan huruf bertasydid", "Mad bertemu dengan hamzah di lain kalimat"],
        correctAnswer: 'D'
    },
    {
        id: 17,
        question: "Fenomena bencana alam sering dianggap 'peringatan kecil menuju kiamat'. Pandangan ini sesuai karena …",
        options: ["Bencana adalah bagian dari kiamat kubra", "Bencana tidak ada hubungannya dengan kiamat", "Bencana termasuk tanda kiamat sugra", "Bencana menunjukkan hari kiamat sudah dekat besok"],
        correctAnswer: 'C'
    },
    {
        id: 18,
        question: "Seorang teman berkata: “Daripada takut kiamat, lebih baik kita nikmati hidup, toh amal kita bisa ditolong syafaat Nabi di akhirat.” Pernyataan ini keliru karena …",
        options: ["Syafaat Nabi dijamin untuk semua umat tanpa syarat", "Syafaat Nabi hanya diberikan atas izin Allah kepada hamba yang beriman", "Syafaat Nabi bisa menjadi alasan untuk bermaksiat sebanyak mungkin", "Syafaat Nabi berlaku bahkan untuk orang kafir sekalipun"],
        correctAnswer: 'B'
    },
    {
        id: 19,
        question: "Apakah saya sudah menjaga lisan dari perkataan yang tidak baik?",
        options: ["Selalu menjaga", "Sering menjaga", "Kadang lalai", "Sering lalai", "Tidak menjaga"],
        correctAnswer: 'A'
    },
    {
        id: 20,
        question: "Dalam sebuah kajian, guru bertanya: “Mengapa umat Islam harus bersungguh-sungguh mencari ilmu?” Seorang murid menjawab: “Agar lebih pandai dari orang lain.” Jawaban itu kurang tepat karena tujuan utama mencari ilmu adalah …",
        options: ["Untuk mendapat kedudukan tinggi di mata manusia", "Untuk memperkaya diri dengan pengetahuan dunia", "Untuk meraih ridha Allah dan mengamalkan ilmu", "Untuk menyaingi ilmu orang kafir agar tidak tertinggal"],
        correctAnswer: 'C'
    }
];

// Export for use in browser environment (for standalone HTML)
if (typeof window !== 'undefined') {
    window.questionsTypeB = questionsTypeB;
}

// Export for Node.js environment (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = questionsTypeB;
}