import DashNav from "@/components/dashboard/dashNav";
import DashSideBar from "@/components/dashboard/dashSideBar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { ReactNode } from "react";

interface AdminLayoutProps {
  children: ReactNode;
}
const AdminLayout = ({ children }: AdminLayoutProps) => {
  return (
    <div className="flex">
      <SidebarProvider>
        <DashSideBar />
        <main className="w-full bg-background">
          <DashNav />

          <div className="px-5">{children}</div>
        </main>
      </SidebarProvider>
    </div>
  );
};

export default AdminLayout;
