import React, { useState } from 'react';
import { BellRing, X, ArrowRight } from 'lucide-react';

// Calculates how many whole days remain until a given date
function daysUntil(dateString) {
  const now = new Date();
  const deadline = new Date(dateString);
  const diffMs = deadline.setHours(0, 0, 0, 0) - now.setHours(0, 0, 0, 0);
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
}

// The "WOW" feature: an animated popup alerting the user about deadlines
// that are approaching within the next few days.
function DeadlinePopup({ deadlines, onView, onDismiss }) {
  const [dismissedIds, setDismissedIds] = useState([]);

  const visibleDeadlines = deadlines.filter((d) => !dismissedIds.includes(d._id));

  if (visibleDeadlines.length === 0) return null;

  const handleDismiss = (id) => {
    setDismissedIds((prev) => [...prev, id]);
    onDismiss?.(id);
  };

  return (
    <div className="fixed top-20 right-4 z-50 flex flex-col gap-3 w-[90vw] max-w-sm">
      {visibleDeadlines.map((app) => {
        const days = daysUntil(app.deadline);
        const dayText = days <= 0 ? 'today' : days === 1 ? 'in 1 day' : `in ${days} days`;

        return (
          <div
            key={app._id}
            className="animate-slideIn bg-white border border-amber-200 shadow-xl rounded-xl p-4 flex gap-3"
          >
            <div className="bg-amber-100 text-amber-600 w-9 h-9 rounded-lg flex items-center justify-center shrink-0">
              <BellRing size={18} />
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-800">Deadline Alert</p>
              <p className="text-sm text-gray-600 mt-0.5">
                Your <span className="font-medium">{app.position}</span> application at{' '}
                <span className="font-medium">{app.company}</span> is due {dayText}!
              </p>

              <div className="flex gap-3 mt-3">
                <button
                  onClick={() => onView?.(app)}
                  className="flex items-center gap-1 text-xs font-medium bg-primary-600 hover:bg-primary-700 text-white px-3 py-1.5 rounded-lg transition"
                >
                  View Application <ArrowRight size={12} />
                </button>
                <button
                  onClick={() => handleDismiss(app._id)}
                  className="text-xs font-medium text-gray-500 hover:text-gray-700 px-3 py-1.5 transition"
                >
                  Dismiss
                </button>
              </div>
            </div>

            <button
              onClick={() => handleDismiss(app._id)}
              className="text-gray-400 hover:text-gray-600 shrink-0"
              aria-label="Close"
            >
              <X size={16} />
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default DeadlinePopup;
