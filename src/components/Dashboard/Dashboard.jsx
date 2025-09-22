import React, { useState } from 'react';
import WarrantyCard from './WarrantyCard';
import WarrantyTable from './WarrantyTable';
import StatsCard from './StatsCard';
import { getWarrantyStats } from '../../utils/warrantyUtils';
import { Search, Filter, Grid3x3, List, Package, Clock, AlertTriangle, XCircle } from 'lucide-react';

const Dashboard = ({
  warranties,
  onEdit,
  onDelete,
  sortBy,
  setSortBy,
  filterBy,
  setFilterBy,
  searchTerm,
  setSearchTerm
}) => {
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'table'
  const stats = getWarrantyStats(warranties);

  return (
    <div className="space-y-6">
      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" id="statistics">
        <StatsCard
          title="Total Warranties"
          value={stats.total}
          icon={<Package className="w-5 h-5" />}
          color="primary"
        />
        <StatsCard
          title="Active"
          value={stats.active}
          icon={<Clock className="w-5 h-5" />}
          color="success"
        />
        <StatsCard
          title="Expiring Soon"
          value={stats.expiringSoon}
          icon={<AlertTriangle className="w-5 h-5" />}
          color="warning"
        />
        <StatsCard
          title="Expired"
          value={stats.expired}
          icon={<XCircle className="w-5 h-5" />}
          color="danger"
        />
      </div>

      {/* Filters and Search */}
      <div className="card" id="warranties">
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search warranties..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10"
              />
            </div>
          </div>

          {/* Filter and Sort */}
          <div className="flex flex-wrap gap-3">
            {/* Filter Dropdown */}
            <select
              value={filterBy}
              onChange={(e) => setFilterBy(e.target.value)}
              className="input-field w-full sm:w-auto"
            >
              <option value="all">All Warranties</option>
              <option value="active">Active Only</option>
              <option value="expiringSoon">Expiring Soon</option>
              <option value="expired">Expired</option>
            </select>

            {/* Sort Dropdown */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="input-field w-full sm:w-auto"
            >
              <option value="expiryDate">Sort by Expiry Date</option>
              <option value="purchaseDate">Sort by Purchase Date</option>
              <option value="productName">Sort by Product Name</option>
              <option value="status">Sort by Status</option>
            </select>

            {/* View Mode Toggle */}
            <div className="flex gap-1 bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded ${viewMode === 'grid' 
                  ? 'bg-white dark:bg-gray-600 shadow-sm' 
                  : 'hover:bg-gray-200 dark:hover:bg-gray-600'} transition-all`}
                title="Grid View"
              >
                <Grid3x3 size={18} />
              </button>
              <button
                onClick={() => setViewMode('table')}
                className={`p-2 rounded ${viewMode === 'table' 
                  ? 'bg-white dark:bg-gray-600 shadow-sm' 
                  : 'hover:bg-gray-200 dark:hover:bg-gray-600'} transition-all`}
                title="Table View"
              >
                <List size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Warranties Display */}
        {warranties.length === 0 ? (
          <div className="text-center py-12">
            <Package className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-2">
              No warranties found
            </h3>
            <p className="text-gray-500 dark:text-gray-500">
              {searchTerm || filterBy !== 'all' 
                ? 'Try adjusting your search or filters' 
                : 'Add your first warranty to get started'}
            </p>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {warranties.map((warranty) => (
              <WarrantyCard
                key={warranty.id}
                warranty={warranty}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </div>
        ) : (
          <WarrantyTable
            warranties={warranties}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        )}
      </div>
    </div>
  );
};

export default Dashboard;