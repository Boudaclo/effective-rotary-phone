import AdminNavbar from "@/components/admin/AdminNavbar";

export const metadata = {
  title: "Admin Panel - Maison Luxe",
  description: "Panneau d'administration"
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <AdminNavbar />
      <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
    </div>
  );
}
