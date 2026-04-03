import React, { useState } from 'react';
import { Plus, Filter } from 'lucide-react';
import { StatusBadge } from '../components/StatusBadge';
import { Modal } from '../components/Modal';

const mockMaintenance = [
  { id: 1, issue: 'Leaking faucet in kitchen', tenant: 'John Smith', unit: 'A-101', property: 'Sunset Apartments', priority: 'Medium', status: 'pending', date: '2026-03-25', assignedTo: null },
  { id: 2, issue: 'AC not working', tenant: 'Sarah Johnson', unit: 'B-205', property: 'Green Valley', priority: 'High', status: 'in-progress', date: '2026-03-24', assignedTo: 'Mike Tech' },
  { id: 3, issue: 'Broken window in bedroom', tenant: 'Mike Davis', unit: 'B-206', property: 'Green Valley', priority: 'High', status: 'completed', date: '2026-03-20', assignedTo: 'John Repair' },
  { id: 4, issue: 'Door lock stuck', tenant: 'Emily Brown', unit: 'C-310', property: 'Riverside Complex', priority: 'Low', status: 'pending', date: '2026-03-26', assignedTo: null },
  { id: 5, issue: 'Water heater not heating', tenant: 'David Wilson', unit: 'A-204', property: 'Park View', priority: 'High', status: 'in-progress', date: '2026-03-23', assignedTo: 'Mike Tech' },
  { id: 6, issue: 'Ceiling light flickering', tenant: 'Lisa Martinez', unit: 'C-105', property: 'Cedar Hills', priority: 'Low', status: 'pending', date: '2026-03-27', assignedTo: null },
  { id: 7, issue: 'Toilet running constantly', tenant: 'Robert Lee', unit: 'A-102', property: 'Sunset Apartments', priority: 'Medium', status: 'completed', date: '2026-03-18', assignedTo: 'John Repair' },
];

export default function Maintenance() {
  const [showAddModal, setShowAddModal] = useState(false);
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');
  const [formData, setFormData] = useState({
    issue: '',
    tenant: '',
    priority: '',
    description: '',
  });

  const filteredMaintenance = mockMaintenance.filter(item => {
    if (filterStatus !== 'all' && item.status !== filterStatus) return false;
    if (filterPriority !== 'all' && item.priority !== filterPriority) return false;
    return true;
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Creating maintenance request:', formData);
    setShowAddModal(false);
    setFormData({ issue: '', tenant: '', priority: '', description: '' });
  };

  const handleUpdateStatus = (id, newStatus) => {
    console.log('Updating status:', id, newStatus);
    // Handle status update
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return 'text-red-700 bg-red-100 border-red-200';
      case 'Medium': return 'text-yellow-700 bg-yellow-100 border-yellow-200';
      case 'Low': return 'text-gray-700 bg-gray-100 border-gray-200';
      default: return 'text-gray-700 bg-gray-100 border-gray-200';
    }
  };

  const pendingCount = mockMaintenance.filter(m => m.status === 'pending').length;
  const inProgressCount = mockMaintenance.filter(m => m.status === 'in-progress').length;
  const completedCount = mockMaintenance.filter(m => m.status === 'completed').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 mb-1">Maintenance Management</h1>
          <p className="text-gray-600">Track and manage maintenance requests</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-white shadow-sm hover:opacity-90 transition-opacity"
          style={{ backgroundColor: 'var(--primary)' }}
        >
          <Plus className="w-5 h-5" />
          New Request
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
          <div className="text-sm text-yellow-700 mb-1">Pending</div>
          <div className="text-2xl font-semibold text-yellow-900">{pendingCount}</div>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
          <div className="text-sm text-blue-700 mb-1">In Progress</div>
          <div className="text-2xl font-semibold text-blue-900">{inProgressCount}</div>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-xl p-6">
          <div className="text-sm text-green-700 mb-1">Completed</div>
          <div className="text-2xl font-semibold text-green-900">{completedCount}</div>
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
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
          <select
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-0"
          >
            <option value="all">All Priorities</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>
      </div>

      {/* Maintenance Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Issue</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tenant</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Unit</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Property</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Priority</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredMaintenance.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-900">{item.issue}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{item.tenant}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{item.unit}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{item.property}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${getPriorityColor(item.priority)}`}>
                      {item.priority}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{item.date}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <StatusBadge status={item.status} />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <select
                      value={item.status}
                      onChange={(e) => handleUpdateStatus(item.id, e.target.value)}
                      className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-offset-0"
                      style={{ focusRing: 'var(--primary)' }}
                    >
                      <option value="pending">Pending</option>
                      <option value="in-progress">In Progress</option>
                      <option value="completed">Completed</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Request Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Create Maintenance Request"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Issue Summary</label>
            <input
              type="text"
              required
              value={formData.issue}
              onChange={(e) => setFormData({ ...formData, issue: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-0"
              placeholder="Brief description of the issue"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Tenant / Unit</label>
            <select
              required
              value={formData.tenant}
              onChange={(e) => setFormData({ ...formData, tenant: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-0"
            >
              <option value="">Select tenant</option>
              <option value="John Smith - A-101">John Smith - A-101</option>
              <option value="Sarah Johnson - B-205">Sarah Johnson - B-205</option>
              <option value="Mike Davis - B-206">Mike Davis - B-206</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
            <select
              required
              value={formData.priority}
              onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-0"
            >
              <option value="">Select priority</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Detailed Description</label>
            <textarea
              required
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-0"
              placeholder="Provide detailed information about the maintenance issue..."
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
              Create Request
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
