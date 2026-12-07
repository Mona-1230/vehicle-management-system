import React, { useEffect, useState } from 'react'
import {
  LayoutDashboard, CarFront, Users, Wrench, Receipt, LogOut, Search,
  Plus, Pencil, Trash2, X, Check, Gauge, CalendarDays, CircleDollarSign,
  Clock3, Menu, Printer, CreditCard, ClipboardList, Fuel, ShieldCheck
} from 'lucide-react'

const seed = {
  vehicles: [
    { id: 1, reg: 'TN 38 AB 1234', make: 'Hyundai', model: 'Creta', year: 2023, type: 'SUV', fuel: 'Petrol', ownerId: 1, status: 'Available', mileage: 18500 },
    { id: 2, reg: 'TN 37 CD 5678', make: 'Maruti Suzuki', model: 'Swift', year: 2021, type: 'Hatchback', fuel: 'Petrol', ownerId: 2, status: 'In Service', mileage: 32400 },
    { id: 3, reg: 'TN 66 EF 9012', make: 'Tata', model: 'Nexon EV', year: 2024, type: 'SUV', fuel: 'Electric', ownerId: 1, status: 'Available', mileage: 7200 },
    { id: 4, reg: 'TN 39 GH 3456', make: 'Honda', model: 'City', year: 2020, type: 'Sedan', fuel: 'Diesel', ownerId: 3, status: 'Unavailable', mileage: 45800 }
  ],
  customers: [
    { id: 1, name: 'Arun Kumar', phone: '9876543210', email: 'arun@example.com' },
    { id: 2, name: 'Priya S', phone: '9876501234', email: 'priya@example.com' },
    { id: 3, name: 'Karthik R', phone: '9876512345', email: 'karthik@example.com' }
  ],
  services: [
    { id: 501, vehicleId: 2, type: 'Periodic Service', date: '2026-12-05', cost: 4500, status: 'In Progress', notes: 'Oil and filter replacement' },
    { id: 502, vehicleId: 1, type: 'Brake Inspection', date: '2026-12-02', cost: 1200, status: 'Completed', notes: 'Brake pads checked' },
    { id: 503, vehicleId: 3, type: 'Battery Check', date: '2026-11-28', cost: 800, status: 'Completed', notes: 'Battery health report' }
  ]
}
const readStore = () => {
  try { const v = localStorage.getItem('vms-data'); return v ? JSON.parse(v) : seed } catch { return seed }
}
const money = n => `₹${Number(n || 0).toLocaleString('en-IN', { maximumFractionDigits: 2 })}`
const uid = () => Date.now() + Math.floor(Math.random() * 1000)

function App() {
  const [data, setData] = useState(readStore)
  const [user, setUser] = useState(() => localStorage.getItem('vms-user') || '')
  const [page, setPage] = useState('Dashboard')
  const [query, setQuery] = useState('')
  const [toast, setToast] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)
  useEffect(() => localStorage.setItem('vms-data', JSON.stringify(data)), [data])
  useEffect(() => { if (toast) { const t = setTimeout(() => setToast(''), 2600); return () => clearTimeout(t) } }, [toast])
  const notify = m => setToast(m)
  const update = (key, value) => setData(d => ({ ...d, [key]: value }))
  const nav = [['Dashboard', LayoutDashboard], ['Vehicles', CarFront], ['Customers', Users], ['Service Records', Wrench], ['Payments', Receipt]]
  const logout = () => { localStorage.removeItem('vms-user'); setUser('') }
  if (!user) return <Login onLogin={v => { setUser(v); localStorage.setItem('vms-user', v) }} />
  const common = { data, update, query, notify }
  const content = {
    Dashboard: <Dashboard {...common} setPage={setPage} />,
    Vehicles: <VehiclesPage {...common} />,
    Customers: <CustomersPage {...common} />,
    'Service Records': <ServicesPage {...common} />,
    Payments: <PaymentsPage {...common} />
  }
  return <div className="app-shell">
    <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}>
      <div className="brand"><div className="brand-icon"><CarFront size={23} /></div><div><b>AutoTrack</b><small>Vehicle Management</small></div></div>
      <div className="nav-label">WORKSPACE</div>
      {nav.map(([name, Icon]) => <button key={name} className={`nav-item ${page === name ? 'active' : ''}`} onClick={() => { setPage(name); setQuery(''); setMobileOpen(false) }}><Icon size={18} /><span>{name}</span>{name === 'Service Records' && <em>{data.services.filter(s => s.status !== 'Completed').length}</em>}</button>)}
      <div className="sidebar-bottom"><div className="user-mini"><div className="avatar">{user[0].toUpperCase()}</div><div><b>Administrator</b><small>{user}</small></div></div><button className="logout" onClick={logout}><LogOut size={17} /> Sign out</button></div>
    </aside>
    <main className="main-area">
      <header className="topbar"><button className="mobile-menu" onClick={() => setMobileOpen(!mobileOpen)}><Menu /></button><div><span className="eyebrow">VEHICLE MANAGEMENT SYSTEM</span><h1>{page}</h1></div><div className="top-actions"><div className="global-search"><Search size={17} /><input placeholder="Search current page..." value={query} onChange={e => setQuery(e.target.value)} /></div><span className="today">{new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</span></div></header>
      <div className="page-content">{content[page]}</div>
    </main>
    {toast && <div className="toast"><Check size={17} />{toast}</div>}
  </div>
}

function Login({ onLogin }) {
  const [email, setEmail] = useState('admin@autotrack.com'), [password, setPassword] = useState('admin123'), [error, setError] = useState('')
  const submit = e => { e.preventDefault(); if (email === 'admin@autotrack.com' && password === 'admin123') onLogin(email); else setError('Invalid email or password. Use the demo credentials below.') }
  return <div className="login-wrap"><div className="login-art"><div className="art-content"><div className="brand-icon large"><CarFront size={36} /></div><p className="eyebrow light">WELCOME TO</p><h1>AutoTrack</h1><p>Smarter records. Safer vehicles. Better operations.</p><div className="art-stats"><span>VEHICLES</span><i /><span>SERVICE</span><i /><span>MANAGEMENT</span></div></div></div><div className="login-panel"><form className="login-card" onSubmit={submit}><span className="eyebrow">MANAGEMENT PORTAL</span><h2>Sign in</h2><p className="muted">Enter your administrator account details.</p><label>Email address<input type="email" value={email} onChange={e => setEmail(e.target.value)} required /></label><label>Password<input type="password" value={password} onChange={e => setPassword(e.target.value)} required /></label>{error && <div className="error">{error}</div>}<button className="primary full">Sign in <span>→</span></button><div className="demo-box"><b>Demo account</b><span>admin@autotrack.com / admin123</span></div></form></div></div>
}
function PageHead({ title, desc, action }) { return <div className="section-head"><div><h2>{title}</h2><p>{desc}</p></div><div className="head-actions">{action}</div></div> }
function Stat({ label, value, sub, Icon, accent }) { return <div className="stat-card"><div className={`stat-icon ${accent}`}><Icon size={20} /></div><div><span>{label}</span><strong>{value}</strong><small>{sub}</small></div></div> }
function Status({ value }) { return <span className={`status ${value?.toLowerCase().replaceAll(' ', '-')}`}>{value}</span> }
function Dashboard({ data, setPage }) {
  const serviceCost = data.services.filter(s => s.status === 'Completed').reduce((a, s) => a + Number(s.cost), 0)
  const active = data.services.filter(s => s.status !== 'Completed').length
  const recent = [...data.services].sort((a, b) => b.id - a.id).slice(0, 5)
  return <><div className="welcome-banner"><div><span className="eyebrow light">FLEET OVERVIEW</span><h2>Keep every vehicle moving.</h2><p>Monitor your fleet, customers and maintenance activity in one place.</p></div><div className="banner-mark"><CarFront size={76} /></div></div>
    <div className="stats-grid"><Stat label="Total Vehicles" value={data.vehicles.length} sub={`${data.vehicles.filter(v => v.status === 'Available').length} currently available`} Icon={CarFront} accent="green" /><Stat label="Customers" value={data.customers.length} sub="Registered vehicle owners" Icon={Users} accent="blue" /><Stat label="Active Services" value={active} sub="Pending or in progress" Icon={Wrench} accent="orange" /><Stat label="Service Revenue" value={money(serviceCost)} sub="Completed service records" Icon={CircleDollarSign} accent="purple" /></div>
    <div className="dashboard-grid"><section className="panel"><div className="panel-head"><div><h3>Recent service activity</h3><p>Latest maintenance records</p></div><button className="text-button" onClick={() => setPage('Service Records')}>View all →</button></div><div className="table-wrap"><table><thead><tr><th>RECORD</th><th>VEHICLE</th><th>SERVICE</th><th>DATE</th><th>STATUS</th></tr></thead><tbody>{recent.map(s => <tr key={s.id}><td className="id-cell">#{s.id}</td><td>{vehicleName(data, s.vehicleId)}</td><td>{s.type}</td><td>{s.date}</td><td><Status value={s.status} /></td></tr>)}</tbody></table></div></section><section className="panel quick-panel"><div className="panel-head"><div><h3>Quick actions</h3><p>Manage your fleet operations</p></div></div><button onClick={() => setPage('Vehicles')}><span className="quick-icon orange-bg"><Plus /></span><span><b>Manage vehicles</b><small>Add or update vehicle details</small></span><b>→</b></button><button onClick={() => setPage('Customers')}><span className="quick-icon green-bg"><Users /></span><span><b>Customer directory</b><small>View registered owners</small></span><b>→</b></button><button onClick={() => setPage('Service Records')}><span className="quick-icon blue-bg"><Wrench /></span><span><b>Track maintenance</b><small>Review service history</small></span><b>→</b></button><button onClick={() => setPage('Payments')}><span className="quick-icon purple-bg"><Receipt /></span><span><b>Service payments</b><small>Review completed service costs</small></span><b>→</b></button></section></div></>
}
function vehicleName(data, id) { const v = data.vehicles.find(x => x.id === Number(id)); return v ? `${v.reg} · ${v.make} ${v.model}` : 'Vehicle removed' }

function VehiclesPage({ data, update, query, notify }) {
  const [editing, setEditing] = useState(null)
  const [draft, setDraft] = useState({})
  const open = v => { setEditing(v?.id || 0); setDraft(v ? { ...v } : { reg: '', make: '', model: '', year: new Date().getFullYear(), type: 'Hatchback', fuel: 'Petrol', ownerId: data.customers[0]?.id || '', status: 'Available', mileage: 0 }) }
  const save = e => { e.preventDefault(); const item = { ...draft, id: editing || uid(), ownerId: Number(draft.ownerId), year: Number(draft.year), mileage: Number(draft.mileage) }; if (editing) update('vehicles', data.vehicles.map(v => v.id === editing ? item : v)); else update('vehicles', [item, ...data.vehicles]); setEditing(null); notify(editing ? 'Vehicle updated' : 'Vehicle added') }
  const list = data.vehicles.filter(v => `${v.reg} ${v.make} ${v.model} ${v.type} ${v.fuel}`.toLowerCase().includes(query.toLowerCase()))
  return <><PageHead title="Vehicle inventory" desc="Register vehicles and manage their ownership and availability." action={<button className="primary" onClick={() => open()}><Plus size={17} /> Add vehicle</button>} /><div className="panel"><div className="panel-head"><div><h3>Registered vehicles</h3><p>{list.length} vehicles in your fleet</p></div></div><div className="table-wrap"><table><thead><tr><th>REGISTRATION / MODEL</th><th>TYPE</th><th>FUEL</th><th>OWNER</th><th>MILEAGE</th><th>STATUS</th><th>ACTIONS</th></tr></thead><tbody>{list.map(v => <tr key={v.id}><td className="id-cell">{v.reg}<small>{v.year} · {v.make} {v.model}</small></td><td>{v.type}</td><td>{v.fuel}</td><td>{data.customers.find(c => c.id === v.ownerId)?.name || 'Unassigned'}</td><td>{Number(v.mileage).toLocaleString('en-IN')} km</td><td><Status value={v.status} /></td><td><div className="row-actions"><button title="Edit" onClick={() => open(v)}><Pencil size={16} /></button><button title="Delete" onClick={() => { if (confirm(`Delete ${v.reg}?`)) { update('vehicles', data.vehicles.filter(x => x.id !== v.id)); notify('Vehicle deleted') } }}><Trash2 size={16} /></button></div></td></tr>)}{!list.length && <tr><td colSpan="7" className="empty">No matching vehicles.</td></tr>}</tbody></table></div></div>
    {editing !== null && <div className="modal-backdrop"><form className="modal" onSubmit={save}><div className="modal-head"><h3>{editing ? 'Edit vehicle' : 'Register vehicle'}</h3><button type="button" onClick={() => setEditing(null)}><X /></button></div><label>Registration number<input value={draft.reg} onChange={e => setDraft({ ...draft, reg: e.target.value.toUpperCase() })} placeholder="TN 38 AB 1234" required /></label><div className="form-grid"><label>Make<input value={draft.make} onChange={e => setDraft({ ...draft, make: e.target.value })} required /></label><label>Model<input value={draft.model} onChange={e => setDraft({ ...draft, model: e.target.value })} required /></label><label>Year<input type="number" min="1980" max="2035" value={draft.year} onChange={e => setDraft({ ...draft, year: e.target.value })} required /></label><label>Vehicle type<select value={draft.type} onChange={e => setDraft({ ...draft, type: e.target.value })}>{['Hatchback', 'Sedan', 'SUV', 'MUV', 'Truck', 'Two Wheeler', 'Other'].map(x => <option>{x}</option>)}</select></label><label>Fuel type<select value={draft.fuel} onChange={e => setDraft({ ...draft, fuel: e.target.value })}>{['Petrol', 'Diesel', 'Electric', 'Hybrid', 'CNG'].map(x => <option>{x}</option>)}</select></label><label>Owner<select value={draft.ownerId} onChange={e => setDraft({ ...draft, ownerId: e.target.value })}>{data.customers.map(c => <option value={c.id}>{c.name}</option>)}</select></label><label>Odometer (km)<input type="number" min="0" value={draft.mileage} onChange={e => setDraft({ ...draft, mileage: e.target.value })} /></label><label>Status<select value={draft.status} onChange={e => setDraft({ ...draft, status: e.target.value })}>{['Available', 'In Service', 'Unavailable'].map(x => <option>{x}</option>)}</select></label></div><div className="modal-actions"><button type="button" className="secondary" onClick={() => setEditing(null)}>Cancel</button><button className="primary">Save vehicle</button></div></form></div>}</>
}

function CustomersPage({ data, update, query, notify }) {
  const [editing, setEditing] = useState(null), [draft, setDraft] = useState({ name: '', phone: '', email: '' })
  const open = c => { setEditing(c?.id || 0); setDraft(c ? { ...c } : { name: '', phone: '', email: '' }) }
  const save = e => { e.preventDefault(); if (!/^\d{10}$/.test(draft.phone)) { notify('Enter a valid 10-digit phone number'); return } const item = { ...draft, id: editing || uid() }; update('customers', editing ? data.customers.map(c => c.id === editing ? item : c) : [item, ...data.customers]); setEditing(null); notify('Customer saved') }
  const list = data.customers.filter(c => `${c.name} ${c.phone} ${c.email}`.toLowerCase().includes(query.toLowerCase()))
  return <><PageHead title="Customers" desc="Maintain contact information for vehicle owners." action={<button className="primary" onClick={() => open()}><Plus size={17} /> Add customer</button>} /><div className="panel"><div className="panel-head"><div><h3>Customer directory</h3><p>{list.length} registered customers</p></div></div><div className="table-wrap"><table><thead><tr><th>CUSTOMER</th><th>PHONE</th><th>EMAIL</th><th>REGISTERED VEHICLES</th><th>ACTIONS</th></tr></thead><tbody>{list.map(c => <tr key={c.id}><td><div className="customer-cell"><div className="avatar soft">{c.name[0]}</div><b>{c.name}</b></div></td><td>{c.phone}</td><td>{c.email || '—'}</td><td>{data.vehicles.filter(v => v.ownerId === c.id).length}</td><td><div className="row-actions"><button onClick={() => open(c)}><Pencil size={16} /></button><button onClick={() => { if (confirm('Delete this customer? Vehicle ownership will remain as unassigned.')) { update('customers', data.customers.filter(x => x.id !== c.id)); notify('Customer deleted') } }}><Trash2 size={16} /></button></div></td></tr>)}{!list.length && <tr><td colSpan="5" className="empty">No customers found.</td></tr>}</tbody></table></div></div>
    {editing !== null && <div className="modal-backdrop"><form className="modal" onSubmit={save}><div className="modal-head"><h3>{editing ? 'Edit customer' : 'Add customer'}</h3><button type="button" onClick={() => setEditing(null)}><X /></button></div><label>Full name<input value={draft.name} onChange={e => setDraft({ ...draft, name: e.target.value })} required /></label><label>Phone number<input value={draft.phone} onChange={e => setDraft({ ...draft, phone: e.target.value })} required /></label><label>Email<input type="email" value={draft.email} onChange={e => setDraft({ ...draft, email: e.target.value })} /></label><div className="modal-actions"><button type="button" className="secondary" onClick={() => setEditing(null)}>Cancel</button><button className="primary">Save customer</button></div></form></div>}</>
}

function ServicesPage({ data, update, query, notify }) {
  const [editing, setEditing] = useState(null), [draft, setDraft] = useState({})
  const open = s => { setEditing(s?.id || 0); setDraft(s ? { ...s } : { vehicleId: data.vehicles[0]?.id || '', type: 'Periodic Service', date: new Date().toISOString().slice(0, 10), cost: '', status: 'Pending', notes: '' }) }
  const save = e => { e.preventDefault(); const item = { ...draft, id: editing || uid(), vehicleId: Number(draft.vehicleId), cost: Number(draft.cost) }; update('services', editing ? data.services.map(s => s.id === editing ? item : s) : [item, ...data.services]); setEditing(null); notify('Service record saved') }
  const list = data.services.filter(s => `${s.type} ${s.status} ${vehicleName(data, s.vehicleId)} ${s.notes}`.toLowerCase().includes(query.toLowerCase()))
  return <><PageHead title="Service records" desc="Schedule, track and maintain each vehicle's service history." action={<button className="primary" onClick={() => open()}><Plus size={17} /> Add service record</button>} /><div className="panel"><div className="panel-head"><div><h3>Maintenance history</h3><p>{list.length} service records</p></div></div><div className="table-wrap"><table><thead><tr><th>RECORD</th><th>VEHICLE</th><th>SERVICE TYPE</th><th>DATE</th><th>COST</th><th>STATUS</th><th>ACTIONS</th></tr></thead><tbody>{list.map(s => <tr key={s.id}><td className="id-cell">#{s.id}</td><td>{vehicleName(data, s.vehicleId)}</td><td>{s.type}<small>{s.notes}</small></td><td>{s.date}</td><td className="amount">{money(s.cost)}</td><td><Status value={s.status} /></td><td><div className="row-actions"><button onClick={() => open(s)}><Pencil size={16} /></button><button onClick={() => { if (confirm('Delete this service record?')) { update('services', data.services.filter(x => x.id !== s.id)); notify('Service record deleted') } }}><Trash2 size={16} /></button></div></td></tr>)}{!list.length && <tr><td colSpan="7" className="empty">No service records found.</td></tr>}</tbody></table></div></div>
    {editing !== null && <div className="modal-backdrop"><form className="modal" onSubmit={save}><div className="modal-head"><h3>{editing ? 'Edit service record' : 'Add service record'}</h3><button type="button" onClick={() => setEditing(null)}><X /></button></div><label>Vehicle<select value={draft.vehicleId} onChange={e => setDraft({ ...draft, vehicleId: e.target.value })}>{data.vehicles.map(v => <option value={v.id}>{v.reg} — {v.make} {v.model}</option>)}</select></label><label>Service type<input value={draft.type} onChange={e => setDraft({ ...draft, type: e.target.value })} required /></label><div className="form-grid"><label>Service date<input type="date" value={draft.date} onChange={e => setDraft({ ...draft, date: e.target.value })} required /></label><label>Cost (₹)<input type="number" min="0" value={draft.cost} onChange={e => setDraft({ ...draft, cost: e.target.value })} required /></label></div><label>Status<select value={draft.status} onChange={e => setDraft({ ...draft, status: e.target.value })}>{['Pending', 'In Progress', 'Completed'].map(x => <option>{x}</option>)}</select></label><label>Notes<input value={draft.notes} onChange={e => setDraft({ ...draft, notes: e.target.value })} /></label><div className="modal-actions"><button type="button" className="secondary" onClick={() => setEditing(null)}>Cancel</button><button className="primary">Save record</button></div></form></div>}</>
}

function PaymentsPage({ data, query }) {
  const rows = data.services.filter(s => s.status === 'Completed' && `${s.type} ${vehicleName(data, s.vehicleId)}`.toLowerCase().includes(query.toLowerCase()))
  const total = rows.reduce((a, s) => a + Number(s.cost), 0)
  return <><PageHead title="Service payments" desc="Review charges recorded for completed maintenance work." /><div className="stats-grid"><Stat label="Completed invoices" value={rows.length} sub="Based on filtered records" Icon={Receipt} accent="blue" /><Stat label="Total service charges" value={money(total)} sub="Completed service records" Icon={CircleDollarSign} accent="green" /><Stat label="Vehicles serviced" value={new Set(rows.map(s => s.vehicleId)).size} sub="Unique vehicles" Icon={CarFront} accent="purple" /><Stat label="Payment records" value={rows.length} sub="Service cost entries" Icon={CreditCard} accent="orange" /></div><div className="panel"><div className="panel-head"><div><h3>Completed service invoices</h3><p>Costs from completed service records</p></div><button className="secondary" onClick={() => window.print()}><Printer size={16} /> Print</button></div><div className="table-wrap"><table><thead><tr><th>RECORD</th><th>VEHICLE</th><th>SERVICE</th><th>DATE</th><th>AMOUNT</th><th>PAYMENT STATUS</th></tr></thead><tbody>{rows.map(s => <tr key={s.id}><td className="id-cell">#{s.id}</td><td>{vehicleName(data, s.vehicleId)}</td><td>{s.type}</td><td>{s.date}</td><td className="amount">{money(s.cost)}</td><td><Status value="Completed" /></td></tr>)}{!rows.length && <tr><td colSpan="6" className="empty">No completed service invoices found.</td></tr>}</tbody></table></div><div className="panel-head"><b>Total: {money(total)}</b></div></div></>
}


export default App
