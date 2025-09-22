import React from 'react';
import { formatDate, getDaysUntilExpiry, getWarrantyStatus } from '../../utils/dateUtils';
import { Calendar, Clock, Edit, Trash2, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';

const WarrantyCard = ({ warranty, onEdit, onDelete }) => {
  const status = getWarrantyStatus(warranty.expiryDate);
  const daysUntil = getDaysUntilExpiry(warranty.expiryDate);

  const statusConfig = {
    active: {
      bg: 'bg-success-100 dark:bg-success-900/30',
      text: 'text-success-700 dark:text-success-400',
      border: 'border-success-200 dark:border-success-800',
      icon: <CheckCircle size={16} />,
      label: 'Active'
    },
    warning: {
      bg: 'bg-warning-100 dark:bg-warning-900/30',
      text: 'text-warning-700 dark:text-warning-400',
      border: 'border-warning-200 dark:border-warning-800',
      icon: <AlertTriangle size={16} />,
      label: 'Expiring Soon'
    },
    critical: {
      bg: 'bg-danger-100 dark:bg-danger-900/30',
      text: 'text-danger-700 dark:text-danger-400',
      border: 'border-danger-200 dark:border-danger-800',
      icon: <AlertTriangle size={16} />,
      label: 'Critical'
    },
    expired: {
      bg: 'bg-gray-100 dark:bg-gray-900/30',
      text: 'text-gray-600 dark:text-gray-400',
      border: 'border-gray-200 dark:border-gray-700',
      icon: <XCircle size={16} />,
      label: 'Expired'
    }
  };

  const config = statusConfig[status];

  return (
    <div className={`card hover:scale-105 transition-transform duration-300 border-2 ${config.border}`}>
      {/* Status Badge */}
      <div className="flex justify-between items-start mb-4">
        <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${config.bg} ${config.text}`}>
          {config.icon}
          {config.label}
        </span>
        
        {/* Action Buttons */}
        <div className="flex gap-2">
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
      </div>

      {/* Product Info */}
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-1">
          {warranty.productName}
        </h3>
        {warranty.brand && (
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {warranty.brand}
          </p>
        )}
        {warranty.category && (
          <span className="inline-block mt-2 px-2 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 text-xs rounded-md">
            {warranty.category}
          </span>
        )}
      </div>

      {/* Dates */}
      <div className="space-y-2 text-sm">
        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
          <Calendar size={16} />
          <span>Purchased: {formatDate(warranty.purchaseDate)}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
          <Clock size={16} />
          <span>Expires: {formatDate(warranty.expiryDate)}</span>
        </div>
      </div>

      {/* Days Until Expiry */}
      <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className={`text-center font-medium ${config.text}`}>
          {status === 'expired' 
            ? `Expired ${Math.abs(daysUntil)} days ago`
            : `${daysUntil} days remaining`}
        </div>
      </div>

      {/* Notes */}
      {warranty.notes && (
        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <p className="text-xs text-gray-500 dark:text-gray-500 line-clamp-2">
            {warranty.notes}
          </p>
        </div>
      )}
    </div>
  );
};

export default WarrantyCard;