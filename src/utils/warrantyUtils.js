import { getDaysUntilExpiry, isExpiringSoon, getWarrantyStatus } from './dateUtils';

// Check for warranties expiring soon
export const checkExpiringWarranties = (warranties, daysThreshold = 30) => {
  return warranties
    .filter(warranty => isExpiringSoon(warranty.expiryDate, daysThreshold))
    .map(warranty => ({
      ...warranty,
      daysUntilExpiry: getDaysUntilExpiry(warranty.expiryDate),
      status: getWarrantyStatus(warranty.expiryDate)
    }))
    .sort((a, b) => a.daysUntilExpiry - b.daysUntilExpiry);
};

// Sort warranties
export const sortWarranties = (warranties, sortBy) => {
  const sorted = [...warranties];
  
  switch (sortBy) {
    case 'expiryDate':
      return sorted.sort((a, b) => new Date(a.expiryDate) - new Date(b.expiryDate));
    case 'purchaseDate':
      return sorted.sort((a, b) => new Date(b.purchaseDate) - new Date(a.purchaseDate));
    case 'productName':
      return sorted.sort((a, b) => a.productName.localeCompare(b.productName));
    case 'status':
      return sorted.sort((a, b) => {
        const statusOrder = { expired: 0, critical: 1, warning: 2, active: 3 };
        const statusA = getWarrantyStatus(a.expiryDate);
        const statusB = getWarrantyStatus(b.expiryDate);
        return statusOrder[statusA] - statusOrder[statusB];
      });
    default:
      return sorted;
  }
};

// Get warranty statistics
export const getWarrantyStats = (warranties) => {
  const total = warranties.length;
  const active = warranties.filter(w => getWarrantyStatus(w.expiryDate) === 'active').length;
  const expiringSoon = warranties.filter(w => 
    ['warning', 'critical'].includes(getWarrantyStatus(w.expiryDate))
  ).length;
  const expired = warranties.filter(w => getWarrantyStatus(w.expiryDate) === 'expired').length;

  return { total, active, expiringSoon, expired };
};

// Group warranties by category
export const groupWarrantiesByCategory = (warranties) => {
  return warranties.reduce((groups, warranty) => {
    const category = warranty.category || 'Uncategorized';
    if (!groups[category]) {
      groups[category] = [];
    }
    groups[category].push(warranty);
    return groups;
  }, {});
};