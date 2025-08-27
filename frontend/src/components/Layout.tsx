import React, { useContext } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import { ThemeContext } from '../theme/ThemeContext';

const Layout: React.FC = () => {
  const { theme } = useContext(ThemeContext);

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: theme === 'dark' ? '#121212' : '#ffffff',
      color: theme === 'dark' ? '#f8f9fa' : '#212529',
      transition: 'all 0.3s ease',
      margin: 0,
      padding: 0,
      width: '100%',
      maxWidth: '100%',
      overflow: 'hidden'
    }}>
      <Navbar />
      <main style={{ padding: '0' }}>
        <Outlet />
      </main>
      <footer style={{
        textAlign: 'center',
        padding: '1rem',
        borderTop: theme === 'dark' ? '1px solid #333' : '1px solid #dee2e6',
        marginTop: '2rem'
      }}>
        <p>© {new Date().getFullYear()} MewMewTrader - All rights reserved</p>
      </footer>
    </div>
  );
};

export default Layout;
