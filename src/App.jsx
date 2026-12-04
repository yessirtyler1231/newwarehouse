import React, { useState, useEffect, useMemo, useRef } from 'react';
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
  CheckSquare,
  Printer,
  Scan,
  RefreshCw,
  CheckCircle,
  AlertTriangle,
  Sliders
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
    <div className="flex flex-col items-center bg-white p-2 rounded border border-slate-200 select-none">
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-hidden">
        <rect width={width} height={height} fill="#ffffff" />
        {bars.map((bar, idx) => (
          <rect key={idx} x={bar.x * 2.2} y="8" width={bar.width * 2} height={height - 24} fill="#0f172a" />
        ))}
        <text x={width / 2} y={height - 6} fontSize="11" fontFamily="monospace" fontWeight="bold" textAnchor="middle" fill="#0f172a">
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
  { id: 'is-aa', zone: 'Group A', code: 'AA', name: 'Row AA', shelves: buildShelves('AA') },
  { id: 'is-ab', zone: 'Group A', code: 'AB', name: 'Row AB', shelves: buildShelves('AB') },
  { id: 'is-ac', zone: 'Group A', code: 'AC', name: 'Row AC', shelves: buildShelves('AC') },
  { id: 'is-ad', zone: 'Group A', code: 'AD', name: 'Row AD', shelves: buildShelves('AD') },
  { id: 'is-ae', zone: 'Group A', code: 'AE', name: 'Row AE', shelves: buildShelves('AE') },
  { id: 'is-af', zone: 'Group A', code: 'AF', name: 'Row AF', shelves: buildShelves('AF') },
  { id: 'is-ag', zone: 'Group A', code: 'AG', name: 'Row AG', shelves: buildShelves('AG') },
  { id: 'is-b', zone: 'Group B', code: 'B', name: 'Row B', shelves: buildShelves('B') },
  { id: 'is-ba', zone: 'Group B', code: 'BA', name: 'Row BA', shelves: buildShelves('BA') },
  { id: 'is-bb', zone: 'Group B', code: 'BB', name: 'Row BB', shelves: buildShelves('BB') },
  { id: 'is-bc', zone: 'Group B', code: 'BC', name: 'Row BC', shelves: buildShelves('BC') },
  { id: 'is-bd', zone: 'Group B', code: 'BD', name: 'Row BD', shelves: buildShelves('BD') },
  { id: 'is-c', zone: 'Group C', code: 'C', name: 'Row C', shelves: buildShelves('C') },
  { id: 'is-ca', zone: 'Group C', code: 'CA', name: 'Row CA', shelves: buildShelves('CA') },
  { id: 'is-cb', zone: 'Group C', code: 'CB', name: 'Row CB', shelves: buildShelves('CB') },
  { id: 'is-cc', zone: 'Group C', code: 'CC', name: 'Row CC', shelves: buildShelves('CC') }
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
    expiryDate: '2028-12-31',
    notes: 'AAA grade Orca coating, dishwasher safe'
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
    expiryDate: '',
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
    expiryDate: '',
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
    expiryDate: '2027-06-15',
    notes: 'Double-sided matte anti-slip'
  },
  {
    id: 'p-5',
    name: 'Heavyweight Canvas Tote Bag Cream 38x42cm',
    sku: 'TEX-TOT-3842',
    barcode: '885012345605',
    category: 'Textiles',
    isle: 'AE',
    shelf: 'AE-3',
    quantity: 90,
    maxCapacity: 100,
    unit: 'pcs',
    low_stock_threshold: 30,
    expiryDate: '',
    notes: '100% polyester canvas'
  },
  {
    id: 'p-6',
    name: '15oz Heavyweight White Ceramic Mug (Case of 24)',
    sku: 'MUG-15W-HVY',
    barcode: '885012345608',
    category: 'Drinkware',
    isle: 'B',
    shelf: 'B-2',
    quantity: 44,
    maxCapacity: 80,
    unit: 'boxes',
    low_stock_threshold: 15,
    expiryDate: '',
    notes: 'Requires 15oz heater wrap'
  },
  {
    id: 'p-7',
    name: '20oz Skinny Straight Stainless Tumbler + Straw',
    sku: 'TUM-20S-WHT',
    barcode: '885012345609',
    category: 'Drinkware',
    isle: 'B',
    shelf: 'B-4',
    quantity: 12,
    maxCapacity: 60,
    unit: 'pcs',
    low_stock_threshold: 18,
    expiryDate: '',
    notes: 'Low stock - reorder triggered'
  }
];

const INITIAL_USERS = [
  { id: 'u-admin', name: 'Sarah Jenkins', role: 'Admin', title: 'Warehouse Operations Manager' },
  { id: 'u-sup', name: 'Marcus Vance', role: 'Supervisor', title: 'Shift Supervisor' },
  { id: 'u-staff-1', name: 'Liam Carter', role: 'Warehouse Staff', title: 'Picking & Packing Associate' }
];

const STORAGE_KEYS = {
  ISLES: 'rackflow_wms_isles_v6',
  PRODUCTS: 'rackflow_wms_products_v6',
  USERS: 'rackflow_wms_users_v6',
  ACTIVE_USER: 'rackflow_wms_active_user_v6',
  ACTIVITIES: 'rackflow_wms_activities_v6'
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
      canEdit: role === 'Admin' || role === 'Supervisor' || role === 'Warehouse Staff'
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

  const [activities, setActivities] = useState([
    { id: 'act-1', timestamp: '2026-06-06 09:12', userName: 'Liam Carter', action: 'Picked 4 units', sku: 'MUG-11W-ORCA', shelf: 'AA-1' },
    { id: 'act-2', timestamp: '2026-06-06 08:50', userName: 'Sarah Jenkins', action: 'System initialized & zones loaded', sku: 'SYSTEM', shelf: 'ALL' }
  ]);

  // Navigation & UI States
  const [activeTab, setActiveTab] = useState('map'); // map, inventory, stocktake, analytics
  const [selectedZone, setSelectedZone] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [mapZoom, setMapZoom] = useState(1);
  const [stocktakeMode, setStocktakeMode] = useState(false);
  
  // Modals
  const [inspectedShelf, setInspectedShelf] = useState(null);
  const [productModalState, setProductModalState] = useState({ open: false, product: null });
  const [labelPrintModal, setLabelPrintModal] = useState({ open: false, product: null });
  const [csvImportModal, setCsvImportModal] = useState(false);
  const [csvText, setCsvText] = useState('');
  const [toast, setToast] = useState(null);

  // Persistence
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.ISLES, JSON.stringify(isles)); }, [isles]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products)); }, [products]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.ACTIVE_USER, activeUserId); }, [activeUserId]);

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
      capacityPct
    };
  }, [products, isles]);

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
      logActivity(`Imported ${addedCount} products via CSV`, 'BULLET', 'CSV Import');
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
    <div className={`min-h-screen font-sans antialiased flex flex-col transition-colors ${stocktakeMode ? 'bg-amber-50 text-amber-950' : 'bg-slate-100 text-slate-900'}`}>
      
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-slate-900 text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-slate-700 text-sm font-semibold">
          <span className={`w-3 h-3 rounded-full ${toast.type === 'info' ? 'bg-sky-400' : 'bg-emerald-400'}`} />
          <span>{toast.msg}</span>
        </div>
      )}

      {/* Stocktake Mode Banner */}
      {stocktakeMode && (
        <div className="bg-amber-600 text-white px-4 py-2 text-center text-xs font-extrabold flex items-center justify-center gap-2 shadow-inner z-40">
          <AlertTriangle className="w-4 h-4 animate-bounce" />
          <span>STOCKTAKE MODE ACTIVE: Physical auditing interface enabled. All counts logged for audit verification.</span>
          <button onClick={() => setStocktakeMode(false)} className="ml-4 bg-black/30 hover:bg-black/50 px-3 py-1 rounded text-[11px]">
            Exit Stocktake
          </button>
        </div>
      )}

      {/* Top Navbar */}
      <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-30 shadow-md">
        <div className="max-w-[1680px] mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center shadow-inner">
              <Layers className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg tracking-tight">RackFlow WMS</span>
                <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-400/30">
                  {currentUser.role}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                Enterprise Warehouse Locating, Inventory &amp; Stock Control
              </p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="flex items-center bg-slate-800 p-1 rounded-xl border border-slate-700 overflow-x-auto max-w-full">
            <button
              onClick={() => setActiveTab('map')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${activeTab === 'map' ? 'bg-indigo-600 text-white shadow' : 'text-slate-300 hover:text-white'}`}
            >
              🗺️ Map ({isles.length})
            </button>
            <button
              onClick={() => setActiveTab('inventory')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${activeTab === 'inventory' ? 'bg-indigo-600 text-white shadow' : 'text-slate-300 hover:text-white'}`}
            >
              📦 Inventory ({products.length})
            </button>
            <button
              onClick={() => setActiveTab('stocktake')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${activeTab === 'stocktake' ? 'bg-indigo-600 text-white shadow' : 'text-slate-300 hover:text-white'}`}
            >
              📋 Stocktake Audit
            </button>
            <button
              onClick={() => setActiveTab('analytics')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${activeTab === 'analytics' ? 'bg-indigo-600 text-white shadow' : 'text-slate-300 hover:text-white'}`}
            >
              📊 Analytics &amp; Logs
            </button>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setCsvImportModal(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 border border-slate-700 transition"
            >
              <Upload className="w-3.5 h-3.5 text-indigo-400" />
              <span>Import CSV</span>
            </button>

            <button
              onClick={handleExportCSV}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 border border-slate-700 transition"
            >
              <Download className="w-3.5 h-3.5 text-emerald-400" />
              <span>Export CSV</span>
            </button>

            <div className="flex items-center gap-2 bg-slate-800 border border-slate-700 rounded-xl px-3 py-1.5">
              <User className="w-4 h-4 text-indigo-400 shrink-0" />
              <select
                aria-label="Switch Active User"
                value={activeUserId}
                onChange={(e) => setActiveUserId(e.target.value)}
                className="bg-transparent text-xs font-semibold text-slate-100 focus:outline-none cursor-pointer"
              >
                {users.map((u) => (
                  <option key={u.id} value={u.id} className="bg-slate-900 text-white">
                    {u.name} ({u.role})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </header>

      {/* KPI Overview Bar */}
      <div className="bg-white border-b border-slate-200 shadow-2xs">
        <div className="max-w-[1680px] mx-auto px-4 sm:px-6 py-3 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
          <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
            <div className="text-[11px] font-bold text-slate-500">Total Products</div>
            <div className="text-base font-extrabold text-slate-900">{warehouseStats.totalProducts} SKUs</div>
          </div>
          <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
            <div className="text-[11px] font-bold text-slate-500">Stored Units</div>
            <div className="text-base font-extrabold text-indigo-700">{warehouseStats.totalUnits.toLocaleString()}</div>
          </div>
          <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
            <div className="text-[11px] font-bold text-slate-500">Warehouse Capacity</div>
            <div className="text-base font-extrabold text-slate-900 flex items-center gap-2">
              <span>{warehouseStats.capacityPct}%</span>
              <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden max-w-[60px]">
                <div className="h-full rounded-full bg-indigo-600" style={{ width: `${warehouseStats.capacityPct}%` }} />
              </div>
            </div>
          </div>
          <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
            <div className="text-[11px] font-bold text-slate-500">Empty Shelves</div>
            <div className="text-base font-extrabold text-slate-700">{warehouseStats.emptyShelves} Bins</div>
          </div>
          <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
            <div className="text-[11px] font-bold text-slate-500">Low Stock Warnings</div>
            <div className="text-base font-extrabold text-amber-700">{warehouseStats.lowStock} Items</div>
          </div>
          <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
            <div className="text-[11px] font-bold text-slate-500">Out of Stock</div>
            <div className="text-base font-extrabold text-rose-600">{warehouseStats.outOfStock} Items</div>
          </div>
        </div>
      </div>

      <main className="flex-1 max-w-[1680px] w-full mx-auto px-4 sm:px-6 py-6 space-y-6">

        {/* ================================================================== */}
        {/* TAB 1: INTERACTIVE WAREHOUSE MAP */}
        {/* ================================================================== */}
        {activeTab === 'map' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-2xs flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3 flex-1">
                <div className="relative flex-1 min-w-[240px]">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search SKU, name, or shelf (e.g. AA-1)..."
                    className="w-full pl-10 pr-9 py-2 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  />
                  {searchQuery && (
                    <button onClick={() => setSearchQuery('')} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs">✕</button>
                  )}
                </div>
                <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200">
                  {['ALL', 'Group A', 'Group B', 'Group C'].map((zone) => (
                    <button
                      key={zone}
                      onClick={() => setSelectedZone(zone)}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition ${selectedZone === zone ? 'bg-indigo-600 text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'}`}
                    >
                      {zone}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => setMapZoom(z => Math.max(0.75, z - 0.1))} className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-xl text-xs font-bold">Zoom -</button>
                <span className="text-xs font-bold w-12 text-center">{Math.round(mapZoom * 100)}%</span>
                <button onClick={() => setMapZoom(z => Math.min(1.3, z + 0.1))} className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-xl text-xs font-bold">Zoom +</button>
              </div>
            </div>

            {/* Warehouse Visualizer Grid */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs overflow-x-auto">
              <div style={{ transform: `scale(${mapZoom})`, transformOrigin: 'top left', transition: 'transform 0.2s ease' }} className="space-y-8 min-w-[920px]">
                {visibleZoneGroups.map(([zoneName, zoneIsles]) => (
                  <div key={zoneName} className="space-y-3">
                    <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                      <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-indigo-600" />
                        <span>{zoneName} Racking Zones</span>
                      </h3>
                      <span className="text-xs font-bold text-slate-400">{zoneIsles.length} Aisles configured</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      {zoneIsles.map((isle) => (
                        <div key={isle.id} className="bg-slate-50 border border-slate-200 rounded-2xl p-4 shadow-2xs space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="font-extrabold text-sm text-slate-900 flex items-center gap-1.5">
                              <span className="w-2 h-2 rounded-full bg-indigo-600" />
                              Aisle {isle.code} ({isle.name})
                            </span>
                            <span className="text-[11px] font-bold text-slate-500">{isle.shelves.length} Shelves</span>
                          </div>

                          <div className="grid grid-cols-4 gap-2">
                            {isle.shelves.map((shelfName) => {
                              const itemOnShelf = products.find(p => p.isle === isle.code && p.shelf && p.shelf.toUpperCase() === shelfName.toUpperCase());
                              const isInspected = inspectedShelf && inspectedShelf.isleCode === isle.code && inspectedShelf.shelfName === shelfName;

                              let bgClass = 'bg-white border-slate-200 text-slate-700 hover:border-indigo-400';
                              let statusDot = 'bg-slate-300';
                              if (itemOnShelf) {
                                if (itemOnShelf.quantity === 0) {
                                  bgClass = 'bg-rose-50 border-rose-300 text-rose-900';
                                  statusDot = 'bg-rose-500';
                                } else if (itemOnShelf.quantity <= itemOnShelf.low_stock_threshold) {
                                  bgClass = 'bg-amber-50 border-amber-300 text-amber-900';
                                  statusDot = 'bg-amber-500';
                                } else {
                                  bgClass = 'bg-emerald-50/60 border-emerald-300 text-emerald-950';
                                  statusDot = 'bg-emerald-500';
                                }
                              }

                              return (
                                <button
                                  key={shelfName}
                                  onClick={() => setInspectedShelf({ isleCode: isle.code, shelfName })}
                                  className={`p-2 rounded-xl border text-left transition flex flex-col justify-between h-20 relative group ${bgClass} ${isInspected ? 'ring-2 ring-indigo-600 ring-offset-2' : ''}`}
                                >
                                  <div className="flex items-center justify-between w-full">
                                    <span className="font-extrabold text-[11px]">{shelfName}</span>
                                    <span className={`w-2 h-2 rounded-full ${statusDot}`} />
                                  </div>
                                  <div>
                                    {itemOnShelf ? (
                                      <div className="text-[10px] font-bold truncate text-slate-800">{itemOnShelf.sku}</div>
                                    ) : (
                                      <div className="text-[10px] text-slate-400 italic">Empty</div>
                                    )}
                                    {itemOnShelf && (
                                      <div className="text-[10px] font-extrabold text-indigo-700">{itemOnShelf.quantity} {itemOnShelf.unit}</div>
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
              <div className="bg-white rounded-2xl border border-indigo-200 p-6 shadow-xl space-y-4">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-extrabold text-sm">
                      {inspectedShelf.isleCode}
                    </div>
                    <div>
                      <h4 className="font-extrabold text-base text-slate-900">Shelf Bin Inspection: {inspectedShelf.shelfName}</h4>
                      <p className="text-xs text-slate-500">Aisle {inspectedShelf.isleCode} • Racking Zone</p>
                    </div>
                  </div>
                  <button onClick={() => setInspectedShelf(null)} className="p-2 text-slate-400 hover:text-slate-700 rounded-lg"><X className="w-5 h-5" /></button>
                </div>

                {(() => {
                  const productInBin = products.find(p => p.isle === inspectedShelf.isleCode && p.shelf && p.shelf.toUpperCase() === inspectedShelf.shelfName.toUpperCase());
                  if (!productInBin) {
                    return (
                      <div className="py-8 text-center space-y-3">
                        <Package className="w-10 h-10 text-slate-300 mx-auto" />
                        <p className="text-sm font-bold text-slate-600">This bin location is currently empty.</p>
                        <button
                          onClick={() => setProductModalState({ open: true, product: { isle: inspectedShelf.isleCode, shelf: inspectedShelf.shelfName, quantity: 50, maxCapacity: 100, unit: 'pcs', low_stock_threshold: 10 } })}
                          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition shadow"
                        >
                          + Assign Product to Shelf
                        </button>
                      </div>
                    );
                  }

                  return (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                      <div className="space-y-2">
                        <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                          {productInBin.category}
                        </span>
                        <h5 className="font-extrabold text-lg text-slate-900">{productInBin.name}</h5>
                        <p className="text-xs text-slate-500 font-mono">SKU: {productInBin.sku}</p>
                        <p className="text-xs text-slate-600">{productInBin.notes}</p>
                      </div>

                      <div className="flex flex-col items-center justify-center bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
                        <div className="text-xs font-bold text-slate-500">Current Stock Quantity</div>
                        <div className="text-3xl font-black text-indigo-700">{productInBin.quantity} <span className="text-sm font-bold text-slate-600">{productInBin.unit}</span></div>
                        <div className="flex items-center gap-2 pt-2">
                          <button
                            onClick={() => {
                              setProducts(prev => prev.map(p => p.id === productInBin.id ? { ...p, quantity: Math.max(0, p.quantity - 1) } : p));
                              logActivity('Removed 1 unit via Map Inspector', productInBin.sku, productInBin.shelf);
                            }}
                            className="px-3 py-1.5 bg-white border border-slate-300 hover:bg-slate-100 rounded-xl text-xs font-bold shadow-2xs"
                          >
                            -1 Pick
                          </button>
                          <button
                            onClick={() => {
                              setProducts(prev => prev.map(p => p.id === productInBin.id ? { ...p, quantity: p.quantity + 1 } : p));
                              logActivity('Added 1 unit via Map Inspector', productInBin.sku, productInBin.shelf);
                            }}
                            className="px-3 py-1.5 bg-white border border-slate-300 hover:bg-slate-100 rounded-xl text-xs font-bold shadow-2xs"
                          >
                            +1 Restock
                          </button>
                        </div>
                      </div>

                      <div className="flex flex-col gap-2.5">
                        <button
                          onClick={() => setLabelPrintModal({ open: true, product: productInBin })}
                          className="flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition shadow"
                        >
                          <Printer className="w-4 h-4 text-indigo-400" />
                          <span>Print Barcode Label</span>
                        </button>
                        <button
                          onClick={() => setProductModalState({ open: true, product: productInBin })}
                          className="flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold transition"
                        >
                          <Edit3 className="w-4 h-4 text-slate-600" />
                          <span>Edit Product Details</span>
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
        {/* TAB 2: INVENTORY MANAGEMENT */}
        {/* ================================================================== */}
        {activeTab === 'inventory' && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden space-y-4">
            <div className="p-4 sm:p-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3 flex-1 min-w-[280px]">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search inventory by SKU, product name, barcode..."
                    className="w-full pl-10 pr-9 py-2 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>
                <select
                  aria-label="Filter status"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="bg-slate-50 border border-slate-300 text-xs font-bold rounded-xl px-3 py-2 text-slate-700"
                >
                  <option value="ALL">All Statuses</option>
                  <option value="HEALTHY">Healthy Stock</option>
                  <option value="LOW">Low Stock</option>
                  <option value="OUT">Out of Stock</option>
                </select>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setProductModalState({ open: true, product: { name: '', sku: '', barcode: Math.floor(100000000000 + Math.random() * 900000000000).toString(), category: 'Drinkware', isle: 'AA', shelf: 'AA-1', quantity: 50, maxCapacity: 100, unit: 'pcs', low_stock_threshold: 15, notes: '' } })}
                  className="flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition shadow"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New SKU</span>
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 font-extrabold uppercase border-b border-slate-200">
                    <th className="p-3.5">Product &amp; SKU</th>
                    <th className="p-3.5">Category</th>
                    <th className="p-3.5">Location</th>
                    <th className="p-3.5">Quantity</th>
                    <th className="p-3.5">Barcode</th>
                    <th className="p-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredProducts.map((p) => {
                    const isLow = p.quantity > 0 && p.quantity <= p.low_stock_threshold;
                    const isOut = p.quantity === 0;
                    return (
                      <tr key={p.id} className="hover:bg-slate-50/80 transition">
                        <td className="p-3.5">
                          <div className="font-extrabold text-slate-900 text-sm">{p.name}</div>
                          <div className="text-slate-500 font-mono text-[11px]">{p.sku}</div>
                        </td>
                        <td className="p-3.5">
                          <span className="px-2.5 py-1 rounded-full font-bold bg-slate-100 text-slate-700">{p.category}</span>
                        </td>
                        <td className="p-3.5 font-extrabold text-indigo-700">
                          {p.isle} · {p.shelf || 'Unassigned'}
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
                        <td className="p-3.5 font-mono text-slate-600">{p.barcode || 'N/A'}</td>
                        <td className="p-3.5 text-right space-x-2">
                          <button
                            onClick={() => setLabelPrintModal({ open: true, product: p })}
                            className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-bold transition"
                            title="Print Barcode Label"
                          >
                            <Printer className="w-3.5 h-3.5 inline" />
                          </button>
                          <button
                            onClick={() => setProductModalState({ open: true, product: p })}
                            className="px-2.5 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-lg font-bold transition"
                          >
                            Edit
                          </button>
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
        {/* TAB 3: STOCKTAKE AUDIT */}
        {/* ================================================================== */}
        {activeTab === 'stocktake' && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-6">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div>
                <h3 className="font-extrabold text-lg text-slate-900">Physical Stocktake &amp; Audit Center</h3>
                <p className="text-xs text-slate-500">Perform cycle counts, verify bin counts, and reconcile warehouse stock discrepancies.</p>
              </div>
              <button
                onClick={() => setStocktakeMode(!stocktakeMode)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition ${stocktakeMode ? 'bg-amber-500 text-amber-950' : 'bg-slate-900 text-white'}`}
              >
                {stocktakeMode ? 'Disable Stocktake Mode' : 'Enable Stocktake Mode'}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {products.map(p => (
                <div key={p.id} className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex items-center justify-between gap-4">
                  <div>
                    <span className="font-extrabold text-sm text-slate-900">{p.name}</span>
                    <div className="text-xs text-slate-500 font-mono">SKU: {p.sku} | Location: {p.isle}·{p.shelf}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-black text-indigo-700 text-sm">{p.quantity} {p.unit}</span>
                    <button
                      onClick={() => {
                        const newQty = Number(prompt(`Enter physical count for ${p.sku}:`, p.quantity));
                        if (!isNaN(newQty)) {
                          setProducts(prev => prev.map(item => item.id === p.id ? { ...item, quantity: newQty } : item));
                          logActivity(`Stocktake Audit count adjusted to ${newQty}`, p.sku, p.shelf);
                          notify(`Updated ${p.sku} count to ${newQty}`);
                        }
                      }}
                      className="px-3 py-1.5 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-700"
                    >
                      Audit Count
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================================================================== */}
        {/* TAB 4: ANALYTICS & ACTIVITY LOGS */}
        {/* ================================================================== */}
        {activeTab === 'analytics' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-4">
              <h3 className="font-extrabold text-base text-slate-900">Inventory Stock Status Breakdown</h3>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span>Healthy Stock</span>
                    <span className="text-emerald-600">{warehouseStats.healthyStock} SKUs</span>
                  </div>
                  <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${(warehouseStats.healthyStock / warehouseStats.totalProducts) * 100}%` }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span>Low Stock Warnings</span>
                    <span className="text-amber-600">{warehouseStats.lowStock} SKUs</span>
                  </div>
                  <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-500 rounded-full" style={{ width: `${(warehouseStats.lowStock / warehouseStats.totalProducts) * 100}%` }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span>Out of Stock</span>
                    <span className="text-rose-600">{warehouseStats.outOfStock} SKUs</span>
                  </div>
                  <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-rose-500 rounded-full" style={{ width: `${(warehouseStats.outOfStock / warehouseStats.totalProducts) * 100}%` }} />
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-4">
              <h3 className="font-extrabold text-base text-slate-900">Activity Audit Stream</h3>
              <div className="space-y-2.5 max-h-[300px] overflow-y-auto">
                {activities.map((act) => (
                  <div key={act.id} className="text-xs bg-slate-50 p-2.5 rounded-xl border border-slate-200 flex items-center justify-between">
                    <div>
                      <span className="font-extrabold text-slate-800">{act.userName}</span>: {act.action} <span className="font-mono text-indigo-600 font-bold">[{act.sku}]</span>
                    </div>
                    <span className="text-[10px] text-slate-400">{act.timestamp}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </main>

      {/* ================================================================== */}
      {/* MODAL: PRINT BARCODE LABEL */}
      {/* ================================================================== */}
      {labelPrintModal.open && labelPrintModal.product && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-6">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="font-extrabold text-base text-slate-900 flex items-center gap-2">
                <Printer className="w-5 h-5 text-indigo-600" />
                <span>Thermal Barcode Label (4x2 in)</span>
              </h3>
              <button onClick={() => setLabelPrintModal({ open: false, product: null })} className="p-2 text-slate-400 hover:text-slate-700">✕</button>
            </div>

            <div id="printable-label" className="flex flex-col items-center justify-center p-6 bg-slate-50 border-2 border-dashed border-slate-300 rounded-2xl space-y-3">
              <div className="text-xs font-extrabold uppercase text-slate-500 tracking-wider">RackFlow WMS • Bin {labelPrintModal.product.isle}·{labelPrintModal.product.shelf}</div>
              <div className="font-black text-lg text-slate-900 text-center">{labelPrintModal.product.name}</div>
              <BarcodeSvg value={labelPrintModal.product.barcode || labelPrintModal.product.sku} width={260} height={80} />
              <div className="flex items-center justify-between w-full text-xs font-mono text-slate-600 pt-2 border-t border-slate-200">
                <span>SKU: {labelPrintModal.product.sku}</span>
                <span>Category: {labelPrintModal.product.category}</span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setLabelPrintModal({ open: false, product: null })}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold"
              >
                Close
              </button>
              <button
                onClick={() => window.print()}
                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow flex items-center gap-2"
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
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="font-extrabold text-base text-slate-900">Import Inventory via CSV</h3>
              <button onClick={() => setCsvImportModal(false)} className="p-2 text-slate-400 hover:text-slate-700">✕</button>
            </div>
            <p className="text-xs text-slate-500">Paste CSV data below with headers (Name, SKU, Barcode, Category, Aisle, Shelf, Quantity, MaxCapacity, Unit, LowStockThreshold, Notes):</p>
            <textarea
              rows={6}
              value={csvText}
              onChange={(e) => setCsvText(e.target.value)}
              placeholder="Name,SKU,Barcode,Category,Aisle,Shelf,Quantity,MaxCapacity,Unit,LowStockThreshold,Notes..."
              className="w-full p-3 font-mono text-xs bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
            <div className="flex items-center justify-end gap-3 pt-2">
              <button onClick={() => setCsvImportModal(false)} className="px-4 py-2 bg-slate-100 rounded-xl text-xs font-bold">Cancel</button>
              <button onClick={handleImportCSV} className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow">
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
