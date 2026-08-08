import React, { useState, useEffect, useCallback } from 'react';
import { CalendarClock } from 'lucide-react';
import api from '../api/axios';
import Navbar from '../components/Navbar';
import StatsCards from '../components/StatsCards';
import SearchFilter from '../components/SearchFilter';
import ApplicationList from '../components/ApplicationList';
import ApplicationForm from '../components/ApplicationForm';
import DeadlinePopup from '../components/DeadlinePopup';

function Dashboard() {
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState({});
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingApp, setEditingApp] = useState(null);

  // Fetch applications (respecting current search + status filter)
  const fetchApplications = useCallback(async () => {
    try {
      const { data } = await api.get('/applications', { params: { search, status } });
      setApplications(data);
    } catch (err) {
      console.error(err);
    }
  }, [search, status]);

  // Fetch dashboard stats + upcoming deadlines
  const fetchStats = useCallback(async () => {
    try {
      const { data } = await api.get('/applications/stats');
      setStats(data);
    } catch (err) {
      console.error(err);
    }
  }, []);

  useEffect(() => {
    setLoading(true);
    fetchApplications().finally(() => setLoading(false));
  }, [fetchApplications]);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  const handleAdd = () => {
    setEditingApp(null);
    setShowForm(true);
  };

  const handleEdit = (app) => {
    setEditingApp(app);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this application? This cannot be undone.')) return;
    await api.delete(`/applications/${id}`);
    setApplications((prev) => prev.filter((a) => a._id !== id));
    fetchStats();
  };

  const handleStatusChange = async (id, newStatus) => {
    const { data } = await api.put(`/applications/${id}`, { status: newStatus });
    setApplications((prev) => prev.map((a) => (a._id === id ? data : a)));
    fetchStats();
  };

  const handleFormSubmit = async (formData) => {
    if (editingApp) {
      const { data } = await api.put(`/applications/${editingApp._id}`, formData);
      setApplications((prev) => prev.map((a) => (a._id === editingApp._id ? data : a)));
    } else {
      const { data } = await api.post('/applications', formData);
      setApplications((prev) => [data, ...prev]);
    }
    setShowForm(false);
    fetchStats();
  };

  // Scrolls to and briefly highlights the relevant application card
  const scrollToApplication = (app) => {
    const el = document.getElementById(`app-${app._id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.classList.add('ring-2', 'ring-amber-400');
      setTimeout(() => el.classList.remove('ring-2', 'ring-amber-400'), 2000);
    } else {
      // If filtered out, clear filters so the card becomes visible
      setStatus('All');
      setSearch('');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {stats.upcomingDeadlines && stats.upcomingDeadlines.length > 0 && (
        <DeadlinePopup deadlines={stats.upcomingDeadlines} onView={scrollToApplication} />
      )}

      <main className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        <StatsCards stats={stats} />

        {stats.upcomingDeadlines && stats.upcomingDeadlines.length > 0 && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 flex items-center gap-2 text-sm text-amber-700">
            <CalendarClock size={16} />
            You have {stats.upcomingDeadlines.length} deadline
            {stats.upcomingDeadlines.length > 1 ? 's' : ''} coming up in the next 3 days.
          </div>
        )}

        <SearchFilter
          search={search}
          setSearch={setSearch}
          status={status}
          setStatus={setStatus}
          onAdd={handleAdd}
        />

        {loading ? (
          <p className="text-center text-gray-400 py-10">Loading applications...</p>
        ) : (
          <ApplicationList
            applications={applications}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onStatusChange={handleStatusChange}
          />
        )}
      </main>

      {showForm && (
        <ApplicationForm
          initialData={editingApp}
          onSubmit={handleFormSubmit}
          onClose={() => setShowForm(false)}
        />
      )}
    </div>
  );
}

export default Dashboard;
