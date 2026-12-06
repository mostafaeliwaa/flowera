'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from '@/hooks/useTranslation';
import { useLocale } from '@/contexts/LocaleContext';
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher';

interface Invoice {
  id: string;
  invoiceNumber: string;
  supplier: string;
  date: string;
  amount: number;
  status: 'pending' | 'processed' | 'error';
  items?: InvoiceItem[];
}

interface InvoiceItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
}

const MOCK_INVOICES: Invoice[] = [
  {
    id: '1',
    invoiceNumber: 'INV-2024-001',
    supplier: 'Furniture Co.',
    date: '2024-01-15',
    amount: 5999.80,
    status: 'processed',
    items: [
      { id: '1', name: 'Office Chairs', quantity: 20, price: 299.99 },
    ],
  },
  {
    id: '2',
    invoiceNumber: 'INV-2024-002',
    supplier: 'Tech Supplies',
    date: '2024-01-16',
    amount: 25999.84,
    status: 'pending',
    items: [
      { id: '1', name: 'Laptops', quantity: 20, price: 1299.99 },
    ],
  },
  {
    id: '3',
    invoiceNumber: 'INV-2024-003',
    supplier: 'Office Depot',
    date: '2024-01-17',
    amount: 0,
    status: 'error',
  },
];

export default function InvoicesPage() {
  const router = useRouter();
  const { t } = useTranslation();
  const { direction } = useLocale();
  const [invoices, setInvoices] = useState<Invoice[]>(MOCK_INVOICES);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showManualEntryModal, setShowManualEntryModal] = useState(false);
  const [showEditorModal, setShowEditorModal] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [suppliers, setSuppliers] = useState<string[]>(['Furniture Co.', 'Tech Supplies', 'Office Depot', 'Global Supplies']);
  const [newSupplier, setNewSupplier] = useState('');
  const [showAddSupplier, setShowAddSupplier] = useState(false);
  const [extractedData, setExtractedData] = useState<Partial<Invoice>>({
    invoiceNumber: '',
    supplier: '',
    date: '',
    amount: 0,
    items: [],
  });
  const [invoiceItems, setInvoiceItems] = useState<InvoiceItem[]>([]);
  const [newItemName, setNewItemName] = useState('');
  const [newItemQuantity, setNewItemQuantity] = useState(0);
  const [newItemPrice, setNewItemPrice] = useState(0);

  // Check for action query parameter from dashboard quick action
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      const action = urlParams.get('action');
      if (action === 'upload') {
        setShowUploadModal(true);
        // Clean up the URL by removing the query parameter
        router.replace('/supplymind/invoices', { scroll: false });
      }
    }
  }, [router]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      // Simulate OCR extraction
      setTimeout(() => {
        setExtractedData({
          invoiceNumber: `INV-${Date.now()}`,
          supplier: 'Sample Supplier',
          date: new Date().toISOString().split('T')[0],
          amount: 1500.00,
          items: [
            { id: '1', name: 'Sample Item', quantity: 10, price: 150.00 },
          ],
        });
        setInvoiceItems([{ id: '1', name: 'Sample Item', quantity: 10, price: 150.00 }]);
        setShowEditorModal(true);
      }, 1000);
    }
  };

  const handleAddSupplier = () => {
    if (newSupplier.trim() && !suppliers.includes(newSupplier.trim())) {
      setSuppliers([...suppliers, newSupplier.trim()]);
      setExtractedData({ ...extractedData, supplier: newSupplier.trim() });
      setNewSupplier('');
      setShowAddSupplier(false);
    }
  };

  const handleAddItem = () => {
    if (newItemName && newItemQuantity > 0 && newItemPrice > 0) {
      const newItem: InvoiceItem = {
        id: Date.now().toString(),
        name: newItemName,
        quantity: newItemQuantity,
        price: newItemPrice,
      };
      setInvoiceItems([...invoiceItems, newItem]);
      const newAmount = invoiceItems.reduce((sum, item) => sum + (item.quantity * item.price), 0) + (newItemQuantity * newItemPrice);
      setExtractedData({ ...extractedData, items: [...invoiceItems, newItem], amount: newAmount });
      setNewItemName('');
      setNewItemQuantity(0);
      setNewItemPrice(0);
    }
  };

  const handleRemoveItem = (itemId: string) => {
    const updatedItems = invoiceItems.filter(item => item.id !== itemId);
    setInvoiceItems(updatedItems);
    const newAmount = updatedItems.reduce((sum, item) => sum + (item.quantity * item.price), 0);
    setExtractedData({ ...extractedData, items: updatedItems, amount: newAmount });
  };

  const handleConfirmInvoice = () => {
    // For manual entry, require invoice number, supplier, and at least one item
    if (extractedData.invoiceNumber && extractedData.supplier && invoiceItems.length > 0) {
      const finalItems = invoiceItems;
      const finalAmount = invoiceItems.reduce((sum, item) => sum + (item.quantity * item.price), 0);

      const newInvoice: Invoice = {
        id: Date.now().toString(),
        invoiceNumber: extractedData.invoiceNumber,
        supplier: extractedData.supplier,
        date: extractedData.date || new Date().toISOString().split('T')[0],
        amount: finalAmount,
        status: 'processed',
        items: finalItems,
      };
      setInvoices([newInvoice, ...invoices]);
      resetForms();
    } 
    // For OCR upload, show validation modal
    else if (extractedData.invoiceNumber && uploadedFile) {
      setShowEditorModal(true);
    }
  };

  const resetForms = () => {
    setShowEditorModal(false);
    setShowUploadModal(false);
    setShowManualEntryModal(false);
    setUploadedFile(null);
    setInvoiceItems([]);
    setExtractedData({
      invoiceNumber: '',
      supplier: '',
      date: new Date().toISOString().split('T')[0],
      amount: 0,
      items: [],
    });
    setNewItemName('');
    setNewItemQuantity(0);
    setNewItemPrice(0);
    setShowAddSupplier(false);
    setNewSupplier('');
    setSelectedInvoice(null);
  };

  const handleAddToInventory = (invoiceId: string) => {
    const invoice = invoices.find(inv => inv.id === invoiceId);
    if (invoice?.items && invoice.items.length > 0) {
      // Store invoice items in sessionStorage to pass to inventory page
      const itemsToAdd = invoice.items.map(item => ({
        item: item.name,
        quantity: item.quantity,
        price: item.price,
        supplier: invoice.supplier,
        category: '', // Will need to be selected or inferred
        reorderLevel: 10, // Default reorder level
      }));
      
      sessionStorage.setItem('itemsToAddToInventory', JSON.stringify(itemsToAdd));
      sessionStorage.setItem('invoiceSource', invoice.invoiceNumber);
      
      // Navigate to inventory page
      router.push('/supplymind/inventory?addItems=true');
    }
  };

  const handlePrint = () => {
    if (selectedInvoice) {
      const printWindow = window.open('', '_blank');
      if (printWindow) {
        printWindow.document.write(`
          <!DOCTYPE html>
          <html>
            <head>
              <title>Invoice ${selectedInvoice.invoiceNumber}</title>
              <style>
                body { font-family: Arial, sans-serif; padding: 40px; }
                .invoice-header { margin-bottom: 30px; }
                .invoice-title { font-size: 28px; font-weight: bold; margin-bottom: 10px; }
                .invoice-details { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 30px; }
                .invoice-items { margin-bottom: 30px; }
                table { width: 100%; border-collapse: collapse; }
                th, td { padding: 12px; text-align: left; border-bottom: 1px solid #ddd; }
                th { background-color: #f5f5f5; font-weight: bold; }
                .total { text-align: right; font-size: 18px; font-weight: bold; margin-top: 20px; }
              </style>
            </head>
            <body>
              <div class="invoice-header">
                <div class="invoice-title">Invoice ${selectedInvoice.invoiceNumber}</div>
                <div>Supply Mind - Invoice Document</div>
              </div>
              <div class="invoice-details">
                <div>
                  <strong>Supplier:</strong> ${selectedInvoice.supplier}<br>
                  <strong>Date:</strong> ${selectedInvoice.date}
                </div>
              </div>
              <div class="invoice-items">
                <table>
                  <thead>
                    <tr>
                      <th>Item</th>
                      <th>Quantity</th>
                      <th>Price</th>
                      <th>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${selectedInvoice.items?.map(item => `
                      <tr>
                        <td>${item.name}</td>
                        <td>${item.quantity}</td>
                        <td>$${item.price.toFixed(2)}</td>
                        <td>$${(item.quantity * item.price).toFixed(2)}</td>
                      </tr>
                    `).join('') || '<tr><td colspan="4">No items</td></tr>'}
                  </tbody>
                </table>
                <div class="total">
                  Total Amount: $${selectedInvoice.amount.toFixed(2)}
                </div>
              </div>
            </body>
          </html>
        `);
        printWindow.document.close();
        printWindow.print();
      }
    }
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      'pending': 'bg-yellow-100 text-yellow-700',
      'processed': 'bg-green-100 text-green-700',
      'error': 'bg-red-100 text-red-700',
    };
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-medium ${styles[status as keyof typeof styles]}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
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
                {direction === 'rtl' ? '← رجوع' : '← ' + t('common.back')}
              </button>
              <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                <div className="text-xl sm:text-2xl shrink-0">📥</div>
                <h1 className="font-heading text-base sm:text-lg md:text-2xl font-bold text-text-primary truncate">
                  {t('invoices.title')}
                </h1>
              </div>
            </div>
            <div className="flex gap-2 sm:gap-3 shrink-0">
              <LanguageSwitcher />
              <button
                onClick={() => setShowManualEntryModal(true)}
                className="px-2 sm:px-4 py-2 border border-primary text-primary rounded-lg hover:bg-primary/5 transition-colors text-xs sm:text-sm font-medium whitespace-nowrap"
              >
                + <span className="hidden sm:inline">{t('invoices.manualEntry')}</span>
              </button>
              <button
                onClick={() => setShowUploadModal(true)}
                className="px-2 sm:px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors text-xs sm:text-sm font-medium whitespace-nowrap"
              >
                + <span className="hidden sm:inline">{t('invoices.uploadInvoice')}</span>
                <span className="sm:hidden">📤</span>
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
                <p className="text-sm text-text-secondary mb-1">{t('invoices.totalInvoices')}</p>
                <p className="text-2xl font-bold text-text-primary">{invoices.length}</p>
              </div>
              <div className="text-3xl">📄</div>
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
                <p className="text-sm text-text-secondary mb-1">{t('invoices.pending')}</p>
                <p className="text-2xl font-bold text-yellow-600">
                  {invoices.filter(inv => inv.status === 'pending').length}
                </p>
              </div>
              <div className="text-3xl">⏳</div>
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
                <p className="text-sm text-text-secondary mb-1">{t('invoices.processed')}</p>
                <p className="text-2xl font-bold text-green-600">
                  {invoices.filter(inv => inv.status === 'processed').length}
                </p>
              </div>
              <div className="text-3xl">✅</div>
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
                <p className="text-sm text-text-secondary mb-1">{t('invoices.totalAmount')}</p>
                <p className="text-2xl font-bold text-text-primary">
                  ${invoices.reduce((sum, inv) => sum + inv.amount, 0).toLocaleString()}
                </p>
              </div>
              <div className="text-3xl">💰</div>
            </div>
          </motion.div>
        </div>

        {/* Invoices Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                    {t('invoices.invoiceNumber')}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                    {t('invoices.supplier')}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                    {t('invoices.date')}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                    {t('invoices.amount')}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                    {t('common.status')}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                    {t('common.actions')}
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {invoices.map((invoice, index) => (
                  <motion.tr
                    key={invoice.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="hover:bg-gray-50"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-text-primary">{invoice.invoiceNumber}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-text-secondary">{invoice.supplier}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-text-secondary">{invoice.date}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-text-primary">
                        ${invoice.amount.toFixed(2)}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getStatusBadge(invoice.status)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => {
                          setSelectedInvoice(invoice);
                          setShowEditorModal(true);
                        }}
                        className="text-primary hover:text-primary/80 mr-4"
                      >
                        {t('common.view')}
                      </button>
                      {invoice.status === 'processed' && invoice.items && (
                        <button
                          onClick={() => handleAddToInventory(invoice.id)}
                          className="text-green-600 hover:text-green-800"
                        >
                          {t('invoices.addToInventory')}
                        </button>
                      )}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          {invoices.length === 0 && (
            <div className="text-center py-12">
              <p className="text-text-secondary">{t('invoices.noInvoicesFound')}</p>
            </div>
          )}
        </div>
      </main>

      {/* Upload Modal */}
      <AnimatePresence>
        {showUploadModal && !showEditorModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-xl shadow-xl max-w-md w-full p-6"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="font-heading text-2xl font-bold text-text-primary">
                  {t('invoices.uploadInvoice')}
                </h2>
                <button
                  onClick={() => {
                    setShowUploadModal(false);
                    setUploadedFile(null);
                  }}
                  className="text-text-secondary hover:text-text-primary"
                >
                  ✕
                </button>
              </div>

              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center mb-4">
                <div className="text-4xl mb-4">📄</div>
                <p className="text-text-secondary mb-2">
                  {t('invoices.dragDrop')}
                </p>
                <p className="text-sm text-text-secondary mb-4">{t('invoices.or')}</p>
                <label className="inline-block px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 cursor-pointer transition-colors">
                  {t('invoices.chooseFile')}
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
                <p className="text-xs text-text-secondary mt-4">
                  {t('invoices.supports')}
                </p>
              </div>

              {uploadedFile && (
                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <p className="text-sm text-text-primary font-medium">{uploadedFile.name}</p>
                  <p className="text-xs text-text-secondary">{t('invoices.processing')}</p>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Manual Entry Modal */}
      <AnimatePresence>
        {showManualEntryModal && !showEditorModal && (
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
                    {t('invoices.manualEntry')}
                  </h2>
                  <button
                    onClick={() => {
                      setShowManualEntryModal(false);
                      resetForms();
                    }}
                    className="text-text-secondary hover:text-text-primary"
                  >
                    ✕
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      {t('invoices.invoiceNumber')} *
                    </label>
                    <input
                      type="text"
                      value={extractedData.invoiceNumber}
                      onChange={(e) => setExtractedData({ ...extractedData, invoiceNumber: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="INV-2024-001"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      {t('invoices.supplier')} *
                    </label>
                    <div className="flex gap-2">
                      <select
                        value={extractedData.supplier}
                        onChange={(e) => setExtractedData({ ...extractedData, supplier: e.target.value })}
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      >
                        <option value="">{t('common.select')} {t('invoices.supplier').toLowerCase()}</option>
                        {suppliers.map(supplier => (
                          <option key={supplier} value={supplier}>{supplier}</option>
                        ))}
                      </select>
                      <button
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
                          onClick={handleAddSupplier}
                          className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 text-sm"
                        >
                          Add
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      {t('invoices.date')} *
                    </label>
                    <input
                      type="date"
                      value={extractedData.date || new Date().toISOString().split('T')[0]}
                      onChange={(e) => setExtractedData({ ...extractedData, date: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      {t('invoices.totalAmount')}
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={extractedData.amount || invoiceItems.reduce((sum, item) => sum + (item.quantity * item.price), 0) || ''}
                      onChange={(e) => setExtractedData({ ...extractedData, amount: parseFloat(e.target.value) || 0 })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="Auto-calculated from items"
                      readOnly={invoiceItems.length > 0}
                    />
                  </div>
                </div>

                {/* Add Items Section */}
                <div className="border-t border-gray-200 pt-6">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-heading text-lg font-semibold text-text-primary">{t('invoices.invoiceItems')}</h3>
                    {invoiceItems.length > 0 && (
                      <div className="text-sm font-medium text-text-primary">
                        Total: ${invoiceItems.reduce((sum, item) => sum + (item.quantity * item.price), 0).toFixed(2)}
                      </div>
                    )}
                  </div>
                  
                  {invoiceItems.length > 0 && (
                    <div className="border border-gray-300 rounded-lg overflow-hidden mb-4 bg-gray-50">
                      <table className="w-full">
                        <thead className="bg-gray-100">
                          <tr>
                            <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary uppercase">{t('invoices.items')}</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary uppercase">{t('invoices.quantity')}</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary uppercase">{t('invoices.price')}</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary uppercase">{t('common.total')}</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary uppercase">{t('common.actions')}</th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {invoiceItems.map((item) => (
                            <tr key={item.id}>
                              <td className="px-4 py-3 text-sm font-medium text-text-primary">{item.name}</td>
                              <td className="px-4 py-3 text-sm text-text-secondary">{item.quantity}</td>
                              <td className="px-4 py-3 text-sm text-text-secondary">${item.price.toFixed(2)}</td>
                              <td className="px-4 py-3 text-sm font-medium text-text-primary">${(item.quantity * item.price).toFixed(2)}</td>
                              <td className="px-4 py-3">
                                <button
                                  onClick={() => handleRemoveItem(item.id)}
                                  className="text-red-600 hover:text-red-800 text-sm font-medium transition-colors"
                                >
                                  {t('common.remove')}
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* Add New Item Form */}
                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                    <h4 className="text-sm font-medium text-text-primary mb-3">{t('invoices.addItem')}</h4>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                      <input
                        type="text"
                        value={newItemName}
                        onChange={(e) => setNewItemName(e.target.value)}
                        placeholder={t('invoices.itemName') + ' *'}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white"
                        onKeyDown={(e) => e.key === 'Enter' && handleAddItem()}
                      />
                      <input
                        type="number"
                        value={newItemQuantity || ''}
                        onChange={(e) => setNewItemQuantity(parseInt(e.target.value) || 0)}
                        placeholder={t('invoices.quantity') + ' *'}
                        min="1"
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white"
                        onKeyDown={(e) => e.key === 'Enter' && handleAddItem()}
                      />
                      <input
                        type="number"
                        step="0.01"
                        value={newItemPrice || ''}
                        onChange={(e) => setNewItemPrice(parseFloat(e.target.value) || 0)}
                        placeholder={t('invoices.price') + ' *'}
                        min="0"
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white"
                        onKeyDown={(e) => e.key === 'Enter' && handleAddItem()}
                      />
                      <button
                        onClick={handleAddItem}
                        disabled={!newItemName || !newItemQuantity || !newItemPrice}
                        className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                      >
                        {t('invoices.addItemButton')}
                      </button>
                    </div>
                    {invoiceItems.length === 0 && (
                      <p className="text-xs text-text-secondary mt-3 text-center">
                        {t('invoices.addItem')} {t('common.total').toLowerCase()}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="p-6 border-t border-gray-200 flex justify-end gap-4">
                <button
                  onClick={() => {
                    setShowManualEntryModal(false);
                    resetForms();
                  }}
                  className="px-6 py-2 border border-gray-300 rounded-lg text-text-primary hover:bg-gray-50 transition-colors"
                >
                  {t('common.cancel')}
                </button>
                <button
                  onClick={handleConfirmInvoice}
                  disabled={!extractedData.invoiceNumber || !extractedData.supplier || invoiceItems.length === 0}
                  className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {t('invoices.createInvoice')}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Editor/Validation Modal */}
      <AnimatePresence>
        {showEditorModal && (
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
                    {selectedInvoice ? t('invoices.viewInvoice') : t('invoices.confirmInvoiceData')}
                  </h2>
                  <div className="flex gap-2">
                    {selectedInvoice && (
                      <button
                        onClick={handlePrint}
                        className="px-4 py-2 border border-gray-300 rounded-lg text-text-primary hover:bg-gray-50 transition-colors text-sm flex items-center gap-2"
                      >
                        <span>🖨️</span> {t('common.print')}
                      </button>
                    )}
                    <button
                      onClick={() => {
                        setShowEditorModal(false);
                        setSelectedInvoice(null);
                        if (!selectedInvoice) {
                          resetForms();
                        }
                      }}
                      className="text-text-secondary hover:text-text-primary"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      {t('invoices.invoiceNumber')}
                    </label>
                    <input
                      type="text"
                      value={selectedInvoice?.invoiceNumber || extractedData.invoiceNumber}
                      onChange={(e) => setExtractedData({ ...extractedData, invoiceNumber: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      disabled={!!selectedInvoice}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      {t('invoices.supplier')}
                    </label>
                    {selectedInvoice ? (
                      <input
                        type="text"
                        value={selectedInvoice.supplier}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
                        disabled
                      />
                    ) : (
                      <div className="flex gap-2">
                        <select
                          value={extractedData.supplier}
                          onChange={(e) => setExtractedData({ ...extractedData, supplier: e.target.value })}
                          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        >
                          <option value="">{t('common.select')} {t('invoices.supplier').toLowerCase()}</option>
                          {suppliers.map(supplier => (
                            <option key={supplier} value={supplier}>{supplier}</option>
                          ))}
                        </select>
                        <button
                          onClick={() => setShowAddSupplier(!showAddSupplier)}
                          className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-text-secondary"
                          title="Add new supplier"
                        >
                          +
                        </button>
                      </div>
                    )}
                    {!selectedInvoice && showAddSupplier && (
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
                          onClick={handleAddSupplier}
                          className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 text-sm"
                        >
                          Add
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      {t('invoices.date')}
                    </label>
                    <input
                      type="date"
                      value={selectedInvoice?.date || extractedData.date}
                      onChange={(e) => setExtractedData({ ...extractedData, date: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      disabled={!!selectedInvoice}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      Amount
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={selectedInvoice?.amount || extractedData.amount || invoiceItems.reduce((sum, item) => sum + (item.quantity * item.price), 0) || ''}
                      onChange={(e) => setExtractedData({ ...extractedData, amount: parseFloat(e.target.value) || 0 })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      disabled={!!selectedInvoice || invoiceItems.length > 0}
                    />
                  </div>
                </div>

                {((selectedInvoice?.items && selectedInvoice.items.length > 0) || invoiceItems.length > 0 || (extractedData.items && extractedData.items.length > 0)) && (
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      {t('invoices.items')}
                    </label>
                    <div className="border border-gray-300 rounded-lg overflow-hidden">
                      <table className="w-full">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-4 py-2 text-left text-xs font-medium text-text-secondary">{t('invoices.items')}</th>
                            <th className="px-4 py-2 text-left text-xs font-medium text-text-secondary">{t('invoices.quantity')}</th>
                            <th className="px-4 py-2 text-left text-xs font-medium text-text-secondary">{t('invoices.price')}</th>
                            <th className="px-4 py-2 text-left text-xs font-medium text-text-secondary">{t('common.total')}</th>
                          </tr>
                        </thead>
                        <tbody>
                          {(selectedInvoice?.items || invoiceItems.length > 0 ? invoiceItems : extractedData.items || []).map((item) => (
                            <tr key={item.id} className="border-t border-gray-200">
                              <td className="px-4 py-2 text-sm text-text-primary">{item.name}</td>
                              <td className="px-4 py-2 text-sm text-text-secondary">{item.quantity}</td>
                              <td className="px-4 py-2 text-sm text-text-secondary">${item.price.toFixed(2)}</td>
                              <td className="px-4 py-2 text-sm font-medium text-text-primary">${(item.quantity * item.price).toFixed(2)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>

              <div className="p-6 border-t border-gray-200 flex justify-end gap-4">
                <button
                  onClick={() => {
                    setShowEditorModal(false);
                    setSelectedInvoice(null);
                    if (!selectedInvoice) {
                      resetForms();
                    }
                  }}
                  className="px-6 py-2 border border-gray-300 rounded-lg text-text-primary hover:bg-gray-50 transition-colors"
                >
                  {selectedInvoice ? t('common.close') : t('common.cancel')}
                </button>
                {!selectedInvoice && (
                  <button
                    onClick={handleConfirmInvoice}
                    className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
                  >
                    {t('common.confirm')} & {t('common.add')}
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
