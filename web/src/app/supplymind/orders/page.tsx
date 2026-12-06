'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from '@/hooks/useTranslation';
import { useLocale } from '@/contexts/LocaleContext';
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher';

interface OrderItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
}

interface Order {
  id: string;
  customerName: string;
  customerPhone: string;
  source: 'whatsapp' | 'email' | 'phone' | 'manual';
  rawMessage: string;
  parsedItems: OrderItem[];
  total: number;
  status: 'pending' | 'processing' | 'completed' | 'cancelled';
  branch?: string;
  assignedAt?: string;
  confirmedAt?: string;
  createdAt: string;
  aiParsingConfidence?: number;
}

const MOCK_ORDERS: Order[] = [
  {
    id: '1',
    customerName: 'Ahmed Ali',
    customerPhone: '+201234567890',
    source: 'whatsapp',
    rawMessage: 'مرحبا، أريد 10 كراسي مكتبية و 5 طاولات',
    parsedItems: [
      { id: '1', name: 'Office Chairs', quantity: 10, price: 299.99 },
      { id: '2', name: 'Office Tables', quantity: 5, price: 499.99 },
    ],
    total: 5499.85,
    status: 'pending',
    createdAt: '2024-01-15T10:30:00',
    aiParsingConfidence: 0.95,
  },
  {
    id: '2',
    customerName: 'Sara Mohamed',
    customerPhone: '+201987654321',
    source: 'whatsapp',
    rawMessage: 'Hello, I need 20 laptops and 10 monitors please',
    parsedItems: [
      { id: '1', name: 'Laptops', quantity: 20, price: 1299.99 },
      { id: '2', name: 'Monitors', quantity: 10, price: 399.99 },
    ],
    total: 29999.70,
    status: 'processing',
    branch: 'Main Branch',
    assignedAt: '2024-01-15T11:00:00',
    createdAt: '2024-01-15T10:45:00',
    aiParsingConfidence: 0.98,
  },
  {
    id: '3',
    customerName: 'Mohamed Hassan',
    customerPhone: '+201555123456',
    source: 'whatsapp',
    rawMessage: 'أحتاج 50 دفتر و 30 قلم',
    parsedItems: [
      { id: '1', name: 'Notebooks', quantity: 50, price: 15.99 },
      { id: '2', name: 'Pens', quantity: 30, price: 2.99 },
    ],
    total: 899.70,
    status: 'completed',
    branch: 'Downtown Branch',
    assignedAt: '2024-01-15T09:00:00',
    confirmedAt: '2024-01-15T09:15:00',
    createdAt: '2024-01-15T08:50:00',
    aiParsingConfidence: 0.92,
  },
];

const BRANCHES = [
  'Main Branch',
  'Downtown Branch',
  'North Branch',
  'South Branch',
  'West Branch',
];

export default function OrdersPage() {
  const router = useRouter();
  const { t } = useTranslation();
  const { direction } = useLocale();
  const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS);
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'processing' | 'completed' | 'cancelled'>('all');
  const [sourceFilter, setSourceFilter] = useState<'all' | 'whatsapp' | 'email' | 'phone' | 'manual'>('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showQRModal, setShowQRModal] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // Check for action query parameter from dashboard quick action
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      const action = urlParams.get('action');
      if (action === 'connect') {
        setShowQRModal(true);
        // Clean up the URL by removing the query parameter
        router.replace('/supplymind/orders', { scroll: false });
      }
    }
  }, [router]);

  const filteredOrders = orders.filter(order => {
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    const matchesSource = sourceFilter === 'all' || order.source === sourceFilter;
    const matchesSearch = 
      order.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customerPhone.includes(searchQuery) ||
      order.rawMessage.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesStatus && matchesSource && matchesSearch;
  });

  const handleAssignBranch = (orderId: string, branch: string) => {
    setOrders(orders.map(order => 
      order.id === orderId
        ? { ...order, branch, status: 'processing' as const, assignedAt: new Date().toISOString() }
        : order
    ));
    setShowAssignModal(false);
    setSelectedOrder(null);
  };

  const handleConfirmOrder = (orderId: string) => {
    // Simulate sending WhatsApp confirmation
    setOrders(orders.map(order => 
      order.id === orderId
        ? { ...order, status: 'completed' as const, confirmedAt: new Date().toISOString() }
        : order
    ));
    alert('Confirmation message sent via WhatsApp!');
  };

  const handleConnectWhatsApp = () => {
    // Simulate connection
    setTimeout(() => {
      setIsConnected(true);
      setShowQRModal(false);
      alert('WhatsApp connected successfully!');
    }, 2000);
  };

  const getStatusBadge = (status: Order['status']) => {
    const styles = {
      'pending': 'bg-yellow-100 text-yellow-700',
      'processing': 'bg-blue-100 text-blue-700',
      'completed': 'bg-green-100 text-green-700',
      'cancelled': 'bg-red-100 text-red-700',
    };
    const labels: Record<Order['status'], string> = {
      'pending': t('orders.pending'),
      'processing': t('orders.processing'),
      'completed': t('orders.completed'),
      'cancelled': t('orders.cancelled'),
    };
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-medium ${styles[status]}`}>
        {labels[status]}
      </span>
    );
  };

  const getSourceBadge = (source: Order['source']) => {
    const styles = {
      'whatsapp': 'bg-green-100 text-green-700',
      'email': 'bg-blue-100 text-blue-700',
      'phone': 'bg-purple-100 text-purple-700',
      'manual': 'bg-gray-100 text-gray-700',
    };
    const labels = {
      'whatsapp': 'WhatsApp',
      'email': 'Email',
      'phone': 'Phone',
      'manual': 'Manual',
    };
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-medium ${styles[source]}`}>
        {labels[source]}
      </span>
    );
  };

  const stats = {
    total: orders.length,
    pending: orders.filter(o => o.status === 'pending').length,
    processing: orders.filter(o => o.status === 'processing').length,
    completed: orders.filter(o => o.status === 'completed').length,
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
                <div className="text-xl sm:text-2xl shrink-0">📱</div>
                <h1 className="font-heading text-base sm:text-lg md:text-2xl font-bold text-text-primary truncate">
                  {t('orders.title')}
                </h1>
              </div>
            </div>
            <div className="flex gap-2 sm:gap-3 shrink-0">
              <LanguageSwitcher />
              <button
                onClick={() => setShowQRModal(true)}
                className={`px-2 sm:px-4 py-2 border rounded-lg transition-colors text-xs sm:text-sm font-medium whitespace-nowrap ${
                  isConnected
                    ? 'border-green-500 text-green-700 bg-green-50'
                    : 'border-primary text-primary hover:bg-primary/5'
                }`}
              >
                <span className="hidden sm:inline">{isConnected ? t('orders.connectedButton') : t('orders.connectWhatsAppButton')}</span>
                <span className="sm:hidden">{isConnected ? '✅' : '🔗'}</span>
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
                <p className="text-sm text-text-secondary mb-1">{t('orders.totalOrders')}</p>
                <p className="text-2xl font-bold text-text-primary">{stats.total}</p>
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
                <p className="text-sm text-text-secondary mb-1">{t('orders.pending')}</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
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
                <p className="text-sm text-text-secondary mb-1">{t('orders.processing')}</p>
                <p className="text-2xl font-bold text-blue-600">{stats.processing}</p>
              </div>
              <div className="text-3xl">🔄</div>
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
                <p className="text-sm text-text-secondary mb-1">{t('orders.completed')}</p>
                <p className="text-2xl font-bold text-green-600">{stats.completed}</p>
              </div>
              <div className="text-3xl">✅</div>
            </div>
          </motion.div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                {t('orders.search')}
              </label>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('orders.searchPlaceholder')}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                {t('common.status')}
              </label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as any)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="all">{t('orders.allStatus')}</option>
                <option value="pending">{t('orders.pending')}</option>
                <option value="processing">{t('orders.processing')}</option>
                <option value="completed">{t('orders.completed')}</option>
                <option value="cancelled">{t('orders.cancelled')}</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                {t('orders.source')}
              </label>
              <select
                value={sourceFilter}
                onChange={(e) => setSourceFilter(e.target.value as any)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="all">{t('orders.allSources')}</option>
                <option value="whatsapp">WhatsApp</option>
                <option value="email">Email</option>
                <option value="phone">Phone</option>
                <option value="manual">{t('common.all')}</option>
              </select>
            </div>
            <div className="flex items-end">
              <button
                onClick={() => {
                  setStatusFilter('all');
                  setSourceFilter('all');
                  setSearchQuery('');
                }}
                className="w-full px-4 py-2 border border-gray-300 text-text-secondary rounded-lg hover:bg-gray-50 transition-colors"
              >
                {t('orders.clearFilters')}
              </button>
            </div>
          </div>
        </div>

        {/* Orders Feed */}
        <div className="space-y-4">
          {filteredOrders.length === 0 ? (
            <div className="bg-white rounded-xl shadow-sm p-12 border border-gray-200 text-center">
              <div className="text-6xl mb-4">📭</div>
              <p className="text-text-secondary text-lg">{t('orders.noOrdersFound')}</p>
              <p className="text-text-secondary text-sm mt-2">
                {!isConnected && t('orders.connectWhatsAppToReceive')}
              </p>
            </div>
          ) : (
            filteredOrders.map((order, index) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  {/* Order Info */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-heading text-lg font-semibold text-text-primary mb-1">
                          {order.customerName}
                        </h3>
                        <p className="text-sm text-text-secondary">{order.customerPhone}</p>
                      </div>
                      <div className="flex gap-2">
                        {getStatusBadge(order.status)}
                        {getSourceBadge(order.source)}
                      </div>
                    </div>

                    {/* Raw Message */}
                    <div className="bg-gray-50 rounded-lg p-3 mb-4">
                      <p className="text-xs font-medium text-text-secondary mb-1">{t('orders.originalMessageLabel')}</p>
                      <p className="text-sm text-text-primary">{order.rawMessage}</p>
                      {order.aiParsingConfidence && (
                        <p className="text-xs text-text-secondary mt-1">
                          {t('orders.aiConfidenceLabel')} {(order.aiParsingConfidence * 100).toFixed(0)}%
                        </p>
                      )}
                    </div>

                    {/* Parsed Items */}
                    <div className="border border-gray-200 rounded-lg overflow-hidden mb-4">
                      <table className="w-full">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className={`px-4 py-2 ${direction === 'rtl' ? 'text-right' : 'text-left'} text-xs font-medium text-text-secondary`}>{t('orders.itemLabel')}</th>
                            <th className={`px-4 py-2 ${direction === 'rtl' ? 'text-right' : 'text-left'} text-xs font-medium text-text-secondary`}>{t('inventory.quantity')}</th>
                            <th className={`px-4 py-2 ${direction === 'rtl' ? 'text-right' : 'text-left'} text-xs font-medium text-text-secondary`}>{t('inventory.price')}</th>
                            <th className={`px-4 py-2 ${direction === 'rtl' ? 'text-right' : 'text-left'} text-xs font-medium text-text-secondary`}>{t('common.total')}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                          {order.parsedItems.map((item) => (
                            <tr key={item.id}>
                              <td className="px-4 py-2 text-sm text-text-primary">{item.name}</td>
                              <td className="px-4 py-2 text-sm text-text-secondary">{item.quantity}</td>
                              <td className="px-4 py-2 text-sm text-text-secondary">${item.price.toFixed(2)}</td>
                              <td className="px-4 py-2 text-sm font-medium text-text-primary">
                                ${(item.quantity * item.price).toFixed(2)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                        <tfoot className="bg-gray-50">
                          <tr>
                            <td colSpan={3} className={`px-4 py-2 text-sm font-medium text-text-primary ${direction === 'rtl' ? 'text-left' : 'text-right'}`}>
                              {t('orders.totalLabel')}
                            </td>
                            <td className="px-4 py-2 text-sm font-bold text-text-primary">
                              ${order.total.toFixed(2)}
                            </td>
                          </tr>
                        </tfoot>
                      </table>
                    </div>

                    {/* Order Metadata */}
                    <div className="flex flex-wrap gap-4 text-xs text-text-secondary">
                      <span>{t('orders.created')} {new Date(order.createdAt).toLocaleString()}</span>
                      {order.branch && <span>{t('orders.assignBranch')}: <strong>{order.branch}</strong></span>}
                      {order.assignedAt && <span>{t('orders.assigned')} {new Date(order.assignedAt).toLocaleString()}</span>}
                      {order.confirmedAt && <span>{t('orders.confirmedLabel')} {new Date(order.confirmedAt).toLocaleString()}</span>}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col gap-2 md:w-48">
                    {order.status === 'pending' && (
                      <button
                        onClick={() => {
                          setSelectedOrder(order);
                          setShowAssignModal(true);
                        }}
                        className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-medium"
                      >
                        {t('orders.assignBranch')}
                      </button>
                    )}
                    {order.status === 'processing' && (
                      <button
                        onClick={() => handleConfirmOrder(order.id)}
                        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
                      >
                        {t('orders.sendConfirmation')}
                      </button>
                    )}
                    <button
                      onClick={() => {
                        setSelectedOrder(order);
                        setShowDetailsModal(true);
                      }}
                      className="px-4 py-2 border border-gray-300 text-text-primary rounded-lg hover:bg-gray-50 transition-colors font-medium"
                    >
                      {t('orders.viewDetails')}
                    </button>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </main>

      {/* WhatsApp QR Modal */}
      <AnimatePresence>
        {showQRModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-xl shadow-xl max-w-md w-full p-6"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="font-heading text-2xl font-bold text-text-primary">
                  {t('orders.connectWhatsApp')}
                </h2>
                <button
                  onClick={() => setShowQRModal(false)}
                  className="text-text-secondary hover:text-text-primary"
                >
                  ✕
                </button>
              </div>

              <div className="text-center">
                <div className="bg-white rounded-lg p-8 mb-6 flex items-center justify-center border-2 border-dashed border-gray-300">
                  {/* QR Code Visual Representation */}
                  <div className="grid grid-cols-11 gap-1 p-4 bg-white">
                    {Array.from({ length: 121 }).map((_, i) => {
                      // Create a deterministic pattern that looks like a QR code
                      const row = Math.floor(i / 11);
                      const col = i % 11;
                      // Corner squares (QR code positioning patterns)
                      const isCorner = (row < 3 && col < 3) || (row < 3 && col > 7) || (row > 7 && col < 3);
                      // Deterministic pattern based on position
                      const pattern = (row * 11 + col) % 7 < 3;
                      const isSquare = isCorner || pattern;
                      
                      return (
                        <div
                          key={i}
                          className={`w-3 h-3 ${isSquare ? 'bg-gray-900' : 'bg-gray-100'} rounded-sm`}
                        />
                      );
                    })}
                  </div>
                </div>
                <p className="text-text-secondary mb-6">
                  {t('orders.scanQRCode')}
                </p>
                <button
                  onClick={handleConnectWhatsApp}
                  className="w-full px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
                >
                  {t('orders.scanned')}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Assign Branch Modal */}
      <AnimatePresence>
        {showAssignModal && selectedOrder && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-xl shadow-xl max-w-md w-full p-6"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="font-heading text-2xl font-bold text-text-primary">
                  {t('orders.assignBranch')}
                </h2>
                <button
                  onClick={() => {
                    setShowAssignModal(false);
                    setSelectedOrder(null);
                    setSelectedBranch('');
                  }}
                  className="text-text-secondary hover:text-text-primary"
                >
                  ✕
                </button>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  {t('orders.selectBranch')}
                </label>
                <select
                  value={selectedBranch}
                  onChange={(e) => setSelectedBranch(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  <option value="">{t('orders.chooseBranch')}</option>
                  {BRANCHES.map(branch => (
                    <option key={branch} value={branch}>{branch}</option>
                  ))}
                </select>
              </div>

              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <p className="text-sm text-text-secondary mb-1">{t('orders.orderSummary')}:</p>
                <p className="text-sm font-medium text-text-primary">{selectedOrder.customerName}</p>
                <p className="text-sm text-text-secondary">{selectedOrder.parsedItems.length} {t('orders.itemsCount')}</p>
                <p className="text-sm font-bold text-text-primary mt-1">{t('orders.totalLabel')} ${selectedOrder.total.toFixed(2)}</p>
              </div>

              <div className="flex justify-end gap-4">
                <button
                  onClick={() => {
                    setShowAssignModal(false);
                    setSelectedOrder(null);
                    setSelectedBranch('');
                  }}
                  className="px-6 py-2 border border-gray-300 rounded-lg text-text-primary hover:bg-gray-50 transition-colors"
                >
                  {t('common.cancel')}
                </button>
                <button
                  onClick={() => {
                    if (selectedBranch) {
                      handleAssignBranch(selectedOrder.id, selectedBranch);
                    }
                  }}
                  disabled={!selectedBranch}
                  className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {t('orders.assign')}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Order Details Modal */}
      <AnimatePresence>
        {showDetailsModal && selectedOrder && (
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
                    {t('orders.orderDetailsTitle')}
                  </h2>
                  <button
                    onClick={() => {
                      setShowDetailsModal(false);
                      setSelectedOrder(null);
                    }}
                    className="text-text-secondary hover:text-text-primary"
                  >
                    ✕
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-6">
                <div>
                  <h3 className="font-heading text-lg font-semibold text-text-primary mb-4">
                    {t('orders.customerInformation')}
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-text-secondary">{t('orders.nameLabel')}</p>
                      <p className="text-sm font-medium text-text-primary">{selectedOrder.customerName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-text-secondary">{t('orders.phoneLabel')}</p>
                      <p className="text-sm font-medium text-text-primary">{selectedOrder.customerPhone}</p>
                    </div>
                    <div>
                      <p className="text-sm text-text-secondary">{t('orders.sourceLabel')}</p>
                      <div className="mt-1">{getSourceBadge(selectedOrder.source)}</div>
                    </div>
                    <div>
                      <p className="text-sm text-text-secondary">{t('orders.statusLabel')}</p>
                      <div className="mt-1">{getStatusBadge(selectedOrder.status)}</div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-heading text-lg font-semibold text-text-primary mb-4">
                    {t('orders.originalMessage')}
                  </h3>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-text-primary">{selectedOrder.rawMessage}</p>
                    {selectedOrder.aiParsingConfidence && (
                      <p className="text-xs text-text-secondary mt-2">
                        {t('orders.aiConfidence')}: {(selectedOrder.aiParsingConfidence * 100).toFixed(0)}%
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <h3 className="font-heading text-lg font-semibold text-text-primary mb-4">
                    {t('orders.orderItems')}
                  </h3>
                  <div className="border border-gray-200 rounded-lg overflow-hidden">
                    <table className="w-full">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className={`px-4 py-3 ${direction === 'rtl' ? 'text-right' : 'text-left'} text-xs font-medium text-text-secondary uppercase`}>{t('orders.itemLabel')}</th>
                          <th className={`px-4 py-3 ${direction === 'rtl' ? 'text-right' : 'text-left'} text-xs font-medium text-text-secondary uppercase`}>{t('inventory.quantity')}</th>
                          <th className={`px-4 py-3 ${direction === 'rtl' ? 'text-right' : 'text-left'} text-xs font-medium text-text-secondary uppercase`}>{t('inventory.price')}</th>
                          <th className={`px-4 py-3 ${direction === 'rtl' ? 'text-right' : 'text-left'} text-xs font-medium text-text-secondary uppercase`}>{t('common.total')}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {selectedOrder.parsedItems.map((item) => (
                          <tr key={item.id}>
                            <td className="px-4 py-3 text-sm font-medium text-text-primary">{item.name}</td>
                            <td className="px-4 py-3 text-sm text-text-secondary">{item.quantity}</td>
                            <td className="px-4 py-3 text-sm text-text-secondary">${item.price.toFixed(2)}</td>
                            <td className="px-4 py-3 text-sm font-medium text-text-primary">
                              ${(item.quantity * item.price).toFixed(2)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                      <tfoot className="bg-gray-50">
                        <tr>
                          <td colSpan={3} className={`px-4 py-3 text-sm font-bold text-text-primary ${direction === 'rtl' ? 'text-left' : 'text-right'}`}>
                            {t('orders.totalAmount')}
                          </td>
                          <td className="px-4 py-3 text-sm font-bold text-text-primary">
                            ${selectedOrder.total.toFixed(2)}
                          </td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                </div>

                <div>
                  <h3 className="font-heading text-lg font-semibold text-text-primary mb-4">
                    {t('orders.timelineTitle')}
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-blue-500 mt-2"></div>
                      <div>
                        <p className="text-sm font-medium text-text-primary">{t('orders.orderCreatedAt')}</p>
                        <p className="text-xs text-text-secondary">
                          {new Date(selectedOrder.createdAt).toLocaleString()}
                        </p>
                      </div>
                    </div>
                    {selectedOrder.assignedAt && (
                      <div className="flex items-start gap-3">
                        <div className="w-2 h-2 rounded-full bg-yellow-500 mt-2"></div>
                        <div>
                          <p className="text-sm font-medium text-text-primary">{t('orders.assignedToBranch')} {selectedOrder.branch}</p>
                          <p className="text-xs text-text-secondary">
                            {new Date(selectedOrder.assignedAt).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    )}
                    {selectedOrder.confirmedAt && (
                      <div className="flex items-start gap-3">
                        <div className="w-2 h-2 rounded-full bg-green-500 mt-2"></div>
                        <div>
                          <p className="text-sm font-medium text-text-primary">{t('orders.confirmedAt')}</p>
                          <p className="text-xs text-text-secondary">
                            {new Date(selectedOrder.confirmedAt).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="p-6 border-t border-gray-200 flex justify-end">
                <button
                  onClick={() => {
                    setShowDetailsModal(false);
                    setSelectedOrder(null);
                  }}
                  className="px-6 py-2 border border-gray-300 rounded-lg text-text-primary hover:bg-gray-50 transition-colors"
                >
                  {t('orders.close')}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

