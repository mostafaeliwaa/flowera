'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useTranslation } from '@/hooks/useTranslation';
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher';
import { useLocale } from '@/contexts/LocaleContext';

type ModuleType = 'invoices' | 'inventory' | 'orders' | 'reorder' | 'reports' | 'chatbot' | 'admin' | 'settings';

interface Module {
  id: ModuleType;
  nameKey: string;
  descriptionKey: string;
  icon: string;
  color: string;
}

const MODULES: Module[] = [
  {
    id: 'invoices',
    nameKey: 'dashboard.moduleInvoices',
    descriptionKey: 'dashboard.moduleInvoicesDesc',
    icon: '📥',
    color: 'bg-blue-500',
  },
  {
    id: 'inventory',
    nameKey: 'dashboard.moduleInventory',
    descriptionKey: 'dashboard.moduleInventoryDesc',
    icon: '📦',
    color: 'bg-green-500',
  },
  {
    id: 'orders',
    nameKey: 'dashboard.moduleOrders',
    descriptionKey: 'dashboard.moduleOrdersDesc',
    icon: '📱',
    color: 'bg-purple-500',
  },
  {
    id: 'reorder',
    nameKey: 'dashboard.moduleReorder',
    descriptionKey: 'dashboard.moduleReorderDesc',
    icon: '🔄',
    color: 'bg-orange-500',
  },
  {
    id: 'reports',
    nameKey: 'dashboard.moduleReports',
    descriptionKey: 'dashboard.moduleReportsDesc',
    icon: '📊',
    color: 'bg-indigo-500',
  },
  {
    id: 'chatbot',
    nameKey: 'dashboard.moduleChatbot',
    descriptionKey: 'dashboard.moduleChatbotDesc',
    icon: '🤖',
    color: 'bg-pink-500',
  },
  {
    id: 'admin',
    nameKey: 'dashboard.moduleAdmin',
    descriptionKey: 'dashboard.moduleAdminDesc',
    icon: '🧑‍💼',
    color: 'bg-gray-600',
  },
  {
    id: 'settings',
    nameKey: 'dashboard.moduleSettings',
    descriptionKey: 'dashboard.moduleSettingsDesc',
    icon: '⚙️',
    color: 'bg-teal-500',
  },
];

interface PurchaseOrder {
  id: string;
  supplier: string;
  items: { name: string; quantity: number; price: number }[];
  total: number;
  status: 'draft' | 'sent' | 'confirmed' | 'delivered';
  sendDate?: string;
  deliveryDate?: string;
}

export default function DashboardPage() {
  const router = useRouter();
  const { t } = useTranslation();
  const { direction } = useLocale();
  const [selectedModule, setSelectedModule] = useState<ModuleType | null>(null);
  const [autoSendEnabled, setAutoSendEnabled] = useState(false);
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>([
    {
      id: '1',
      supplier: 'Furniture Co.',
      items: [
        { name: 'Office Chairs', quantity: 50, price: 299.99 },
        { name: 'Office Tables', quantity: 20, price: 499.99 },
      ],
      total: 24999.30,
      status: 'draft',
    },
    {
      id: '2',
      supplier: 'Tech Supplies',
      items: [
        { name: 'Laptops', quantity: 30, price: 1299.99 },
        { name: 'Monitors', quantity: 25, price: 399.99 },
      ],
      total: 47999.45,
      status: 'sent',
      sendDate: '2024-01-15',
    },
    {
      id: '3',
      supplier: 'Office Depot',
      items: [
        { name: 'Notebooks', quantity: 100, price: 15.99 },
        { name: 'Pens', quantity: 200, price: 2.99 },
      ],
      total: 2197.00,
      status: 'confirmed',
      sendDate: '2024-01-10',
    },
  ]);

  const handleGeneratePurchaseOrders = () => {
    alert('Purchase orders generated successfully!');
    // In real app, this would generate orders based on low stock items
  };

  const handleSendPurchaseOrder = (orderId: string) => {
    setPurchaseOrders(
      purchaseOrders.map(order =>
        order.id === orderId
          ? { ...order, status: 'sent' as const, sendDate: new Date().toISOString().split('T')[0] }
          : order
      )
    );
    alert('Purchase order sent to supplier!');
  };

  const handleModuleClick = (moduleId: ModuleType) => {
    // Navigate to dedicated pages for complex modules
    const dedicatedPages: Record<ModuleType, string> = {
      invoices: '/supplymind/invoices',
      inventory: '/supplymind/inventory',
      orders: '/supplymind/orders',
      reports: '/supplymind/reports',
      admin: '/supplymind/admin',
      settings: '/supplymind/settings',
      chatbot: '/supplymind/chatbot', // Now a dedicated page
      reorder: '', // Stay in dashboard (widget)
    };

    const route = dedicatedPages[moduleId];
    if (route) {
      router.push(route);
    } else {
      // For widgets, just show selection
      setSelectedModule(moduleId);
    }
  };

  const handleLogout = () => {
    router.push('/supplymind/login');
  };

  return (
    <div className="min-h-screen bg-gray-50" dir={direction}>
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="text-xl sm:text-2xl">📦</div>
              <h1 className="font-heading text-lg sm:text-xl md:text-2xl font-bold text-text-primary">
                {t('dashboard.title')}
              </h1>
            </div>
            <div className="flex items-center gap-2 sm:gap-4">
              <div className="hidden sm:block text-xs sm:text-sm text-text-secondary">
                {t('dashboard.welcome')}, <span className="font-medium text-text-primary">User</span>
              </div>
              <LanguageSwitcher />
              <button
                onClick={handleLogout}
                className="px-2 sm:px-4 py-2 text-xs sm:text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
              >
                {t('common.logout')}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Dashboard Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-lg shadow-sm p-6 border border-gray-200"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary mb-1">{t('dashboard.totalInventoryValue')}</p>
                <p className="text-2xl font-bold text-text-primary">$125,430</p>
              </div>
              <div className="text-3xl">📦</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="bg-white rounded-lg shadow-sm p-6 border border-gray-200"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary mb-1">{t('dashboard.lowStockItems')}</p>
                <p className="text-2xl font-bold text-red-600">12</p>
              </div>
              <div className="text-3xl">⚠️</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="bg-white rounded-lg shadow-sm p-6 border border-gray-200"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary mb-1">{t('dashboard.pendingOrders')}</p>
                <p className="text-2xl font-bold text-text-primary">8</p>
              </div>
              <div className="text-3xl">📱</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
            className="bg-white rounded-lg shadow-sm p-6 border border-gray-200"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary mb-1">{t('dashboard.monthlyProfit')}</p>
                <p className="text-2xl font-bold text-green-600">$45,230</p>
              </div>
              <div className="text-3xl">💰</div>
            </div>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <div className="mb-8 bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <h3 className="font-heading text-lg font-semibold text-text-primary mb-4">
            {t('dashboard.quickActions')}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button 
              onClick={() => router.push('/supplymind/invoices?action=upload')}
              className={`flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg hover:border-primary hover:bg-primary/5 transition-all ${direction === 'rtl' ? 'text-right' : 'text-left'}`}
            >
              <div className="text-2xl">📥</div>
              <div>
                <p className="font-medium text-text-primary">{t('dashboard.uploadInvoice')}</p>
                <p className="text-sm text-text-secondary">{t('dashboard.quickInvoiceUpload')}</p>
              </div>
            </button>
            <button 
              onClick={() => router.push('/supplymind/orders?action=connect')}
              className={`flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg hover:border-primary hover:bg-primary/5 transition-all ${direction === 'rtl' ? 'text-right' : 'text-left'}`}
            >
              <div className="text-2xl">📱</div>
              <div>
                <p className="font-medium text-text-primary">{t('dashboard.connectWhatsApp')}</p>
                <p className="text-sm text-text-secondary">{t('dashboard.scanQRCode')}</p>
              </div>
            </button>
            <button 
              onClick={() => handleModuleClick('reports')}
              className={`flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg hover:border-primary hover:bg-primary/5 transition-all ${direction === 'rtl' ? 'text-right' : 'text-left'}`}
            >
              <div className="text-2xl">📊</div>
              <div>
                <p className="font-medium text-text-primary">{t('dashboard.viewReports')}</p>
                <p className="text-sm text-text-secondary">{t('dashboard.generateAnalytics')}</p>
              </div>
            </button>
          </div>
        </div>

        {/* Modules Grid */}
        <div>
          <h2 className="font-heading text-2xl font-bold text-text-primary mb-6">
            {t('dashboard.modules')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {MODULES.map((module, index) => (
              <motion.button
                key={module.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                onClick={() => handleModuleClick(module.id)}
                className={`bg-white rounded-xl shadow-sm p-6 border-2 border-gray-200 hover:border-primary hover:shadow-md transition-all group ${direction === 'rtl' ? 'text-right' : 'text-left'} ${selectedModule === module.id ? 'border-primary shadow-md' : ''}`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-lg ${module.color} flex items-center justify-center text-2xl group-hover:scale-110 transition-transform`}>
                    {module.icon}
                  </div>
                  {selectedModule === module.id && (
                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                  )}
                </div>
                <h3 className="font-heading text-lg font-semibold text-text-primary mb-2">
                  {t(module.nameKey as any)}
                </h3>
                <p className="font-body text-sm text-text-secondary">
                  {t(module.descriptionKey as any)}
                </p>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Reorder Automation Widget */}
        {selectedModule === 'reorder' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 bg-white rounded-xl shadow-sm p-6 border border-gray-200"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-heading text-xl font-bold text-text-primary">
                  {t('dashboard.moduleReorder')}
                </h3>
                <p className="text-sm text-text-secondary mt-1">
                  {t('dashboard.moduleReorderDesc')}
                </p>
              </div>
              <button
                onClick={() => setSelectedModule(null)}
                className="text-text-secondary hover:text-text-primary"
              >
                ✕
              </button>
            </div>

            {/* Auto-send Toggle */}
            <div className="bg-gray-50 rounded-lg p-4 mb-6 flex items-center justify-between">
              <div>
                <p className="font-medium text-text-primary">{t('dashboard.autoSendPurchaseOrders')}</p>
                <p className="text-sm text-text-secondary">
                  {t('dashboard.autoSendPurchaseOrdersDesc')}
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoSendEnabled}
                  onChange={(e) => setAutoSendEnabled(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>

            {/* Generate Purchase Orders Button */}
            <div className="mb-6">
              <button
                onClick={handleGeneratePurchaseOrders}
                className="w-full px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-medium"
              >
                {t('dashboard.generateWeeklyPurchaseOrders')}
              </button>
            </div>

            {/* Purchase Orders List - Grouped by Supplier */}
            <div className="space-y-4">
              <h4 className="font-heading text-lg font-semibold text-text-primary mb-4">
                {t('dashboard.purchaseOrdersGroupedBySupplier')}
              </h4>
              {purchaseOrders.map((order) => (
                <div
                  key={order.id}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h5 className="font-medium text-text-primary">{order.supplier}</h5>
                      <p className="text-sm text-text-secondary">
                        {order.items.length} {t('orders.itemsCount')} • {t('common.total')}: ${order.total.toFixed(2)}
                      </p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        order.status === 'draft'
                          ? 'bg-gray-100 text-gray-700'
                          : order.status === 'sent'
                          ? 'bg-blue-100 text-blue-700'
                          : order.status === 'confirmed'
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-green-100 text-green-700'
                      }`}
                    >
                      {order.status === 'draft' 
                        ? t('dashboard.draft')
                        : order.status === 'sent'
                        ? t('dashboard.sentStatus')
                        : order.status === 'confirmed'
                        ? t('dashboard.confirmed')
                        : t('dashboard.delivered')}
                    </span>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-3 mb-3">
                    <div className="space-y-2">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex justify-between text-sm">
                          <span className="text-text-secondary">
                            {item.name} × {item.quantity}
                          </span>
                          <span className="font-medium text-text-primary">
                            ${(item.quantity * item.price).toFixed(2)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    {order.status === 'draft' && (
                      <button
                        onClick={() => handleSendPurchaseOrder(order.id)}
                        className="flex-1 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium"
                      >
                        {t('dashboard.sendOrder')}
                      </button>
                    )}
                    {order.sendDate && (
                      <span className="text-xs text-text-secondary flex items-center">
                        {t('dashboard.sent')} {order.sendDate}
                      </span>
                    )}
                    {order.deliveryDate && (
                      <span className="text-xs text-text-secondary flex items-center">
                        {t('dashboard.delivery')} {order.deliveryDate}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Placeholder for other modules */}
        {selectedModule && selectedModule !== 'reorder' && selectedModule !== 'chatbot' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 bg-white rounded-xl shadow-sm p-6 border border-gray-200"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-heading text-xl font-bold text-text-primary">
                {t(MODULES.find(m => m.id === selectedModule)?.nameKey as any)}
              </h3>
              <button
                onClick={() => setSelectedModule(null)}
                className="text-text-secondary hover:text-text-primary"
              >
                ✕
              </button>
            </div>
            <p className="text-text-secondary mb-4">
              {t(MODULES.find(m => m.id === selectedModule)?.descriptionKey as any)}
            </p>
            <div className="bg-gray-50 rounded-lg p-8 text-center">
              <p className="text-text-secondary">
                Module interface coming soon...
              </p>
              <p className="text-sm text-text-secondary mt-2">
                This module will be fully implemented based on your requirements
              </p>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
}

