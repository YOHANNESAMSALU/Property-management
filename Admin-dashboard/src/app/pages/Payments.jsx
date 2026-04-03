import React, { useState } from 'react';
import { Plus, Filter } from 'lucide-react';
import { StatusBadge } from '../components/StatusBadge';
import { Modal } from '../components/Modal';

const mockPayments = [
  { id: 1, tenant: 'John Smith', unit: 'A-101', property: 'Sunset Apartments', amount: 1200, date: '2026-03-01', dueDate: '2026-03-01', status: 'paid', method: 'Bank Transfer' },
  { id: 2, tenant: 'Sarah Johnson', unit: 'B-205', property: 'Green Valley', amount: 1500, date: '2026-03-03', dueDate: '2026-03-01', status: 'paid', method: 'Check' },
  { id: 3, tenant: 'Mike Davis', unit: 'B-206', property: 'Green Valley', amount: 1500, date: null, dueDate: '2026-03-01', status: 'unpaid', method: null },
  { id: 4, tenant: 'Emily Brown', unit: 'C-310', property: 'Riverside Complex', amount: 1100, date: null, dueDate: '2026-02-25', status: 'late', method: null },
  { id: 5, tenant: 'David Wilson', unit: 'A-204', property: 'Park View', amount: 1350, date: '2026-03-02', dueDate: '2026-03-01', status: 'paid', method: 'Cash' },
  { id: 6, tenant: 'Lisa Martinez', unit: 'C-105', property: 'Cedar Hills', amount: 950, date: null, dueDate: '2026-03-01', status: 'unpaid', method: null },
];

export default function Payments() {
  const [showRecordModal, setShowRecordModal] = useState(false);
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterMonth, setFilterMonth] = useState('all');
  const [formData, setFormData] = useState({
    tenant: '',
    amount: '',
    date: '',
    method: '',
  });

  const filteredPayments = mockPayments.filter(payment => {
    if (filterStatus !== 'all' && payment.status !== filterStatus) return false;
    // Add month filtering logic here
    return true;
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Recording payment:', formData);
    setShowRecordModal(false);
    setFormData({ tenant: '', amount: '', date: '', method: '' });
  };

  const totalPaid = mockPayments.filter(p => p.status === 'paid').reduce((sum, p) => sum + p.amount, 0);
  const totalUnpaid = mockPayments.filter(p => p.status === 'unpaid' || p.status === 'late').reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 mb-1">Payments Management</h1>
          <p className="text-gray-600">Track and manage all rent payments</p>
        </div>
        <button
          onClick={() => setShowRecordModal(true)}
          className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-white shadow-sm hover:opacity-90 transition-opacity"
          style={{ backgroundColor: 'var(--primary)' }}
        >
          <Plus className="w-5 h-5" />
          Record Payment
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-green-50 border border-green-200 rounded-xl p-6">
          <div className="text-sm text-green-700 mb-1">Total Paid (This Month)</div>
          <div className="text-2xl font-semibold text-green-900">${totalPaid.toLocaleString()}</div>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-xl p-6">
          <div className="text-sm text-red-700 mb-1">Total Unpaid</div>
          <div className="text-2xl font-semibold text-red-900">${totalUnpaid.toLocaleString()}</div>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
          <div className="text-sm text-blue-700 mb-1">Collection Rate</div>
          <div className="text-2xl font-semibold text-blue-900">
            {Math.round((totalPaid / (totalPaid + totalUnpaid)) * 100)}%
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-gray-400" />
            <span className="text-sm font-medium text-gray-700">Filters:</span>
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-0"
          >
            <option value="all">All Status</option>
            <option value="paid">Paid</option>
            <option value="unpaid">Unpaid</option>
            <option value="late">Late</option>
          </select>
          <select
            value={filterMonth}
            onChange={(e) => setFilterMonth(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-0"
          >
            <option value="all">All Months</option>
            <option value="2026-03">March 2026</option>
            <option value="2026-02">February 2026</option>
            <option value="2026-01">January 2026</option>
          </select>
        </div>
      </div>

      {/* Payments Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tenant</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Unit</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Property</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Due Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Paid Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Method</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredPayments.map((payment) => (
                <tr key={payment.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{payment.tenant}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{payment.unit}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{payment.property}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    ${payment.amount.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{payment.dueDate}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {payment.date || '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {payment.method || '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <StatusBadge status={payment.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Record Payment Modal */}
      <Modal
        isOpen={showRecordModal}
        onClose={() => setShowRecordModal(false)}
        title="Record Payment"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Tenant</label>
            <select
              required
              value={formData.tenant}
              onChange={(e) => setFormData({ ...formData, tenant: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-0"
            >
              <option value="">Select tenant</option>
              <option value="John Smith">John Smith - A-101</option>
              <option value="Sarah Johnson">Sarah Johnson - B-205</option>
              <option value="Mike Davis">Mike Davis - B-206</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Amount</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">$</span>
              <input
                type="number"
                required
                min="0"
                step="0.01"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                className="w-full pl-8 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-0"
                placeholder="0.00"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Payment Date</label>
            <input
              type="date"
              required
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-0"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Payment Method</label>
            <select
              required
              value={formData.method}
              onChange={(e) => setFormData({ ...formData, method: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-0"
            >
              <option value="">Select method</option>
              <option value="Cash">Cash</option>
              <option value="Check">Check</option>
              <option value="Bank Transfer">Bank Transfer</option>
              <option value="Credit Card">Credit Card</option>
            </select>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={() => setShowRecordModal(false)}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 rounded-lg text-white shadow-sm hover:opacity-90 transition-opacity"
              style={{ backgroundColor: 'var(--primary)' }}
            >
              Record Payment
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
