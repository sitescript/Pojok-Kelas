"use client";

// Halaman struktur organisasi mengelompokkan pengurus inti dan bidang pendukung.
import { useState } from "react";
import { useClassData } from "../function/ClassDataProvider";
import styles from "./Struktur_organisasi.module.css";

export default function Organisasi() {
  const { officers, addOfficer, updateOfficer, removeOfficer } = useClassData();
  const [role, setRole] = useState("");
  const [name, setName] = useState("");
  const [group, setGroup] = useState("inti");
  const [error, setError] = useState("");

  const coreOfficers = officers.filter((officer) => officer.group === "inti");
  const teamOfficers = officers.filter((officer) => officer.group === "bidang");

  // Validasi input sebelum jabatan baru disimpan ke data bersama.
  function submitOfficer(event) {
    event.preventDefault();
    const cleanRole = role.trim();
    const cleanName = name.trim();

    if (!cleanRole || !cleanName) {
      setError("Nama jabatan dan nama pengurus wajib diisi.");
      return;
    }

    addOfficer(cleanRole, cleanName, group);
    setRole("");
    setName("");
    setError("");
  }

  function deleteOfficer(officer) {
    if (window.confirm(`Hapus jabatan ${officer.role}?`)) {
      removeOfficer(officer.id);
    }
  }

  function renderOfficers(items) {
    return items.map((officer) => (
      <article className={styles.officerCard} key={officer.id}>
        <span className={styles.avatar} aria-hidden="true">
          {officer.name
            .split(/\s+/)
            .slice(0, 2)
            .map((part) => part[0])
            .join("")
            .toLocaleUpperCase("id")}
        </span>
        <div className={styles.officerInfo}>
          <strong>{officer.role}</strong>
          <label>
            <span className={styles.visuallyHidden}>
              Nama pengurus untuk {officer.role}
            </span>
            <input
              value={officer.name}
              maxLength={80}
              aria-label={`Nama pengurus untuk ${officer.role}`}
              onChange={(event) =>
                updateOfficer(officer.id, event.target.value)
              }
            />
          </label>
        </div>
        <button
          className={styles.deleteButton}
          type="button"
          aria-label={`Hapus jabatan ${officer.role}`}
          onClick={() => deleteOfficer(officer)}
        >
          Hapus
        </button>
      </article>
    ));
  }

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

      <form className={styles.addForm} onSubmit={submitOfficer}>
        <div className={styles.formHeading}>
          <h2>Tambah jabatan</h2>
          <p>Isi jabatan dan nama pengurus kelas.</p>
        </div>
        <label>
          Nama jabatan
          <input
            value={role}
            onChange={(event) => {
              setRole(event.target.value);
              setError("");
            }}
            placeholder="Contoh: Ketua kelas"
            maxLength={60}
          />
        </label>
        <label>
          Nama pengurus
          <input
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              setError("");
            }}
            placeholder="Nama lengkap"
            maxLength={80}
          />
        </label>
        <label>
          Kelompok
          <select
            value={group}
            onChange={(event) => setGroup(event.target.value)}
          >
            <option value="inti">Pengurus inti</option>
            <option value="bidang">Bidang pendukung</option>
          </select>
        </label>
        <button className={styles.addButton} type="submit">
          + Tambah jabatan
        </button>
        {error && (
          <p className={styles.formError} role="alert">
            {error}
          </p>
        )}
      </form>

      <div className={styles.organizationGroups}>
        <section className={styles.group} aria-labelledby="core-title">
          <div className={styles.groupHeading}>
            <div>
              <p>PENGURUS INTI</p>
              <h2 id="core-title">Pengarah kelas</h2>
            </div>
            <span>{coreOfficers.length} pengurus</span>
          </div>
          {coreOfficers.length ? (
            <div className={styles.officerList}>
              {renderOfficers(coreOfficers)}
            </div>
          ) : (
            <p className={styles.emptyState}>
              Belum ada pengurus inti. Tambahkan melalui formulir di atas.
            </p>
          )}
        </section>

        <section className={styles.group} aria-labelledby="teams-title">
          <div className={styles.groupHeading}>
            <div>
              <p>BIDANG KEPENGURUSAN</p>
              <h2 id="teams-title">Tim pendukung</h2>
            </div>
            <span>{teamOfficers.length} pengurus</span>
          </div>
          {teamOfficers.length ? (
            <div className={styles.officerList}>
              {renderOfficers(teamOfficers)}
            </div>
          ) : (
            <p className={styles.emptyState}>
              Belum ada bidang pendukung. Tambahkan melalui formulir di atas.
            </p>
          )}
        </section>
      </div>
    </section>
  );
}
