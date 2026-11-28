import { Outlet } from "react-router";
import AdminSidebar from "../components/layout/AdminSidebar";
function AdminLayout() {
  return (
    <>
      <AdminSidebar />
      <Outlet />
    </>
  );
}
export default AdminLayout;
