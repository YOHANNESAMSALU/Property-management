import React from 'react';

export function StatusBadge({ status }) {
  const statusConfig = {
    paid: { label: 'Paid', bg: '#D1FAE5', text: '#065F46' },
    unpaid: { label: 'Unpaid', bg: '#FEF3C7', text: '#92400E' },
    late: { label: 'Late', bg: '#FEE2E2', text: '#991B1B' },
    pending: { label: 'Pending', bg: '#FEF3C7', text: '#92400E' },
    completed: { label: 'Completed', bg: '#D1FAE5', text: '#065F46' },
    'in-progress': { label: 'In Progress', bg: '#DBEAFE', text: '#1E40AF' },
    occupied: { label: 'Occupied', bg: '#D1FAE5', text: '#065F46' },
    vacant: { label: 'Vacant', bg: '#E5E7EB', text: '#374151' },
  };

  const config = statusConfig[status?.toLowerCase()] || statusConfig.pending;

  return (
    <span
      className="px-2.5 py-1 rounded-full text-xs font-medium inline-block"
      style={{ 
        backgroundColor: config.bg,
        color: config.text 
      }}
    >
      {config.label}
    </span>
  );
}
