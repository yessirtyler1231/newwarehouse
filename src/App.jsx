import React, { useState, useEffect, useMemo } from 'react';
import {
  Layers,
  Search,
  User,
  Bell,
  MapPin,
  X,
  Package,
  Plus,
  Download,
  Upload,
  Edit3,
  Trash2,
  Printer,
  CheckCircle,
  AlertTriangle,
  Sliders,
  Settings,
  Shield,
  RefreshCw
} from 'lucide-react';

// ============================================================================
// BARCODE SVG GENERATOR
// ============================================================================
function BarcodeSvg({ value, width = 220, height = 70 }) {
  const bars = useMemo(() => {
    let hash = 0;
    const str = String(value || 'RACKFLOW');
    for (let i = 0; i < str.length; i++) {
      hash = (hash << 5) - hash + str.charCodeAt(i);
      hash |= 0;
    }
    const pattern = [];
    let currentX = 10;
    for (let i = 0; i < 28; i++) {
      const w = (Math.abs(hash + i * 17) % 3) + 1;
      const space = (Math.abs(hash + i * 31) % 3) + 1;
      pattern.push({ x: currentX, width: w });
      currentX += w + space;
    }
    return pattern;
  }, [value]);

  return (
    <div className="flex flex-col items-center bg-white p-2 rounded border border-sky-200 select-none">
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-hidden">
        <rect width={width} height={height} fill="#ffffff" />
        {bars.map((bar, idx) => (
          <rect key={idx} x={bar.x * 2.2} y="8" width={bar.width * 2} height={height - 24} fill="#0369a1" />
        ))}
        <text x={width / 2} y={height - 6} fontSize="11" fontFamily="monospace" fontWeight="bold" textAnchor="middle" fill="#0369a1">
          {value}
        </text>
      </svg>
    </div>
  );
}

// ============================================================================
// INITIAL DATA & STRUCTURES
// ============================================================================
const buildShelves = (code, count = 8) =>
  Array.from({ length: count }, (_, idx) => `${code}-${idx + 1}`);

const INITIAL_ISLES = [
  { id: 'is-aa', zone: 'Group A', code: 'AA', name: 'Row AA', shelves: buildShelves('AA', 8) },
  { id: 'is-ab', zone: 'Group A', code: 'AB', name: 'Row AB', shelves: buildShelves('AB', 8) },
  { id: 'is-ac', zone: 'Group A', code: 'AC', name: 'Row AC', shelves: buildShelves('AC', 8) },
  { id: 'is-ad', zone: 'Group A', code: 'AD', name: 'Row AD', shelves: buildShelves('AD', 8) }
];

const INITIAL_PRODUCTS = [
  {
    id: 'p-1',
    name: '11oz Orca White Sublimation Mug (Case of 36)',
    sku: 'MUG-11W-ORCA',
    barcode: '885012345601',
    category: 'Drinkware',
    isle: 'AA',
    shelf: 'AA-1',
    quantity: 120,
    maxCapacity: 150,
    unit: 'boxes',
    low_stock_threshold: 20,
    notes: 'AAA grade Orca coating'
  },
  {
    id: 'p-2',
    name: 'Sublimation Baby Bodysuit White (6-12 Months)',
    sku: 'TEX-BBY-612',
    barcode: '885012345602',
    category: 'Textiles',
    isle: 'AB',
    shelf: 'AB-4',
    quantity: 35,
    maxCapacity: 100,
    unit: 'pcs',
    low_stock_threshold: 15,
    notes: 'Soft touch cotton blend'
  },
  {
    id: 'p-3',
    name: 'iPhone 16 Pro 2D Sublimation Case (Black TPU)',
    sku: 'PHN-IP16P',
    barcode: '885012345603',
    category: 'Phone Cases',
    isle: 'AC',
    shelf: 'AC-2',
    quantity: 48,
    maxCapacity: 80,
    unit: 'pcs',
    low_stock_threshold: 15,
    notes: 'Includes gloss white aluminium insert'
  },
  {
    id: 'p-4',
    name: 'Cold Peel DTF PET Film Roll 60cm x 100m',
    sku: 'DTF-FLM-60',
    barcode: '885012345604',
    category: 'DTF Supplies',
    isle: 'AD',
    shelf: 'AD-1',
    quantity: 16,
    maxCapacity: 30,
    unit: 'rolls',
    low_stock_threshold: 5,
    notes: 'Double-sided matte anti-slip'
  },
  {
    id: 'p-5',
    name: '20oz Skinny Straight Stainless Tumbler + Straw',
    sku: 'TUM-20S-WHT',
    barcode: '885012345609',
    category: 'Drinkware',
    isle: 'AB',
    shelf: 'AB-1',
    quantity: 12,
    maxCapacity: 60,
    unit: 'pcs',
    low_stock_threshold: 18,
    notes: 'Low stock warning'
  }
];

const INITIAL_USERS = [
  { id: 'u-admin', name: 'Sarah Jenkins', role: 'Admin', title: 'Warehouse Operations Manager' },
  { id: 'u-sup', name: 'Marcus Vance', role: 'Supervisor', title: 'Shift Supervisor' },
  { id: 'u-staff-1', name: 'Liam Carter', role: 'Warehouse Staff', title: 'Picking & Packing Associate' }
];

const STORAGE_KEYS = {
  ISLES: 'rackflow_wms_isles_v8',
  PRODUCTS: 'rackflow_wms_products_v8',
  USERS: 'rackflow_wms_users_v8',
  ACTIVE_USER: 'rackflow_wms_active_user_v8',
  REQUESTS: 'rackflow_wms_requests_v8',
  ACTIVITIES: 'rackflow_wms_activities_v8'
};

export default function App() {
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.USERS);
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  const [activeUserId, setActiveUserId] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.ACTIVE_USER);
    return saved || 'u-admin';
  });

  const currentUser = useMemo(
    () => users.find((u) => u.id === activeUserId) || users[0],
    [users, activeUserId]
  );

  const permissions = useMemo(() => {
    const role = currentUser.role;
    return {
      isAdmin: role === 'Admin',
      isSupervisor: role === 'Admin' || role === 'Supervisor',
      canEdit: role === 'Admin' || role === 'Supervisor',
      isStaff: role === 'Warehouse Staff'
    };
  }, [currentUser]);

  const [isles, setIsles] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.ISLES);
    return saved ? JSON.parse(saved) : INITIAL_ISLES;
  });

  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [requests, setRequests] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.REQUESTS);
    return saved ? JSON.parse(saved) : [];
  });

  const [activities, setActivities] = useState([
    { id: 'act-1', timestamp: '2026-06-06 09:12', userName: 'System', action: 'Live Auto-Sync Initialized', sku: 'SYSTEM', shelf: 'ALL' }
  ]);

  // Navigation & UI States
  const [activeTab, setActiveTab] = useState('map'); // map, inventory, requests, settings
  const [selectedZone, setSelectedZone] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [mapZoom, setMapZoom] = useState(1);
  const [autoRefreshActive, setAutoRefreshActive] = useState(true);
  
  // Modals & Interactive States
  const [inspectedShelf, setInspectedShelf] = useState(null);
  const [productModalState, setProductModalState] = useState({ open: false, product: null });
  const [editRackModal, setEditRackModal] = useState({ open: false, isle: null });
  const [labelPrintModal, setLabelPrintModal] = useState({ open: false, product: null });
  const [csvImportModal, setCsvImportModal] = useState(false);
  const [csvText, setCsvText] = useState('');
  const [newIsleCode, setNewIsleCode] = useState('');
  const [newIsleName, setNewIsleName] = useState('');
  const [newIsleCount, setNewIsleCount] = useState(8);
  const [toast, setToast] = useState(null);

  // Persistence
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.ISLES, JSON.stringify(isles)); }, [isles]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products)); }, [products]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.REQUESTS, JSON.stringify(requests)); }, [requests]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.ACTIVE_USER, activeUserId); }, [activeUserId]);

  // Live Auto-Refresh Polling Simulation
  useEffect(() => {
    if (!autoRefreshActive) return;
    const interval = setInterval(() => {
      setActivities(prev => [
        {
          id: `act-${Date.now()}`,
          timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
          userName: 'Auto-Sync Poll',
          action: 'Refreshed inventory telemetry & stock levels',
          sku: 'SYSTEM',
          shelf: 'ONLINE'
        },
        ...prev.slice(0, 15)
      ]);
    }, 15000);
    return () => clearInterval(interval);
  }, [autoRefreshActive]);

  const notify = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3800);
  };

  const logActivity = (action, sku, shelf) => {
    const newAct = {
      id: `act-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
      userName: currentUser.name,
      action,
      sku,
      shelf
    };
    setActivities((prev) => [newAct, ...prev]);
  };

  // Warehouse KPIs
  const warehouseStats = useMemo(() => {
    let totalUnits = 0;
    let healthy = 0;
    let low = 0;
    let out = 0;
    let totalShelves = 0;
    let filledShelvesSet = new Set();
    let totalCapacitySum = 0;
    let currentCapacitySum = 0;

    isles.forEach(i => totalShelves += i.shelves.length);

    products.forEach(p => {
      totalUnits += p.quantity;
      if (p.shelf) filledShelvesSet.add(p.shelf.toUpperCase());
      if (p.quantity === 0) out++;
      else if (p.quantity <= p.low_stock_threshold) low++;
      else healthy++;

      const cap = p.maxCapacity || 100;
      totalCapacitySum += cap;
      currentCapacitySum += Math.min(p.quantity, cap);
    });

    const emptyShelves = Math.max(0, totalShelves - filledShelvesSet.size);
    const capacityPct = totalCapacitySum > 0 ? Math.round((currentCapacitySum / totalCapacitySum) * 100) : 0;

    return {
      totalProducts: products.length,
      totalUnits,
      emptyShelves,
      lowStock: low,
      outOfStock: out,
      healthyStock: healthy,
      capacityPct,
      pendingRequests: requests.filter(r => r.status === 'PENDING').length
    };
  }, [products, isles, requests]);

  // Filtered Products
  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.barcode.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.shelf && p.shelf.toLowerCase().includes(q)) ||
        (p.isle && p.isle.toLowerCase().includes(q));

      if (!matchSearch) return false;
      if (statusFilter === 'HEALTHY') return p.quantity > p.low_stock_threshold;
      if (statusFilter === 'LOW') return p.quantity > 0 && p.quantity <= p.low_stock_threshold;
      if (statusFilter === 'OUT') return p.quantity === 0;
      return true;
    });
  }, [products, searchQuery, statusFilter]);

  // Handle Request No Stock (Staff Action)
  const handleRequestNoStock = (product) => {
    if (requests.some(r => r.productId === product.id && r.status === 'PENDING')) {
      notify('A zero stock request is already pending for this item.', 'info');
      return;
    }
    const newReq = {
      id: `req-${Date.now()}`,
      productId: product.id,
      productName: product.name,
      sku: product.sku,
      shelf: product.shelf || 'Unassigned',
      requestedBy: `${currentUser.name} (${currentUser.role})`,
      status: 'PENDING',
      date: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };
    setRequests(prev => [newReq, ...prev]);
    logActivity(`Requested No Stock for ${product.sku}`, product.sku, product.shelf);
    notify(`Zero stock request sent to Admin successfully!`);
  };

  // Handle Accept Request (Admin/Supervisor)
  const handleAcceptRequest = (reqId) => {
    const req = requests.find(r => r.id === reqId);
    if (!req) return;

    setProducts(prev => prev.map(p => {
      if (p.id === req.productId) {
        return { ...p, quantity: 0, isle: '', shelf: '' };
      }
      return p;
    }));

    setRequests(prev => prev.map(r => r.id === reqId ? { ...r, status: 'ACCEPTED' } : r));
    logActivity(`Accepted Zero Stock Request for ${req.sku}`, req.sku, 'Cleared');
    notify(`Request accepted: ${req.sku} stock set to 0 and shelf cleared.`);
  };

  // Handle Reject Request (Admin/Supervisor)
  const handleRejectRequest = (reqId) => {
    setRequests(prev => prev.map(r => r.id === reqId ? { ...r, status: 'REJECTED' } : r));
    notify('Request rejected.');
  };

  // Handle Add Isle / Rack
  const handleAddIsle = (e) => {
    e.preventDefault();
    if (!newIsleCode.trim()) return;
    const code = newIsleCode.trim().toUpperCase();
    if (isles.some(i => i.code === code)) {
      notify('Aisle code already exists!', 'info');
      return;
    }
    const shelfCount = Number(newIsleCount) || 8;
    const newIsleObj = {
      id: `is-${Date.now()}`,
      zone: `Group ${code.charAt(0)}`,
      code,
      name: newIsleName.trim() || `Row ${code}`,
      shelves: buildShelves(code, shelfCount)
    };
    setIsles(prev => [...prev, newIsleObj]);
    setNewIsleCode('');
    setNewIsleName('');
    notify(`Successfully created Racking Bay ${code} with ${shelfCount} shelves!`);
  };

  // Delete Rack
  const handleDeleteIsle = (isleId, isleCode) => {
    if (!permissions.canEdit) {
      notify('Permission denied.', 'info');
      return;
    }
    if (window.confirm(`Are you sure you want to delete Rack ${isleCode}?`)) {
      setIsles(prev => prev.filter(i => i.id !== isleId));
      logActivity(`Deleted Rack Bay ${isleCode}`, 'SYSTEM', isleCode);
      notify(`Racking bay ${isleCode} deleted successfully.`);
      setInspectedShelf(null);
    }
  };

  // CSV Export
  const handleExportCSV = () => {
    const headers = ['Name', 'SKU', 'Barcode', 'Category', 'Aisle', 'Shelf', 'Quantity', 'MaxCapacity', 'Unit', 'LowStockThreshold', 'Notes'];
    const rows = products.map(p => [
      `"${(p.name || '').replace(/"/g, '""')}"`,
      `"${p.sku}"`,
      `"${p.barcode || ''}"`,
      `"${p.category}"`,
      `"${p.isle}"`,
      `"${p.shelf}"`,
      p.quantity,
      p.maxCapacity || 100,
      `"${p.unit}"`,
      p.low_stock_threshold,
      `"${(p.notes || '').replace(/"/g, '""')}"`
    ]);
    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `rackflow_inventory_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    notify('Inventory successfully exported to CSV');
  };

  // CSV Import
  const handleImportCSV = () => {
    try {
      const lines = csvText.trim().split('\n');
      if (lines.length < 2) {
        notify('CSV data is empty or invalid format', 'info');
        return;
      }
      let addedCount = 0;
      for (let i = 1; i < lines.length; i++) {
        const cols = lines[i].split(',').map(c => c.replace(/^"|"$/g, '').trim());
        if (cols.length >= 7) {
          const [name, sku, barcode, category, isle, shelf, qty, maxCap, unit, thresh, notes] = cols;
          const newProd = {
            id: `p-${Date.now()}-${i}`,
            name: name || 'Imported Item',
            sku: sku || `SKU-${i}`,
            barcode: barcode || '',
            category: category || 'General',
            isle: isle || 'AA',
            shelf: shelf || 'AA-1',
            quantity: Number(qty) || 10,
            maxCapacity: Number(maxCap) || 100,
            unit: unit || 'pcs',
            low_stock_threshold: Number(thresh) || 10,
            notes: notes || ''
          };
          setProducts(prev => [newProd, ...prev]);
          addedCount++;
        }
      }
      logActivity(`Imported ${addedCount} products via CSV`, 'BULK', 'CSV Import');
      notify(`Successfully imported ${addedCount} products!`);
      setCsvImportModal(false);
      setCsvText('');
    } catch (err) {
      notify('Error parsing CSV format. Please verify columns.', 'info');
    }
  };

  const zoneGroups = useMemo(() => {
    const groups = new Map();
    isles.forEach((isle) => {
      const z = isle.zone || `Group ${isle.code.charAt(0)}`;
      if (!groups.has(z)) groups.set(z, []);
      groups.get(z).push(isle);
    });
    return Array.from(groups.entries());
  }, [isles]);

  const visibleZoneGroups = useMemo(() => {
    if (selectedZone === 'ALL') return zoneGroups;
    return zoneGroups.filter(([zoneName]) => zoneName === selectedZone);
  }, [zoneGroups, selectedZone]);

  return (
    <div className="min-h-screen font-sans antialiased flex flex-col bg-sky-50 text-slate-900">
      
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-sky-900 text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-sky-700 text-sm font-semibold">
          <span className={`w-3 h-3 rounded-full ${toast.type === 'info' ? 'bg-sky-400' : 'bg-emerald-400'}`} />
          <span>{toast.msg}</span>
        </div>
      )}

      {/* Top Navbar */}
      <header className="bg-gradient-to-r from-sky-950 via-sky-900 to-indigo-950 text-white border-b border-sky-800 sticky top-0 z-30 shadow-md">
        <div className="max-w-[1680px] mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-600 flex items-center justify-center shadow-inner">
              <Layers className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg tracking-tight">RackFlow WMS</span>
                <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-sky-500/20 text-sky-200 border border-sky-400/30">
                  {currentUser.role}
                </span>
              </div>
              <p className="text-[11px] text-sky-300 hidden sm:block">
                High-Performance Enterprise Warehouse System
              </p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="flex items-center bg-sky-900/90 p-1 rounded-xl border border-sky-800 overflow-x-auto max-w-full">
            <button
              onClick={() => setActiveTab('map')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${activeTab === 'map' ? 'bg-sky-600 text-white shadow' : 'text-sky-200 hover:text-white'}`}
            >
              🗺️ Map ({isles.length})
            </button>
            <button
              onClick={() => setActiveTab('inventory')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${activeTab === 'inventory' ? 'bg-sky-600 text-white shadow' : 'text-sky-200 hover:text-white'}`}
            >
              📦 Inventory ({products.length})
            </button>
            <button
              onClick={() => setActiveTab('requests')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition relative ${activeTab === 'requests' ? 'bg-sky-600 text-white shadow' : 'text-sky-200 hover:text-white'}`}
            >
              🔔 Notifications {warehouseStats.pendingRequests > 0 && <span className="ml-1.5 px-1.5 py-0.2 bg-rose-500 text-white text-[10px] rounded-full">{warehouseStats.pendingRequests}</span>}
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${activeTab === 'settings' ? 'bg-sky-600 text-white shadow' : 'text-sky-200 hover:text-white'}`}
            >
              ⚙️ Settings &amp; Setup
            </button>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setAutoRefreshActive(!autoRefreshActive)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition ${autoRefreshActive ? 'bg-emerald-900/50 text-emerald-300 border-emerald-700' : 'bg-sky-900 text-sky-300 border-sky-700'}`}
              title="Toggle Live Auto-Refresh Polling"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${autoRefreshActive ? 'animate-spin' : ''}`} />
              <span>{autoRefreshActive ? 'Auto-Sync On' : 'Paused'}</span>
            </button>

            {permissions.canEdit && (
              <button
                onClick={() => setCsvImportModal(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-900 hover:bg-sky-800 text-xs font-bold text-sky-200 border border-sky-700 transition"
              >
                <Upload className="w-3.5 h-3.5 text-sky-300" />
                <span>Import CSV</span>
              </button>
            )}

            <button
              onClick={handleExportCSV}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-900 hover:bg-sky-800 text-xs font-bold text-sky-200 border border-sky-700 transition"
            >
              <Download className="w-3.5 h-3.5 text-emerald-300" />
              <span>Export CSV</span>
            </button>

            <div className="flex items-center gap-2 bg-sky-900 border border-sky-700 rounded-xl px-3 py-1.5">
              <User className="w-4 h-4 text-sky-300 shrink-0" />
              <select
                aria-label="Switch Active User"
                value={activeUserId}
                onChange={(e) => setActiveUserId(e.target.value)}
                className="bg-transparent text-xs font-semibold text-white focus:outline-none cursor-pointer"
              >
                {users.map((u) => (
                  <option key={u.id} value={u.id} className="bg-sky-950 text-white">
                    {u.name} ({u.role})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </header>

      {/* KPI Overview Bar */}
      <div className="bg-white border-b border-sky-200 shadow-2xs">
        <div className="max-w-[1680px] mx-auto px-4 sm:px-6 py-3 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
          <div className="bg-sky-50/70 p-2.5 rounded-xl border border-sky-200">
            <div className="text-[11px] font-bold text-sky-700">Total Products</div>
            <div className="text-base font-extrabold text-slate-900">{warehouseStats.totalProducts} SKUs</div>
          </div>
          <div className="bg-sky-50/70 p-2.5 rounded-xl border border-sky-200">
            <div className="text-[11px] font-bold text-sky-700">Stored Units</div>
            <div className="text-base font-extrabold text-sky-700">{warehouseStats.totalUnits.toLocaleString()}</div>
          </div>
          <div className="bg-sky-50/70 p-2.5 rounded-xl border border-sky-200">
            <div className="text-[11px] font-bold text-sky-700">Warehouse Capacity</div>
            <div className="text-base font-extrabold text-slate-900 flex items-center gap-2">
              <span>{warehouseStats.capacityPct}%</span>
              <div className="flex-1 h-2 bg-sky-200 rounded-full overflow-hidden max-w-[60px]">
                <div className="h-full rounded-full bg-sky-600" style={{ width: `${warehouseStats.capacityPct}%` }} />
              </div>
            </div>
          </div>
          <div className="bg-sky-50/70 p-2.5 rounded-xl border border-sky-200">
            <div className="text-[11px] font-bold text-sky-700">Empty Shelves</div>
            <div className="text-base font-extrabold text-slate-700">{warehouseStats.emptyShelves} Bins</div>
          </div>
          <div
            onClick={() => { setStatusFilter('LOW'); setActiveTab('inventory'); }}
            className="bg-sky-50/70 p-2.5 rounded-xl border border-sky-200 cursor-pointer hover:border-amber-400 transition"
            title="Click to filter low stock items"
          >
            <div className="text-[11px] font-bold text-sky-700">Low Stock (Click)</div>
            <div className="text-base font-extrabold text-amber-700">{warehouseStats.lowStock} Items</div>
          </div>
          <div
            onClick={() => { setStatusFilter('OUT'); setActiveTab('inventory'); }}
            className="bg-sky-50/70 p-2.5 rounded-xl border border-sky-200 cursor-pointer hover:border-rose-400 transition"
            title="Click to filter out of stock items"
          >
            <div className="text-[11px] font-bold text-sky-700">Out of Stock (Click)</div>
            <div className="text-base font-extrabold text-rose-600">{warehouseStats.outOfStock} Items</div>
          </div>
        </div>
      </div>

      <main className="flex-1 max-w-[1680px] w-full mx-auto px-4 sm:px-6 py-6 space-y-6">

        {/* ================================================================== */}
        {/* TAB 1: INTERACTIVE INDUSTRIAL RACKING MAP */}
        {/* ================================================================== */}
        {activeTab === 'map' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-sky-200 p-4 sm:p-5 shadow-2xs flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3 flex-1">
                <div className="relative flex-1 min-w-[240px]">
                  <Search className="w-4 h-4 text-sky-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search SKU, name, or shelf (e.g. AA-1)..."
                    className="w-full pl-10 pr-9 py-2 text-sm bg-sky-50/50 border border-sky-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                  />
                  {searchQuery && (
                    <button onClick={() => setSearchQuery('')} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-sky-400 hover:text-sky-600 text-xs">✕</button>
                  )}
                </div>
                <div className="flex items-center gap-1.5 bg-sky-100/60 p-1 rounded-xl border border-sky-200">
                  {['ALL', 'Group A', 'Group B', 'Group C'].map((zone) => (
                    <button
                      key={zone}
                      onClick={() => setSelectedZone(zone)}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition ${selectedZone === zone ? 'bg-sky-700 text-white shadow-2xs' : 'text-sky-800 hover:text-sky-950'}`}
                    >
                      {zone}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => setMapZoom(z => Math.max(0.75, z - 0.1))} className="px-3 py-1.5 bg-sky-100 hover:bg-sky-200 text-sky-900 rounded-xl text-xs font-bold">Zoom -</button>
                <span className="text-xs font-bold w-12 text-center text-sky-900">{Math.round(mapZoom * 100)}%</span>
                <button onClick={() => setMapZoom(z => Math.min(1.3, z + 0.1))} className="px-3 py-1.5 bg-sky-100 hover:bg-sky-200 text-sky-900 rounded-xl text-xs font-bold">Zoom +</button>
              </div>
            </div>

            {/* Realistic Industrial Racking Visualizer Grid */}
            <div className="bg-white rounded-2xl border border-sky-200 p-6 shadow-2xs overflow-x-auto">
              <div style={{ transform: `scale(${mapZoom})`, transformOrigin: 'top left', transition: 'transform 0.2s ease' }} className="space-y-8 min-w-[920px]">
                {visibleZoneGroups.map(([zoneName, zoneIsles]) => (
                  <div key={zoneName} className="space-y-4">
                    <div className="flex items-center justify-between border-b-2 border-sky-200 pb-2">
                      <h3 className="text-sm font-black uppercase tracking-wider text-sky-950 flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-sky-600" />
                        <span>{zoneName} Industrial Racking Bays</span>
                      </h3>
                      <span className="text-xs font-bold text-sky-700">{zoneIsles.length} Heavy-Duty Racks Configured</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                      {zoneIsles.map((isle) => (
                        <div key={isle.id} className="bg-gradient-to-b from-sky-950 to-indigo-950 text-white border-2 border-sky-800 rounded-2xl p-4 shadow-xl space-y-3 relative overflow-hidden">
                          {/* Industrial Racking Frame Header */}
                          <div className="flex items-center justify-between border-b border-sky-800/80 pb-2">
                            <span className="font-black text-xs text-sky-300 tracking-wider flex items-center gap-1.5">
                              <span className="w-2.5 h-2.5 rounded-sm bg-sky-500 shadow-inner" />
                              RACK {isle.code} ({isle.name})
                            </span>
                            
                            {/* Edit / Delete Rack Buttons */}
                            {permissions.canEdit && (
                              <div className="flex items-center gap-1">
                                <button
                                  onClick={() => setEditRackModal({ open: true, isle })}
                                  className="p-1 text-sky-300 hover:text-white bg-sky-900/60 hover:bg-sky-800 rounded text-[10px] font-bold px-1.5"
                                  title="Edit Rack Name or Shelves"
                                >
                                  Edit
                                </button>
                                <button
                                  onClick={() => handleDeleteIsle(isle.id, isle.code)}
                                  className="p-1 text-rose-300 hover:text-white bg-rose-950/60 hover:bg-rose-900 rounded text-[10px] font-bold px-1.5"
                                  title="Delete Entire Rack"
                                >
                                  Del
                                </button>
                              </div>
                            )}
                          </div>

                          {/* Racking Shelves Structure */}
                          <div className="space-y-2">
                            {isle.shelves.map((shelfName) => {
                              const itemOnShelf = products.find(p => p.isle === isle.code && p.shelf && p.shelf.toUpperCase() === shelfName.toUpperCase());
                              const isInspected = inspectedShelf && inspectedShelf.isleCode === isle.code && inspectedShelf.shelfName === shelfName;

                              let shelfBg = 'bg-sky-900/60 border-sky-800 text-sky-200 hover:border-sky-400';
                              let beamColor = 'bg-sky-700';
                              if (itemOnShelf) {
                                if (itemOnShelf.quantity === 0) {
                                  shelfBg = 'bg-rose-950/40 border-rose-600/80 text-rose-200';
                                  beamColor = 'bg-rose-600';
                                } else if (itemOnShelf.quantity <= itemOnShelf.low_stock_threshold) {
                                  shelfBg = 'bg-amber-950/40 border-amber-500/80 text-amber-200';
                                  beamColor = 'bg-amber-500';
                                } else {
                                  shelfBg = 'bg-sky-900/90 border-sky-500/80 text-white';
                                  beamColor = 'bg-sky-500';
                                }
                              }

                              return (
                                <button
                                  key={shelfName}
                                  onClick={() => setInspectedShelf({ isleCode: isle.code, shelfName })}
                                  className={`w-full p-2.5 rounded-xl border-2 text-left transition flex items-center justify-between relative group shadow-sm ${shelfBg} ${isInspected ? 'ring-2 ring-sky-300 ring-offset-2 ring-offset-sky-950' : ''}`}
                                >
                                  {/* Industrial Steel Beam Indicator */}
                                  <div className={`absolute left-0 top-0 bottom-0 w-1.5 rounded-l-lg ${beamColor}`} />
                                  <div className="pl-2 space-y-0.5 flex-1 truncate">
                                    <div className="flex items-center justify-between">
                                      <span className="font-black text-xs tracking-wide">{shelfName}</span>
                                      {itemOnShelf && (
                                        <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-black/40 text-sky-200">
                                          {itemOnShelf.quantity} {itemOnShelf.unit}
                                        </span>
                                      )}
                                    </div>
                                    {itemOnShelf ? (
                                      <div className="text-[11px] font-bold truncate text-sky-100">{itemOnShelf.sku}</div>
                                    ) : (
                                      <div className="text-[10px] text-sky-400 italic">Empty Racking Bin</div>
                                    )}
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Shelf Inspection Drawer */}
            {inspectedShelf && (
              <div className="bg-white rounded-2xl border-2 border-sky-300 p-6 shadow-2xl space-y-4">
                <div className="flex items-center justify-between border-b border-sky-100 pb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-sky-600 text-white flex items-center justify-center font-black text-sm shadow">
                      {inspectedShelf.isleCode}
                    </div>
                    <div>
                      <h4 className="font-black text-base text-slate-900">Racking Shelf Bin: {inspectedShelf.shelfName}</h4>
                      <p className="text-xs text-sky-700">Industrial Bay {inspectedShelf.isleCode} • Multi-tier Beam</p>
                    </div>
                  </div>
                  <button onClick={() => setInspectedShelf(null)} className="p-2 text-slate-400 hover:text-slate-700 rounded-lg">✕</button>
                </div>

                {(() => {
                  const productInBin = products.find(p => p.isle === inspectedShelf.isleCode && p.shelf && p.shelf.toUpperCase() === inspectedShelf.shelfName.toUpperCase());
                  if (!productInBin) {
                    return (
                      <div className="py-8 text-center space-y-3">
                        <Package className="w-10 h-10 text-sky-300 mx-auto" />
                        <p className="text-sm font-bold text-slate-600">This racking bin is currently empty.</p>
                        {permissions.canEdit && (
                          <button
                            onClick={() => setProductModalState({ open: true, product: { isle: inspectedShelf.isleCode, shelf: inspectedShelf.shelfName, quantity: 50, maxCapacity: 100, unit: 'pcs', low_stock_threshold: 10 } })}
                            className="px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-bold transition shadow"
                          >
                            + Assign Product to Racking Bin
                          </button>
                        )}
                      </div>
                    );
                  }

                  return (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                      <div className="space-y-2">
                        <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-sky-100 text-sky-800 border border-sky-200">
                          {productInBin.category}
                        </span>
                        <h5 className="font-extrabold text-lg text-slate-900">{productInBin.name}</h5>
                        <p className="text-xs text-sky-700 font-mono">SKU: {productInBin.sku}</p>
                        <p className="text-xs text-slate-600">{productInBin.notes}</p>
                      </div>

                      <div className="flex flex-col items-center justify-center bg-sky-50 p-4 rounded-2xl border border-sky-200 space-y-2">
                        <div className="text-xs font-bold text-sky-800">Current Stock Quantity</div>
                        <div className="text-3xl font-black text-sky-900">{productInBin.quantity} <span className="text-sm font-bold text-sky-700">{productInBin.unit}</span></div>
                        
                        {/* Role-based actions */}
                        {permissions.canEdit ? (
                          <div className="flex items-center gap-2 pt-2">
                            <button
                              onClick={() => {
                                setProducts(prev => prev.map(p => p.id === productInBin.id ? { ...p, quantity: Math.max(0, p.quantity - 1) } : p));
                                logActivity('Removed 1 unit via Map Inspector', productInBin.sku, productInBin.shelf);
                              }}
                              className="px-3 py-1.5 bg-white border border-sky-300 hover:bg-sky-100 text-sky-900 rounded-xl text-xs font-bold shadow-2xs"
                            >
                              -1 Pick
                            </button>
                            <button
                              onClick={() => {
                                setProducts(prev => prev.map(p => p.id === productInBin.id ? { ...p, quantity: p.quantity + 1 } : p));
                                logActivity('Added 1 unit via Map Inspector', productInBin.sku, productInBin.shelf);
                              }}
                              className="px-3 py-1.5 bg-white border border-sky-300 hover:bg-sky-100 text-sky-900 rounded-xl text-xs font-bold shadow-2xs"
                            >
                              +1 Restock
                            </button>
                            <button
                              onClick={() => {
                                setProducts(prev => prev.map(p => p.id === productInBin.id ? { ...p, isle: '', shelf: '', quantity: 0 } : p));
                                logActivity('Removed product from racking shelf', productInBin.sku, inspectedShelf.shelfName);
                                notify(`Removed ${productInBin.sku} from shelf ${inspectedShelf.shelfName}`);
                                setInspectedShelf(null);
                              }}
                              className="px-3 py-1.5 bg-rose-50 border border-rose-300 text-rose-700 hover:bg-rose-100 rounded-xl text-xs font-bold"
                              title="Remove product from this rack bin"
                            >
                              Clear Bin 🗑️
                            </button>
                          </div>
                        ) : (
                          // Warehouse Staff Request No Stock Button
                          <div className="pt-2">
                            <button
                              onClick={() => handleRequestNoStock(productInBin)}
                              className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold shadow transition flex items-center gap-1.5"
                            >
                              <span>⚠️ Request Zero Stock</span>
                            </button>
                          </div>
                        )}
                      </div>

                      <div className="flex flex-col gap-2.5">
                        {permissions.canEdit && (
                          <button
                            onClick={() => setLabelPrintModal({ open: true, product: productInBin })}
                            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-sky-950 hover:bg-sky-900 text-white rounded-xl text-xs font-bold transition shadow"
                          >
                            <Printer className="w-4 h-4 text-sky-300" />
                            <span>Print Barcode Label</span>
                          </button>
                        )}
                        <button
                          onClick={() => {
                            if (permissions.canEdit) {
                              setProductModalState({ open: true, product: productInBin });
                            } else {
                              notify(`Location: Aisle ${productInBin.isle} • Shelf ${productInBin.shelf} | Quantity: ${productInBin.quantity} ${productInBin.unit}`, 'info');
                            }
                          }}
                          className="flex items-center justify-center gap-2 px-4 py-2.5 bg-sky-100 hover:bg-sky-200 text-sky-950 rounded-xl text-xs font-bold transition"
                        >
                          <span>{permissions.canEdit ? 'Edit Product Details' : 'View Item Info'}</span>
                        </button>
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}
          </div>
        )}

        {/* ================================================================== */}
        {/* TAB 2: INVENTORY & IMPORTED PRODUCTS CATALOG */}
        {/* ================================================================== */}
        {activeTab === 'inventory' && (
          <div className="bg-white rounded-2xl border border-sky-200 shadow-2xs overflow-hidden space-y-4">
            <div className="p-4 sm:p-5 border-b border-sky-100 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3 flex-1 min-w-[280px]">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-sky-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search imported inventory by SKU, product name, barcode..."
                    className="w-full pl-10 pr-9 py-2 text-sm bg-sky-50/50 border border-sky-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                  />
                </div>
                <select
                  aria-label="Filter status"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="bg-sky-50 border border-sky-200 text-xs font-bold rounded-xl px-3 py-2 text-sky-900"
                >
                  <option value="ALL">All Statuses</option>
                  <option value="HEALTHY">Healthy Stock</option>
                  <option value="LOW">Low Stock</option>
                  <option value="OUT">Out of Stock</option>
                </select>
              </div>

              <div className="flex items-center gap-2">
                {permissions.canEdit && (
                  <button
                    onClick={() => setProductModalState({ open: true, product: { name: '', sku: '', barcode: Math.floor(100000000000 + Math.random() * 900000000000).toString(), category: 'Drinkware', isle: 'AA', shelf: 'AA-1', quantity: 50, maxCapacity: 100, unit: 'pcs', low_stock_threshold: 15, notes: '' } })}
                    className="flex items-center gap-1.5 px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-bold transition shadow"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add New SKU</span>
                  </button>
                )}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-sky-50 text-sky-900 font-extrabold uppercase border-b border-sky-200">
                    <th className="p-3.5">Imported Product Name &amp; SKU</th>
                    <th className="p-3.5">Category</th>
                    <th className="p-3.5">Location</th>
                    <th className="p-3.5">Quantity Left</th>
                    <th className="p-3.5">Barcode</th>
                    <th className="p-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-sky-100">
                  {filteredProducts.map((p) => {
                    const isLow = p.quantity > 0 && p.quantity <= p.low_stock_threshold;
                    const isOut = p.quantity === 0;
                    return (
                      <tr key={p.id} className="hover:bg-sky-50/50 transition">
                        <td className="p-3.5">
                          <div className="font-extrabold text-slate-900 text-sm">{p.name}</div>
                          <div className="text-sky-700 font-mono text-[11px]">{p.sku}</div>
                        </td>
                        <td className="p-3.5">
                          <span className="px-2.5 py-1 rounded-full font-bold bg-sky-100 text-sky-800">{p.category}</span>
                        </td>
                        <td className="p-3.5 font-extrabold text-sky-900">
                          {p.isle ? `${p.isle} · ${p.shelf}` : 'Unassigned'}
                        </td>
                        <td className="p-3.5">
                          <div className="flex items-center gap-2">
                            <span className={`font-black text-sm ${isOut ? 'text-rose-600' : isLow ? 'text-amber-600' : 'text-slate-900'}`}>
                              {p.quantity} {p.unit}
                            </span>
                            {isOut && <span className="px-1.5 py-0.5 bg-rose-100 text-rose-700 rounded text-[10px] font-bold">OUT</span>}
                            {isLow && !isOut && <span className="px-1.5 py-0.5 bg-amber-100 text-amber-700 rounded text-[10px] font-bold">LOW</span>}
                          </div>
                        </td>
                        <td className="p-3.5 font-mono text-sky-800">{p.barcode || 'N/A'}</td>
                        <td className="p-3.5 text-right space-x-2">
                          {permissions.canEdit ? (
                            <>
                              <button
                                onClick={() => setLabelPrintModal({ open: true, product: p })}
                                className="px-2.5 py-1.5 bg-sky-100 hover:bg-sky-200 text-sky-900 rounded-lg font-bold transition"
                                title="Print Barcode Label"
                              >
                                <Printer className="w-3.5 h-3.5 inline" />
                              </button>
                              <button
                                onClick={() => setProductModalState({ open: true, product: p })}
                                className="px-2.5 py-1.5 bg-sky-50 hover:bg-sky-100 text-sky-900 rounded-lg font-bold transition"
                              >
                                Edit
                              </button>
                            </>
                          ) : (
                            <button
                              onClick={() => handleRequestNoStock(p)}
                              className="px-3 py-1 bg-amber-600 hover:bg-amber-700 text-white rounded-lg font-bold transition text-[11px]"
                            >
                              Request Zero Stock
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ================================================================== */}
        {/* TAB 3: NOTIFICATIONS & REQUESTS */}
        {/* ================================================================== */}
        {activeTab === 'requests' && (
          <div className="bg-white rounded-2xl border border-sky-200 p-6 shadow-2xs space-y-6">
            <div className="flex items-center justify-between border-b border-sky-100 pb-4">
              <div>
                <h3 className="font-extrabold text-lg text-slate-900">Staff Notifications &amp; Zero Stock Requests</h3>
                <p className="text-xs text-sky-700">Review requests submitted by warehouse staff. Accepting a request instantly zeroes out the stock and clears the rack location.</p>
              </div>
              <span className="px-3 py-1 bg-sky-100 text-sky-900 border border-sky-200 rounded-full text-xs font-extrabold">
                {requests.length} Total Tickets
              </span>
            </div>

            <div className="space-y-3">
              {requests.length === 0 ? (
                <div className="py-12 text-center text-sky-400 text-xs font-semibold">No pending notifications or requests.</div>
              ) : (
                requests.map(req => (
                  <div key={req.id} className="bg-sky-50/60 border border-sky-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold ${req.status === 'PENDING' ? 'bg-amber-100 text-amber-800' : req.status === 'ACCEPTED' ? 'bg-emerald-100 text-emerald-800' : 'bg-sky-200 text-sky-900'}`}>
                          {req.status}
                        </span>
                        <span className="font-extrabold text-sm text-slate-900">{req.productName}</span>
                      </div>
                      <div className="text-xs text-sky-700 font-mono">
                        SKU: {req.sku} | Shelf: {req.shelf} | Requested by: <strong>{req.requestedBy}</strong> at {req.date}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {req.status === 'PENDING' && permissions.canEdit ? (
                        <>
                          <button
                            onClick={() => handleAcceptRequest(req.id)}
                            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition shadow"
                          >
                            Accept &amp; Zero Stock ✔️
                          </button>
                          <button
                            onClick={() => handleRejectRequest(req.id)}
                            className="px-4 py-2 bg-rose-100 hover:bg-rose-200 text-rose-700 rounded-xl text-xs font-bold transition"
                          >
                            Reject ✕
                          </button>
                        </>
                      ) : (
                        <span className="text-xs font-bold text-sky-700">{req.status}</span>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* ================================================================== */}
        {/* TAB 4: SETTINGS & SETUP (RACKS, USERS, CUSTOMIZATION) */}
        {/* ================================================================== */}
        {activeTab === 'settings' && (
          <div className="space-y-6">
            {/* Add Aisles / Racks */}
            <div className="bg-white rounded-2xl border border-sky-200 p-6 shadow-2xs space-y-4">
              <h3 className="font-extrabold text-base text-slate-900 flex items-center gap-2">
                <Settings className="w-5 h-5 text-sky-600" />
                <span>Configure Warehouse Racks &amp; Aisles</span>
              </h3>
              <p className="text-xs text-sky-700">Add new rows and racking bays with custom shelf counts to expand your interactive floor plan.</p>
              
              <form onSubmit={handleAddIsle} className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-2">
                <div>
                  <label className="text-xs font-bold text-sky-900 block mb-1">Rack Code (e.g. D)</label>
                  <input
                    type="text"
                    value={newIsleCode}
                    onChange={(e) => setNewIsleCode(e.target.value)}
                    placeholder="e.g. D"
                    required
                    className="w-full p-2.5 bg-sky-50 border border-sky-200 rounded-xl text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-sky-900 block mb-1">Display Name</label>
                  <input
                    type="text"
                    value={newIsleName}
                    onChange={(e) => setNewIsleName(e.target.value)}
                    placeholder="e.g. Row D"
                    className="w-full p-2.5 bg-sky-50 border border-sky-200 rounded-xl text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-sky-900 block mb-1">Shelves Count</label>
                  <input
                    type="number"
                    value={newIsleCount}
                    onChange={(e) => setNewIsleCount(e.target.value)}
                    min={2}
                    max={16}
                    className="w-full p-2.5 bg-sky-50 border border-sky-200 rounded-xl text-xs font-bold"
                  />
                </div>
                <div className="flex items-end">
                  <button type="submit" className="w-full py-2.5 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-bold shadow transition">
                    + Create Racking Bay
                  </button>
                </div>
              </form>
            </div>

            {/* Users & Permissions Management */}
            <div className="bg-white rounded-2xl border border-sky-200 p-6 shadow-2xs space-y-4">
              <h3 className="font-extrabold text-base text-slate-900 flex items-center gap-2">
                <Shield className="w-5 h-5 text-sky-600" />
                <span>User Roles &amp; Permissions</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                {users.map(u => (
                  <div key={u.id} className="bg-sky-50 border border-sky-200 rounded-2xl p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-sm text-slate-900">{u.name}</span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-sky-200 text-sky-900">{u.role}</span>
                    </div>
                    <p className="text-xs text-sky-700">{u.title}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </main>

      {/* ================================================================== */}
      {/* MODAL: EDIT RACK NAME / SHELVES */}
      {/* ================================================================== */}
      {editRackModal.open && editRackModal.isle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-sky-100 pb-3">
              <h3 className="font-extrabold text-base text-slate-900">Edit Rack Bay {editRackModal.isle.code}</h3>
              <button onClick={() => setEditRackModal({ open: false, isle: null })} className="p-2 text-slate-400 hover:text-slate-700">✕</button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-sky-900 block mb-1">Rack Display Name</label>
                <input
                  type="text"
                  id="edit-rack-name"
                  defaultValue={editRackModal.isle.name}
                  className="w-full p-2.5 bg-sky-50 border border-sky-200 rounded-xl font-bold"
                />
              </div>
              <div>
                <label className="font-bold text-sky-900 block mb-1">Number of Shelves</label>
                <input
                  type="number"
                  id="edit-rack-shelves"
                  defaultValue={editRackModal.isle.shelves.length}
                  min={2}
                  max={16}
                  className="w-full p-2.5 bg-sky-50 border border-sky-200 rounded-xl font-bold"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-sky-100">
              <button onClick={() => setEditRackModal({ open: false, isle: null })} className="px-4 py-2 bg-sky-100 text-sky-900 rounded-xl text-xs font-bold">Cancel</button>
              <button
                onClick={() => {
                  const newName = document.getElementById('edit-rack-name').value;
                  const newShelfCount = Number(document.getElementById('edit-rack-shelves').value) || 8;
                  const targetCode = editRackModal.isle.code;

                  setIsles(prev => prev.map(i => {
                    if (i.id === editRackModal.isle.id) {
                      return {
                        ...i,
                        name: newName,
                        shelves: buildShelves(targetCode, newShelfCount)
                      };
                    }
                    return i;
                  }));
                  logActivity(`Updated Rack Bay ${targetCode}`, 'SYSTEM', targetCode);
                  notify(`Successfully updated Rack ${targetCode}`);
                  setEditRackModal({ open: false, isle: null });
                }}
                className="px-5 py-2.5 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-bold shadow"
              >
                Save Rack Changes 💾
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================== */}
      {/* MODAL: EDIT / CREATE PRODUCT */}
      {/* ================================================================== */}
      {productModalState.open && productModalState.product && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-sky-100 pb-3">
              <h3 className="font-extrabold text-base text-slate-900">
                {productModalState.product.id ? 'Edit Product Details' : 'Assign Product to Shelf'}
              </h3>
              <button onClick={() => setProductModalState({ open: false, product: null })} className="p-2 text-slate-400 hover:text-slate-700">✕</button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-sky-900 block mb-1">Product Name</label>
                <input
                  type="text"
                  value={productModalState.product.name || ''}
                  onChange={(e) => setProductModalState({ ...productModalState, product: { ...productModalState.product, name: e.target.value } })}
                  className="w-full p-2.5 bg-sky-50 border border-sky-200 rounded-xl font-bold"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-sky-900 block mb-1">SKU Code</label>
                  <input
                    type="text"
                    value={productModalState.product.sku || ''}
                    onChange={(e) => setProductModalState({ ...productModalState, product: { ...productModalState.product, sku: e.target.value } })}
                    className="w-full p-2.5 bg-sky-50 border border-sky-200 rounded-xl font-bold font-mono"
                  />
                </div>
                <div>
                  <label className="font-bold text-sky-900 block mb-1">Category</label>
                  <input
                    type="text"
                    value={productModalState.product.category || ''}
                    onChange={(e) => setProductModalState({ ...productModalState, product: { ...productModalState.product, category: e.target.value } })}
                    className="w-full p-2.5 bg-sky-50 border border-sky-200 rounded-xl font-bold"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-sky-900 block mb-1">Aisle</label>
                  <input
                    type="text"
                    value={productModalState.product.isle || ''}
                    onChange={(e) => setProductModalState({ ...productModalState, product: { ...productModalState.product, isle: e.target.value } })}
                    className="w-full p-2.5 bg-sky-50 border border-sky-200 rounded-xl font-bold"
                  />
                </div>
                <div>
                  <label className="font-bold text-sky-900 block mb-1">Shelf / Bin</label>
                  <input
                    type="text"
                    value={productModalState.product.shelf || ''}
                    onChange={(e) => setProductModalState({ ...productModalState, product: { ...productModalState.product, shelf: e.target.value } })}
                    className="w-full p-2.5 bg-sky-50 border border-sky-200 rounded-xl font-bold"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-sky-900 block mb-1">Quantity Left</label>
                  <input
                    type="number"
                    value={productModalState.product.quantity ?? 0}
                    onChange={(e) => setProductModalState({ ...productModalState, product: { ...productModalState.product, quantity: Number(e.target.value) } })}
                    className="w-full p-2.5 bg-sky-50 border border-sky-200 rounded-xl font-bold"
                  />
                </div>
                <div>
                  <label className="font-bold text-sky-900 block mb-1">Low Stock Threshold</label>
                  <input
                    type="number"
                    value={productModalState.product.low_stock_threshold ?? 15}
                    onChange={(e) => setProductModalState({ ...productModalState, product: { ...productModalState.product, low_stock_threshold: Number(e.target.value) } })}
                    className="w-full p-2.5 bg-sky-50 border border-sky-200 rounded-xl font-bold"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-sky-100">
              <button onClick={() => setProductModalState({ open: false, product: null })} className="px-4 py-2 bg-sky-100 text-sky-900 rounded-xl text-xs font-bold">Cancel</button>
              <button
                onClick={() => {
                  const p = productModalState.product;
                  if (!p.id) {
                    const newP = { ...p, id: `p-${Date.now()}` };
                    setProducts(prev => [newP, ...prev]);
                    logActivity('Created new product', newP.sku, newP.shelf);
                    notify(`Created ${newP.name}`);
                  } else {
                    setProducts(prev => prev.map(item => item.id === p.id ? p : item));
                    logActivity('Updated product details', p.sku, p.shelf);
                    notify(`Updated ${p.name}`);
                  }
                  setProductModalState({ open: false, product: null });
                }}
                className="px-5 py-2.5 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-bold shadow"
              >
                Save Product 💾
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================== */}
      {/* MODAL: PRINT BARCODE LABEL */}
      {/* ================================================================== */}
      {labelPrintModal.open && labelPrintModal.product && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-6">
            <div className="flex items-center justify-between border-b border-sky-100 pb-3">
              <h3 className="font-extrabold text-base text-slate-900 flex items-center gap-2">
                <Printer className="w-5 h-5 text-sky-600" />
                <span>Thermal Barcode Label (4x2 in)</span>
              </h3>
              <button onClick={() => setLabelPrintModal({ open: false, product: null })} className="p-2 text-slate-400 hover:text-slate-700">✕</button>
            </div>

            <div id="printable-label" className="flex flex-col items-center justify-center p-6 bg-sky-50/50 border-2 border-dashed border-sky-300 rounded-2xl space-y-3">
              <div className="text-xs font-extrabold uppercase text-sky-800 tracking-wider">RackFlow WMS • Bin {labelPrintModal.product.isle}·{labelPrintModal.product.shelf}</div>
              <div className="font-black text-lg text-slate-900 text-center">{labelPrintModal.product.name}</div>
              <BarcodeSvg value={labelPrintModal.product.barcode || labelPrintModal.product.sku} width={260} height={80} />
              <div className="flex items-center justify-between w-full text-xs font-mono text-sky-900 pt-2 border-t border-sky-200">
                <span>SKU: {labelPrintModal.product.sku}</span>
                <span>Category: {labelPrintModal.product.category}</span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setLabelPrintModal({ open: false, product: null })}
                className="px-4 py-2 bg-sky-100 text-sky-900 rounded-xl text-xs font-bold"
              >
                Close
              </button>
              <button
                onClick={() => window.print()}
                className="px-5 py-2.5 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-bold shadow flex items-center gap-2"
              >
                <Printer className="w-4 h-4" />
                <span>Print Thermal Label</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================== */}
      {/* MODAL: CSV IMPORT */}
      {/* ================================================================== */}
      {csvImportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-sky-100 pb-3">
              <h3 className="font-extrabold text-base text-slate-900">Import Inventory via CSV</h3>
              <button onClick={() => setCsvImportModal(false)} className="p-2 text-slate-400 hover:text-slate-700">✕</button>
            </div>
            <p className="text-xs text-sky-700">Paste CSV data below with headers (Name, SKU, Barcode, Category, Aisle, Shelf, Quantity, MaxCapacity, Unit, LowStockThreshold, Notes):</p>
            <textarea
              rows={6}
              value={csvText}
              onChange={(e) => setCsvText(e.target.value)}
              placeholder="Name,SKU,Barcode,Category,Aisle,Shelf,Quantity,MaxCapacity,Unit,LowStockThreshold,Notes..."
              className="w-full p-3 font-mono text-xs bg-sky-50/50 border border-sky-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500/20"
            />
            <div className="flex items-center justify-end gap-3 pt-2">
              <button onClick={() => setCsvImportModal(false)} className="px-4 py-2 bg-sky-100 text-sky-900 rounded-xl text-xs font-bold">Cancel</button>
              <button onClick={handleImportCSV} className="px-5 py-2.5 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-bold shadow">
                Import CSV Data
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================== */}
      {/* GLOBAL PRINT CSS STYLING FOR THERMAL LABELS */}
      {/* ================================================================== */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #printable-label, #printable-label * {
            visibility: visible;
          }
          #printable-label {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            border: none !important;
            background: white !important;
          }
        }
      `}</style>

    </div>
  );
}
