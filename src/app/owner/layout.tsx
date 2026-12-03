import AdminNavbar from "./_components/AdminNavbar";
import AdminSidebar from "./_components/AdminSidebar";

const AdminLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <AdminNavbar />
      <div className="flex w-full overflow-hidden">
        <AdminSidebar />
        <div className="flex-1 overflow-auto px-4 py-8 md:p-10">{children}</div>
      </div>
    </div>
  );
};

export default AdminLayout;
