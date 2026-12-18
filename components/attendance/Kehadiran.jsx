"use client";

// Halaman ini mengelola status kehadiran murid dan ringkasan persentasenya.
import { useClassData, attendanceStatuses } from "../function/ClassDataProvider";
import styles from "./Kehadiran.module.css";

export default function Kehadiran() {
    const { students, updateAttendance } = useClassData();
    // Menghitung jumlah siswa untuk setiap status kehadiran.
    const countStatus = (status) =>
        students.filter((student) => student.attendanceStatus === status).length;
    const presentCount = countStatus("Hadir");
    const attendanceRate = students.length
        ? Math.round((presentCount / students.length) * 100)
        : 0;
    const recordedCount = students.length - countStatus("Belum dicatat");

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
                        <p className={styles.studentCount}><span>{students.length}</span> Murid</p>
                        <div className={styles.progressLabel}>
                            <p>Kehadiran Tercatat</p>
                            <span>{attendanceRate}%</span>
                        </div>
                        <div className={styles.progressTrack} role="progressbar" aria-label="Persentase kehadiran" aria-valuemin={0} aria-valuemax={100} aria-valuenow={attendanceRate}>
                            <div className={styles.progressFill} style={{ width: `${attendanceRate}%` }} />
                        </div>
                        <p className={styles.attendanceCount}>{recordedCount} dari {students.length} murid sudah dicatat</p>
                    </div>
                </div>
                <div className={styles.dataUrai}>
                    <div className={`${styles.statusCard} ${styles.hadir}`}>
                        <p>Hadir</p>
                        <p className={styles.jumlahHadir}><span>{countStatus("Hadir")}</span> murid</p>
                    </div>
                    <div className={`${styles.statusCard} ${styles.terlambat}`}>
                        <p>Terlambat</p>
                        <p className={styles.jumlahTerlambat}><span>{countStatus("Terlambat")}</span> murid</p>
                    </div>
                    <div className={`${styles.statusCard} ${styles.izin}`}>
                        <p>Izin</p>
                        <p className={styles.jumlahIzin}><span>{countStatus("Izin")}</span> murid</p>
                    </div>
                    <div className={`${styles.statusCard} ${styles.sakit}`}>
                        <p>Sakit</p>
                        <p className={styles.jumlahSakit}><span>{countStatus("Sakit")}</span> murid</p>
                    </div>
                    <div className={`${styles.statusCard} ${styles.alpa}`}>
                        <p>Alpa</p>
                        <p className={styles.jumlahAlpa}><span>{countStatus("Alpa")}</span> murid</p>
                    </div>
                </div>
                <section className={styles.cardBigMurid} aria-labelledby="attendance-list-title">
                    <h2 id="attendance-list-title" className={styles.headerKehadiran}>Daftar murid</h2>
                    <p className={styles.ParaKehadiran}>Ubah Status di sini atau kelola data murid dari Ringkasan</p>
                    {students.length ? (
                        <div className={styles.studentTableWrap}>
                            <table className={styles.studentTable}>
                                <thead>
                                    <tr><th scope="col">MURID</th><th scope="col">STATUS KEHADIRAN</th></tr>
                                </thead>
                                <tbody>
                                    {students.map((student) => (
                                        <tr key={student.id}>
                                            <td>{student.name}</td>
                                            <td>
                                                <select
                                                    value={student.attendanceStatus}
                                                    aria-label={`Status kehadiran ${student.name}`}
                                                    onChange={(event) => updateAttendance(student.id, event.target.value)}
                                                >
                                                    {attendanceStatuses.map((status) => <option key={status}>{status}</option>)}
                                                </select>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <div className={styles.tabelMurid}>
                            <h3>Belum ada data murid</h3>
                            <p>Tambahkan data murid di Ringkasan untuk mulai mencatat kehadiran.</p>
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
}