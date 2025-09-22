import { format, differenceInDays, addMonths, addYears, parseISO } from 'date-fns';

// Format date for display
export const formatDate = (date) => {
  if (!date) return '';
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, 'MMM dd, yyyy');
};

// Format date for input field
export const formatDateForInput = (date) => {
  if (!date) return '';
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, 'yyyy-MM-dd');
};

// Calculate expiry date from purchase date and duration
export const calculateExpiryDate = (purchaseDate, duration, durationType) => {
  const startDate = typeof purchaseDate === 'string' ? parseISO(purchaseDate) : purchaseDate;
  
  switch (durationType) {
    case 'months':
      return addMonths(startDate, parseInt(duration));
    case 'years':
      return addYears(startDate, parseInt(duration));
    default:
      return startDate;
  }
};

// Get days until expiry
export const getDaysUntilExpiry = (expiryDate) => {
  const expiry = typeof expiryDate === 'string' ? parseISO(expiryDate) : expiryDate;
  return differenceInDays(expiry, new Date());
};

// Check if warranty is expired
export const isExpired = (expiryDate) => {
  const expiry = typeof expiryDate === 'string' ? parseISO(expiryDate) : expiryDate;
  return expiry < new Date();
};

// Check if warranty is expiring soon (within specified days)
export const isExpiringSoon = (expiryDate, daysThreshold = 30) => {
  const daysUntil = getDaysUntilExpiry(expiryDate);
  return daysUntil > 0 && daysUntil <= daysThreshold;
};

// Get warranty status
export const getWarrantyStatus = (expiryDate) => {
  if (isExpired(expiryDate)) return 'expired';
  if (isExpiringSoon(expiryDate, 7)) return 'critical';
  if (isExpiringSoon(expiryDate, 30)) return 'warning';
  return 'active';
};