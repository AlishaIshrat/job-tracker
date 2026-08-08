import React from 'react';
import { Inbox } from 'lucide-react';
import ApplicationCard from './ApplicationCard';

// Renders the grid of application cards, or an empty state
function ApplicationList({ applications, onEdit, onDelete, onStatusChange }) {
  if (applications.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center bg-white border border-dashed border-gray-300 rounded-xl">
        <Inbox className="text-gray-300 mb-3" size={40} />
        <p className="text-gray-500 font-medium">No applications found</p>
        <p className="text-gray-400 text-sm mt-1">Try adjusting your search or add a new application</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {applications.map((app) => (
        <ApplicationCard
          key={app._id}
          app={app}
          onEdit={onEdit}
          onDelete={onDelete}
          onStatusChange={onStatusChange}
        />
      ))}
    </div>
  );
}

export default ApplicationList;
