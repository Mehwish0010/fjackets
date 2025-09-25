import { redirect } from "next/navigation";
import { verifySession, COOKIE_NAME } from "@/lib/adminAuth";
import AdminSidebar from "@/components/AdminSidebar";
import { cookies } from 'next/headers';
import { JwtPayload } from "jsonwebtoken"; // Import JwtPayload type

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  const session = token ? (verifySession(token) as JwtPayload | null) : null;

  if (!token || !session) {
    redirect("/login");
  }

  const adminName = session?.username || "Admin"; // Extract username

  return (
    <div className="flex min-h-screen bg-gray-100">
      <AdminSidebar />
      <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Welcome, {adminName}!</h1>
        {children}
      </main>
    </div>
  );
}
