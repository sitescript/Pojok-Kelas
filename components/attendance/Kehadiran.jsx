import styles from "./Kehadiran.module.css";

export default function Kehadiran() {
    return (
        <div className={styles.attendancePage}>
            <header className={styles.header}>
                <div>
                    <p className={styles.category}>ADMINISTRASI KELAS</p>
                    <p className={styles.judul}>Kehadiran Siswa.</p>
                    <p className={styles.para}>Catat dan pantau kehadiran kelasmu hari ini</p>
                </div>
                <input
                    type="date"
                    className={styles.tanggalInput}
                    id="tanggal_input"
                    aria-label="Tanggal kehadiran"
                />
            </header>
            <main className={styles.main}>
                <div className={styles.dataRingkas}>
                    <div className={styles.summaryIcon} aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none">
                            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                        </svg>
                    </div>
                    <div className={styles.summaryContent}>
                        <p className={styles.summaryLabel}>Jumlah murid</p>
                        <p className={styles.studentCount}><span>0</span> Murid</p>
                        <div className={styles.progressLabel}>
                            <p>Kehadiran Tercatat</p>
                            <span>0%</span>
                        </div>
                        <div className={styles.progressTrack} aria-label="Persentase kehadiran: 0%">
                            <div className={styles.progressFill} />
                        </div>
                        <p className={styles.attendanceCount}>0 dari 0 murid hadir</p>
                    </div>
                </div>
                <div className={styles.dataUrai}>
                    <div className={`${styles.statusCard} ${styles.hadir}`}>
                        <p>Hadir</p>
                        <p className={styles.jumlahHadir}><span>0</span> murid</p>
                    </div>
                    <div className={`${styles.statusCard} ${styles.terlambat}`}>
                        <p>Terlambat</p>
                        <p className={styles.jumlahTerlambat}><span>0</span> murid</p>
                    </div>
                    <div className={`${styles.statusCard} ${styles.izin}`}>
                        <p>Izin</p>
                        <p className={styles.jumlahIzin}><span>0</span> murid</p>
                    </div>
                    <div className={`${styles.statusCard} ${styles.sakit}`}>
                        <p>Sakit</p>
                        <p className={styles.jumlahSakit}><span>0</span> murid</p>
                    </div>
                    <div className={`${styles.statusCard} ${styles.alpa}`}>
                        <p>Alpa</p>
                        <p className={styles.jumlahAlpa}><span>0</span> murid</p>
                    </div>
                </div>
                <div className={`${styles.card-big-murid}`}>
                    <h2 className={styles.headerKehadiran}>Daftar murid</h2>
                    <p className={styles.ParaKehadiran}>Ubah Status di sini atau kelola data murid dari Ringkasan</p>
                    <div className={styles.tabel-murid}>
                        <svg></svg>
                        <h3>Belum ada data murid</h3>
                        <p>Tambahkan data murid di ringkasan untuk mulai mencatat kehadiran</p>
                    </div>
                </div>
            </main>
        </div>
    );
}