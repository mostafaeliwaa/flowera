'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from '@/hooks/useTranslation';
import { useLocale } from '@/contexts/LocaleContext';
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher';

interface InventoryItem {
  id: string;
  item: string;
  quantity: number;
  price: number;
  supplier: string;
  category: string;
  status: 'in-stock' | 'low-stock' | 'out-of-stock';
  reorderLevel: number;
}

const MOCK_ITEMS: InventoryItem[] = [
  {
    id: '1',
    item: 'Office Chairs',
    quantity: 45,
    price: 299.99,
    supplier: 'Furniture Co.',
    category: 'Furniture',
    status: 'in-stock',
    reorderLevel: 20,
  },
  {
    id: '2',
    item: 'Laptops',
    quantity: 8,
    price: 1299.99,
    supplier: 'Tech Supplies',
    category: 'Electronics',
    status: 'low-stock',
    reorderLevel: 15,
  },
  {
    id: '3',
    item: 'Printers',
    quantity: 0,
    price: 499.99,
    supplier: 'Tech Supplies',
    category: 'Electronics',
    status: 'out-of-stock',
    reorderLevel: 5,
  },
  {
    id: '4',
    item: 'Desk Tables',
    quantity: 25,
    price: 199.99,
    supplier: 'Furniture Co.',
    category: 'Furniture',
    status: 'in-stock',
    reorderLevel: 10,
  },
  {
    id: '5',
    item: 'Monitors',
    quantity: 12,
    price: 349.99,
    supplier: 'Tech Supplies',
    category: 'Electronics',
    status: 'low-stock',
    reorderLevel: 20,
  },
];

interface ItemFormData {
  item: string;
  quantity: number;
  price: number;
  supplier: string;
  category: string;
  reorderLevel: number;
}

export default function InventoryPage() {
  const router = useRouter();
  const { t } = useTranslation();
  const { direction } = useLocale();
  const [items, setItems] = useState<InventoryItem[]>(MOCK_ITEMS);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [showNewItemForm, setShowNewItemForm] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);
  const [showAddItemsModal, setShowAddItemsModal] = useState(false);
  const [itemsToAdd, setItemsToAdd] = useState<Partial<InventoryItem>[]>([]);
  const [editingItem, setEditingItem] = useState<InventoryItem | null>(null);
  const [suppliers, setSuppliers] = useState<string[]>(['Furniture Co.', 'Tech Supplies', 'Office Depot', 'Global Supplies']);
  const [categories, setCategories] = useState<string[]>(['Furniture', 'Electronics', 'Office Supplies', 'Equipment']);
  const [showAddSupplier, setShowAddSupplier] = useState(false);
  const [showAddCategory, setShowAddCategory] = useState(false);
  const [newSupplier, setNewSupplier] = useState('');
  const [newCategory, setNewCategory] = useState('');
  const [formData, setFormData] = useState<ItemFormData>({
    item: '',
    quantity: 0,
    price: 0,
    supplier: '',
    category: '',
    reorderLevel: 0,
  });

  // Check for items to add from invoice
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      const addItems = urlParams.get('addItems');
      if (addItems === 'true') {
        const storedItems = sessionStorage.getItem('itemsToAddToInventory');
        const invoiceSource = sessionStorage.getItem('invoiceSource');
        if (storedItems) {
          const parsedItems = JSON.parse(storedItems);
          setItemsToAdd(parsedItems);
          setShowAddItemsModal(true);
          // Clean up sessionStorage
          sessionStorage.removeItem('itemsToAddToInventory');
          sessionStorage.removeItem('invoiceSource');
        }
        // Remove query param
        router.replace('/supplymind/inventory', { scroll: false });
      }
    }
  }, [router]);

  const handleAddSupplier = () => {
    if (newSupplier.trim() && !suppliers.includes(newSupplier.trim())) {
      setSuppliers([...suppliers, newSupplier.trim()]);
      setFormData({ ...formData, supplier: newSupplier.trim() });
      setNewSupplier('');
      setShowAddSupplier(false);
    }
  };

  const handleAddCategory = () => {
    if (newCategory.trim() && !categories.includes(newCategory.trim())) {
      setCategories([...categories, newCategory.trim()]);
      setFormData({ ...formData, category: newCategory.trim() });
      setNewCategory('');
      setShowAddCategory(false);
    }
  };

  const filteredItems = items.filter(item => {
    const matchesSearch = item.item.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.supplier.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || item.category === filterCategory;
    const matchesStatus = filterStatus === 'all' || item.status === filterStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const availableCategories = Array.from(new Set(items.map(item => item.category)));
  const lowStockCount = items.filter(item => item.status === 'low-stock' || item.status === 'out-of-stock').length;

  const calculateStatus = (quantity: number, reorderLevel: number): 'in-stock' | 'low-stock' | 'out-of-stock' => {
    if (quantity === 0) return 'out-of-stock';
    if (quantity <= reorderLevel) return 'low-stock';
    return 'in-stock';
  };

  const handleAddItem = () => {
    if (!formData.item || !formData.supplier || !formData.category) return;
    
    const newItem: InventoryItem = {
      id: Date.now().toString(),
      ...formData,
      status: calculateStatus(formData.quantity, formData.reorderLevel),
    };
    
    setItems([...items, newItem]);
    resetForm();
    setShowNewItemForm(false);
  };

  const handleConfirmAddItems = () => {
    const newItems: InventoryItem[] = itemsToAdd.map(itemToAdd => {
      // Check if item already exists (same name and supplier)
      const existingItem = items.find(
        item => item.item.toLowerCase() === itemToAdd.item?.toLowerCase() && 
                item.supplier === itemToAdd.supplier
      );

      if (existingItem) {
        // Update existing item quantity
        return {
          ...existingItem,
          quantity: existingItem.quantity + (itemToAdd.quantity || 0),
          status: calculateStatus(
            existingItem.quantity + (itemToAdd.quantity || 0),
            existingItem.reorderLevel
          ),
        };
      } else {
        // Create new item
        const category = itemToAdd.category || categories[0] || 'Uncategorized';
        if (!categories.includes(category)) {
          setCategories([...categories, category]);
        }
        return {
          id: Date.now().toString() + Math.random(),
          item: itemToAdd.item || 'Unknown Item',
          quantity: itemToAdd.quantity || 0,
          price: itemToAdd.price || 0,
          supplier: itemToAdd.supplier || '',
          category: category,
          status: calculateStatus(itemToAdd.quantity || 0, itemToAdd.reorderLevel || 10),
          reorderLevel: itemToAdd.reorderLevel || 10,
        };
      }
    });

    // Update items array
    const updatedItems = items.map(item => {
      const updatedItem = newItems.find(newItem => newItem.id === item.id);
      return updatedItem || item;
    });

    // Add new items (those that don't exist yet)
    const trulyNewItems = newItems.filter(newItem => 
      !items.some(item => item.id === newItem.id)
    );

    setItems([...updatedItems, ...trulyNewItems]);
    setShowAddItemsModal(false);
    setItemsToAdd([]);
  };

  const handleEditItem = (item: InventoryItem) => {
    setEditingItem(item);
    setFormData({
      item: item.item,
      quantity: item.quantity,
      price: item.price,
      supplier: item.supplier,
      category: item.category,
      reorderLevel: item.reorderLevel,
    });
    setShowEditForm(true);
  };

  const handleUpdateItem = () => {
    if (!editingItem || !formData.item || !formData.supplier || !formData.category) return;
    
    const updatedItems = items.map(item =>
      item.id === editingItem.id
        ? {
            ...item,
            ...formData,
            status: calculateStatus(formData.quantity, formData.reorderLevel),
          }
        : item
    );
    
    setItems(updatedItems);
    resetForm();
    setShowEditForm(false);
    setEditingItem(null);
  };

  const handleDeleteItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
    setShowDeleteConfirm(null);
  };

  const resetForm = () => {
    setFormData({
      item: '',
      quantity: 0,
      price: 0,
      supplier: '',
      category: '',
      reorderLevel: 0,
    });
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      'in-stock': 'bg-green-100 text-green-700',
      'low-stock': 'bg-yellow-100 text-yellow-700',
      'out-of-stock': 'bg-red-100 text-red-700',
    };
    const labels: Record<string, string> = {
      'in-stock': t('inventory.inStock'),
      'low-stock': t('inventory.lowStock'),
      'out-of-stock': t('inventory.outOfStock'),
    };
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-medium ${styles[status as keyof typeof styles]}`}>
        {labels[status] || status.replace('-', ' ')}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50" dir={direction}>
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2 sm:gap-4 flex-1 min-w-0">
              <button
                onClick={() => router.push('/supplymind/dashboard')}
                className="text-text-secondary hover:text-text-primary transition-colors text-sm sm:text-base shrink-0"
              >
                {direction === 'rtl' ? '← رجوع' : '← Back'}
              </button>
              <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                <div className="text-xl sm:text-2xl shrink-0">📦</div>
                <h1 className="font-heading text-base sm:text-lg md:text-2xl font-bold text-text-primary truncate">
                  {t('inventory.title')}
                </h1>
              </div>
            </div>
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <LanguageSwitcher />
              <button
                onClick={() => {
                  resetForm();
                  setShowNewItemForm(true);
                }}
                className="px-2 sm:px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors text-xs sm:text-sm font-medium whitespace-nowrap"
              >
                + <span className="hidden sm:inline">{t('inventory.registerNewItem')}</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-lg shadow-sm p-6 border border-gray-200"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary mb-1">{t('inventory.totalItems')}</p>
                <p className="text-2xl font-bold text-text-primary">{items.length}</p>
              </div>
              <div className="text-3xl">📦</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-lg shadow-sm p-6 border border-gray-200"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary mb-1">{t('inventory.lowStockAlerts')}</p>
                <p className="text-2xl font-bold text-red-600">{lowStockCount}</p>
              </div>
              <div className="text-3xl">⚠️</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-lg shadow-sm p-6 border border-gray-200"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary mb-1">{t('inventory.totalValue')}</p>
                <p className="text-2xl font-bold text-text-primary">
                  ${items.reduce((sum, item) => sum + (item.quantity * item.price), 0).toLocaleString()}
                </p>
              </div>
              <div className="text-3xl">💰</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-lg shadow-sm p-6 border border-gray-200"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary mb-1">{t('inventory.suppliers')}</p>
                <p className="text-2xl font-bold text-text-primary">
                  {new Set(items.map(item => item.supplier)).size}
                </p>
              </div>
              <div className="text-3xl">🏢</div>
            </div>
          </motion.div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <input
                type="text"
                placeholder={t('inventory.searchPlaceholder')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="all">{t('inventory.allCategories')}</option>
              {availableCategories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="all">{t('inventory.allStatus')}</option>
              <option value="in-stock">{t('inventory.inStock')}</option>
              <option value="low-stock">{t('inventory.lowStock')}</option>
              <option value="out-of-stock">{t('inventory.outOfStock')}</option>
            </select>
          </div>
        </div>

        {/* Stock Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className={`px-6 py-3 ${direction === 'rtl' ? 'text-right' : 'text-left'} text-xs font-medium text-text-secondary uppercase tracking-wider`}>
                    {t('inventory.item')}
                  </th>
                  <th className={`px-6 py-3 ${direction === 'rtl' ? 'text-right' : 'text-left'} text-xs font-medium text-text-secondary uppercase tracking-wider`}>
                    {t('inventory.quantity')}
                  </th>
                  <th className={`px-6 py-3 ${direction === 'rtl' ? 'text-right' : 'text-left'} text-xs font-medium text-text-secondary uppercase tracking-wider`}>
                    {t('inventory.price')}
                  </th>
                  <th className={`px-6 py-3 ${direction === 'rtl' ? 'text-right' : 'text-left'} text-xs font-medium text-text-secondary uppercase tracking-wider`}>
                    {t('inventory.supplier')}
                  </th>
                  <th className={`px-6 py-3 ${direction === 'rtl' ? 'text-right' : 'text-left'} text-xs font-medium text-text-secondary uppercase tracking-wider`}>
                    {t('inventory.category')}
                  </th>
                  <th className={`px-6 py-3 ${direction === 'rtl' ? 'text-right' : 'text-left'} text-xs font-medium text-text-secondary uppercase tracking-wider`}>
                    {t('inventory.status')}
                  </th>
                  <th className={`px-6 py-3 ${direction === 'rtl' ? 'text-right' : 'text-left'} text-xs font-medium text-text-secondary uppercase tracking-wider`}>
                    {t('inventory.actions')}
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredItems.map((item, index) => (
                  <motion.tr
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={item.status === 'low-stock' || item.status === 'out-of-stock' ? 'bg-red-50' : ''}
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-text-primary">{item.item}</div>
                      {item.quantity <= item.reorderLevel && (
                        <div className="text-xs text-red-600 mt-1">
                          {t('inventory.reorderLevel')}: {item.reorderLevel}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-text-primary font-medium">{item.quantity}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-text-primary">${item.price.toFixed(2)}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-text-secondary">{item.supplier}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-text-secondary">{item.category}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getStatusBadge(item.status)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => handleEditItem(item)}
                        className={`text-primary hover:text-primary/80 ${direction === 'rtl' ? 'ml-4' : 'mr-4'}`}
                      >
                        {t('common.edit')}
                      </button>
                      <button
                        onClick={() => setShowDeleteConfirm(item.id)}
                        className="text-red-600 hover:text-red-800"
                      >
                        {t('common.delete')}
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-12">
              <p className="text-text-secondary">{t('inventory.noItemsMatchingFilters')}</p>
            </div>
          )}
        </div>

        {/* Export Button */}
        <div className="mt-6 flex justify-end">
          <button className="px-6 py-2 border border-gray-300 rounded-lg text-text-primary hover:bg-gray-50 transition-colors">
            {t('inventory.exportToExcel')}
          </button>
        </div>
      </main>

      {/* New Item Modal */}
      <AnimatePresence>
        {showNewItemForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="p-6 border-b border-gray-200">
                <div className="flex justify-between items-center">
                  <h2 className="font-heading text-2xl font-bold text-text-primary">
                    {t('inventory.registerNewItem')}
                  </h2>
                  <button
                    onClick={() => {
                      setShowNewItemForm(false);
                      resetForm();
                    }}
                    className="text-text-secondary hover:text-text-primary"
                  >
                    ✕
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    {t('inventory.itemName')} *
                  </label>
                  <input
                    type="text"
                    value={formData.item}
                    onChange={(e) => setFormData({ ...formData, item: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder={t('inventory.itemNamePlaceholder')}
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      {t('inventory.quantity')} *
                    </label>
                    <input
                      type="number"
                      value={formData.quantity || ''}
                      onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value) || 0 })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="0"
                      min="0"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      {t('inventory.price')} ($) *
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={formData.price || ''}
                      onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="0.00"
                      min="0"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    {t('inventory.supplier')} *
                  </label>
                  <div className="flex gap-2">
                    <select
                      value={formData.supplier}
                      onChange={(e) => setFormData({ ...formData, supplier: e.target.value })}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      required
                    >
                      <option value="">{t('inventory.selectSupplier')}</option>
                      {suppliers.map(supplier => (
                        <option key={supplier} value={supplier}>{supplier}</option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => setShowAddSupplier(!showAddSupplier)}
                      className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-text-secondary"
                      title="Add new supplier"
                    >
                      +
                    </button>
                  </div>
                  {showAddSupplier && (
                    <div className="mt-2 flex gap-2">
                      <input
                        type="text"
                        value={newSupplier}
                        onChange={(e) => setNewSupplier(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleAddSupplier()}
                        placeholder={t('inventory.newSupplier')}
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
                      />
                      <button
                        type="button"
                        onClick={handleAddSupplier}
                        className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 text-sm"
                      >
                        {t('inventory.addSupplierButton')}
                      </button>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    {t('inventory.category')} *
                  </label>
                  <div className="flex gap-2">
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      required
                    >
                      <option value="">{t('inventory.selectCategory')}</option>
                      {categories.map(category => (
                        <option key={category} value={category}>{category}</option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => setShowAddCategory(!showAddCategory)}
                      className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-text-secondary"
                      title="Add new category"
                    >
                      +
                    </button>
                  </div>
                  {showAddCategory && (
                    <div className="mt-2 flex gap-2">
                      <input
                        type="text"
                        value={newCategory}
                        onChange={(e) => setNewCategory(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleAddCategory()}
                        placeholder={t('inventory.newCategoryPlaceholder')}
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
                      />
                      <button
                        type="button"
                        onClick={handleAddCategory}
                        className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 text-sm"
                      >
                        {t('inventory.addSupplierButton')}
                      </button>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    {t('inventory.reorderLevel')} *
                  </label>
                  <input
                    type="number"
                    value={formData.reorderLevel || ''}
                    onChange={(e) => setFormData({ ...formData, reorderLevel: parseInt(e.target.value) || 0 })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder={t('inventory.reorderLevelPlaceholder')}
                    min="0"
                    required
                  />
                  <p className="text-xs text-text-secondary mt-1">
                    {t('inventory.reorderLevelHint')}
                  </p>
                </div>
              </div>

              <div className="p-6 border-t border-gray-200 flex justify-end gap-4">
                <button
                  onClick={() => {
                    setShowNewItemForm(false);
                    resetForm();
                  }}
                  className="px-6 py-2 border border-gray-300 rounded-lg text-text-primary hover:bg-gray-50 transition-colors"
                >
                  {t('common.cancel')}
                </button>
                <button
                  onClick={handleAddItem}
                  className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
                >
                  {t('inventory.addItem')}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Edit Item Modal */}
      <AnimatePresence>
        {showEditForm && editingItem && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="p-6 border-b border-gray-200">
                <div className="flex justify-between items-center">
                  <h2 className="font-heading text-2xl font-bold text-text-primary">
                    {t('inventory.editItem')}
                  </h2>
                  <button
                    onClick={() => {
                      setShowEditForm(false);
                      setEditingItem(null);
                      resetForm();
                    }}
                    className="text-text-secondary hover:text-text-primary"
                  >
                    ✕
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Item Name *
                  </label>
                  <input
                    type="text"
                    value={formData.item}
                    onChange={(e) => setFormData({ ...formData, item: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      Quantity *
                    </label>
                    <input
                      type="number"
                      value={formData.quantity || ''}
                      onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value) || 0 })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      min="0"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      Price ($) *
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={formData.price || ''}
                      onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      min="0"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Supplier *
                  </label>
                  <div className="flex gap-2">
                    <select
                      value={formData.supplier}
                      onChange={(e) => setFormData({ ...formData, supplier: e.target.value })}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      required
                    >
                      <option value="">Select supplier</option>
                      {suppliers.map(supplier => (
                        <option key={supplier} value={supplier}>{supplier}</option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => setShowAddSupplier(!showAddSupplier)}
                      className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-text-secondary"
                      title="Add new supplier"
                    >
                      +
                    </button>
                  </div>
                  {showAddSupplier && (
                    <div className="mt-2 flex gap-2">
                      <input
                        type="text"
                        value={newSupplier}
                        onChange={(e) => setNewSupplier(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleAddSupplier()}
                        placeholder="New supplier name"
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
                      />
                      <button
                        type="button"
                        onClick={handleAddSupplier}
                        className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 text-sm"
                      >
                        Add
                      </button>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Category *
                  </label>
                  <div className="flex gap-2">
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      required
                    >
                      <option value="">Select category</option>
                      {categories.map(category => (
                        <option key={category} value={category}>{category}</option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => setShowAddCategory(!showAddCategory)}
                      className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-text-secondary"
                      title="Add new category"
                    >
                      +
                    </button>
                  </div>
                  {showAddCategory && (
                    <div className="mt-2 flex gap-2">
                      <input
                        type="text"
                        value={newCategory}
                        onChange={(e) => setNewCategory(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleAddCategory()}
                        placeholder="New category name"
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
                      />
                      <button
                        type="button"
                        onClick={handleAddCategory}
                        className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 text-sm"
                      >
                        Add
                      </button>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Reorder Level *
                  </label>
                  <input
                    type="number"
                    value={formData.reorderLevel || ''}
                    onChange={(e) => setFormData({ ...formData, reorderLevel: parseInt(e.target.value) || 0 })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    min="0"
                    required
                  />
                </div>
              </div>

              <div className="p-6 border-t border-gray-200 flex justify-end gap-4">
                <button
                  onClick={() => {
                    setShowEditForm(false);
                    setEditingItem(null);
                    resetForm();
                  }}
                  className="px-6 py-2 border border-gray-300 rounded-lg text-text-primary hover:bg-gray-50 transition-colors"
                >
                  {t('common.cancel')}
                </button>
                <button
                  onClick={handleUpdateItem}
                  className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
                >
                  {t('common.update')}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {showDeleteConfirm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-xl shadow-xl max-w-md w-full p-6"
            >
              <h3 className="font-heading text-xl font-bold text-text-primary mb-2">
                {t('common.confirm')} {t('common.delete')}
              </h3>
              <p className="text-text-secondary mb-6">
                {t('inventory.confirmDelete')}
              </p>
              <div className="flex justify-end gap-4">
                <button
                  onClick={() => setShowDeleteConfirm(null)}
                  className="px-6 py-2 border border-gray-300 rounded-lg text-text-primary hover:bg-gray-50 transition-colors"
                >
                  {t('common.cancel')}
                </button>
                <button
                  onClick={() => handleDeleteItem(showDeleteConfirm)}
                  className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                >
                  {t('common.delete')}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add Items from Invoice Modal */}
      <AnimatePresence>
        {showAddItemsModal && itemsToAdd.length > 0 && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-xl shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="p-6 border-b border-gray-200">
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="font-heading text-2xl font-bold text-text-primary">
                      {t('inventory.addItemsFromInvoice')}
                    </h2>
                    <p className="text-sm text-text-secondary mt-1">
                      {t('inventory.reviewAndAssign')}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setShowAddItemsModal(false);
                      setItemsToAdd([]);
                    }}
                    className="text-text-secondary hover:text-text-primary"
                  >
                    ✕
                  </button>
                </div>
              </div>

              <div className="p-6">
                <div className="space-y-4 mb-6">
                  {itemsToAdd.map((item, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4">
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div>
                          <label className="block text-xs font-medium text-text-secondary mb-1">
                            Item Name
                          </label>
                          <p className="text-sm font-medium text-text-primary">{item.item}</p>
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-text-secondary mb-1">
                            Quantity
                          </label>
                          <p className="text-sm text-text-primary">{item.quantity}</p>
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-text-secondary mb-1">
                            Price
                          </label>
                          <p className="text-sm text-text-primary">${item.price?.toFixed(2)}</p>
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-text-secondary mb-2">
                            Category *
                          </label>
                          <div className="flex gap-2">
                            <select
                              value={item.category || ''}
                              onChange={(e) => {
                                const updated = [...itemsToAdd];
                                updated[index].category = e.target.value;
                                setItemsToAdd(updated);
                              }}
                              className="flex-1 px-3 py-1.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
                              required
                            >
                              <option value="">Select category</option>
                              {categories.map(cat => (
                                <option key={cat} value={cat}>{cat}</option>
                              ))}
                            </select>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                // Show inline add category
                                const catName = prompt('Enter new category name:');
                                if (catName && catName.trim() && !categories.includes(catName.trim())) {
                                  setCategories([...categories, catName.trim()]);
                                  const updated = [...itemsToAdd];
                                  updated[index].category = catName.trim();
                                  setItemsToAdd(updated);
                                }
                              }}
                              className="px-2 py-1.5 border border-gray-300 rounded-lg hover:bg-gray-50 text-text-secondary text-sm"
                              title="Add new category"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>
                      {item.supplier && (
                        <div className="mt-2 text-xs text-text-secondary">
                          Supplier: {item.supplier}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                  <p className="text-sm text-blue-700">
                    <strong>{t('inventory.note')}:</strong> {t('inventory.noteText')}
                  </p>
                </div>
              </div>

              <div className="p-6 border-t border-gray-200 flex justify-end gap-4">
                <button
                  onClick={() => {
                    setShowAddItemsModal(false);
                    setItemsToAdd([]);
                  }}
                  className="px-6 py-2 border border-gray-300 rounded-lg text-text-primary hover:bg-gray-50 transition-colors"
                >
                  {t('common.cancel')}
                </button>
                <button
                  onClick={handleConfirmAddItems}
                  disabled={itemsToAdd.some(item => !item.category)}
                  className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {t('inventory.addToInventory')}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
