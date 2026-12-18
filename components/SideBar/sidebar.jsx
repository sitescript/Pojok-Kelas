"use client";

// Komponen navigasi mendukung menu desktop dan menu responsif mobile.
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./sidebar.module.css";

const navigation = [
  { label: "Ringkasan", href: "/dashboard", icon: "dashboard" },
  { label: "Kehadiran", href: "/dashboard/attendance", icon: "attendance" },
  { label: "Uang kas", href: "/dashboard/finance", icon: "finance" },
  { label: "Catatan kelas", href: "/dashboard/notes", icon: "notes" },
  { label: "Tugas pengurus", href: "/dashboard/tasks", icon: "tasks" },
  {
    label: "Struktur organisasi",
    href: "/dashboard/organization",
    icon: "organization",
  },
];

// Ikon SVG dipilih berdasarkan nama menu yang aktif.
function NavigationIcon({ name }) {
  const paths = {
    dashboard: (
      <>
        <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
        <rect x="13.5" y="3.5" width="7" height="4" rx="1.5" />
        <rect x="13.5" y="10.5" width="7" height="10" rx="1.5" />
        <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
      </>
    ),
    attendance: (
      <>
        <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
        <path d="M7.5 3.5v3M16.5 3.5v3M3.5 9.5h17M8 14l2.2 2.2 5-5" />
      </>
    ),
    finance: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 9h18M15 14h2M6 5V3.5h12V5" />
      </>
    ),
    notes: (
      <>
        <path d="M6 3.5h8l4 4V20a1 1 0 0 1-1 1H6a2 2 0 0 1-2-2V5.5a2 2 0 0 1 2-2Z" />
        <path d="M14 4v4h4M8 12h8M8 16h8" />
      </>
    ),
    tasks: (
      <>
        <path d="M9 5h10M9 12h10M9 19h10" />
        <path d="m3.5 5 1 1 2-2M3.5 12l1 1 2-2M3.5 19l1 1 2-2" />
      </>
    ),
    organization: (
      <>
        <circle cx="12" cy="7" r="3" />
        <circle cx="5" cy="18" r="2.5" />
        <circle cx="19" cy="18" r="2.5" />
        <path d="M10 9.3 6.5 15.5M14 9.3l3.5 6.2M7.5 18h9" />
      </>
    ),
  };

  return (
    <svg
      className={styles.navIcon}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

export default function Sidebar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      {/* Tombol dan lapisan gelap untuk membuka/menutup menu pada layar kecil. */}
      <button
        className={`${styles.mobileToggle} ${menuOpen ? styles.mobileToggleOpen : ""}`}
        type="button"
        onClick={() => setMenuOpen((open) => !open)}
        aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
        aria-expanded={menuOpen}
        aria-controls="dashboard-sidebar"
      >
        <span />
        <span />
        <span />
      </button>

      {menuOpen && (
        <button
          className={styles.scrim}
          type="button"
          onClick={closeMenu}
          aria-label="Tutup menu navigasi"
        />
      )}

      <aside
        id="dashboard-sidebar"
        className={`${styles.sidebar} ${menuOpen ? styles.sidebarOpen : ""}`}
        aria-label="Navigasi ruang kelas"
      >
        {/* Identitas kelas dan informasi profil ditampilkan di bagian atas sidebar. */}
        <Link
          className={styles.brand}
          href="/dashboard"
          onClick={closeMenu}
          aria-label="PojokKelas, ke ringkasan"
        >
          <span className={styles.brandMark} aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M4.5 5.5h6a3 3 0 0 1 3 3v10a3 3 0 0 0-3-3h-6v-10Z" />
              <path d="M19.5 5.5h-3a3 3 0 0 0-3 3v10a3 3 0 0 1 3-3h3v-10Z" />
            </svg>
          </span>
          <span className={styles.brandName}>
            pojok<span>kelas</span><i>.</i>
          </span>
        </Link>

        <p className={styles.sectionLabel}>RUANG KELAS</p>
        <div className={styles.classCard}>
          <span className={styles.classAvatar}>11</span>
          <span className={styles.classCopy}>
            <strong>XI IPA 2</strong>
            <small>SMAN 9 Ngawi</small>
          </span>
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="m7 10 5 5 5-5" />
          </svg>
        </div>

        <p className={`${styles.sectionLabel} ${styles.menuLabel}`}>MENU UTAMA</p>
        {/* Menandai menu aktif berdasarkan URL halaman saat ini. */}
        <nav className={styles.navigation} aria-label="Menu utama">
          {navigation.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/dashboard" &&
                pathname.startsWith(`${item.href}/`));

            return (
              <Link
                key={item.href}
                className={`${styles.navItem} ${active ? styles.navItemActive : ""}`}
                href={item.href}
                onClick={closeMenu}
                aria-current={active ? "page" : undefined}
              >
                <NavigationIcon name={item.icon} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className={styles.sidebarBottom}>
          <div className={styles.helpCard}>
            <span className={styles.helpIcon} aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="9" />
                <path d="M9.7 9a2.4 2.4 0 1 1 4.1 1.7c-1 .9-1.8 1.2-1.8 2.8M12 17h.01" />
              </svg>
            </span>
            <span>
              <strong>Butuh bantuan?</strong>
              <small>Hubungi pengurus kelas.</small>
            </span>
          </div>

          <div className={styles.profile}>
            <span className={styles.profileAvatar}>PK</span>
            <span className={styles.profileCopy}>
              <strong>Ruang Kelas</strong>
              <small>Pengelola kelas</small>
            </span>
            <span className={styles.profileMore} aria-hidden="true">•••</span>
          </div>
        </div>
      </aside>
    </>
  );
}
