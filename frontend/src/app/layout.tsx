// RUTA: app/layout.tsx
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import NewsletterInfo from "@/components/layout/NewsletterInfo";
import { AuthProvider } from "@/context/AuthContext";
import { MovieProvider } from "@/context/MovieContext";
import { UserActivityProvider } from "@/context/UserActivityContext";
import "./globals.css";

export const metadata = {
  title: "CineVault",
  description: "Your underground movie hub",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-100 flex flex-col min-h-screen">
        <AuthProvider>
          <MovieProvider>
            <UserActivityProvider>
              <Navbar />
              <div className="flex flex-col flex-grow">
                <main className="flex-grow">{children}</main>
                <NewsletterInfo />
                <Footer />
              </div>
            </UserActivityProvider>
          </MovieProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
