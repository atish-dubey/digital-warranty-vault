import React, { useState, useEffect } from 'react';
import Layout from './components/Layout/Layout';
import Dashboard from './components/Dashboard/Dashboard';
import WarrantyForm from './components/Forms/WarrantyForm';
import Modal from './components/UI/Modal';
import Alert from './components/UI/Alert';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useTheme } from './hooks/useTheme';
import { checkExpiringWarranties, sortWarranties } from './utils/warrantyUtils';
import { Plus } from 'lucide-react';

function App() {
  const [warranties, setWarranties] = useLocalStorage('warranties', []);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingWarranty, setEditingWarranty] = useState(null);
  const [alerts, setAlerts] = useState([]);
  const [sortBy, setSortBy] = useState('expiryDate');
  const [filterBy, setFilterBy] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const { theme, toggleTheme } = useTheme();

  // Check for expiring warranties on mount and when warranties change
  useEffect(() => {
    const expiringWarranties = checkExpiringWarranties(warranties);
    const newAlerts = expiringWarranties.map(warranty => ({
      id: warranty.id,
      type: warranty.daysUntilExpiry <= 7 ? 'danger' : 'warning',
      message: `${warranty.productName} warranty expires in ${warranty.daysUntilExpiry} days!`,
      warranty
    }));
    setAlerts(newAlerts);
  }, [warranties]);

  // Add or update warranty
  const handleSaveWarranty = (warrantyData) => {
    if (editingWarranty) {
      setWarranties(warranties.map(w => 
        w.id === editingWarranty.id ? { ...warrantyData, id: w.id } : w
      ));
    } else {
      const newWarranty = {
        ...warrantyData,
        id: Date.now().toString(),
        createdAt: new Date().toISOString()
      };
      setWarranties([...warranties, newWarranty]);
    }
    setIsFormOpen(false);
    setEditingWarranty(null);
  };

  // Delete warranty
  const handleDeleteWarranty = (id) => {
    if (window.confirm('Are you sure you want to delete this warranty?')) {
      setWarranties(warranties.filter(w => w.id !== id));
    }
  };

  // Edit warranty
  const handleEditWarranty = (warranty) => {
    setEditingWarranty(warranty);
    setIsFormOpen(true);
  };

  // Filter warranties
  const getFilteredWarranties = () => {
    let filtered = [...warranties];

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(w => 
        w.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        w.brand?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        w.category?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply status filter
    const today = new Date();
    switch (filterBy) {
      case 'active':
        filtered = filtered.filter(w => new Date(w.expiryDate) > today);
        break;
      case 'expired':
        filtered = filtered.filter(w => new Date(w.expiryDate) <= today);
        break;
      case 'expiringSoon':
        filtered = checkExpiringWarranties(filtered);
        break;
      default:
        break;
    }

    // Apply sorting
    return sortWarranties(filtered, sortBy);
  };

  const filteredWarranties = getFilteredWarranties();

  return (
    <Layout theme={theme} toggleTheme={toggleTheme}>
      {/* Alerts Container */}
      <div className="fixed top-20 right-4 z-50 space-y-2 max-w-sm">
        {alerts.slice(0, 3).map((alert) => (
          <Alert
            key={alert.id}
            type={alert.type}
            message={alert.message}
            onClose={() => setAlerts(alerts.filter(a => a.id !== alert.id))}
            autoClose={false}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header Actions */}
        <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-2">
              Your Warranties
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Track and manage all your product warranties in one place
            </p>
          </div>
          <button
            onClick={() => {
              setEditingWarranty(null);
              setIsFormOpen(true);
            }}
            className="btn-primary flex items-center gap-2"
          >
            <Plus size={20} />
            Add Warranty
          </button>
        </div>

        {/* Dashboard */}
        <Dashboard
          warranties={filteredWarranties}
          onEdit={handleEditWarranty}
          onDelete={handleDeleteWarranty}
          sortBy={sortBy}
          setSortBy={setSortBy}
          filterBy={filterBy}
          setFilterBy={setFilterBy}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />
      </div>

      {/* Add/Edit Warranty Modal */}
      <Modal
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingWarranty(null);
        }}
        title={editingWarranty ? 'Edit Warranty' : 'Add New Warranty'}
      >
        <WarrantyForm
          warranty={editingWarranty}
          onSave={handleSaveWarranty}
          onCancel={() => {
            setIsFormOpen(false);
            setEditingWarranty(null);
          }}
        />
      </Modal>
    </Layout>
  );
}

export default App;