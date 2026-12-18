"use client";

// Modul keuangan mengelola iuran murid dan riwayat transaksi kas kelas.
import { useMemo, useState } from "react";
import Link from "next/link";
import { useClassData } from "../function/ClassDataProvider";
import styles from "./Finance.module.css";

const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

export default function Finance() {
  const {
    students,
    dues,
    transactions,
    updateDues,
    addTransaction,
  } = useClassData();
  const [duesQuery, setDuesQuery] = useState("");
  const [transactionQuery, setTransactionQuery] = useState("");
  const [flowFilter, setFlowFilter] = useState("Semua");
  const [showForm, setShowForm] = useState(false);
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Perlengkapan");
  const [flow, setFlow] = useState("Keluar");
  const [amount, setAmount] = useState("");
  const [formError, setFormError] = useState("");

  // Menyiapkan catatan iuran default bagi murid yang belum memiliki catatan.
  const recordFor = (studentId) =>
    dues.find((record) => record.studentId === studentId) ?? {
      studentId,
      paid: false,
      amount: 5000,
      note: "",
    };
  const visibleStudents = students.filter((student) =>
    student.name
      .toLocaleLowerCase("id")
      .includes(duesQuery.toLocaleLowerCase("id")),
  );
  const paidRecords = dues.filter(
    (record) =>
      record.paid &&
      students.some((student) => student.id === record.studentId),
  );
  const duesIncome = paidRecords.reduce(
    (sum, record) => sum + record.amount,
    0,
  );
  const paidCount = paidRecords.length;
  const unpaidCount = Math.max(0, students.length - paidCount);
  const totals = useMemo(() => {
    // Pemasukan gabungan berasal dari iuran lunas dan transaksi masuk.
    const income =
      duesIncome +
      transactions
        .filter((transaction) => transaction.flow === "Masuk")
        .reduce((sum, transaction) => sum + transaction.amount, 0);
    const expenses = transactions
      .filter((transaction) => transaction.flow === "Keluar")
      .reduce((sum, transaction) => sum + transaction.amount, 0);
    return { income, expenses, balance: income - expenses };
  }, [duesIncome, transactions]);
  const visibleTransactions = transactions.filter((transaction) => {
    const matchesFlow =
      flowFilter === "Semua" || transaction.flow === flowFilter;
    const query = transactionQuery.toLocaleLowerCase("id");
    const matchesQuery = `${transaction.description} ${transaction.category}`
      .toLocaleLowerCase("id")
      .includes(query);
    return matchesFlow && matchesQuery;
  });

  function submitTransaction(event) {
    event.preventDefault();
    const cleanDescription = description.trim();
    const parsedAmount = Number(amount);
    if (!cleanDescription) {
      setFormError("Nama transaksi wajib diisi.");
      return;
    }
    if (!Number.isSafeInteger(parsedAmount) || parsedAmount < 1) {
      setFormError("Masukkan nominal rupiah yang valid.");
      return;
    }
    addTransaction({
      id: globalThis.crypto.randomUUID(),
      description: cleanDescription,
      category,
      flow,
      amount: parsedAmount,
      date: new Intl.DateTimeFormat("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }).format(new Date()),
    });
    setDescription("");
    setAmount("");
    setFormError("");
    setShowForm(false);
  }

  return (
    <section className={styles.financePage} aria-labelledby="finance-title">
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>BENDAHARA KELAS</p>
          <h1 id="finance-title">Uang kas.</h1>
          <p className={styles.subtitle}>
            Pantau iuran setiap murid serta pemasukan dan pengeluaran kelas.
          </p>
        </div>
        <button
          className={styles.primaryButton}
          type="button"
          onClick={() => setShowForm(true)}
        >
          <span aria-hidden="true">＋</span> Catat transaksi
        </button>
      </header>

      <main className={styles.main}>
        <section className={styles.balancePanel} aria-label="Saldo uang kas">
          <div>
            <p>SALDO KAS SAAT INI</p>
            <strong>{rupiah.format(totals.balance)}</strong>
            <span>
              Pemasukan {rupiah.format(totals.income)} · Pengeluaran{" "}
              {rupiah.format(totals.expenses)}
            </span>
          </div>
          <span className={styles.balanceIcon} aria-hidden="true">
            Rp
          </span>
        </section>

        <div className={styles.summaryGrid} aria-label="Ringkasan uang kas">
          <article className={styles.summaryCard}>
            <span className={`${styles.summaryIcon} ${styles.incomeIcon}`}>
              ↓
            </span>
            <div>
              <p>Iuran terkumpul</p>
              <strong>{rupiah.format(duesIncome)}</strong>
            </div>
          </article>
          <article className={styles.summaryCard}>
            <span className={`${styles.summaryIcon} ${styles.paidIcon}`}>
              ✓
            </span>
            <div>
              <p>Sudah membayar</p>
              <strong>
                {paidCount} <small>dari {students.length} murid</small>
              </strong>
            </div>
          </article>
          <article className={styles.summaryCard}>
            <span className={`${styles.summaryIcon} ${styles.unpaidIcon}`}>
              !
            </span>
            <div>
              <p>Belum membayar</p>
              <strong>
                {unpaidCount} <small>murid</small>
              </strong>
            </div>
          </article>
        </div>

        <section className={styles.panel} aria-labelledby="dues-title">
          <div className={styles.panelHeading}>
            <div>
              <h2 id="dues-title">Catatan iuran per murid</h2>
              <p>Ubah status, nominal, dan catatan untuk setiap murid.</p>
            </div>
            <label className={styles.search}>
              <span aria-hidden="true">⌕</span>
              <input
                type="search"
                value={duesQuery}
                onChange={(event) => setDuesQuery(event.target.value)}
                placeholder="Cari murid..."
                aria-label="Cari murid untuk iuran"
              />
            </label>
          </div>
          {students.length ? (
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th scope="col">MURID</th>
                    <th scope="col">STATUS BAYAR</th>
                    <th scope="col">NOMINAL</th>
                    <th scope="col">CATATAN</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleStudents.map((student) => {
                    const record = recordFor(student.id);
                    return (
                      <tr key={student.id}>
                        <td>
                          <strong>{student.name}</strong>
                        </td>
                        <td>
                          <select
                            className={
                              record.paid
                                ? styles.paidSelect
                                : styles.unpaidSelect
                            }
                            value={record.paid ? "Lunas" : "Belum bayar"}
                            aria-label={`Status pembayaran ${student.name}`}
                            onChange={(event) =>
                              updateDues({
                                ...record,
                                paid: event.target.value === "Lunas",
                              })
                            }
                          >
                            <option>Belum bayar</option>
                            <option>Lunas</option>
                          </select>
                        </td>
                        <td>
                          <label className={styles.amountInput}>
                            <span className={styles.srOnly}>
                              Nominal iuran {student.name} dalam rupiah
                            </span>
                            <span>Rp</span>
                            <input
                              type="number"
                              min="0"
                              max="100000000"
                              step="1"
                              value={record.amount}
                              aria-label={`Nominal iuran ${student.name} dalam rupiah`}
                              onChange={(event) => {
                                const nextAmount = Number(event.target.value);
                                if (
                                  Number.isSafeInteger(nextAmount) &&
                                  nextAmount >= 0 &&
                                  nextAmount <= 100000000
                                ) {
                                  updateDues({
                                    ...record,
                                    amount: nextAmount,
                                  });
                                }
                              }}
                            />
                          </label>
                        </td>
                        <td>
                          <input
                            className={styles.noteInput}
                            maxLength={120}
                            value={record.note}
                            aria-label={`Catatan pembayaran ${student.name}`}
                            onChange={(event) =>
                              updateDues({
                                ...record,
                                note: event.target.value,
                              })
                            }
                            placeholder="Tambah catatan..."
                          />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              {visibleStudents.length === 0 && (
                <div className={styles.empty}>
                  <strong>Murid tidak ditemukan</strong>
                  <span>Coba kata kunci yang berbeda.</span>
                </div>
              )}
            </div>
          ) : (
            <div className={styles.empty}>
              <strong>Belum ada data murid</strong>
              <span>
                Tambahkan murid melalui bagian Data Murid di Ringkasan untuk
                mulai mencatat iuran.
              </span>
              <Link href="/dashboard">Buka Ringkasan</Link>
            </div>
          )}
          {students.length > 0 && (
            <div className={styles.tableFooter}>
              <span>
                {paidCount} murid sudah bayar · {unpaidCount} belum bayar
              </span>
              <span>Catatan iuran tersimpan di perangkat ini</span>
            </div>
          )}
        </section>

        <section className={styles.panel} aria-labelledby="transactions-title">
          <div className={styles.panelHeading}>
            <div>
              <h2 id="transactions-title">Riwayat transaksi</h2>
              <p>Catat pembelian dan transaksi kas kelas lainnya.</p>
            </div>
            <label className={styles.search}>
              <span aria-hidden="true">⌕</span>
              <input
                type="search"
                value={transactionQuery}
                onChange={(event) => setTransactionQuery(event.target.value)}
                placeholder="Cari transaksi..."
                aria-label="Cari transaksi kas"
              />
            </label>
          </div>
          <div className={styles.filters} role="group" aria-label="Filter transaksi">
            {["Semua", "Masuk", "Keluar"].map((item) => (
              <button
                key={item}
                type="button"
                className={flowFilter === item ? styles.activeFilter : ""}
                onClick={() => setFlowFilter(item)}
                aria-pressed={flowFilter === item}
              >
                {item}
              </button>
            ))}
          </div>
          {visibleTransactions.length ? (
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th scope="col">TRANSAKSI</th>
                    <th scope="col">KATEGORI</th>
                    <th scope="col">TANGGAL</th>
                    <th scope="col">JENIS</th>
                    <th scope="col">NOMINAL</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleTransactions.map((transaction) => (
                    <tr key={transaction.id}>
                      <td>
                        <strong>{transaction.description}</strong>
                      </td>
                      <td>{transaction.category}</td>
                      <td>{transaction.date}</td>
                      <td>
                        <span
                          className={
                            transaction.flow === "Masuk"
                              ? styles.flowIn
                              : styles.flowOut
                          }
                        >
                          {transaction.flow}
                        </span>
                      </td>
                      <td
                        className={
                          transaction.flow === "Masuk"
                            ? styles.amountIn
                            : styles.amountOut
                        }
                      >
                        {transaction.flow === "Masuk" ? "+" : "−"}
                        {rupiah.format(transaction.amount)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className={styles.empty}>
              <strong>
                {transactions.length
                  ? "Tidak ada transaksi yang cocok"
                  : "Belum ada transaksi"}
              </strong>
              <span>
                {transactions.length
                  ? "Ubah pencarian atau filter transaksi."
                  : "Transaksi pemasukan dan pengeluaran akan muncul di sini."}
              </span>
            </div>
          )}
          <div className={styles.tableFooter}>
            <span>
              Menampilkan {visibleTransactions.length} dari{" "}
              {transactions.length} transaksi
            </span>
            <span>Iuran murid dihitung dari catatan pembayaran di atas</span>
          </div>
        </section>
      </main>

      {showForm && (
        <div
          className={styles.modalBackdrop}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setShowForm(false);
          }}
        >
          <section
            className={styles.dialog}
            role="dialog"
            aria-modal="true"
            aria-labelledby="transaction-form-title"
            onKeyDown={(event) => {
              if (event.key === "Escape") setShowForm(false);
            }}
          >
            <div className={styles.dialogHeading}>
              <div>
                <h2 id="transaction-form-title">Catat transaksi</h2>
                <p>Tambahkan pemasukan atau pengeluaran kas kelas.</p>
              </div>
              <button
                type="button"
                aria-label="Tutup formulir"
                onClick={() => setShowForm(false)}
              >
                ×
              </button>
            </div>
            <form className={styles.form} onSubmit={submitTransaction}>
              <label htmlFor="transaction-description">Nama transaksi</label>
              <input
                id="transaction-description"
                autoFocus
                maxLength={80}
                value={description}
                onChange={(event) => {
                  setDescription(event.target.value);
                  setFormError("");
                }}
                placeholder="Contoh: Beli perlengkapan kelas"
                aria-invalid={Boolean(formError)}
                aria-describedby={
                  formError ? "transaction-form-error" : undefined
                }
              />
              <div className={styles.formGrid}>
                <div>
                  <label htmlFor="transaction-flow">Jenis transaksi</label>
                  <select
                    id="transaction-flow"
                    value={flow}
                    onChange={(event) => setFlow(event.target.value)}
                  >
                    <option>Masuk</option>
                    <option>Keluar</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="transaction-category">Kategori</label>
                  <select
                    id="transaction-category"
                    value={category}
                    onChange={(event) => setCategory(event.target.value)}
                  >
                    <option>Iuran</option>
                    <option>Perlengkapan</option>
                    <option>Kegiatan kelas</option>
                    <option>Lainnya</option>
                  </select>
                </div>
              </div>
              <label htmlFor="transaction-amount">Nominal (rupiah)</label>
              <input
                id="transaction-amount"
                type="number"
                min="1"
                step="1"
                inputMode="numeric"
                value={amount}
                onChange={(event) => {
                  setAmount(event.target.value);
                  setFormError("");
                }}
                placeholder="Contoh: 5000"
                aria-invalid={Boolean(formError)}
              />
              {formError && (
                <span
                  id="transaction-form-error"
                  className={styles.formError}
                  role="alert"
                >
                  {formError}
                </span>
              )}
              <div className={styles.dialogActions}>
                <button type="button" onClick={() => setShowForm(false)}>
                  Batal
                </button>
                <button type="submit">Simpan transaksi</button>
              </div>
            </form>
          </section>
        </div>
      )}
    </section>
  );
}
