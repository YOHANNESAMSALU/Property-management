import React from 'react';
import { useParams, useNavigate } from 'react-router';
import { ArrowLeft, Phone, Mail, MapPin, Calendar, DollarSign, FileText } from 'lucide-react';
import { StatusBadge } from '../components/StatusBadge';

const tenantData = {
  id: 1,
  name: 'John Smith',
  phone: '(555) 123-4567',
  email: 'john@email.com',
  unit: 'A-101',
  property: 'Sunset Apartments',
  moveIn: '2025-01-15',
  leaseStart: '2025-01-15',
  leaseEnd: '2026-01-14',
  monthlyRent: 1200,
};

const paymentHistory = [
  { id: 1, date: '2026-03-01', amount: 1200, status: 'paid', method: 'Bank Transfer' },
  { id: 2, date: '2026-02-01', amount: 1200, status: 'paid', method: 'Bank Transfer' },
  { id: 3, date: '2026-01-15', amount: 1200, status: 'paid', method: 'Cash' },
];

const maintenanceRequests = [
  { id: 1, date: '2026-03-25', issue: 'Leaking faucet', status: 'pending', priority: 'Medium' },
  { id: 2, date: '2026-02-10', issue: 'Broken door lock', status: 'completed', priority: 'High' },
];

export default function TenantDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <button
        onClick={() => navigate('/tenants')}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        Back to Tenants
      </button>

      {/* Tenant Info Card */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-start gap-6">
          <div 
            className="w-20 h-20 rounded-full flex items-center justify-center text-white text-2xl flex-shrink-0"
            style={{ backgroundColor: 'var(--primary)' }}
          >
            {tenantData.name.split(' ').map(n => n[0]).join('')}
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-semibold text-gray-900 mb-4">{tenantData.name}</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gray-400" />
                <div>
                  <div className="text-xs text-gray-500">Phone</div>
                  <div className="text-sm text-gray-900">{tenantData.phone}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gray-400" />
                <div>
                  <div className="text-xs text-gray-500">Email</div>
                  <div className="text-sm text-gray-900">{tenantData.email}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-gray-400" />
                <div>
                  <div className="text-xs text-gray-500">Unit</div>
                  <div className="text-sm text-gray-900">{tenantData.unit} - {tenantData.property}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lease Details */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Lease Details</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-center gap-3">
            <div 
              className="w-10 h-10 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: '#8B5A3C20' }}
            >
              <DollarSign className="w-5 h-5" style={{ color: 'var(--primary)' }} />
            </div>
            <div>
              <div className="text-xs text-gray-500">Monthly Rent</div>
              <div className="text-lg font-semibold text-gray-900">${tenantData.monthlyRent}</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div 
              className="w-10 h-10 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: '#10B98120' }}
            >
              <Calendar className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <div className="text-xs text-gray-500">Lease Start</div>
              <div className="text-sm font-medium text-gray-900">{tenantData.leaseStart}</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div 
              className="w-10 h-10 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: '#EF444420' }}
            >
              <Calendar className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <div className="text-xs text-gray-500">Lease End</div>
              <div className="text-sm font-medium text-gray-900">{tenantData.leaseEnd}</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div 
              className="w-10 h-10 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: '#F4A46020' }}
            >
              <FileText className="w-5 h-5" style={{ color: 'var(--secondary)' }} />
            </div>
            <div>
              <div className="text-xs text-gray-500">Move-in Date</div>
              <div className="text-sm font-medium text-gray-900">{tenantData.moveIn}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Payment History */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Payment History</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Method</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {paymentHistory.map((payment) => (
                <tr key={payment.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{payment.date}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    ${payment.amount}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{payment.method}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <StatusBadge status={payment.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Maintenance Requests */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Maintenance Requests</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Issue</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Priority</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {maintenanceRequests.map((request) => (
                <tr key={request.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{request.date}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{request.issue}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{request.priority}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <StatusBadge status={request.status} />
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
