import React, { useState } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import AppRoutes from './routes';
import Navbar from './components/Layout/Navbar';
import Footer from './components/Layout/Footer';
import ScrollToTop from './components/Layout/ScrollToTop';
import { LanguageProvider } from './context/LanguageContext';
import { MenuProvider } from './context/MenuContext';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import Home from './pages/Home';
import MenuPage from './pages/Menu';
import About from './pages/About';
import Contact from './pages/Contact';
export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  return (
    <LanguageProvider>
      <ThemeProvider>
        <MenuProvider>
          <AuthProvider>
            <Router>
              <ScrollToTop />
              <Navbar setCurrentPage={setCurrentPage} currentPage={currentPage} />
        {currentPage === 'home' && <Home />}
        {currentPage === 'menu' && <MenuPage />}
        {currentPage === 'about' && <About />}
        {currentPage === 'contact' && <Contact />}
              <AppRoutes />
              <Footer />
            </Router>
          </AuthProvider>
        </MenuProvider>
      </ThemeProvider>
    </LanguageProvider>
  );
}
