import "./globals.css";
import Sidebar from "@/components/Sidebar";

export const metadata = {
  title: "Elevated POS - Tablet Manager",
  description: "High-end POS system for tablets",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div style={{ display: 'flex' }}>
          <Sidebar />
          <main style={{ 
            flex: 1, 
            marginLeft: 'var(--sidebar-width)', 
            minHeight: '100vh',
            padding: '24px 40px',
            backgroundColor: 'var(--neutral-bg)'
          }}>
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
