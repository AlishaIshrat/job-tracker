import React from 'react';
import { ExternalLink, Pencil, Trash2, Calendar, DollarSign } from 'lucide-react';

const STATUS_STYLES = {
  Applied: 'bg-blue-100 text-blue-700',
  Assessment: 'bg-yellow-100 text-yellow-700',
  Interview: 'bg-purple-100 text-purple-700',
  Offer: 'bg-green-100 text-green-700',
  Rejected: 'bg-red-100 text-red-700',
};

const STATUS_OPTIONS = ['Applied', 'Assessment', 'Interview', 'Offer', 'Rejected'];

function formatDate(value) {
  if (!value) return '—';
  return new Date(value).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

// A single application row/card, with quick status change, edit and delete actions
function ApplicationCard({ app, onEdit, onDelete, onStatusChange }) {
  return (
    <div
      id={`app-${app._id}`}
      className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-semibold text-gray-800 truncate">{app.position}</h3>
          <p className="text-sm text-gray-500 truncate">{app.company}</p>
        </div>

        <select
          value={app.status}
          onChange={(e) => onStatusChange(app._id, e.target.value)}
          className={`text-xs font-medium rounded-full px-2.5 py-1 border-0 focus:outline-none focus:ring-2 focus:ring-primary-400 cursor-pointer ${STATUS_STYLES[app.status]}`}
        >
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-xs text-gray-500">
        <span className="flex items-center gap-1">
          <Calendar size={13} /> Applied {formatDate(app.applicationDate)}
        </span>
        {app.deadline && (
          <span className="flex items-center gap-1">
            <Calendar size={13} /> Deadline {formatDate(app.deadline)}
          </span>
        )}
        {app.salary && (
          <span className="flex items-center gap-1">
            <DollarSign size={13} /> {app.salary}
          </span>
        )}
      </div>

      {app.notes && <p className="text-sm text-gray-600 mt-2 line-clamp-2">{app.notes}</p>}

      <div className="flex items-center gap-4 mt-3 pt-3 border-t border-gray-100">
        {app.jobLink && (
          <a
            href={app.jobLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-xs font-medium text-primary-600 hover:underline"
          >
            <ExternalLink size={13} /> Job Post
          </a>
        )}
        <button
          onClick={() => onEdit(app)}
          className="flex items-center gap-1 text-xs font-medium text-gray-500 hover:text-gray-800 ml-auto"
        >
          <Pencil size={13} /> Edit
        </button>
        <button
          onClick={() => onDelete(app._id)}
          className="flex items-center gap-1 text-xs font-medium text-red-500 hover:text-red-700"
        >
          <Trash2 size={13} /> Delete
        </button>
      </div>
    </div>
  );
}

export default ApplicationCard;
