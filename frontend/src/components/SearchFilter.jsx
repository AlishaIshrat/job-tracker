import React from 'react';
import { Search, Plus } from 'lucide-react';

const STATUS_TABS = ['All', 'Applied', 'Assessment', 'Interview', 'Offer', 'Rejected'];

// Search box + status filter tabs + "Add Application" button
function SearchFilter({ search, setSearch, status, setStatus, onAdd }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by company or position..."
            className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        <button
          onClick={onAdd}
          className="flex items-center justify-center gap-1.5 bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition shrink-0"
        >
          <Plus size={16} /> Add Application
        </button>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {STATUS_TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setStatus(tab)}
            className={`text-sm font-medium px-3.5 py-1.5 rounded-full whitespace-nowrap transition ${
              status === tab
                ? 'bg-primary-600 text-white'
                : 'bg-white border border-gray-300 text-gray-600 hover:bg-gray-50'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
    </div>
  );
}

export default SearchFilter;
