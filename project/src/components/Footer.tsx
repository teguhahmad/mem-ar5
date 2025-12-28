import { useState } from 'react';
import AdminLoginModal from './AdminLoginModal';
import AdminPage from './AdminPage';
import { Settings } from 'lucide-react';

interface FooterProps {
  onAdminClick?: () => void;
}

export default function Footer({ onAdminClick }: FooterProps) {
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);

  const handleAdminSuccess = () => {
    setIsAdminAuthenticated(true);
    setShowAdminLogin(false);
  };

  const handleAdminClose = () => {
    setIsAdminAuthenticated(false);
    setShowAdminLogin(false);
  };

  return (
    <footer style={{ backgroundColor: '#171719' }} className="text-gray-400 mt-16">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="grid grid-cols-2 gap-8 items-start">
          <div className="space-y-1">
            <p className="text-white font-medium">
              Affily — Underground AI Affiliate System Work Smarter, Not Harder.
            </p>
            <p className="text-sm text-gray-500">
              © 2025 Affily. All Rights Reserved.
            </p>
          </div>

          <div className="flex justify-end">
            <button
              onClick={() => setShowAdminLogin(true)}
              className="p-2 text-gray-500 hover:text-gray-300 transition-colors"
              title="Admin"
            >
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {showAdminLogin && (
        <AdminLoginModal
          onSuccess={handleAdminSuccess}
          onClose={handleAdminClose}
        />
      )}

      {isAdminAuthenticated && (
        <AdminPage
          isAuthenticated={isAdminAuthenticated}
          onClose={handleAdminClose}
        />
      )}
    </footer>
  );
}
