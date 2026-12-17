import Sidebar from "../../components/SideBar/sidebar";
import styles from "../../components/SideBar/sidebar.module.css";
import { ClassDataProvider } from "../../components/function/ClassDataProvider";

export default function DashboardLayout({ children }) {
  return (
    <ClassDataProvider>
      <div className={styles.dashboardLayout}>
        <Sidebar />
        <div className={styles.dashboardContent}>{children}</div>
      </div>
    </ClassDataProvider>
  );
}
