import React from 'react';
import { formatDate, getDaysUntilExpiry, getWarrantyStatus } from '../../utils/dateUtils';
import { Edit, Trash2, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';

const WarrantyTable = ({ warranties, onEdit, onDelete }) => {
  const getStatusBadge = (status) => {
    const configs = {
      active: {
        bg: 'bg-success-100 dark:bg-success-900/30',
        text: 'text-success-700 dark:text-success-400',
        icon: <CheckCircle size={14} />
      },
      warning: {
        bg: 'bg-warning-100 dark:bg-warning-900/30',
        text: 'text-warning-700 dark:text-warning-400',
        icon: <AlertTriangle size={14} />
      },
      critical: {
        bg: 'bg-danger-100 dark:bg-danger-900/30',
        text: 'text-danger-700 dark:text-danger-400',
        icon: <AlertTriangle size={14} />
      },
      expired: {
        bg: 'bg-gray-100 dark:bg-gray-900/30',
        text: 'text-gray-600 dark:text-gray-400',
        icon: <XCircle size={14} />
      }
    };

    const config = configs[status];
    return (
      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${config.bg} ${config.text}`}>
        {config.icon}
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200 dark:border-gray-700">
            <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Product</th>
            <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300 hidden sm:table-cell">Brand</th>
            <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300 hidden md:table-cell">Category</th>
            <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Purchase Date</th>
            <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Expiry Date</th>
            <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Status</th>
            <th className="text-center py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Actions</th>
          </tr>
        </thead>
        <tbody>
          {warranties.map((warranty) => {
            const status = getWarrantyStatus(warranty.expiryDate);
            const daysUntil = getDaysUntilExpiry(warranty.expiryDate);

            return (
              <tr 
                key={warranty.id} 
                className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
              >
                <td className="py-3 px-4">
                  <div>
                    <div className="font-medium text-gray-800 dark:text-gray-200">
                      {warranty.productName}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-500 sm:hidden">
                      {warranty.brand}
                    </div>
                  </div>
                </td>
                <td className="py-3 px-4 text-gray-600 dark:text-gray-400 hidden sm:table-cell">
                  {warranty.brand || '-'}
                </td>
                <td className="py-3 px-4 text-gray-600 dark:text-gray-400 hidden md:table-cell">
                  {warranty.category || '-'}
                </td>
                <td className="py-3 px-4 text-gray-600 dark:text-gray-400">
                  {formatDate(warranty.purchaseDate)}
                </td>
                <td className="py-3 px-4">
                  <div>
                    <div className="text-gray-600 dark:text-gray-400">
                      {formatDate(warranty.expiryDate)}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-500">
                      {status === 'expired' 
                        ? `${Math.abs(daysUntil)} days ago`
                        : `${daysUntil} days left`}
                    </div>
                  </div>
                </td>
                <td className="py-3 px-4">
                  {getStatusBadge(status)}
                </td>
                <td className="py-3 px-4">
                  <div className="flex justify-center gap-2">
                    <button
                      onClick={() => onEdit(warranty)}
                      className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                      title="Edit"
                    >
                      <Edit size={16} className="text-gray-600 dark:text-gray-400" />
                    </button>
                    <button
                      onClick={() => onDelete(warranty.id)}
                      className="p-2 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors"
                      title="Delete"
                    >
                      <Trash2 size={16} className="text-red-600 dark:text-red-400" />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default WarrantyTable;