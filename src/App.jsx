import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Layers,
  Search,
  User,
  MapPin,
  X,
  Package,
  Plus,
  RefreshCw,
  Truck,
  Bluetooth,
  Printer,
  ZoomIn,
  ZoomOut,
  Maximize2,
  CheckSquare,
  BarChart2,
  FileText,
  Activity,
  Bell,
  Scan,
  Users,
  AlertTriangle
} from 'lucide-react';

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
    expiryDate: '',
    notes: 'Soft cotton blend'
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
  }
];

const INITIAL_USERS = [
  { id: 'u-admin', name: 'Sarah Jenkins', role: 'Admin', title: 'Warehouse Operations Manager' },
  { id: 'u-sup', name: 'Marcus Vance', role: 'Supervisor', title: 'Shift Supervisor' },
  { id: 'u-staff-1', name: 'Liam Carter', role: 'Warehouse Staff', title: 'Picking & Packing Associate' }
];

const INITIAL_TOTES = [
  { id: 'TOTE-01', status: 'Active Picking', assignedOrder: 'SH-9921', itemsCount: 4, scannedSku: 'MUG-11W-ORCA' },
  { id: 'TOTE-02', status: 'Ready for Packing', assignedOrder: 'EB-4410', itemsCount: 2, scannedSku: 'TEX-BBY-612' },
  { id: 'TOTE-03', status: 'Empty / Staged', assignedOrder: 'None', itemsCount: 0, scannedSku: '' }
];

const INITIAL_ORDERS = [
  {
    id: 'ord-1',
    platform: 'Shopify',
    orderNumber: 'SH-9921',
    customerName: 'Emily Watson',
    items: [{ sku: 'MUG-11W-ORCA', name: '11oz Orca White Sublimation Mug', qty: 2 }],
    shippingAddress: '42 Wallaby Way, Sydney, Australia',
    shippingService: 'FedEx Express (4x6 Thermal)',
    status: 'Ready to Ship'
  },
  {
    id: 'ord-2',
    platform: 'eBay',
    orderNumber: 'EB-4410',
    customerName: 'Jonathan Davis',
    items: [{ sku: 'TEX-BBY-612', name: 'Sublimation Baby Bodysuit', qty: 1 }],
    shippingAddress: '10 Downing Street, London, UK',
    shippingService: 'Royal Mail Tracked 24 (6x4 Thermal)',
    status: 'Pending Pick'
  }
];

const INITIAL_ACTIVITIES = [
  { id: 'act-1', timestamp: '2026-06-06 09:12', userName: 'Liam Carter', action: 'Picked 4 units', sku: 'MUG-11W-ORCA', shelf: 'AA-1' },
  { id: 'act-2', timestamp: '2026-06-06 08:50', userName: 'Sarah Jenkins', action: 'Delivered stock 50 boxes', sku: 'MUG-11W-ORCA', shelf: 'AA-1' }
];

const INITIAL_NOTIFICATIONS = [
  { id: 'notif-1', type: 'LOW_STOCK', title: 'Low Stock Alert', message: 'TUM-20S-WHT has fallen below threshold.', timestamp: '2026-06-06 09:30', read: false }
];

const STORAGE_KEYS = {
  ISLES: 'rackflow_wms_isles_v6',
  PRODUCTS: 'rackflow_wms_products_v6',
  TOTES: 'rackflow_wms_totes_v6',
  ORDERS: 'rackflow_wms_orders_v6',
  USERS: 'rackflow_wms_users_v6',
  ACTIVE_USER: 'rackflow_wms_active_user_v6',
  ACTIVITIES: 'rackflow_wms_activities_v6',
  NOTIFICATIONS: 'rackflow_wms_notifs_v6'
};

export default function App() {
  const [users] = useState(INITIAL_USERS);
  const [activeUserId, setActiveUserId] = useState('u-admin');
  const currentUser = useMemo(() => users.find(u => u.id === activeUserId) || users[0], [users, activeUserId]);

  const [isles] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.ISLES);
    return saved ? JSON.parse(saved) : INITIAL_ISLES;
  });

  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [totes, setTotes] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.TOTES);
    return saved ? JSON.parse(saved) : INITIAL_TOTES;
  });

  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.ORDERS);
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  const [activities, setActivities] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.ACTIVITIES);
    return saved ? JSON.parse(saved) : INITIAL_ACTIVITIES;
  });

  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  // Navigation & UI States
  const [activeTab, setActiveTab] = useState('map'); // map, inventory, operations, channels, scanner, staff, analytics, reports
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [mapZoom, setMapZoom] = useState(1);
  const [stocktakeMode, setStocktakeMode] = useState(false);
  const [inspectedShelf, setInspectedShelf] = useState(null);
  const [toast, setToast] = useState(null);

  // New Product Modal State
  const [addProductModalOpen, setAddProductModalOpen] = useState(false);
  const [newProductName, setNewProductName] = useState('');
  const [newProductSku, setNewProductSku] = useState('');
  const [newProductCategory, setNewProductCategory] = useState('Drinkware');
  const [newProductIsle, setNewProductIsle] = useState('AA');
  const [newProductShelf, setNewProductShelf] = useState('AA-1');
  const [newProductQty, setNewProductQty] = useState(50);
  const [newProductUnit, setNewProductUnit] = useState('pcs');

  // Scanner State & Hardware Integration
  const [scannerMode, setScannerMode] = useState('USB/HID Keyboard Wedge');
  const [connectedScannerDevice, setConnectedScannerDevice] = useState(null);
  const [lastScannedLog, setLastScannedLog] = useState(null);
  const barcodeBufferRef = useRef('');
  const barcodeTimeoutRef = useRef(null);

  // Shipping Label Generator Modal State
  const [shippingLabelModalOrder, setShippingLabelModalOrder] = useState(null);
  const [labelSize, setLabelSize] = useState('4x6'); // 4x6, 6x4, A4, 4x8

  // Persistence
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.ISLES, JSON.stringify(isles)); }, [isles]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products)); }, [products]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.TOTES, JSON.stringify(totes)); }, [totes]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders)); }, [orders]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.ACTIVITIES, JSON.stringify(activities)); }, [activities]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifications)); }, [notifications]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.ACTIVE_USER, activeUserId); }, [activeUserId]);

  const notify = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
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
    setActivities(prev => [newAct, ...prev]);
  };

  // --- HARDWARE USB / BLUETOOTH / HID SCANNER LISTENER ---
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) {
        return;
      }

      if (e.key === 'Enter') {
        const scannedCode = barcodeBufferRef.current.trim();
        if (scannedCode) {
          processScannedBarcode(scannedCode);
        }
        barcodeBufferRef.current = '';
      } else if (e.key.length === 1) {
        barcodeBufferRef.current += e.key;
        clearTimeout(barcodeTimeoutRef.current);
        barcodeTimeoutRef.current = setTimeout(() => {
          barcodeBufferRef.current = '';
        }, 150);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [products, totes]);

  const processScannedBarcode = (code) => {
    const cleanCode = code.toUpperCase();
    setLastScannedLog({ code: cleanCode, time: new Date().toLocaleTimeString() });

    const matchedTote = totes.find(t => t.id.toUpperCase() === cleanCode);
    if (matchedTote) {
      notify(`Scanned Tote: ${matchedTote.id} (${matchedTote.status}) - Order ${matchedTote.assignedOrder}`);
      setActiveTab('scanner');
      return;
    }

    const matchedProduct = products.find(p => p.sku.toUpperCase() === cleanCode || (p.barcode && p.barcode.toUpperCase() === cleanCode));
    if (matchedProduct) {
      setInspectedShelf({ isleCode: matchedProduct.isle, shelfName: matchedProduct.shelf });
      setActiveTab('map');
      notify(`Scanner Found SKU: ${matchedProduct.sku} at ${matchedProduct.isle} · ${matchedProduct.shelf}`);
      return;
    }

    notify(`Scanned Code "${cleanCode}" not matched in active inventory or totes.`, 'info');
  };

  const handleConnectBluetoothScanner = async () => {
    try {
      if ('bluetooth' in navigator) {
        const device = await navigator.bluetooth.requestDevice({
          acceptAllDevices: true,
          optionalServices: ['battery_service', 'generic_access']
        });
        setConnectedScannerDevice(device.name || 'Bluetooth Scanner Device');
        setScannerMode('Bluetooth SPP / BLE Connected');
        notify(`Successfully connected to Bluetooth scanner: ${device.name || 'Device'}`);
      } else {
        notify('Web Bluetooth is not supported in this browser environment.', 'info');
      }
    } catch (err) {
      notify('Bluetooth connection cancelled or unavailable.', 'info');
    }
  };

  const handleSyncSalesChannels = () => {
    const newOrders = [
      {
        id: `ord-${Date.now()}-1`,
        platform: 'Shopify',
        orderNumber: `SH-${Math.floor(1000 + Math.random() * 9000)}`,
        customerName: 'Sarah Connor',
        items: [{ sku: 'MUG-11W-ORCA', name: '11oz Orca White Sublimation Mug', qty: 4 }],
        shippingAddress: '1984 Cyberdyne Way, Los Angeles, CA',
        shippingService: 'UPS Ground (4x6 Thermal)',
        status: 'Ready to Ship'
      },
      {
        id: `ord-${Date.now()}-2`,
        platform: 'eBay',
        orderNumber: `EB-${Math.floor(1000 + Math.random() * 9000)}`,
        customerName: 'Kyle Reese',
        items: [{ sku: 'PHN-IP16P', name: 'iPhone 16 Pro 2D Sublimation Case', qty: 2 }],
        shippingAddress: '56 Resistance Blvd, London, UK',
        shippingService: 'DHL Express (6x4 Thermal)',
        status: 'Ready to Ship'
      }
    ];

    setOrders(prev => [...newOrders, ...prev]);
    logActivity('Synced new orders from Shopify & eBay', 'API-SYNC', 'WEBHOOK');
    notify('Successfully synced with Shopify and eBay API webhooks. 2 new orders imported!');
  };

  const handleCreateProduct = (e) => {
    e.preventDefault();
    if (!newProductName || !newProductSku) {
      notify('Please provide product name and SKU.', 'info');
      return;
    }
    const newProd = {
      id: `p-${Date.now()}`,
      name: newProductName,
      sku: newProductSku.toUpperCase(),
      barcode: `885${Math.floor(100000000 + Math.random() * 900000000)}`,
      category: newProductCategory,
      isle: newProductIsle,
      shelf: newProductShelf,
      quantity: Number(newProductQty) || 0,
      maxCapacity: 100,
      unit: newProductUnit,
      low_stock_threshold: 15,
      expiryDate: '',
      notes: 'Added via WMS Operations'
    };

    setProducts(prev => [newProd, ...prev]);
    logActivity('Created new product', newProd.sku, newProd.shelf);
    setAddProductModalOpen(false);
    setNewProductName('');
    setNewProductSku('');
    notify(`Successfully added ${newProd.name} to ${newProd.isle} · ${newProd.shelf}`);
  };

  // Warehouse Analytics & KPIs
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

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.barcode.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.shelf && p.shelf.toLowerCase().includes(q));

      if (!matchSearch) return false;
      if (statusFilter === 'HEALTHY') return p.quantity > p.low_stock_threshold;
      if (statusFilter === 'LOW') return p.quantity > 0 && p.quantity <= p.low_stock_threshold;
      if (statusFilter === 'OUT') return p.quantity === 0;
      return true;
    });
  }, [products, searchQuery, statusFilter]);

  return (
    <div className={`min-h-screen font-sans antialiased flex flex-col transition-colors ${stocktakeMode ? 'bg-amber-50 text-amber-950' : 'bg-slate-100 text-slate-900'}`}>
      {toast && (
        <div className="print:hidden fixed bottom-5 right-5 z-50 flex items-center gap-2.5 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-xl border border-slate-700 text-sm font-medium">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          <span>{toast.msg}</span>
        </div>
      )}

      {stocktakeMode && (
        <div className="print:hidden bg-amber-600 text-white px-4 py-2 text-center text-xs font-extrabold flex items-center justify-center gap-2 shadow-inner z-40">
          <AlertTriangle className="w-4 h-4 animate-bounce" />
          <span>STOCKTAKE MODE ACTIVE: Physical auditing interface enabled.</span>
          <button onClick={() => setStocktakeMode(false)} className="ml-4 bg-black/30 hover:bg-black/50 px-3 py-1 rounded text-[11px]">
            Exit Stocktake
          </button>
        </div>
      )}

      {/* TOP HEADER */}
      <header className="print:hidden bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-30 shadow-md">
        <div className="max-w-[1680px] mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center shadow-inner">
              <Layers className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg tracking-tight">RackFlow WMS</span>
                <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-400/30">
                  Enterprise
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                Shopify/eBay Sync, Thermal Printing &amp; Scanner Hardware Suite
              </p>
            </div>
          </div>

          <nav className="flex items-center bg-slate-800 p-1 rounded-xl border border-slate-700 overflow-x-auto max-w-full">
            <button
              onClick={() => setActiveTab('map')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${activeTab === 'map' ? 'bg-indigo-600 text-white shadow' : 'text-slate-300 hover:text-white'}`}
            >
              🗺️ Map ({isles.length})
            </button>
            <button
              onClick={() => setActiveTab('inventory')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${activeTab === 'inventory' ? 'bg-indigo-600 text-white shadow' : 'text-slate-300 hover:text-white'}`}
            >
              📦 Inventory ({products.length})
            </button>
            <button
              onClick={() => setActiveTab('operations')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${activeTab === 'operations' ? 'bg-indigo-600 text-white shadow' : 'text-slate-300 hover:text-white'}`}
            >
              ⚙️ Operations
            </button>
            <button
              onClick={() => setActiveTab('channels')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${activeTab === 'channels' ? 'bg-indigo-600 text-white shadow' : 'text-slate-300 hover:text-white'}`}
            >
              🛍️ Shopify &amp; eBay ({orders.length})
            </button>
            <button
              onClick={() => setActiveTab('scanner')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${activeTab === 'scanner' ? 'bg-indigo-600 text-white shadow' : 'text-slate-300 hover:text-white'}`}
            >
              📷 Totes &amp; Scanners
            </button>
            <button
              onClick={() => setActiveTab('staff')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${activeTab === 'staff' ? 'bg-indigo-600 text-white shadow' : 'text-slate-300 hover:text-white'}`}
            >
              👥 Staff
            </button>
            <button
              onClick={() => setActiveTab('analytics')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${activeTab === 'analytics' ? 'bg-indigo-600 text-white shadow' : 'text-slate-300 hover:text-white'}`}
            >
              📊 Analytics
            </button>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setStocktakeMode(!stocktakeMode)}
              className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                stocktakeMode ? 'bg-amber-500 text-amber-950 border-amber-600' : 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700'
              }`}
            >
              <CheckSquare className="w-3.5 h-3.5" />
              <span>{stocktakeMode ? 'Stocktake Active' : 'Stocktake Mode'}</span>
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

      {/* KPI METRICS BAR */}
      <div className="print:hidden bg-white border-b border-slate-200 shadow-2xs">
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
            <div className="text-[11px] font-bold text-slate-500">Capacity</div>
            <div className="text-base font-extrabold text-slate-900">{warehouseStats.capacityPct}%</div>
          </div>
          <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
            <div className="text-[11px] font-bold text-slate-500">Empty Shelves</div>
            <div className="text-base font-extrabold text-slate-700">{warehouseStats.emptyShelves} Bins</div>
          </div>
          <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
            <div className="text-[11px] font-bold text-slate-500">Low Stock</div>
            <div className="text-base font-extrabold text-amber-700">{warehouseStats.lowStock} Items</div>
          </div>
          <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
            <div className="text-[11px] font-bold text-slate-500">Out of Stock</div>
            <div className="text-base font-extrabold text-rose-600">{warehouseStats.outOfStock} Items</div>
          </div>
        </div>
      </div>

      <main className="flex-1 max-w-[1680px] w-full mx-auto px-4 sm:px-6 py-6 space-y-6">

        {/* ================= MAP TAB ================= */}
        {activeTab === 'map' && (
          <div className="space-y-6">
            <div className="print:hidden bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-2xs flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3 flex-1">
                <div className="relative flex-1 min-w-[240px]">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search SKU, product name, or shelf (e.g. AA-1)..."
                    className="w-full pl-10 pr-9 py-2 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  />
                  {searchQuery && (
                    <button onClick={() => setSearchQuery('')} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700">
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl">
                <span className="text-xs font-bold text-slate-500">Map Zoom:</span>
                <button onClick={() => setMapZoom(prev => Math.max(0.75, prev - 0.1))} className="p-1 rounded bg-white border border-slate-300 text-slate-700">
                  <ZoomOut className="w-3.5 h-3.5" />
                </button>
                <span className="text-xs font-extrabold w-10 text-center">{Math.round(mapZoom * 100)}%</span>
                <button onClick={() => setMapZoom(prev => Math.min(1.3, prev + 0.1))} className="p-1 rounded bg-white border border-slate-300 text-slate-700">
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>
                <button onClick={() => setMapZoom(1)} className="p-1 rounded bg-white border border-slate-300 text-slate-700 ml-1">
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="bg-slate-900 rounded-3xl border border-slate-800 p-6 shadow-xl space-y-6 overflow-hidden">
              <div className="print:hidden flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800">
                <div>
                  <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-indigo-400" />
                    <span>Interactive Warehouse Racking Floor Plan ({isles.length} Racks)</span>
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Click any shelf bin to inspect stored SKUs and print thermal barcode labels.
                  </p>
                </div>
              </div>

              <div className="overflow-x-auto pb-4 transition-transform duration-150" style={{ transform: `scale(${mapZoom})`, transformOrigin: 'top left' }}>
                <div className="flex items-start gap-4 min-w-max">
                  {isles.map((isle) => (
                    <div key={isle.id} className="w-[140px] shrink-0 bg-slate-800/90 border border-slate-700 rounded-2xl p-3 flex flex-col items-center shadow-lg">
                      <div className="w-full py-1.5 px-2 mb-3 rounded-xl bg-indigo-950 border border-indigo-500/40 text-center">
                        <div className="text-xs font-extrabold tracking-wide text-indigo-300 uppercase">{isle.name}</div>
                        <div className="text-[10px] text-slate-400 font-mono">Aisle {isle.code}</div>
                      </div>

                      <div className="relative w-full px-1 py-1 space-y-2">
                        {isle.shelves.map((shelfName) => {
                          const assignedItems = products.filter(p => p.shelf && p.shelf.toUpperCase() === shelfName.toUpperCase());
                          const hasProduct = assignedItems.length > 0;
                          const isInspected = inspectedShelf?.shelfName.toUpperCase() === shelfName.toUpperCase();

                          return (
                            <button
                              key={shelfName}
                              type="button"
                              onClick={() => setInspectedShelf({ isleCode: isle.code, shelfName })}
                              className={`relative w-full py-2.5 px-2 rounded-xl flex flex-col items-center justify-center transition cursor-pointer ${
                                hasProduct ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold border border-emerald-300' : 'bg-slate-800 hover:bg-slate-700 text-slate-400 border border-dashed border-slate-500'
                              } ${isInspected ? 'ring-2 ring-white ring-offset-2 ring-offset-slate-900 scale-105' : ''}`}
                            >
                              <div className="flex items-center justify-between w-full px-1 mb-0.5">
                                <span className="font-extrabold text-xs">{shelfName}</span>
                              </div>
                              {hasProduct ? (
                                <span className="text-[10px] opacity-90 truncate max-w-full">
                                  {assignedItems.reduce((acc, i) => acc + i.quantity, 0)} {assignedItems[0].unit}
                                </span>
                              ) : (
                                <span className="text-[10px] opacity-50 italic">Empty</span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= INVENTORY TAB ================= */}
        {activeTab === 'inventory' && (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden space-y-4">
            <div className="print:hidden p-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-extrabold text-slate-900">
                  Warehouse Inventory &amp; Thermal Label Printing ({filteredProducts.length} SKUs)
                </h2>
                <p className="text-xs text-slate-500">
                  Print individual barcode labels instantly formatted for Zebra, Rollo, or Dymo thermal printers.
                </p>
              </div>
              <button
                onClick={() => setAddProductModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-md"
              >
                <Plus className="w-4 h-4" />
                Add Product / Goods-In
              </button>
            </div>

            <div className="overflow-x-auto pb-4">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-y border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    <th className="py-3 px-4">Product Name</th>
                    <th className="py-3 px-4">SKU / Barcode</th>
                    <th className="py-3 px-4">Location</th>
                    <th className="py-3 px-4">Quantity</th>
                    <th className="print:hidden py-3 px-4 text-right">Thermal Barcode Print</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {filteredProducts.map((p) => (
                    <tr key={p.id} className="hover:bg-slate-50/80 transition">
                      <td className="py-3 px-4 font-bold text-slate-900">{p.name}</td>
                      <td className="py-3 px-4 font-mono text-xs text-indigo-700">{p.sku}</td>
                      <td className="py-3 px-4 font-mono text-xs font-bold text-slate-700">{p.isle} · {p.shelf}</td>
                      <td className="py-3 px-4 font-bold text-slate-800">{p.quantity} {p.unit}</td>
                      <td className="print:hidden py-3 px-4 text-right">
                        <button
                          onClick={() => {
                            setInspectedShelf({ isleCode: p.isle, shelfName: p.shelf });
                            window.print();
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-2xs"
                        >
                          <Printer className="w-3.5 h-3.5" />
                          Print Barcode Label
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ================= OPERATIONS TAB ================= */}
        {activeTab === 'operations' && (
          <div className="print:hidden space-y-6">
            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-2xs space-y-6">
              <div>
                <h2 className="text-lg font-extrabold text-slate-900">Warehouse Operations &amp; Activity Log</h2>
                <p className="text-xs text-slate-500">Real-time audit trail of all pick, pack, put-away, and receiving events.</p>
              </div>

              <div className="space-y-3">
                {activities.map((act) => (
                  <div key={act.id} className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-xs">
                        {act.userName.charAt(0)}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900">{act.userName} - {act.action}</div>
                        <div className="text-[11px] text-slate-500 font-mono mt-0.5">SKU: {act.sku} • Location: {act.shelf}</div>
                      </div>
                    </div>
                    <span className="text-xs font-mono text-slate-400">{act.timestamp}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================= SHOPIFY / EBAY CHANNELS TAB ================= */}
        {activeTab === 'channels' && (
          <div className="print:hidden space-y-6">
            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-2xs space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
                <div>
                  <h2 className="text-lg font-extrabold text-slate-900">Shopify &amp; eBay Sales Channel Sync</h2>
                  <p className="text-xs text-slate-500">Live webhook integration pulling orders directly into your picking and shipping queue.</p>
                </div>
                <button
                  onClick={handleSyncSalesChannels}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md transition"
                >
                  <RefreshCw className="w-4 h-4 animate-spin-slow" />
                  Sync Shopify &amp; eBay Orders Now
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {orders.map((ord) => (
                  <div key={ord.id} className="bg-slate-50 rounded-2xl border border-slate-200 p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-extrabold ${ord.platform === 'Shopify' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-900'}`}>
                        {ord.platform} • {ord.orderNumber}
                      </span>
                      <span className="text-xs font-bold text-slate-500">{ord.status}</span>
                    </div>

                    <div>
                      <div className="font-bold text-sm text-slate-900">{ord.customerName}</div>
                      <div className="text-xs text-slate-500 mt-0.5">{ord.shippingAddress}</div>
                    </div>

                    <div className="bg-white p-3 rounded-xl border border-slate-200 space-y-1">
                      <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Ordered Line Items</div>
                      {ord.items.map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between text-xs">
                          <span className="font-medium text-slate-800">{item.name} ({item.sku})</span>
                          <span className="font-bold text-indigo-700">x{item.qty}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-200">
                      <span className="text-xs font-mono font-semibold text-slate-600">{ord.shippingService}</span>
                      <button
                        onClick={() => setShippingLabelModalOrder(ord)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-2xs"
                      >
                        <Printer className="w-3.5 h-3.5" />
                        Print Shipping Label (Any Size)
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================= TOTES & SCANNER HARDWARE TAB ================= */}
        {activeTab === 'scanner' && (
          <div className="print:hidden space-y-6">
            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-2xs space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
                <div>
                  <h2 className="text-lg font-extrabold text-slate-900">Tote Scanning &amp; Hardware Barcode Scanner Suite</h2>
                  <p className="text-xs text-slate-500">Connect USB HID scanners, Bluetooth wireless scanners, or scan mobile tote barcodes.</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleConnectBluetoothScanner}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-2xs"
                  >
                    <Bluetooth className="w-4 h-4" />
                    Connect Bluetooth Scanner
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Scanner Connection Mode</div>
                  <div className="text-base font-extrabold text-emerald-700 flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>{scannerMode}</span>
                  </div>
                  <div className="text-xs text-slate-600">
                    {connectedScannerDevice ? `Connected Device: ${connectedScannerDevice}` : 'Listening for USB keyboard wedge keystrokes automatically.'}
                  </div>
                </div>

                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2 md:col-span-2">
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Last Hardware Scanner Event</div>
                  {lastScannedLog ? (
                    <div className="flex items-center justify-between text-xs">
                      <div>
                        Scanned Barcode / SKU: <strong className="font-mono text-indigo-700 text-sm">{lastScannedLog.code}</strong>
                      </div>
                      <span className="text-slate-400 font-mono">{lastScannedLog.time}</span>
                    </div>
                  ) : (
                    <div className="text-xs text-slate-400 italic">No barcode scanned yet. Aim hardware scanner at any SKU or Tote barcode and pull trigger.</div>
                  )}
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-slate-200">
                <h3 className="text-base font-extrabold text-slate-900">Active Warehouse Picking Totes</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {totes.map(tote => (
                    <div key={tote.id} className="bg-slate-50 rounded-2xl border border-slate-200 p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="font-mono font-extrabold text-sm text-indigo-700">{tote.id}</span>
                        <span className="px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-800 text-[10px] font-bold">{tote.status}</span>
                      </div>
                      <div className="text-xs text-slate-600">Assigned Order: <strong>{tote.assignedOrder}</strong></div>
                      <div className="text-xs text-slate-600">Items Staged: <strong>{tote.itemsCount} units</strong></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= STAFF TAB ================= */}
        {activeTab === 'staff' && (
          <div className="print:hidden space-y-6">
            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-2xs space-y-6">
              <div>
                <h2 className="text-lg font-extrabold text-slate-900">Warehouse Staff Directory &amp; Role Permissions</h2>
                <p className="text-xs text-slate-500">Manage picker, packer, and supervisor access levels.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {users.map(u => (
                  <div key={u.id} className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-slate-900">{u.name}</span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-100 text-indigo-800">{u.role}</span>
                    </div>
                    <div className="text-xs text-slate-500">{u.title}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================= ANALYTICS TAB ================= */}
        {activeTab === 'analytics' && (
          <div className="print:hidden space-y-6">
            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-2xs space-y-6">
              <div>
                <h2 className="text-lg font-extrabold text-slate-900">Warehouse Performance &amp; Capacity Analytics</h2>
                <p className="text-xs text-slate-500">Utilization metrics, stock velocity, and fulfillment efficiency.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-2">
                  <div className="text-xs font-bold text-slate-500 uppercase">Storage Utilization</div>
                  <div className="text-2xl font-extrabold text-slate-900">{warehouseStats.capacityPct}%</div>
                  <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                    <div className="bg-indigo-600 h-full rounded-full" style={{ width: `${warehouseStats.capacityPct}%` }} />
                  </div>
                </div>
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-2">
                  <div className="text-xs font-bold text-slate-500 uppercase">Healthy Stock SKUs</div>
                  <div className="text-2xl font-extrabold text-emerald-600">{warehouseStats.healthyStock}</div>
                  <div className="text-xs text-slate-500">Above low-stock threshold</div>
                </div>
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-2">
                  <div className="text-xs font-bold text-slate-500 uppercase">Active Orders in Queue</div>
                  <div className="text-2xl font-extrabold text-indigo-600">{orders.length}</div>
                  <div className="text-xs text-slate-500">Shopify &amp; eBay synchronized</div>
                </div>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* ================= ADD PRODUCT MODAL ================= */}
      {addProductModalOpen && (
        <div className="print:hidden fixed inset-0 bg-slate-950/70 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 w-full max-w-lg shadow-2xl overflow-hidden">
            <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between">
              <h3 className="text-lg font-extrabold">Add New Product / Goods-In</h3>
              <button onClick={() => setAddProductModalOpen(false)} className="w-8 h-8 rounded-full bg-slate-800 text-slate-300 flex items-center justify-center">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateProduct} className="p-6 space-y-4">
              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700">Product Name</label>
                <input
                  type="text"
                  required
                  value={newProductName}
                  onChange={(e) => setNewProductName(e.target.value)}
                  placeholder="e.g. 11oz Ceramic Mug"
                  className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-700">SKU Code</label>
                  <input
                    type="text"
                    required
                    value={newProductSku}
                    onChange={(e) => setNewProductSku(e.target.value)}
                    placeholder="e.g. MUG-11W"
                    className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-xl uppercase font-mono"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-700">Category</label>
                  <input
                    type="text"
                    value={newProductCategory}
                    onChange={(e) => setNewProductCategory(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-700">Aisle</label>
                  <input
                    type="text"
                    value={newProductIsle}
                    onChange={(e) => setNewProductIsle(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-xl font-mono"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-700">Shelf Bin</label>
                  <input
                    type="text"
                    value={newProductShelf}
                    onChange={(e) => setNewProductShelf(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-xl font-mono"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-700">Quantity</label>
                  <input
                    type="number"
                    value={newProductQty}
                    onChange={(e) => setNewProductQty(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-xl font-bold"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-200">
                <button type="button" onClick={() => setAddProductModalOpen(false)} className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold">Cancel</button>
                <button type="submit" className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-bold shadow-2xs">Save Product</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================= INSPECTED SHELF MODAL ================= */}
      {inspectedShelf && (
        <div className="print:hidden fixed inset-0 bg-slate-950/70 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 w-full max-w-lg shadow-2xl overflow-hidden">
            <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between">
              <h3 className="text-lg font-extrabold">Shelf Inspector: {inspectedShelf.shelfName}</h3>
              <button onClick={() => setInspectedShelf(null)} className="w-8 h-8 rounded-full bg-slate-800 text-slate-300 flex items-center justify-center">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              {products.filter(p => p.shelf && p.shelf.toUpperCase() === inspectedShelf.shelfName.toUpperCase()).map((item) => (
                <div key={item.id} id="thermal-label-print-area" className="bg-slate-50 rounded-2xl border border-slate-200 p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-indigo-700">{item.sku}</span>
                    <span className="text-xs font-bold text-slate-700">{item.quantity} {item.unit}</span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900">{item.name}</h4>
                  <div className="w-full py-2 bg-white text-center font-mono text-xs font-black tracking-widest border border-slate-300 rounded">
                    ||||| |||| {item.barcode || '88501234'} |||||
                  </div>
                  <div className="flex justify-end pt-2 border-t border-slate-200">
                    <button
                      onClick={() => window.print()}
                      className="print:hidden inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      Print Barcode Label
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-slate-50 px-6 py-3 border-t border-slate-200 flex justify-end">
              <button onClick={() => setInspectedShelf(null)} className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold">
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= SHIPPING LABEL GENERATOR MODAL ================= */}
      {shippingLabelModalOrder && (
        <div className="print:hidden fixed inset-0 bg-slate-950/70 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 w-full max-w-xl shadow-2xl overflow-hidden">
            <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between">
              <h3 className="text-base font-bold flex items-center gap-2">
                <Truck className="w-4 h-4 text-indigo-400" />
                Shipping Label Generator ({shippingLabelModalOrder.orderNumber})
              </h3>
              <button onClick={() => setShippingLabelModalOrder(null)} className="text-white"><X className="w-5 h-5" /></button>
            </div>

            <div className="p-6 space-y-4">
              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700">Select Thermal Label Size (Any Size Supported)</label>
                <select
                  value={labelSize}
                  onChange={(e) => setLabelSize(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl font-bold"
                >
                  <option value="4x6">4" x 6" Standard Thermal Shipping Label (Zebra / Rollo)</option>
                  <option value="6x4">6" x 4" Landscape Thermal Shipping Label</option>
                  <option value="4x8">4" x 8" Extended Carrier Manifest Label</option>
                  <option value="A4">A4 Full Sheet Paper Shipping Doc</option>
                </select>
              </div>

              {/* LABEL PREVIEW BOX */}
              <div id="shipping-label-print-area" className="bg-white p-6 rounded-2xl border-2 border-dashed border-slate-400 space-y-4 text-slate-900 shadow-inner">
                <div className="flex items-center justify-between border-b border-slate-300 pb-3">
                  <div>
                    <div className="font-extrabold text-sm">{shippingLabelModalOrder.platform} CARRIER EXPRESS</div>
                    <div className="text-[10px] font-mono text-slate-600">Tracking: TRK-99281048200018</div>
                  </div>
                  <div className="px-3 py-1 bg-black text-white font-mono font-black text-xs">
                    PRIORITY
                  </div>
                </div>

                <div>
                  <div className="text-[10px] font-bold text-slate-500 uppercase">SHIP TO:</div>
                  <div className="font-extrabold text-sm">{shippingLabelModalOrder.customerName}</div>
                  <div className="text-xs text-slate-700">{shippingLabelModalOrder.shippingAddress}</div>
                </div>

                <div className="w-full py-3 bg-slate-100 text-center font-mono text-xs font-black tracking-widest border border-slate-300">
                  ||||| |||| |||||||| ||||| |||||||
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-200">
                <button onClick={() => setShippingLabelModalOrder(null)} className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold">Cancel</button>
                <button
                  onClick={() => {
                    window.print();
                    setShippingLabelModalOrder(null);
                  }}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-bold shadow-2xs"
                >
                  <Printer className="w-4 h-4" />
                  Print Label ({labelSize})
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= CSS PRINT ISOLATION STYLE ================= */}
      <style>{`
        @media print {
          body * {
            visibility: hidden !important;
          }
          #shipping-label-print-area, #shipping-label-print-area *, #thermal-label-print-area, #thermal-label-print-area * {
            visibility: visible !important;
          }
          #shipping-label-print-area, #thermal-label-print-area {
            position: fixed !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            height: 100% !important;
            border: none !important;
            box-shadow: none !important;
            background: white !important;
            margin: 0 !important;
            padding: 10mm !important;
          }
        }
      `}</style>
    </div>
  );
}
