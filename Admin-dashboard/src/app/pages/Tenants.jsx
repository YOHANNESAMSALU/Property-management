import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Plus, Phone, Mail, MapPin } from 'lucide-react';
import { Modal } from '../components/Modal';

const mockTenants = [
  { id: 1, name: 'John Smith', phone: '(555) 123-4567', email: 'john@email.com', unit: 'A-101', property: 'Sunset Apartments', moveIn: '2025-01-15' },
  { id: 2, name: 'Sarah Johnson', phone: '(555) 234-5678', email: 'sarah@email.com', unit: 'B-205', property: 'Green Valley Residences', moveIn: '2024-08-20' },
  { id: 3, name: 'Mike Davis', phone: '(555) 345-6789', email: 'mike@email.com', unit: 'B-206', property: 'Green Valley Residences', moveIn: '2025-03-10' },
  { id: 4, name: 'Emily Brown', phone: '(555) 456-7890', email: 'emily@email.com', unit: 'C-310', property: 'Riverside Complex', moveIn: '2024-11-05' },
  { id: 5, name: 'David Wilson', phone: '(555) 567-8901', email: 'david@email.com', unit: 'A-204', property: 'Park View Towers', moveIn: '2025-02-01' },
  { id: 6, name: 'Lisa Martinez', phone: '(555) 678-9012', email: 'lisa@email.com', unit: 'C-105', property: 'Cedar Hills Apartments', moveIn: '2024-09-15' },
];

export default function Tenants() {
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    unit: '',
  });
  const navigate = useNavigate();

  const filteredTenants = mockTenants.filter(tenant =>
    tenant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tenant.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tenant.unit.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Adding tenant:', formData);
    setShowAddModal(false);
    setFormData({ name: '', phone: '', email: '', unit: '' });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 mb-1">Tenants Management</h1>
          <p className="text-gray-600">View and manage all your tenants</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-white shadow-sm hover:opacity-90 transition-opacity"
          style={{ backgroundColor: 'var(--primary)' }}
        >
          <Plus className="w-5 h-5" />
          Add Tenant
        </button>
      </div>

      {/* Search */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search by name, email, or unit..."
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-0"
        />
      </div>

      {/* Tenants Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTenants.map((tenant) => (
          <div
            key={tenant.id}
            onClick={() => navigate(`/tenants/${tenant.id}`)}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all cursor-pointer"
          >
            <div className="flex items-start gap-4 mb-4">
              <div 
                className="w-14 h-14 rounded-full flex items-center justify-center text-white text-xl"
                style={{ backgroundColor: 'var(--primary)' }}
              >
                {tenant.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-900 mb-1">{tenant.name}</h3>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <MapPin className="w-3.5 h-3.5" />
                  <span className="truncate">{tenant.unit}</span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span>{tenant.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span className="truncate">{tenant.email}</span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="text-xs text-gray-500">Move-in Date</div>
              <div className="text-sm font-medium text-gray-900">{tenant.moveIn}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Tenant Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add New Tenant"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-0"
              placeholder="Enter full name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
            <input
              type="tel"
              required
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-0"
              placeholder="(555) 123-4567"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-0"
              placeholder="email@example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Assigned Unit</label>
            <input
              type="text"
              required
              value={formData.unit}
              onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-0"
              placeholder="Select unit"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={() => setShowAddModal(false)}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 rounded-lg text-white shadow-sm hover:opacity-90 transition-opacity"
              style={{ backgroundColor: 'var(--primary)' }}
            >
              Add Tenant
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
