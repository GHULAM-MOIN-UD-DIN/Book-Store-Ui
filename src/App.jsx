import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import AOS from 'aos';
import 'aos/dist/aos.css';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './Pages/Home';
import Login from './Pages/Login';
import Signup from './Pages/Signup';
import BooksList from './Pages/BooksList';
import AddBook from './Pages/AddBook';
import EditBook from './Pages/EditBook';
import Dashboard from './Pages/Dashboard';

// Styles
import './App.css';
import './styles/Navbar.css';
import './styles/Footer.css';

/**
 * AppContent Module
 * Handles conditional logic for Navbar and Footer based on route.
 */
function AppContent({ isAuthenticated, setIsAuthenticated }) {
  const location = useLocation();
  const hideNavFooter = location.pathname === '/login' || location.pathname === '/signup';

  return (
    <div className="app-root-container">
      {/* Global Notifications */}
      <Toaster position="top-right" />
      
      {/* Navigation Header - Hidden on Login/Signup */}
      {!hideNavFooter && (
        <Navbar isAuthenticated={isAuthenticated} setIsAuthenticated={setIsAuthenticated} />
      )}

      {/* Dynamic Route Content */}
      <main className={`main-content-area ${hideNavFooter ? 'auth-view-active' : ''}`}>
        <Routes>
          <Route path="/" element={<Home isAuthenticated={isAuthenticated} />} />

          {/* Authentication Routes */}
          <Route path="/login" element={
            isAuthenticated ? <Navigate to="/dashboard" replace /> : <Login setIsAuthenticated={setIsAuthenticated} />
          } />

          <Route path="/signup" element={
            isAuthenticated ? <Navigate to="/dashboard" replace /> : <Signup setIsAuthenticated={setIsAuthenticated} />
          } />

          {/* Account Dashboard */}
          <Route path="/dashboard" element={
            isAuthenticated ? <Dashboard /> : <Navigate to="/login" replace />
          } />

          {/* Catalogue Management */}
          <Route path="/books" element={<BooksList isAuthenticated={isAuthenticated} />} />

          <Route path="/add-book" element={
            isAuthenticated ? <AddBook /> : <Navigate to="/login" replace />
          } />

          <Route path="/edit-book/:id" element={
            isAuthenticated ? <EditBook /> : <Navigate to="/login" replace />
          } />

          {/* Fallback Redirect */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {/* Global Footer - Hidden on Login/Signup */}
      {!hideNavFooter && <Footer />}
    </div>
  );
}

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Initialize Scroll Animations
    AOS.init({
      duration: 800,
      once: true,
      easing: 'ease-out-cubic',
    });

    // Authentication Check
    const token = localStorage.getItem('token');
    if (token) {
      setIsAuthenticated(true);
    }
  }, []);

  return (
    <Router>
      <AppContent isAuthenticated={isAuthenticated} setIsAuthenticated={setIsAuthenticated} />
    </Router>
  );
}

export default App;
