import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, Download, Eye, ChevronLeft, ChevronRight, RefreshCw, X, CheckCircle, Clock, AlertCircle, FileText, Paperclip } from 'lucide-react';
import { SEO } from '../../hooks/useSEO';
import { Modal, Badge } from '../../components/ui/index.jsx';

const PAGE_SIZE = 8;

const STATUS_CONFIG = {
  'New': { color: '#3B82F6', bg: '#EFF6FF', icon: AlertCircle },
  'In Progress': { color: '#F59E0B', bg: '#FFFBEB', icon: Clock },
  'Resolved': { color: '#10B981', bg: '#ECFDF5', icon: CheckCircle },
  'Closed': { color: '#6B7280', bg: '#F3F4F6', icon: X },
};

// Generate sample data if localStorage is empty
function getSeedEnquiries() {
  const saved = JSON.parse(localStorage.getItem('mei_enquiries') || '[]');
  if (saved.length > 0) return saved;

  const seed = [
    { id: 1000001, name: 'Rajendra Singh', company: 'Singh Textile Mills', phone: '+91 98765 00001', email: 'rajendra@textilemill.com', state: 'Punjab', productInterest: ['Three Phase Motors'], serviceRequired: 'New Purchase', quantity: '21–50 units', power: '15 HP', voltage: '415V 3-Phase', application: 'Weaving machines', message: 'We need 30 units of three-phase motors for our new weaving line. Please quote.', file: null, date: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), status: 'New' },
    { id: 1000002, name: 'Pradeep Kumar', company: 'Kisan Cooperative', phone: '+91 98765 00002', email: 'pradeep@kisan.org', state: 'Haryana', productInterest: ['Submersible Pumps'], serviceRequired: 'New Purchase', quantity: '6–20 units', power: '5 HP', voltage: '220V', application: 'Borewell irrigation', message: 'Need submersible pumps for borewell depth 200 feet.', file: null, date: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(), status: 'In Progress' },
    { id: 1000003, name: 'Sunita Agarwal', company: 'Agarwal Construction', phone: '+91 98765 00003', email: 'sunita@agarconstruct.com', state: 'Delhi', productInterest: ['Centrifugal Pumps', 'Monoblock Pumps'], serviceRequired: 'New Purchase', quantity: '6–20 units', power: '3 HP', voltage: '415V 3-Phase', application: 'Construction site dewatering', message: 'Urgent requirement for site dewatering project.', file: 'site_layout.pdf', date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), status: 'Resolved' },
    { id: 1000004, name: 'Mohammed Farhan', company: 'Farhan Chemical Industries', phone: '+91 98765 00004', email: 'farhan@chemical.in', state: 'Gujarat', productInterest: ['Industrial Motors'], serviceRequired: 'New Purchase', quantity: '1–5 units', power: '25 HP', voltage: '415V 3-Phase', application: 'Chemical processing', message: 'Need flame-proof motors for Zone 1 hazardous area.', file: null, date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), status: 'In Progress' },
    { id: 1000005, name: 'Vikram Nair', company: 'Nair Engineering Works', phone: '+91 98765 00005', email: 'vikram@nairworks.com', state: 'Karnataka', productInterest: ['Single Phase Motors'], serviceRequired: 'Repair', quantity: '1–5 units', power: '1 HP', voltage: '230V', application: 'Workshop grinders', message: 'Two motors need rewinding. Can you pick up from Bangalore?', file: null, date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), status: 'Resolved' },
    { id: 1000006, name: 'Anita Sharma', company: 'Sharma Water Treatment', phone: '+91 98765 00006', email: 'anita@waterpure.com', state: 'Rajasthan', productInterest: ['Centrifugal Pumps'], serviceRequired: 'Annual Maintenance Contract (AMC)', quantity: '6–20 units', power: '10 HP', voltage: '415V 3-Phase', application: 'Water treatment plant', message: 'Looking for AMC for 10 centrifugal pumps at our treatment plant.', file: null, date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), status: 'New' },
    { id: 1000007, name: 'Deepak Joshi', company: 'Joshi Rice Mills', phone: '+91 98765 00007', email: 'deepak@ricemills.com', state: 'Uttar Pradesh', productInterest: ['Three Phase Motors', 'Industrial Motors'], serviceRequired: 'New Purchase', quantity: '6–20 units', power: '20 HP', voltage: '415V 3-Phase', application: 'Rice processing machinery', message: 'Setting up a new rice mill. Need motors for husking, milling, and conveyor lines.', file: 'machine_list.xlsx', date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), status: 'Closed' },
    { id: 1000008, name: 'Geeta Mehta', company: 'Mehta Cold Storage', phone: '+91 98765 00008', email: 'geeta@coldstorage.com', state: 'Maharashtra', productInterest: ['Industrial Motors'], serviceRequired: 'New Purchase', quantity: '6–20 units', power: '7.5 HP', voltage: '415V 3-Phase', application: 'Cold storage compressors', message: 'Need motors for compressor duty, to run 18–20 hours/day continuously.', file: null, date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(), status: 'Resolved' },
    { id: 1000009, name: 'Ramesh Agarwal', company: 'Agarwal Paper Mills', phone: '+91 98765 00009', email: 'ramesh@papermills.in', state: 'West Bengal', productInterest: ['Three Phase Motors'], serviceRequired: 'Maintenance', quantity: '6–20 units', power: '30 HP', voltage: '415V 3-Phase', application: 'Paper processing rolls', message: 'Quarterly maintenance needed for 12 motors. Please send team.', file: null, date: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(), status: 'New' },
    { id: 1000010, name: 'Suresh Pillai', company: 'Pillai Farms', phone: '+91 98765 00010', email: 'suresh@pillaifarms.com', state: 'Tamil Nadu', productInterest: ['Submersible Pumps', 'Monoblock Pumps'], serviceRequired: 'New Purchase', quantity: '1–5 units', power: '2 HP', voltage: '220V', application: 'Farm irrigation', message: 'Need 3 submersible pumps for open wells, depth about 40 feet.', file: null, date: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(), status: 'Resolved' },
  ];
  localStorage.setItem('mei_enquiries', JSON.stringify(seed));
  return seed;
}

export default function Admin() {
  const [enquiries, setEnquiries] = React.useState([]);
  const [search, setSearch] = React.useState('');
  const [filterStatus, setFilterStatus] = React.useState('all');
  const [sortBy, setSortBy] = React.useState('date-desc');
  const [page, setPage] = React.useState(1);
  const [selected, setSelected] = React.useState(null);

  React.useEffect(() => {
    setEnquiries(getSeedEnquiries());
  }, []);

  const refresh = () => setEnquiries(JSON.parse(localStorage.getItem('mei_enquiries') || '[]'));

  const updateStatus = (id, newStatus) => {
    const updated = enquiries.map(e => e.id === id ? { ...e, status: newStatus } : e);
    setEnquiries(updated);
    localStorage.setItem('mei_enquiries', JSON.stringify(updated));
    if (selected?.id === id) setSelected(updated.find(e => e.id === id));
  };

  const filteredAndSorted = React.useMemo(() => {
    let result = enquiries.filter(e => {
      const matchSearch = !search || [e.name, e.company, e.email, e.phone, ...(e.productInterest || [])].some(v => v?.toLowerCase().includes(search.toLowerCase()));
      const matchStatus = filterStatus === 'all' || e.status === filterStatus;
      return matchSearch && matchStatus;
    });
    result = [...result].sort((a, b) => {
      if (sortBy === 'date-desc') return new Date(b.date) - new Date(a.date);
      if (sortBy === 'date-asc') return new Date(a.date) - new Date(b.date);
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'status') return a.status.localeCompare(b.status);
      return 0;
    });
    return result;
  }, [enquiries, search, filterStatus, sortBy]);

  const totalPages = Math.ceil(filteredAndSorted.length / PAGE_SIZE);
  const paginated = filteredAndSorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const exportCSV = () => {
    const headers = ['ID', 'Name', 'Company', 'Phone', 'Email', 'State', 'Products', 'Service', 'Quantity', 'Status', 'Date'];
    const rows = filteredAndSorted.map(e => [
      e.id, e.name, e.company || '', e.phone, e.email || '', e.state || '',
      (e.productInterest || []).join('; '), e.serviceRequired || '',
      e.quantity || '', e.status, new Date(e.date).toLocaleString('en-IN'),
    ]);
    const csv = [headers, ...rows].map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = `MEI_Enquiries_${Date.now()}.csv`; a.click();
    URL.revokeObjectURL(url);
  };

  const statusCounts = enquiries.reduce((acc, e) => { acc[e.status] = (acc[e.status] || 0) + 1; return acc; }, {});

  return (
    <>
      <SEO title="Admin — Enquiry Management" />

      <section style={{ background: 'linear-gradient(135deg, #0A0A0A 0%, #0D1B3E 100%)', padding: '3rem 0' }}>
        <div className="container-custom">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <h1 style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 'clamp(1.5rem, 3vw, 2rem)', color: 'white', marginBottom: '0.25rem' }}>
                Enquiry Management
              </h1>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem' }}>
                {enquiries.length} total enquiries · Last refreshed: {new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button onClick={refresh} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', background: 'rgba(255,255,255,0.1)', color: 'white', border: '1px solid rgba(255,255,255,0.2)', padding: '0.6rem 1rem', borderRadius: 'var(--radius-md)', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 500 }}>
                <RefreshCw size={14} /> Refresh
              </button>
              <button onClick={exportCSV} className="btn-primary" style={{ fontSize: '0.85rem', padding: '0.6rem 1.25rem' }}>
                <Download size={14} /> Export CSV
              </button>
            </div>
          </div>

          {/* Summary Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem', marginTop: '2rem' }}>
            {[
              { label: 'Total', value: enquiries.length, color: '#60A5FA', bg: 'rgba(96,165,250,0.15)' },
              { label: 'New', value: statusCounts['New'] || 0, color: '#3B82F6', bg: 'rgba(59,130,246,0.15)' },
              { label: 'In Progress', value: statusCounts['In Progress'] || 0, color: '#F59E0B', bg: 'rgba(245,158,11,0.15)' },
              { label: 'Resolved', value: statusCounts['Resolved'] || 0, color: '#10B981', bg: 'rgba(16,185,129,0.15)' },
              { label: 'Closed', value: statusCounts['Closed'] || 0, color: '#9CA3AF', bg: 'rgba(156,163,175,0.15)' },
            ].map(({ label, value, color, bg }) => (
              <div key={label} style={{ background: bg, border: `1px solid ${color}33`, borderRadius: 'var(--radius-lg)', padding: '1rem 1.25rem', textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.8rem', fontWeight: 800, color }}>{value}</div>
                <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem', fontWeight: 500 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Table */}
      <section style={{ background: 'var(--color-gray-50)', padding: '2.5rem 0', minHeight: '60vh' }}>
        <div className="container-custom">
          {/* Toolbar */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.5rem', alignItems: 'center' }}>
            <div style={{ position: 'relative', flex: '1', minWidth: '200px', maxWidth: '340px' }}>
              <Search size={15} style={{ position: 'absolute', left: '0.9rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-gray-400)' }} />
              <input type="text" placeholder="Search by name, company, product..." value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
                style={{ width: '100%', padding: '0.65rem 1rem 0.65rem 2.4rem', borderRadius: 'var(--radius-full)', border: '1px solid var(--color-gray-200)', background: 'white', fontSize: '0.875rem', outline: 'none' }} />
            </div>
            {/* Status filter */}
            <select value={filterStatus} onChange={e => { setFilterStatus(e.target.value); setPage(1); }}
              style={{ padding: '0.65rem 1rem', borderRadius: 'var(--radius-full)', border: '1px solid var(--color-gray-200)', background: 'white', fontSize: '0.875rem', outline: 'none', cursor: 'pointer' }}>
              <option value="all">All Status</option>
              {Object.keys(STATUS_CONFIG).map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            {/* Sort */}
            <select value={sortBy} onChange={e => setSortBy(e.target.value)}
              style={{ padding: '0.65rem 1rem', borderRadius: 'var(--radius-full)', border: '1px solid var(--color-gray-200)', background: 'white', fontSize: '0.875rem', outline: 'none', cursor: 'pointer' }}>
              <option value="date-desc">Newest First</option>
              <option value="date-asc">Oldest First</option>
              <option value="name">Name A–Z</option>
              <option value="status">By Status</option>
            </select>
            <div style={{ marginLeft: 'auto', fontSize: '0.82rem', color: 'var(--color-gray-500)' }}>
              Showing {Math.min((page - 1) * PAGE_SIZE + 1, filteredAndSorted.length)}–{Math.min(page * PAGE_SIZE, filteredAndSorted.length)} of {filteredAndSorted.length}
            </div>
          </div>

          {/* Table */}
          <div style={{ background: 'white', borderRadius: 'var(--radius-xl)', border: '1px solid var(--color-gray-100)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '800px' }}>
                <thead>
                  <tr style={{ background: 'var(--color-gray-50)', borderBottom: '1px solid var(--color-gray-100)' }}>
                    {['Enquiry', 'Contact', 'Products', 'Quantity', 'Date', 'Status', 'Actions'].map(h => (
                      <th key={h} style={{ padding: '0.9rem 1rem', textAlign: 'left', fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-gray-500)', textTransform: 'uppercase', letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <AnimatePresence>
                    {paginated.map((enq, i) => {
                      const cfg = STATUS_CONFIG[enq.status] || STATUS_CONFIG['New'];
                      const StatusIcon = cfg.icon;
                      return (
                        <motion.tr
                          key={enq.id}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.2, delay: i * 0.03 }}
                          style={{ borderBottom: '1px solid var(--color-gray-50)', transition: 'background 0.15s' }}
                          onMouseEnter={e => e.currentTarget.style.background = '#F9FAFB'}
                          onMouseLeave={e => e.currentTarget.style.background = 'white'}
                        >
                          <td style={{ padding: '1rem', fontSize: '0.85rem' }}>
                            <div style={{ fontWeight: 700, color: 'var(--color-gray-900)' }}>#{String(enq.id).slice(-5)}</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--color-gray-400)' }}>{enq.serviceRequired || 'General'}</div>
                          </td>
                          <td style={{ padding: '1rem', fontSize: '0.85rem' }}>
                            <div style={{ fontWeight: 600, color: 'var(--color-gray-900)' }}>{enq.name}</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--color-gray-400)' }}>{enq.company || '—'}</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--color-gray-500)' }}>{enq.phone}</div>
                          </td>
                          <td style={{ padding: '1rem' }}>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
                              {(enq.productInterest || []).slice(0, 2).map(p => (
                                <span key={p} style={{ background: 'var(--color-primary-light)', color: 'var(--color-primary)', padding: '0.15rem 0.5rem', borderRadius: '4px', fontSize: '0.72rem', fontWeight: 600, whiteSpace: 'nowrap' }}>{p}</span>
                              ))}
                              {(enq.productInterest || []).length > 2 && (
                                <span style={{ fontSize: '0.72rem', color: 'var(--color-gray-400)' }}>+{(enq.productInterest || []).length - 2}</span>
                              )}
                            </div>
                          </td>
                          <td style={{ padding: '1rem', fontSize: '0.82rem', color: 'var(--color-gray-600)' }}>{enq.quantity || '—'}</td>
                          <td style={{ padding: '1rem', fontSize: '0.8rem', color: 'var(--color-gray-500)', whiteSpace: 'nowrap' }}>
                            {new Date(enq.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                          </td>
                          <td style={{ padding: '1rem' }}>
                            <select
                              value={enq.status}
                              onChange={e => updateStatus(enq.id, e.target.value)}
                              style={{
                                padding: '0.3rem 0.65rem',
                                borderRadius: 'var(--radius-full)',
                                border: `1.5px solid ${cfg.color}`,
                                background: cfg.bg,
                                color: cfg.color,
                                fontSize: '0.78rem',
                                fontWeight: 700,
                                cursor: 'pointer',
                                outline: 'none',
                              }}
                            >
                              {Object.keys(STATUS_CONFIG).map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                          </td>
                          <td style={{ padding: '1rem' }}>
                            <button
                              onClick={() => setSelected(enq)}
                              style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', background: 'var(--color-primary-light)', color: 'var(--color-primary)', border: 'none', padding: '0.45rem 0.85rem', borderRadius: 'var(--radius-full)', fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer' }}>
                              <Eye size={13} /> View
                            </button>
                          </td>
                        </motion.tr>
                      );
                    })}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>

            {paginated.length === 0 && (
              <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--color-gray-400)' }}>
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '0.75rem' }}><FileText size={48} /></div>
                <p>No enquiries found</p>
              </div>
            )}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginTop: '1.5rem' }}>
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                style={{ width: 36, height: 36, borderRadius: '8px', border: '1px solid var(--color-gray-200)', background: 'white', cursor: page === 1 ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: page === 1 ? 0.4 : 1 }}>
                <ChevronLeft size={16} />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                <button key={p} onClick={() => setPage(p)}
                  style={{ width: 36, height: 36, borderRadius: '8px', border: `1px solid ${p === page ? 'var(--color-primary)' : 'var(--color-gray-200)'}`, background: p === page ? 'var(--color-primary)' : 'white', color: p === page ? 'white' : 'var(--color-gray-700)', cursor: 'pointer', fontSize: '0.875rem', fontWeight: 600 }}>
                  {p}
                </button>
              ))}
              <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                style={{ width: 36, height: 36, borderRadius: '8px', border: '1px solid var(--color-gray-200)', background: 'white', cursor: page === totalPages ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: page === totalPages ? 0.4 : 1 }}>
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Enquiry Detail Modal */}
      <Modal isOpen={!!selected} onClose={() => setSelected(null)} title={`Enquiry #${selected ? String(selected.id).slice(-5) : ''}`} maxWidth="680px">
        {selected && (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
              {[
                { label: 'Name', value: selected.name },
                { label: 'Company', value: selected.company || '—' },
                { label: 'Phone', value: selected.phone },
                { label: 'Email', value: selected.email || '—' },
                { label: 'State', value: selected.state || '—' },
                { label: 'Date', value: new Date(selected.date).toLocaleString('en-IN') },
              ].map(({ label, value }) => (
                <div key={label} style={{ background: 'var(--color-gray-50)', borderRadius: '8px', padding: '0.75rem 1rem' }}>
                  <div style={{ fontSize: '0.72rem', color: 'var(--color-gray-400)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '0.2rem' }}>{label}</div>
                  <div style={{ fontWeight: 600, color: 'var(--color-gray-800)', fontSize: '0.9rem', wordBreak: 'break-word' }}>{value}</div>
                </div>
              ))}
            </div>

            <div style={{ marginBottom: '1.25rem' }}>
              <div style={{ fontSize: '0.78rem', color: 'var(--color-gray-500)', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.5rem' }}>Products Interested In</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {(selected.productInterest || []).map(p => (
                  <span key={p} style={{ background: 'var(--color-primary-light)', color: 'var(--color-primary)', padding: '0.3rem 0.75rem', borderRadius: 'var(--radius-full)', fontSize: '0.82rem', fontWeight: 600 }}>{p}</span>
                ))}
              </div>
            </div>

            {selected.serviceRequired && (
              <div style={{ marginBottom: '1.25rem' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--color-gray-500)', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.5rem' }}>Service Required</div>
                <span style={{ background: '#F3F4F6', color: 'var(--color-gray-700)', padding: '0.3rem 0.75rem', borderRadius: 'var(--radius-full)', fontSize: '0.82rem', fontWeight: 600 }}>{selected.serviceRequired}</span>
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.75rem', marginBottom: '1.25rem' }}>
              {[
                { label: 'Quantity', value: selected.quantity },
                { label: 'Power', value: selected.power },
                { label: 'Voltage', value: selected.voltage },
              ].map(({ label, value }) => value ? (
                <div key={label} style={{ background: 'var(--color-gray-50)', borderRadius: '8px', padding: '0.75rem 1rem' }}>
                  <div style={{ fontSize: '0.72rem', color: 'var(--color-gray-400)', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.2rem' }}>{label}</div>
                  <div style={{ fontWeight: 600, color: 'var(--color-gray-800)', fontSize: '0.9rem' }}>{value}</div>
                </div>
              ) : null)}
            </div>

            {selected.message && (
              <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--color-gray-500)', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.5rem' }}>Message</div>
                <div style={{ background: 'var(--color-gray-50)', borderRadius: '10px', padding: '1rem', fontSize: '0.9rem', color: 'var(--color-gray-700)', lineHeight: 1.7 }}>{selected.message}</div>
              </div>
            )}

            {selected.file && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', background: 'var(--color-primary-light)', padding: '0.75rem 1rem', borderRadius: '8px' }}>
                <Paperclip size={16} style={{ color: 'var(--color-primary)' }} />
                <span style={{ color: 'var(--color-primary)', fontWeight: 600, fontSize: '0.875rem' }}>{selected.file}</span>
              </div>
            )}

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-gray-700)' }}>Update Status:</span>
              {Object.keys(STATUS_CONFIG).map(s => {
                const cfg = STATUS_CONFIG[s];
                return (
                  <button key={s} onClick={() => updateStatus(selected.id, s)}
                    style={{
                      padding: '0.4rem 0.9rem', borderRadius: 'var(--radius-full)', fontSize: '0.82rem', fontWeight: 700, cursor: 'pointer',
                      border: `1.5px solid ${cfg.color}`,
                      background: selected.status === s ? cfg.color : cfg.bg,
                      color: selected.status === s ? 'white' : cfg.color,
                      transition: 'all 0.2s',
                    }}>
                    {s}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
