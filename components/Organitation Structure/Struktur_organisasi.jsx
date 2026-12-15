import styles from "./Struktur_organisasi.module.css";

export default function Organisasi() {
  return (
    <section className={styles.page} aria-labelledby="organization-title">
      <header className={styles.header}>
        <p className={styles.eyebrow}>RUANG KELAS · XI IPA 2</p>
        <h1 id="organization-title">Struktur Organisasi</h1>
        <p className={styles.description}>
          Kenali susunan pengurus dan peran yang menjaga kegiatan kelas tetap
          berjalan.
        </p>
      </header>

      <div className={styles.emptyState}>
        <span className={styles.emptyIcon} aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="7" r="3" />
            <circle cx="5" cy="18" r="2.5" />
            <circle cx="19" cy="18" r="2.5" />
            <path d="M10 9.3 6.5 15.5M14 9.3l3.5 6.2M7.5 18h9" />
          </svg>
        </span>
        <h2>Struktur pengurus belum tersedia</h2>
        <p>
          Informasi pengurus kelas akan ditampilkan di sini setelah ditambahkan.
        </p>
      </div>
    </section>
  );
}
