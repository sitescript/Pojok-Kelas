export default function Dashboard() {
    return (
        <>
            <header className="dashboard-header">
                <p className="Tanggal" id="tanggal">Jum&apos;at, 10 Desember 2026</p>
                <h1 className="Sapaan" id="sapaan">Selamat pagi, User.</h1>
                <p className="Para-header" id="para_header">Ini yang sedang terjadi di kelas mu hari ini</p>
                <input type="date" className="Tanggal-input" id="tanggal_input" />
            </header>
            <main className="dashboard-main">
                <div className="data-container">
                    <div className="kehadiran-murid">
                        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                        </svg>
                        <p className="Jumlah-kehadiran" id="jumlah_kehadiran"><span>1</span>/1</p>
                        <p>Murid hadir</p>
                        <p>100%</p>
                        <div
                            className="progress-bar"
                            role="progressbar"
                            aria-label="Persentase kehadiran"
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-valuenow={100}
                        />
                        <p className="jumlah-non-hadir">0 Murid belum hadir</p>
                    </div>
                    <div className="Saldo-UangKas">
                        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                            <path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H20v14H5.5A2.5 2.5 0 0 1 3 16.5v-9ZM3 8h17M16 12h4" />
                            <path d="M16.5 12a.5.5 0 1 0 0 1 .5.5 0 0 0 0-1Z" />
                        </svg>
                        <p className="Saldo">Rp<span>575.000,00</span></p>
                        <p>Saldo Uang Kas</p>
                        <a href="">Lihat Kas →</a>
                    </div>
                    <div className="Catatan">
                        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                            <path d="M6 3.5h9l4 4V20a1 1 0 0 1-1 1H6a2 2 0 0 1-2-2V5.5a2 2 0 0 1 2-2Z" />
                            <path d="M14 4v4h4M8 12h8M8 16h8" />
                        </svg>
                        <p className="Jumlah-Catatan">12</p>
                        <p>Catatan Kelas</p>
                    </div>
                </div>
                <div className="kehadiran-detail">
                    <p>Kehadiran hari ini</p>
                    <p>Rabu, 13 Maret 2024</p>
                    <div className="grafik-kehadiran">
                        <p className="persen-kehadiran">50%</p>
                        <div className="data-urai">
                            <p>Hadir<span className="hadir-count">1</span></p>
                            <p>Terlambat <span>0</span></p>
                            <p>Izin <span>1</span></p>
                            <p>Alpa <span>0</span></p>
                            <a href="">Lihat Daftar Murid</a>
                        </div>
                    </div>
                </div>
                <div className="data-murid">
                    <p>Data Murid</p>
                    <p>Daftar ini dipakai bersama oleh Kehadiran dan Uang kas</p>
                    <p>2 Murid Terdaftar</p>
                    <input type="search" className="search-murid" placeholder="Cari nama murid"></input>
                    <div className="murid-list" id="list-murid">
                        <span>MURID</span> <span>STATUS KEHADIRAN</span>
                        <p>Belum ada data murid</p>
                        <p>Tambahkan murid di sini agar bisa digunakan untuk absensi dan iuran kelas</p>
                        <button className="tambah-murid">Tambah Murid Pertama</button>
                    </div>
                </div>
            </main>
        </>
    );
};