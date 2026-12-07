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
  CheckSquare,
  Printer,
  CheckCircle,
  AlertTriangle,
  Sliders,
  Settings,
  Shield,
  Check,
  ArrowRight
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

const INITIAL_REQUESTS = [
  { id: 'req-1', productId: 'p-7', productName: '20oz Skinny Straight Stainless Tumbler + Straw', sku: 'TUM-20S-WHT', shelf: 'B-4', requestedBy: 'Liam Carter (Warehouse Staff)', status: 'PENDING', date: '2026-06-06 09:30' }
];

const STORAGE_KEYS = {
  ISLES: 'rackflow_wms_isles_v7',
  PRODUCTS: 'rackflow_wms_products_v7',
  USERS: 'rackflow_wms_users_v7',
  ACTIVE_USER: 'rackflow_wms_active_user_v7',
  REQUESTS: 'rackflow_wms_requests_v7',
  ACTIVITIES: 'rackflow_wms_activities_v7'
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
    return saved ? JSON.parse(saved) : INITIAL_REQUESTS;
  });

  const [activities, setActivities] = useState([
    { id: 'act-1', timestamp: '2026-06-06 09:12', userName: 'Liam Carter', action: 'Requested No Stock for TUM-20S-WHT', sku: 'TUM-20S-WHT', shelf: 'B-4' }
  ]);

  // Navigation & UI States
  const [activeTab, setActiveTab] = useState('map'); // map, inventory, requests, settings, analytics
  const [selectedZone, setSelectedZone] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [mapZoom, setMapZoom] = useState(1);
  const [stocktakeMode, setStocktakeMode] = useState(false);
  
  // Modals & Interactive States
  const [inspectedShelf, setInspectedShelf] = useState(null);
  const [productModalState, setProductModalState] = useState({ open: false, product: null });
  const [auditModal, setAuditModal] = useState({ open: false, product: null });
  const [auditInputQty, setAuditInputQty] = useState('');
  const [labelPrintModal, setLabelPrintModal] = useState({ open: false, product: null });
  const [csvImportModal, setCsvImportModal] = useState(false);
  const [csvText, setCsvText] = useState('');
  const [bulkEditModal, setBulkEditModal] = useState(false);
  const [bulkCategory, setBulkCategory] = useState('Drinkware');
  const [newIsleCode, setNewIsleCode] = useState('');
  const [newIsleName, setNewIsleName] = useState('');
  const [toast, setToast] = useState(null);

  // Persistence
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.ISLES, JSON.stringify(isles)); }, [isles]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products)); }, [products]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.REQUESTS, JSON.stringify(requests)); }, [requests]);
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
    notify(`Request sent to Admin successfully!`);
  };

  // Handle Accept Request (Admin/Supervisor)
  const handleAcceptRequest = (reqId) => {
    const req = requests.find(r => r.id === reqId);
    if (!req) return;

    // Zero out quantity and clear location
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

  // Handle Add Isle / Shelf
  const handleAddIsle = (e) => {
    e.preventDefault();
    if (!newIsleCode.trim()) return;
    const code = newIsleCode.trim().toUpperCase();
    if (isles.some(i => i.code === code)) {
      notify('Aisle code already exists!', 'info');
      return;
    }
    const newIsleObj = {
      id: `is-${Date.now()}`,
      zone: `Group ${code.charAt(0)}`,
      code,
      name: newIsleName.trim() || `Row ${code}`,
      shelves: buildShelves(code, 8)
    };
    setIsles(prev => [...prev, newIsleObj]);
    setNewIsleCode('');
    setNewIsleName('');
    notify(`Successfully created Aisle ${code} with 8 shelving tiers!`);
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
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${activeTab === 'map' ? 'bg-indigo-600 text-white shadow' : 'text-slate-300 hover:text-white'}`}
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
              onClick={() => setActiveTab('requests')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition relative ${activeTab === 'requests' ? 'bg-indigo-600 text-white shadow' : 'text-slate-300 hover:text-white'}`}
            >
              🔔 Notifications {warehouseStats.pendingRequests > 0 && <span className="ml-1.5 px-1.5 py-0.2 bg-rose-500 text-white text-[10px] rounded-full">{warehouseStats.pendingRequests}</span>}
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${activeTab === 'settings' ? 'bg-indigo-600 text-white shadow' : 'text-slate-300 hover:text-white'}`}
            >
              ⚙️ Settings &amp; Setup
            </button>
          </nav>

          <div className="flex items-center gap-2.5">
            {permissions.canEdit && (
              <button
                onClick={() => setCsvImportModal(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 border border-slate-700 transition"
              >
                <Upload className="w-3.5 h-3.5 text-indigo-400" />
                <span>Import CSV</span>
              </button>
            )}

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
          <div
            onClick={() => setStatusFilter('LOW')}
            className="bg-slate-50 p-2.5 rounded-xl border border-slate-200 cursor-pointer hover:border-amber-400 transition"
            title="Click to filter low stock items"
          >
            <div className="text-[11px] font-bold text-slate-500">Low Stock (Click)</div>
            <div className="text-base font-extrabold text-amber-700">{warehouseStats.lowStock} Items</div>
          </div>
          <div
            onClick={() => setStatusFilter('OUT')}
            className="bg-slate-50 p-2.5 rounded-xl border border-slate-200 cursor-pointer hover:border-rose-400 transition"
            title="Click to filter out of stock items"
          >
            <div className="text-[11px] font-bold text-slate-500">Out of Stock (Click)</div>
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

            {/* Realistic Industrial Racking Visualizer Grid */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs overflow-x-auto">
              <div style={{ transform: `scale(${mapZoom})`, transformOrigin: 'top left', transition: 'transform 0.2s ease' }} className="space-y-8 min-w-[920px]">
                {visibleZoneGroups.map(([zoneName, zoneIsles]) => (
                  <div key={zoneName} className="space-y-4">
                    <div className="flex items-center justify-between border-b-2 border-slate-300 pb-2">
                      <h3 className="text-sm font-black uppercase tracking-wider text-slate-800 flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-indigo-600" />
                        <span>{zoneName} Industrial Racking Bays</span>
                      </h3>
                      <span className="text-xs font-bold text-slate-500">{zoneIsles.length} Heavy-Duty Racks Configured</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                      {zoneIsles.map((isle) => (
                        <div key={isle.id} className="bg-slate-900 text-white border-2 border-slate-700 rounded-2xl p-4 shadow-xl space-y-3 relative overflow-hidden">
                          {/* Industrial Racking Frame Header */}
                          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                            <span className="font-black text-xs text-indigo-400 tracking-wider flex items-center gap-1.5">
                              <span className="w-2.5 h-2.5 rounded-sm bg-indigo-500 shadow-inner" />
                              RACK BAY {isle.code} ({isle.name})
                            </span>
                            <span className="text-[10px] font-bold text-slate-400 bg-slate-800 px-2 py-0.5 rounded-full">4-Tier Beam</span>
                          </div>

                          {/* Racking Shelves Structure */}
                          <div className="space-y-2">
                            {isle.shelves.map((shelfName) => {
                              const itemOnShelf = products.find(p => p.isle === isle.code && p.shelf && p.shelf.toUpperCase() === shelfName.toUpperCase());
                              const isInspected = inspectedShelf && inspectedShelf.isleCode === isle.code && inspectedShelf.shelfName === shelfName;

                              let shelfBg = 'bg-slate-800/80 border-slate-700 text-slate-300 hover:border-indigo-400';
                              let beamColor = 'bg-slate-700';
                              if (itemOnShelf) {
                                if (itemOnShelf.quantity === 0) {
                                  shelfBg = 'bg-rose-950/40 border-rose-600/80 text-rose-200';
                                  beamColor = 'bg-rose-600';
                                } else if (itemOnShelf.quantity <= itemOnShelf.low_stock_threshold) {
                                  shelfBg = 'bg-amber-950/40 border-amber-500/80 text-amber-200';
                                  beamColor = 'bg-amber-500';
                                } else {
                                  shelfBg = 'bg-slate-800 border-indigo-500/60 text-white';
                                  beamColor = 'bg-indigo-600';
                                }
                              }

                              return (
                                <button
                                  key={shelfName}
                                  onClick={() => setInspectedShelf({ isleCode: isle.code, shelfName })}
                                  className={`w-full p-2.5 rounded-xl border-2 text-left transition flex items-center justify-between relative group shadow-sm ${shelfBg} ${isInspected ? 'ring-2 ring-indigo-400 ring-offset-2 ring-offset-slate-900' : ''}`}
                                >
                                  {/* Industrial Steel Beam Indicator */}
                                  <div className={`absolute left-0 top-0 bottom-0 w-1.5 rounded-l-lg ${beamColor}`} />
                                  <div className="pl-2 space-y-0.5 flex-1 truncate">
                                    <div className="flex items-center justify-between">
                                      <span className="font-black text-xs tracking-wide">{shelfName}</span>
                                      {itemOnShelf && (
                                        <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-black/40 text-indigo-300">
                                          {itemOnShelf.quantity} {itemOnShelf.unit}
                                        </span>
                                      )}
                                    </div>
                                    {itemOnShelf ? (
                                      <div className="text-[11px] font-bold truncate text-slate-200">{itemOnShelf.sku}</div>
                                    ) : (
                                      <div className="text-[10px] text-slate-500 italic">Empty Racking Bin</div>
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
              <div className="bg-white rounded-2xl border-2 border-indigo-200 p-6 shadow-2xl space-y-4">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-black text-sm shadow">
                      {inspectedShelf.isleCode}
                    </div>
                    <div>
                      <h4 className="font-black text-base text-slate-900">Racking Shelf Bin: {inspectedShelf.shelfName}</h4>
                      <p className="text-xs text-slate-500">Industrial Bay {inspectedShelf.isleCode} • Multi-tier Beam</p>
                    </div>
                  </div>
                  <button onClick={() => setInspectedShelf(null)} className="p-2 text-slate-400 hover:text-slate-700 rounded-lg">✕</button>
                </div>

                {(() => {
                  const productInBin = products.find(p => p.isle === inspectedShelf.isleCode && p.shelf && p.shelf.toUpperCase() === inspectedShelf.shelfName.toUpperCase());
                  if (!productInBin) {
                    return (
                      <div className="py-8 text-center space-y-3">
                        <Package className="w-10 h-10 text-slate-300 mx-auto" />
                        <p className="text-sm font-bold text-slate-600">This racking bin is currently empty.</p>
                        {permissions.canEdit && (
                          <button
                            onClick={() => setProductModalState({ open: true, product: { isle: inspectedShelf.isleCode, shelf: inspectedShelf.shelfName, quantity: 50, maxCapacity: 100, unit: 'pcs', low_stock_threshold: 10 } })}
                            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition shadow"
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
                        
                        {/* Role-based actions */}
                        {permissions.canEdit ? (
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
                            <button
                              onClick={() => {
                                // Remove product from shelf entirely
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
                            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition shadow"
                          >
                            <Printer className="w-4 h-4 text-indigo-400" />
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
                          className="flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold transition"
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
        {/* TAB 2: INVENTORY & BULK EDIT MANAGEMENT */}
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
                {permissions.canEdit && (
                  <>
                    <button
                      onClick={() => setBulkEditModal(true)}
                      className="flex items-center gap-1.5 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-bold transition shadow"
                    >
                      <Sliders className="w-4 h-4 text-indigo-400" />
                      <span>Bulk Edit Category</span>
                    </button>
                    <button
                      onClick={() => setProductModalState({ open: true, product: { name: '', sku: '', barcode: Math.floor(100000000000 + Math.random() * 900000000000).toString(), category: 'Drinkware', isle: 'AA', shelf: 'AA-1', quantity: 50, maxCapacity: 100, unit: 'pcs', low_stock_threshold: 15, notes: '' } })}
                      className="flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition shadow"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add New SKU</span>
                    </button>
                  </>
                )}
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
                        <td className="p-3.5 font-mono text-slate-600">{p.barcode || 'N/A'}</td>
                        <td className="p-3.5 text-right space-x-2">
                          {permissions.canEdit ? (
                            <>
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
        {/* TAB 3: NOTIFICATIONS & REQUESTS (STAFF TICKETS) */}
        {/* ================================================================== */}
        {activeTab === 'requests' && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-6">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div>
                <h3 className="font-extrabold text-lg text-slate-900">Staff Notifications &amp; Zero Stock Requests</h3>
                <p className="text-xs text-slate-500">Review requests submitted by warehouse staff. Accepting a request instantly zeroes out the stock and clears the rack location.</p>
              </div>
              <span className="px-3 py-1 bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-full text-xs font-extrabold">
                {requests.length} Total Tickets
              </span>
            </div>

            <div className="space-y-3">
              {requests.length === 0 ? (
                <div className="py-12 text-center text-slate-400 text-xs font-semibold">No pending notifications or requests.</div>
              ) : (
                requests.map(req => (
                  <div key={req.id} className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold ${req.status === 'PENDING' ? 'bg-amber-100 text-amber-800' : req.status === 'ACCEPTED' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-700'}`}>
                          {req.status}
                        </span>
                        <span className="font-extrabold text-sm text-slate-900">{req.productName}</span>
                      </div>
                      <div className="text-xs text-slate-500 font-mono">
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
                        <span className="text-xs font-bold text-slate-500">{req.status}</span>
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
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-4">
              <h3 className="font-extrabold text-base text-slate-900 flex items-center gap-2">
                <Settings className="w-5 h-5 text-indigo-600" />
                <span>Configure Warehouse Racks &amp; Aisles</span>
              </h3>
              <p className="text-xs text-slate-500">Add new rows and racking bays to expand your interactive warehouse floor plan.</p>
              
              <form onSubmit={handleAddIsle} className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Aisle / Rack Code (e.g. D)</label>
                  <input
                    type="text"
                    value={newIsleCode}
                    onChange={(e) => setNewIsleCode(e.target.value)}
                    placeholder="e.g. D"
                    required
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Display Name (e.g. Row D)</label>
                  <input
                    type="text"
                    value={newIsleName}
                    onChange={(e) => setNewIsleName(e.target.value)}
                    placeholder="e.g. Row D"
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold"
                  />
                </div>
                <div className="flex items-end">
                  <button type="submit" className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow transition">
                    + Create Racking Bay (8 Shelves)
                  </button>
                </div>
              </form>
            </div>

            {/* Users & Permissions Management */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-4">
              <h3 className="font-extrabold text-base text-slate-900 flex items-center gap-2">
                <Shield className="w-5 h-5 text-indigo-600" />
                <span>User Roles &amp; Permissions</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                {users.map(u => (
                  <div key={u.id} className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-sm text-slate-900">{u.name}</span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-indigo-100 text-indigo-800">{u.role}</span>
                    </div>
                    <p className="text-xs text-slate-500">{u.title}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </main>

      {/* ================================================================== */}
      {/* MODAL: EDIT / CREATE PRODUCT */}
      {/* ================================================================== */}
      {productModalState.open && productModalState.product && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="font-extrabold text-base text-slate-900">
                {productModalState.product.id ? 'Edit Product Details' : 'Assign Product to Shelf'}
              </h3>
              <button onClick={() => setProductModalState({ open: false, product: null })} className="p-2 text-slate-400 hover:text-slate-700">✕</button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Product Name</label>
                <input
                  type="text"
                  value={productModalState.product.name || ''}
                  onChange={(e) => setProductModalState({ ...productModalState, product: { ...productModalState.product, name: e.target.value } })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">SKU Code</label>
                  <input
                    type="text"
                    value={productModalState.product.sku || ''}
                    onChange={(e) => setProductModalState({ ...productModalState, product: { ...productModalState.product, sku: e.target.value } })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold font-mono"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Category</label>
                  <input
                    type="text"
                    value={productModalState.product.category || ''}
                    onChange={(e) => setProductModalState({ ...productModalState, product: { ...productModalState.product, category: e.target.value } })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Aisle</label>
                  <input
                    type="text"
                    value={productModalState.product.isle || ''}
                    onChange={(e) => setProductModalState({ ...productModalState, product: { ...productModalState.product, isle: e.target.value } })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Shelf / Bin</label>
                  <input
                    type="text"
                    value={productModalState.product.shelf || ''}
                    onChange={(e) => setProductModalState({ ...productModalState, product: { ...productModalState.product, shelf: e.target.value } })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Quantity</label>
                  <input
                    type="number"
                    value={productModalState.product.quantity ?? 0}
                    onChange={(e) => setProductModalState({ ...productModalState, product: { ...productModalState.product, quantity: Number(e.target.value) } })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Low Stock Threshold</label>
                  <input
                    type="number"
                    value={productModalState.product.low_stock_threshold ?? 15}
                    onChange={(e) => setProductModalState({ ...productModalState, product: { ...productModalState.product, low_stock_threshold: Number(e.target.value) } })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-200">
              <button onClick={() => setProductModalState({ open: false, product: null })} className="px-4 py-2 bg-slate-100 rounded-xl text-xs font-bold">Cancel</button>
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
                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow"
              >
                Save Product 💾
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================== */}
      {/* MODAL: BULK EDIT CATEGORY */}
      {/* ================================================================== */}
      {bulkEditModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="font-extrabold text-base text-slate-900">Bulk Edit Categories</h3>
              <button onClick={() => setBulkEditModal(false)} className="p-2 text-slate-400 hover:text-slate-700">✕</button>
            </div>
            <p className="text-xs text-slate-500">Apply a new category to all currently filtered or selected inventory items.</p>
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">New Category Name</label>
              <input
                type="text"
                value={bulkCategory}
                onChange={(e) => setBulkCategory(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold"
              />
            </div>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button onClick={() => setBulkEditModal(false)} className="px-4 py-2 bg-slate-100 rounded-xl text-xs font-bold">Cancel</button>
              <button
                onClick={() => {
                  setProducts(prev => prev.map(p => ({ ...p, category: bulkCategory })));
                  logActivity(`Bulk updated category to ${bulkCategory}`, 'ALL', 'BULK');
                  notify(`Bulk updated all products to category: ${bulkCategory}`);
                  setBulkEditModal(false);
                }}
                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow"
              >
                Apply Bulk Edit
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
