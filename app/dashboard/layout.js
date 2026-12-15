import Sidebar from "../../components/SideBar/sidebar";
import styles from "../../components/SideBar/sidebar.module.css";

export default function DashboardLayout({ children }) {
  return (
    <div className={styles.dashboardLayout}>
      <Sidebar />
      <div className={styles.dashboardContent}>{children}</div>
    </div>
  );
}
