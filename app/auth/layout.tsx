import { AuthProvider } from "@/components/auth/AuthContext";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-gradient-to-br from-background to-white flex items-center justify-center px-4">
        <div className="w-full">
          {children}
        </div>
      </div>
    </AuthProvider>
  );
}
