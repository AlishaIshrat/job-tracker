import React from 'react';
import { FileText, MessageSquare, CheckCircle2, XCircle } from 'lucide-react';

// Small dashboard summary cards showing key numbers
function StatsCards({ stats }) {
  const cards = [
    { label: 'Total Applications', value: stats.total, icon: FileText, color: 'bg-blue-100 text-blue-600' },
    { label: 'Interviews', value: stats.interviews, icon: MessageSquare, color: 'bg-purple-100 text-purple-600' },
    { label: 'Offers', value: stats.offers, icon: CheckCircle2, color: 'bg-green-100 text-green-600' },
    { label: 'Rejections', value: stats.rejections, icon: XCircle, color: 'bg-red-100 text-red-600' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {cards.map((card) => (
        <div key={card.label} className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
          <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-3 ${card.color}`}>
            <card.icon size={18} />
          </div>
          <p className="text-2xl font-bold text-gray-800">{card.value ?? 0}</p>
          <p className="text-xs text-gray-500 mt-0.5">{card.label}</p>
        </div>
      ))}
    </div>
  );
}

export default StatsCards;
