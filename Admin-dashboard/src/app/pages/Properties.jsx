import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Plus, MapPin, Home, TrendingUp } from 'lucide-react';
import { Modal } from '../components/Modal';

const mockProperties = [
  { id: 1, name: 'Sunset Apartments', location: '123 Main St, Downtown', units: 24, occupancy: 92 },
  { id: 2, name: 'Green Valley Residences', location: '456 Oak Ave, Westside', units: 18, occupancy: 83 },
  { id: 3, name: 'Riverside Complex', location: '789 River Rd, Eastside', units: 32, occupancy: 88 },
  { id: 4, name: 'Park View Towers', location: '321 Park Blvd, Uptown', units: 45, occupancy: 95 },
  { id: 5, name: 'Cedar Hills Apartments', location: '654 Cedar Ln, Suburbs', units: 16, occupancy: 75 },
  { id: 6, name: 'Metro Heights', location: '987 Metro St, Downtown', units: 21, occupancy: 90 },
];

export default function Properties() {
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    units: '',
    description: '',
  });
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log('Adding property:', formData);
    setShowAddModal(false);
    setFormData({ name: '', location: '', units: '', description: '' });
  };

  const getOccupancyColor = (occupancy) => {
    if (occupancy >= 90) return 'text-green-600';
    if (occupancy >= 75) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 mb-1">Properties Management</h1>
          <p className="text-gray-600">Manage all your properties in one place</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-white shadow-sm hover:opacity-90 transition-opacity"
          style={{ backgroundColor: 'var(--primary)' }}
        >
          <Plus className="w-5 h-5" />
          Add Property
        </button>
      </div>

      {/* Properties Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockProperties.map((property) => (
          <div
            key={property.id}
            onClick={() => navigate(`/properties/${property.id}`)}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all cursor-pointer"
          >
            <div className="flex items-start justify-between mb-4">
              <div 
                className="w-12 h-12 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: '#8B5A3C20' }}
              >
                <Home className="w-6 h-6" style={{ color: 'var(--primary)' }} />
              </div>
              <div className={`text-2xl font-semibold ${getOccupancyColor(property.occupancy)}`}>
                {property.occupancy}%
              </div>
            </div>
            
            <h3 className="font-semibold text-gray-900 mb-2">{property.name}</h3>
            
            <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
              <MapPin className="w-4 h-4" />
              <span>{property.location}</span>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Home className="w-4 h-4" />
                <span>{property.units} Units</span>
              </div>
              <div className="flex items-center gap-1 text-sm">
                <TrendingUp className={`w-4 h-4 ${getOccupancyColor(property.occupancy)}`} />
                <span className={getOccupancyColor(property.occupancy)}>Occupancy</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Property Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add New Property"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Property Name
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-0"
              style={{ focusRing: 'var(--primary)' }}
              placeholder="Enter property name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Location
            </label>
            <input
              type="text"
              required
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-0"
              placeholder="Enter address"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Number of Units
            </label>
            <input
              type="number"
              required
              min="1"
              value={formData.units}
              onChange={(e) => setFormData({ ...formData, units: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-0"
              placeholder="0"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-0"
              placeholder="Enter property description (optional)"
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
              Add Property
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
