/* PENGATURAN FORM SPKL. Buka dengan Notepad, ubah, simpan, lalu muat ulang halaman form. */

/* Pilihan "Mengetahui". Untuk menambah orang, salin satu baris { ... }, lalu ubah isinya.
   jabatan = ditulis di bawah "Mengetahui,"    pangkat = ditulis di bawah nama */
const MENGETAHUI = [
  { nama: 'Lukman Hakim', jabatan: 'Deputi Kepala Divisi MI', pangkat: 'Asisten Direktur' },
];

/* Daftar tugas per jabatan: ['uraian tugas', durasi dalam jam]. Pakai titik untuk desimal.
   Nama jabatan harus sama dengan kolom JABATAN di data pegawai.
   Angka di belakang jabatan diabaikan, jadi PENGEMUDI 1 memakai daftar PENGEMUDI. */
const TUGAS = {
  'MESSENGER': [
    ['Pengantaran dan pengambilan dokumen operasional antar kantor cabang.', 2],
    ['Pengantaran dokumen administrasi kepada nasabah atau instansi terkait.', 2],
    ['Pengambilan dokumen dari kantor cabang untuk kebutuhan operasional hari berikutnya.', 1.5],
    ['Penyortiran dan pengarsipan dokumen pengiriman.', 1],
    ['Distribusi surat dan dokumen internal kepada unit kerja terkait.', 1],
    ['Penjemputan dokumen operasional yang belum terselesaikan pada jam kerja.', 2],
    ['Persiapan dan distribusi perlengkapan administrasi kantor.', 1.5],
    ['Pengantaran dokumen operasional yang bersifat mendesak.', 2],
    ['Rekapitulasi bukti serah terima dan laporan pengiriman dokumen.', 1],
    ['Dukungan kegiatan operasional kantor di luar jam kerja.', 2],
  ],

  /* Tiga daftar di bawah ini masih contoh. Sesuaikan dengan pekerjaan sebenarnya. */
  'PENGEMUDI': [
    ['Pengantaran pejabat atau pegawai untuk keperluan dinas.', 2],
    ['Penjemputan pejabat atau tamu dinas di bandara atau stasiun.', 2],
    ['Pengantaran tamu dinas ke hotel atau lokasi kegiatan.', 1.5],
    ['Pengantaran pegawai dan perlengkapan ke lokasi acara kantor.', 2],
    ['Siaga kendaraan operasional selama kegiatan kantor berlangsung.', 2],
    ['Pengantaran barang atau dokumen dinas yang bersifat mendesak.', 1.5],
    ['Pemeriksaan dan pembersihan kendaraan setelah digunakan.', 1],
    ['Pengisian bahan bakar dan pencatatan pemakaian kendaraan.', 1],
  ],
  'OPERATOR TEKNIK': [
    ['Pemeriksaan dan pengoperasian genset.', 1],
    ['Pemeriksaan panel dan instalasi listrik gedung.', 1.5],
    ['Perbaikan gangguan listrik atau penerangan gedung.', 2],
    ['Pemeriksaan dan perbaikan pendingin ruangan.', 2],
    ['Pemeriksaan pompa dan instalasi air.', 1],
    ['Persiapan dan pengoperasian tata suara untuk kegiatan kantor.', 2],
    ['Siaga teknik selama kegiatan kantor berlangsung.', 2],
    ['Pendampingan pekerjaan vendor di luar jam kerja.', 2],
  ],
  'GENERAL ADMINISTRATOR': [
    ['Rekapitulasi data kehadiran dan lembur pegawai.', 1.5],
    ['Penyusunan laporan administrasi bulanan.', 2],
    ['Penginputan dan pemutakhiran data administrasi.', 2],
    ['Penataan dan pengarsipan dokumen.', 1],
    ['Penyiapan surat dan dokumen kegiatan kantor.', 1.5],
    ['Pemeriksaan kelengkapan dokumen tagihan.', 1.5],
    ['Pendataan perlengkapan dan persediaan kantor.', 1],
    ['Dukungan administrasi kegiatan kantor di luar jam kerja.', 2],
  ],
};
