import React from 'react';
import { useParams, useNavigate } from 'react-router';
import { ArrowLeft, MapPin, Home, Users, DollarSign, TrendingUp } from 'lucide-react';
import { StatusBadge } from '../components/StatusBadge';

const propertyData = {
  id: 1,
  name: 'Sunset Apartments',
  location: '123 Main St, Downtown',
  description: 'Modern apartment complex with excellent amenities and prime location',
  totalUnits: 24,
  occupiedUnits: 22,
  vacantUnits: 2,
  monthlyRevenue: 26400,
  yearBuilt: 2018,
};

const units = [
  { id: 1, number: 'A-101', bedrooms: 2, bathrooms: 1, rent: 1200, status: 'occupied', tenant: 'John Smith' },
  { id: 2, number: 'A-102', bedrooms: 2, bathrooms: 1, rent: 1200, status: 'occupied', tenant: 'Robert Lee' },
  { id: 3, number: 'A-103', bedrooms: 2, bathrooms: 1, rent: 1200, status: 'vacant', tenant: null },
  { id: 4, number: 'A-104', bedrooms: 2, bathrooms: 1, rent: 1200, status: 'vacant', tenant: null },
  { id: 5, number: 'B-201', bedrooms: 3, bathrooms: 2, rent: 1500, status: 'occupied', tenant: 'Maria Garcia' },
];

export default function PropertyDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const occupancyRate = Math.round((propertyData.occupiedUnits / propertyData.totalUnits) * 100);

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <button
        onClick={() => navigate('/properties')}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        Back to Properties
      </button>

      {/* Property Header */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">{propertyData.name}</h1>
            <div className="flex items-center gap-2 text-gray-600 mb-3">
              <MapPin className="w-5 h-5" />
              <span>{propertyData.location}</span>
            </div>
            <p className="text-gray-600">{propertyData.description}</p>
          </div>
          <div 
            className="w-16 h-16 rounded-xl flex items-center justify-center"
            style={{ backgroundColor: '#8B5A3C20' }}
          >
            <Home className="w-8 h-8" style={{ color: 'var(--primary)' }} />
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-2">
            <div 
              className="w-10 h-10 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: '#8B5A3C20' }}
            >
              <Home className="w-5 h-5" style={{ color: 'var(--primary)' }} />
            </div>
            <div>
              <div className="text-xs text-gray-500">Total Units</div>
              <div className="text-xl font-semibold text-gray-900">{propertyData.totalUnits}</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-2">
            <div 
              className="w-10 h-10 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: '#10B98120' }}
            >
              <Users className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <div className="text-xs text-gray-500">Occupied</div>
              <div className="text-xl font-semibold text-gray-900">{propertyData.occupiedUnits}</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-2">
            <div 
              className="w-10 h-10 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: '#F4A46020' }}
            >
              <TrendingUp className="w-5 h-5" style={{ color: 'var(--secondary)' }} />
            </div>
            <div>
              <div className="text-xs text-gray-500">Occupancy Rate</div>
              <div className="text-xl font-semibold text-gray-900">{occupancyRate}%</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-2">
            <div 
              className="w-10 h-10 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: '#10B98120' }}
            >
              <DollarSign className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <div className="text-xs text-gray-500">Monthly Revenue</div>
              <div className="text-xl font-semibold text-gray-900">${propertyData.monthlyRevenue.toLocaleString()}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Units List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Units</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Unit Number</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Bedrooms</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Bathrooms</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rent</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tenant</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {units.map((unit) => (
                <tr key={unit.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{unit.number}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{unit.bedrooms}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{unit.bathrooms}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    ${unit.rent.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {unit.tenant || '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <StatusBadge status={unit.status} />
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
