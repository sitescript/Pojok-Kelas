"use client";

// Komponen login menggunakan penyimpanan state untuk tombol lihat kata sandi.
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import styles from "./loginpage.module.css";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  function handleSubmit(event) {
    event.preventDefault();
    // Login otentikasi belum tersedia; saat ini kirim pengguna ke dashboard.
    window.alert("Sistem login belum tersedia. Anda tetap akan masuk ke dashboard.");
    router.push("/dashboard");
  }

  return (
    <main className={styles.page}>
      <section className={styles.loginPanel} aria-labelledby="login-title">
        <div className={styles.formSide}>
          <Link className={styles.brand} href="/" aria-label="Pojok Kelas, beranda">
            <span className={styles.brandMark} aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M4.5 5.5h6a3 3 0 0 1 3 3v10a3 3 0 0 0-3-3h-6v-10Z" />
                <path d="M19.5 5.5h-3a3 3 0 0 0-3 3v10a3 3 0 0 1 3-3h3v-10Z" />
              </svg>
            </span>
            <span>Pojok<span className={styles.brandAccent}>Kelas</span></span>
          </Link>

          <div className={styles.formContent}>
            <p className={styles.eyebrow}>SELAMAT DATANG KEMBALI</p>
            <h1 id="login-title">Masuk ke akunmu</h1>
            <p className={styles.intro}>
              Kelola kegiatan kelas dengan lebih mudah, semuanya dalam satu
              tempat.
            </p>

            <form className={styles.form} onSubmit={handleSubmit}>
              <label className={styles.label} htmlFor="email">Email</label>
              <div className={styles.inputWrap}>
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
                  <path d="m4.5 7 7.5 5.5L19.5 7" />
                </svg>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="nama@email.com"
                  autoComplete="email"
                  required
                />
              </div>

              <div className={styles.passwordHeading}>
                <label className={styles.label} htmlFor="password">Kata sandi</label>
              </div>
              <div className={styles.inputWrap}>
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect x="4.5" y="10" width="15" height="10" rx="2" />
                  <path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v2" />
                </svg>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Masukkan kata sandi"
                  autoComplete="current-password"
                  required
                />
                <button
                  className={styles.passwordToggle}
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
                  aria-pressed={showPassword}
                >
                  {showPassword ? "Sembunyikan" : "Lihat"}
                </button>
              </div>

              <button className={styles.submitButton} type="submit">
                Masuk <span aria-hidden="true">→</span>
              </button>
            </form>

            <p className={styles.helpText}>
              Butuh bantuan masuk? Hubungi pengurus kelas.
            </p>
          </div>

          <p className={styles.copyright}>© 2026 PojokKelas</p>
        </div>

        <aside className={styles.welcomeSide} aria-label="Tentang PojokKelas">
          <div className={styles.decorCircle} aria-hidden="true" />
          <div className={styles.welcomeContent}>
            <span className={styles.welcomeTag}>RUANG KELAS DIGITAL</span>
            <h2>Kelas kompak,<br />jadi lebih mudah.</h2>
            <p>
              Catat kehadiran, pantau kas, dan simpan semua informasi kelas
              dengan rapi.
            </p>

            <div className={styles.previewCard} aria-hidden="true">
              <div className={styles.previewTop}>
                <span className={styles.previewIcon}>✳</span>
                <span className={styles.previewLabel}>RINGKASAN KELAS</span>
                <span className={styles.previewDots}>•••</span>
              </div>
              <div className={styles.previewGreeting}>Hari yang produktif!</div>
              <div className={styles.previewCaption}>Aktivitas kelas hari ini</div>
              <div className={styles.previewStats}>
                <div>
                  <span className={styles.statIcon}>✓</span>
                  <strong>24</strong>
                  <span className={styles.statLabel}>Hadir</span>
                </div>
                <div>
                  <span className={styles.statIconGold}>◇</span>
                  <strong>12</strong>
                  <span className={styles.statLabel}>Catatan</span>
                </div>
              </div>
              <div className={styles.previewFooter}>
                <span className={styles.avatarStack}><i /><i /><i /></span>
                Semua berjalan baik
                <span className={styles.statusDot} />
              </div>
            </div>
          </div>
          <div className={styles.welcomeFooter}>
            <span>Belajar bareng, tumbuh bareng.</span>
            <span>01 — 03</span>
          </div>
        </aside>
      </section>
    </main>
  );
}
