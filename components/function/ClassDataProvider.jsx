"use client";

// React context ini menyimpan data kelas yang dipakai lintas halaman.
import { createContext, useContext, useSyncExternalStore } from "react";

// Semua data disimpan sebagai satu objek di localStorage browser.
const STORAGE_KEY = "pojok-kelas-data-v1";
const attendanceStatuses = [
  "Belum dicatat",
  "Hadir",
  "Terlambat",
  "Izin",
  "Sakit",
  "Alpa",
];

const emptyData = {
  students: [],
  dues: [],
  transactions: [],
  officers: [],
  storageError: "",
};

const ClassDataContext = createContext(null);
const transactionFlows = ["Masuk", "Keluar"];

// Validator memastikan struktur data yang dimuat dari browser masih valid.
function isValidStudent(student) {
  return (
    student &&
    typeof student.id === "string" &&
    typeof student.name === "string" &&
    attendanceStatuses.includes(student.attendanceStatus)
  );
}

function isValidDuesRecord(record) {
  return (
    record &&
    typeof record.studentId === "string" &&
    typeof record.paid === "boolean" &&
    Number.isSafeInteger(record.amount) &&
    record.amount >= 0 &&
    typeof record.note === "string"
  );
}

function isValidTransaction(transaction) {
  return (
    transaction &&
    typeof transaction.id === "string" &&
    typeof transaction.description === "string" &&
    typeof transaction.category === "string" &&
    transactionFlows.includes(transaction.flow) &&
    Number.isSafeInteger(transaction.amount) &&
    transaction.amount > 0 &&
    typeof transaction.date === "string"
  );
}

function isValidOfficer(officer) {
  return (
    officer &&
    typeof officer.id === "string" &&
    typeof officer.role === "string" &&
    typeof officer.name === "string" &&
    ["inti", "bidang"].includes(officer.group)
  );
}

function isValidData(value) {
  return (
    value &&
    typeof value === "object" &&
    Array.isArray(value.students) &&
    value.students.every(isValidStudent) &&
    Array.isArray(value.dues) &&
    value.dues.every(isValidDuesRecord) &&
    Array.isArray(value.transactions) &&
    value.transactions.every(isValidTransaction) &&
    (value.officers === undefined ||
      (Array.isArray(value.officers) && value.officers.every(isValidOfficer)))
  );
}

function getErrorMessage(error) {
  return error instanceof Error ? error.message : "penyimpanan browser bermasalah.";
}

// Membaca dan memvalidasi data lokal saat aplikasi dijalankan.
function readStoredData() {
  if (typeof window === "undefined") {
    return emptyData;
  }

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      return emptyData;
    }

    const parsed = JSON.parse(saved);
    if (!isValidData(parsed)) {
      throw new Error("Format data kelas tidak valid.");
    }
    return {
      ...emptyData,
      ...parsed,
      officers: parsed.officers ?? [],
      storageError: "",
    };
  } catch (error) {
    return {
      ...emptyData,
      storageError: `Data kelas tidak dapat dibaca: ${getErrorMessage(error)}`,
    };
  }
}

let snapshot = readStoredData();
const listeners = new Set();

// Toko data sederhana untuk memberi tahu seluruh komponen jika data berubah.
function notify() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return snapshot;
}

function getServerSnapshot() {
  return emptyData;
}

function updateData(updater) {
  const currentData = {
    students: snapshot.students,
    dues: snapshot.dues,
    transactions: snapshot.transactions,
    officers: snapshot.officers,
  };
  const nextData = updater(currentData);

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextData));
    snapshot = { ...nextData, storageError: "" };
  } catch (error) {
    snapshot = {
      ...nextData,
      storageError: `Data kelas gagal disimpan: ${getErrorMessage(error)}`,
    };
  }

  notify();
}

// Kumpulan aksi untuk mengubah murid, kehadiran, iuran, transaksi, dan pengurus.
const actions = {
  addStudent(name) {
    const studentId = globalThis.crypto.randomUUID();
    updateData((current) => ({
      ...current,
      students: [
        ...current.students,
        { id: studentId, name, attendanceStatus: "Belum dicatat" },
      ],
      dues: [
        ...current.dues,
        { studentId, paid: false, amount: 5000, note: "" },
      ],
    }));
  },

  removeStudent(studentId) {
    updateData((current) => ({
      ...current,
      students: current.students.filter((student) => student.id !== studentId),
      dues: current.dues.filter((record) => record.studentId !== studentId),
    }));
  },

  updateAttendance(studentId, attendanceStatus) {
    updateData((current) => ({
      ...current,
      students: current.students.map((student) =>
        student.id === studentId
          ? { ...student, attendanceStatus }
          : student,
      ),
    }));
  },

  updateDues(record) {
    updateData((current) => ({
      ...current,
      dues: current.dues.some((item) => item.studentId === record.studentId)
        ? current.dues.map((item) =>
            item.studentId === record.studentId ? record : item,
          )
        : [...current.dues, record],
    }));
  },

  addTransaction(transaction) {
    updateData((current) => ({
      ...current,
      transactions: [transaction, ...current.transactions],
    }));
  },

  addOfficer(role, name, group) {
    updateData((current) => ({
      ...current,
      officers: [
        ...current.officers,
        { id: globalThis.crypto.randomUUID(), role, name, group },
      ],
    }));
  },

  updateOfficer(id, name) {
    updateData((current) => ({
      ...current,
      officers: current.officers.map((officer) =>
        officer.id === id ? { ...officer, name } : officer,
      ),
    }));
  },

  removeOfficer(id) {
    updateData((current) => ({
      ...current,
      officers: current.officers.filter((officer) => officer.id !== id),
    }));
  },

};

export function ClassDataProvider({ children }) {
  const data = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <ClassDataContext.Provider value={{ ...data, ...actions }}>
      {data.storageError && (
        <p
          role="alert"
          style={{
            margin: 0,
            padding: "10px 24px",
            color: "#8b3024",
            background: "#fff0ed",
            fontSize: 12,
          }}
        >
          {data.storageError}
        </p>
      )}
      {children}
    </ClassDataContext.Provider>
  );
}

export function useClassData() {
  const value = useContext(ClassDataContext);
  if (!value) {
    throw new Error("useClassData harus digunakan di dalam ClassDataProvider.");
  }
  return value;
}

export { attendanceStatuses };
