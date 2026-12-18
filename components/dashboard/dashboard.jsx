"use client";

// Ringkasan dashboard membaca data murid, kehadiran, iuran, dan transaksi bersama.
import Link from "next/link";
import { useState } from "react";
import { useClassData } from "../function/ClassDataProvider";

const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

export default function Dashboard() {
  const {
    students,
    dues,
    transactions,
    addStudent,
    removeStudent,
    updateAttendance,
  } = useClassData();
  const [query, setQuery] = useState("");
  const [studentName, setStudentName] = useState("");
  const [formError, setFormError] = useState("");
  const [showForm, setShowForm] = useState(false);

  // Pencarian dan perhitungan statistik ringkasan diturunkan dari data bersama.
  const matchingStudents = students.filter((student) =>
    student.name.toLocaleLowerCase("id").includes(query.toLocaleLowerCase("id")),
  );
  const countStatus = (status) =>
    students.filter((student) => student.attendanceStatus === status).length;
  const presentCount = countStatus("Hadir");
  const attendanceRecorded = students.length - countStatus("Belum dicatat");
  const attendanceRate = students.length
    ? Math.round((presentCount / students.length) * 100)
    : 0;
  const paidDues = dues.filter(
    (record) =>
      record.paid &&
      students.some((student) => student.id === record.studentId),
  );


  const cashBalance =
    paidDues.reduce((sum, record) => sum + record.amount, 0) +
    transactions.reduce(
      (sum, transaction) =>
        sum +
        (transaction.flow === "Masuk"
          ? transaction.amount
          : -transaction.amount),
      0,
    );


  function submitStudent(event) {
    event.preventDefault();
    const cleanName = studentName.trim();
    if (!cleanName) {
      setFormError("Nama murid wajib diisi.");
      return;
    }
    if (
      students.some(
        (student) =>
          student.name.toLocaleLowerCase("id") ===
          cleanName.toLocaleLowerCase("id"),
      )
    ) {
      setFormError("Nama murid sudah terdaftar.");
      return;
    }
    addStudent(cleanName);
    setStudentName("");
    setFormError("");
    setShowForm(false);
  }


  function deleteStudent(student) {
    if (
      window.confirm(
        `Hapus ${student.name} dari daftar murid dan catatan iurannya?`,
      )
    ) {
      removeStudent(student.id);
    }
  }


  return (
    <>
      <header className="dashboard-header">
        <p className="Tanggal" id="tanggal">
          ADMINISTRASI KELAS
        </p>

        <h1 className="Sapaan" id="sapaan">
          Ringkasan kelas.
        </h1>

        <p className="Para-header" id="para_header">
          Pantau kehadiran, uang kas, dan data murid kelasmu.
        </p>
        
      </header>
      <main className="dashboard-main">
        <div className="data-container">
          <div className="kehadiran-murid">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            <p className="Jumlah-kehadiran">
              <span>{presentCount}</span>/{students.length}
            </p>
            <p>Murid hadir</p>
            <p>{attendanceRate}%</p>
            <div
              className="progress-bar"
              role="progressbar"
              aria-label="Persentase kehadiran"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={attendanceRate}
              style={{ "--progress": `${attendanceRate}%` }}
            />
            <p className="jumlah-non-hadir">
              {students.length - presentCount} murid belum hadir
            </p>
          </div>
          <div className="Saldo-UangKas">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H20v14H5.5A2.5 2.5 0 0 1 3 16.5v-9ZM3 8h17M16 12h4" />
              <path d="M16.5 12a.5.5 0 1 0 0 1 .5.5 0 0 0 0-1Z" />
            </svg>
            <p className="Saldo">
              Saldo <span>{rupiah.format(cashBalance)}</span>
            </p>
            <p>Saldo Uang Kas</p>
            <Link href="/dashboard/finance">Lihat Kas →</Link>
          </div>
          <div className="Catatan">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 3.5h9l4 4V20a1 1 0 0 1-1 1H6a2 2 0 0 1-2-2V5.5a2 2 0 0 1 2-2Z" />
              <path d="M14 4v4h4M8 12h8M8 16h8" />
            </svg>
            <p className="Jumlah-Catatan">{students.length}</p>
            <p>Murid terdaftar</p>
          </div>
        </div>

        <div className="kehadiran-detail">
          <p>Kehadiran hari ini</p>
          <p>
            {attendanceRecorded} dari {students.length} murid sudah dicatat
          </p>
          <div className="grafik-kehadiran">
            <p
              className="persen-kehadiran"
              style={{
                background: `conic-gradient(var(--green) 0deg ${attendanceRate * 3.6}deg, #dfe9e1 ${attendanceRate * 3.6}deg 360deg)`,
              }}
            >
              {attendanceRate}%
            </p>
            <div className="data-urai">
              <p>
                Hadir<span>{countStatus("Hadir")}</span>
              </p>
              <p>
                Terlambat <span>{countStatus("Terlambat")}</span>
              </p>
              <p>
                Izin / sakit{" "}
                <span>{countStatus("Izin") + countStatus("Sakit")}</span>
              </p>
              <p>
                Belum dicatat <span>{countStatus("Belum dicatat")}</span>
              </p>
              <Link href="/dashboard/attendance">Kelola kehadiran →</Link>
            </div>
          </div>
        </div>

        <section className="data-murid" aria-labelledby="student-roster-title">
          <div className="student-roster-heading">
            <div>
              <p id="student-roster-title">Data Murid</p>
              <p>Daftar ini dipakai bersama oleh Kehadiran dan Uang kas.</p>
            </div>
            <button
              className="tambah-murid"
              type="button"
              onClick={() => setShowForm(true)}
            >
              + Tambah murid
            </button>
          </div>
          <div className="student-roster-toolbar">
            <p>{students.length} murid terdaftar</p>
            <input
              type="search"
              className="search-murid"
              placeholder="Cari nama murid"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              aria-label="Cari nama murid"
            />
          </div>
          {students.length ? (
            matchingStudents.length ? (
              <div className="student-roster-table-wrap">
                <table className="student-roster-table">
                  <thead>
                    <tr>
                      <th scope="col">MURID</th>
                      <th scope="col">STATUS KEHADIRAN</th>
                      <th scope="col">
                        <span className="sr-only">AKSI</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {matchingStudents.map((student) => (
                      <tr key={student.id}>
                        <td>{student.name}</td>
                        <td>
                          <select
                            value={student.attendanceStatus}
                            aria-label={`Status kehadiran ${student.name}`}
                            onChange={(event) =>
                              updateAttendance(student.id, event.target.value)
                            }
                          >
                            {[
                              "Belum dicatat",
                              "Hadir",
                              "Terlambat",
                              "Izin",
                              "Sakit",
                              "Alpa",
                            ].map((status) => (
                              <option key={status}>{status}</option>
                            ))}
                          </select>
                        </td>
                        <td>
                          <button
                            className="student-delete-button"
                            type="button"
                            onClick={() => deleteStudent(student)}
                            aria-label={`Hapus ${student.name}`}
                          >
                            Hapus
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="student-roster-empty">Murid tidak ditemukan.</p>
            )
          ) : (
            <div className="murid-list" id="list-murid">
              <p>Belum ada data murid</p>
              <p>
                Tambahkan murid agar dapat digunakan untuk absensi dan iuran
                kelas.
              </p>
              <button
                className="tambah-murid"
                type="button"
                onClick={() => setShowForm(true)}
              >
                Tambah murid pertama
              </button>
            </div>
          )}
        </section>
      </main>

      {showForm && (
        <div
          className="student-modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setShowForm(false);
          }}
        >
          <section
            className="student-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-student-title"
            onKeyDown={(event) => {
              if (event.key === "Escape") setShowForm(false);
            }}
          >
            <div className="student-modal-heading">
              <div>
                <h2 id="add-student-title">Tambah murid</h2>
                <p>Masukkan nama lengkap murid untuk daftar kelas.</p>
              </div>
              <button
                type="button"
                aria-label="Tutup formulir"
                onClick={() => setShowForm(false)}
              >
                ×
              </button>
            </div>
            <form onSubmit={submitStudent}>
              <label htmlFor="student-name">Nama lengkap</label>
              <input
                id="student-name"
                autoFocus
                autoComplete="name"
                maxLength={80}
                value={studentName}
                onChange={(event) => {
                  setStudentName(event.target.value);
                  setFormError("");
                }}
                placeholder="Contoh: Nabila Putri"
                aria-invalid={Boolean(formError)}
                aria-describedby={formError ? "student-name-error" : undefined}
              />
              {formError && (
                <span id="student-name-error" role="alert">
                  {formError}
                </span>
              )}
              <div className="student-modal-actions">
                <button type="button" onClick={() => setShowForm(false)}>
                  Batal
                </button>
                <button type="submit">Tambah murid</button>
              </div>
            </form>
          </section>
        </div>
      )}
    </>
  );
}
