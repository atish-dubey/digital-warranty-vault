import React, { useState, useEffect } from 'react';
import { calculateExpiryDate, formatDateForInput } from '../../utils/dateUtils';
import { Save, X } from 'lucide-react';

const WarrantyForm = ({ warranty, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    productName: '',
    brand: '',
    category: '',
    purchaseDate: '',
    warrantyDuration: '',
    durationType: 'months',
    expiryDate: '',
    notes: '',
    serialNumber: '',
    purchasePrice: '',
    retailer: ''
  });

  const [useCustomExpiry, setUseCustomExpiry] = useState(false);

  useEffect(() => {
    if (warranty) {
      setFormData({
        ...warranty,
        purchaseDate: formatDateForInput(warranty.purchaseDate),
        expiryDate: formatDateForInput(warranty.expiryDate)
      });
      setUseCustomExpiry(true);
    }
  }, [warranty]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Auto-calculate expiry date when purchase date or duration changes
    if (!useCustomExpiry) {
      if (name === 'purchaseDate' || name === 'warrantyDuration' || name === 'durationType') {
        const purchaseDate = name === 'purchaseDate' ? value : formData.purchaseDate;
        const duration = name === 'warrantyDuration' ? value : formData.warrantyDuration;
        const type = name === 'durationType' ? value : formData.durationType;

        if (purchaseDate && duration) {
          const expiryDate = calculateExpiryDate(purchaseDate, duration, type);
          setFormData(prev => ({
            ...prev,
            expiryDate: formatDateForInput(expiryDate)
          }));
        }
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  const categories = [
    'Electronics',
    'Appliances',
    'Furniture',
    'Automotive',
    'Home & Garden',
    'Sports & Fitness',
    'Tools',
    'Other'
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Product Information */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300">Product Information</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Product Name *
            </label>
            <input
              type="text"
              name="productName"
              value={formData.productName}
              onChange={handleChange}
              required
              className="input-field"
              placeholder="e.g., MacBook Pro"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Brand
            </label>
            <input
              type="text"
              name="brand"
              value={formData.brand}
              onChange={handleChange}
              className="input-field"
              placeholder="e.g., Apple"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Category
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="input-field"
            >
              <option value="">Select Category</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Serial Number
            </label>
            <input
              type="text"
              name="serialNumber"
              value={formData.serialNumber}
              onChange={handleChange}
              className="input-field"
              placeholder="Optional"
            />
          </div>
        </div>
      </div>

      {/* Purchase Information */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300">Purchase Information</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Purchase Date *
            </label>
            <input
              type="date"
              name="purchaseDate"
              value={formData.purchaseDate}
              onChange={handleChange}
              required
              className="input-field"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Purchase Price
            </label>
            <input
              type="number"
              name="purchasePrice"
              value={formData.purchasePrice}
              onChange={handleChange}
              className="input-field"
              placeholder="Optional"
              step="0.01"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Retailer
            </label>
            <input
              type="text"
              name="retailer"
              value={formData.retailer}
              onChange={handleChange}
              className="input-field"
              placeholder="e.g., Amazon, Best Buy"
            />
          </div>
        </div>
      </div>

      {/* Warranty Information */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300">Warranty Period</h3>
        
        <div className="flex items-center gap-2 mb-4">
          <input
            type="checkbox"
            id="useCustomExpiry"
            checked={useCustomExpiry}
            onChange={(e) => setUseCustomExpiry(e.target.checked)}
            className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
          />
          <label htmlFor="useCustomExpiry" className="text-sm text-gray-700 dark:text-gray-300">
            Set custom expiry date
          </label>
        </div>

        {!useCustomExpiry ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Warranty Duration *
              </label>
              <input
                type="number"
                name="warrantyDuration"
                value={formData.warrantyDuration}
                onChange={handleChange}
                required
                className="input-field"
                placeholder="e.g., 12"
                min="1"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Period Type
              </label>
              <select
                name="durationType"
                value={formData.durationType}
                onChange={handleChange}
                className="input-field"
              >
                <option value="months">Months</option>
                <option value="years">Years</option>
              </select>
            </div>
          </div>
        ) : (
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Expiry Date *
            </label>
            <input
              type="date"
              name="expiryDate"
              value={formData.expiryDate}
              onChange={handleChange}
              required
              className="input-field"
            />
          </div>
        )}

        {formData.expiryDate && (
          <div className="p-3 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
            <p className="text-sm text-primary-700 dark:text-primary-400">
              Warranty expires on: {new Date(formData.expiryDate).toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </p>
          </div>
        )}
      </div>

      {/* Additional Notes */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Notes
        </label>
        <textarea
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          rows={3}
          className="input-field"
          placeholder="Any additional information..."
        />
      </div>

      {/* Form Actions */}
      <div className="flex justify-end gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
        <button
          type="button"
          onClick={onCancel}
          className="btn-outline"
        >
          <X size={18} className="mr-2" />
          Cancel
        </button>
        <button
          type="submit"
          className="btn-primary"
        >
          <Save size={18} className="mr-2" />
          {warranty ? 'Update' : 'Save'} Warranty
        </button>
      </div>
    </form>
  );
};

export default WarrantyForm;