import { redirect } from "next/navigation";
import { verifySession, COOKIE_NAME } from "@/lib/adminAuth";
import AdminSidebar from "@/components/AdminSidebar";
import { cookies } from 'next/headers';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;

  if (!token || !verifySession(token)) {
    redirect("/login");
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      <AdminSidebar />
      <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
