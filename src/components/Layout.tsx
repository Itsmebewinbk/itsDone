import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ThemeTransition from '@/components/ThemeTransition';
import { ThemeProvider } from '@/hooks/ThemeContext';
import { Outlet } from 'react-router-dom';

export default function Layout() {
  return (
    <ThemeProvider>
      <div className="min-h-screen flex flex-col transition-colors duration-700">
        <ThemeTransition />
        <Navbar />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}
