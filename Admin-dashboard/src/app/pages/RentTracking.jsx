import React, { useState } from 'react';
import { AlertCircle, Filter } from 'lucide-react';
import { StatusBadge } from '../components/StatusBadge';

const mockRentSchedule = [
  { id: 1, tenant: 'John Smith', unit: 'A-101', property: 'Sunset Apartments', month: 'March 2026', amount: 1200, dueDate: '2026-03-01', status: 'paid', paidDate: '2026-03-01' },
  { id: 2, tenant: 'Sarah Johnson', unit: 'B-205', property: 'Green Valley', month: 'March 2026', amount: 1500, dueDate: '2026-03-01', status: 'paid', paidDate: '2026-03-03' },
  { id: 3, tenant: 'Mike Davis', unit: 'B-206', property: 'Green Valley', month: 'March 2026', amount: 1500, dueDate: '2026-03-01', status: 'unpaid', paidDate: null },
  { id: 4, tenant: 'Emily Brown', unit: 'C-310', property: 'Riverside Complex', month: 'March 2026', amount: 1100, dueDate: '2026-03-01', status: 'late', paidDate: null },
  { id: 5, tenant: 'David Wilson', unit: 'A-204', property: 'Park View', month: 'March 2026', amount: 1350, dueDate: '2026-03-01', status: 'paid', paidDate: '2026-03-02' },
  { id: 6, tenant: 'Lisa Martinez', unit: 'C-105', property: 'Cedar Hills', month: 'March 2026', amount: 950, dueDate: '2026-03-01', status: 'unpaid', paidDate: null },
  { id: 7, tenant: 'Robert Lee', unit: 'A-102', property: 'Sunset Apartments', month: 'March 2026', amount: 1200, dueDate: '2026-03-01', status: 'late', paidDate: null },
  { id: 8, tenant: 'Jennifer White', unit: 'B-301', property: 'Riverside Complex', month: 'March 2026', amount: 1250, dueDate: '2026-03-01', status: 'unpaid', paidDate: null },
];

export default function RentTracking() {
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterProperty, setFilterProperty] = useState('all');
  const [filterMonth, setFilterMonth] = useState('March 2026');

  const filteredRent = mockRentSchedule.filter(rent => {
    if (filterStatus !== 'all' && rent.status !== filterStatus) return false;
    if (filterProperty !== 'all' && rent.property !== filterProperty) return false;
    if (filterMonth !== 'all' && rent.month !== filterMonth) return false;
    return true;
  });

  const totalExpected = filteredRent.reduce((sum, r) => sum + r.amount, 0);
  const totalPaid = filteredRent.filter(r => r.status === 'paid').reduce((sum, r) => sum + r.amount, 0);
  const totalUnpaid = filteredRent.filter(r => r.status === 'unpaid').reduce((sum, r) => sum + r.amount, 0);
  const totalLate = filteredRent.filter(r => r.status === 'late').reduce((sum, r) => sum + r.amount, 0);
  const lateCount = filteredRent.filter(r => r.status === 'late').length;
  const unpaidCount = filteredRent.filter(r => r.status === 'unpaid').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-900 mb-1">Rent Tracking</h1>
        <p className="text-gray-600">Monitor monthly rent collection and outstanding payments</p>
      </div>

      {/* Alert for Late Payments */}
      {lateCount > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-medium text-red-900 mb-1">Late Payments Alert</h4>
            <p className="text-sm text-red-700">
              You have <span className="font-semibold">{lateCount} late payment(s)</span> totaling{' '}
              <span className="font-semibold">${totalLate.toLocaleString()}</span>. Please follow up with tenants.
            </p>
          </div>
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
          <div className="text-sm text-blue-700 mb-1">Total Expected</div>
          <div className="text-2xl font-semibold text-blue-900">${totalExpected.toLocaleString()}</div>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-xl p-6">
          <div className="text-sm text-green-700 mb-1">Total Collected</div>
          <div className="text-2xl font-semibold text-green-900">${totalPaid.toLocaleString()}</div>
        </div>
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
          <div className="text-sm text-yellow-700 mb-1">Unpaid ({unpaidCount})</div>
          <div className="text-2xl font-semibold text-yellow-900">${totalUnpaid.toLocaleString()}</div>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-xl p-6">
          <div className="text-sm text-red-700 mb-1">Late ({lateCount})</div>
          <div className="text-2xl font-semibold text-red-900">${totalLate.toLocaleString()}</div>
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
            value={filterMonth}
            onChange={(e) => setFilterMonth(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-0"
          >
            <option value="all">All Months</option>
            <option value="March 2026">March 2026</option>
            <option value="February 2026">February 2026</option>
            <option value="January 2026">January 2026</option>
          </select>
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
            value={filterProperty}
            onChange={(e) => setFilterProperty(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-0"
          >
            <option value="all">All Properties</option>
            <option value="Sunset Apartments">Sunset Apartments</option>
            <option value="Green Valley">Green Valley</option>
            <option value="Riverside Complex">Riverside Complex</option>
            <option value="Park View">Park View</option>
            <option value="Cedar Hills">Cedar Hills</option>
          </select>
        </div>
      </div>

      {/* Rent Schedule Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tenant</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Unit</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Property</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Month</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Due Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Paid Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredRent.map((rent) => (
                <tr 
                  key={rent.id} 
                  className={`hover:bg-gray-50 ${
                    rent.status === 'late' ? 'bg-red-50' : ''
                  }`}
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {rent.tenant}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{rent.unit}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{rent.property}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{rent.month}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    ${rent.amount.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{rent.dueDate}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {rent.paidDate || '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <StatusBadge status={rent.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
