import AdminNav from "@/components/admin/AdminNav";
import UserNav from "@/components/auth/UserNav";

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // In a real app, you'd protect this layout with authentication and role checks.
  // For this demo, we assume the user is an admin.

  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      <AdminNav />
      <div className="flex flex-col sm:gap-4 sm:py-4 sm:pl-14">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-end gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
           <UserNav />
        </header>
        <main className="p-4 sm:px-6 sm:py-0">
          {children}
        </main>
      </div>
    </div>
  );
}
