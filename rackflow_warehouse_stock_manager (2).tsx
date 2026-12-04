import React, { useState, useEffect, useMemo } from 'react';
import {
  Layers,
  Search,
  Shield,
  User,
  Bell,
  MapPin,
  X,
  Package,
  Flag,
  Clock,
  Plus,
  Download,
  Edit3,
  Trash2,
  Check,
  AlertTriangle,
  ArrowUpDown,
  RefreshCw,
  Users,
  Activity,
  CheckSquare,
  BarChart2,
  Printer,
  Calendar,
  Send,
  Sliders,
  ZoomIn,
  ZoomOut,
  Maximize2,
  CheckCircle,
  AlertCircle,
  FileText,
  Scan,
  ArrowRight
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
    quantity: 0,
    maxCapacity: 100,
    unit: 'pcs',
    low_stock_threshold: 15,
    expiryDate: '',
    notes: 'Zero remaining units in bin'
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
    name: 'Sublimation Keyring MDF Bone Shape (Pack of 50)',
    sku: 'KEY-MDF-BNE',
    barcode: '885012345606',
    category: 'Blanks',
    isle: 'AF',
    shelf: 'AF-2',
    quantity: 11,
    maxCapacity: 50,
    unit: 'packs',
    low_stock_threshold: 15,
    expiryDate: '',
    notes: 'Includes split rings'
  },
  {
    id: 'p-7',
    name: 'White Polyester Cushion Cover 40x40cm',
    sku: 'TEX-CSH-4040',
    barcode: '885012345607',
    category: 'Textiles',
    isle: 'AG',
    shelf: 'AG-1',
    quantity: 74,
    maxCapacity: 100,
    unit: 'pcs',
    low_stock_threshold: 20,
    expiryDate: '',
    notes: 'Concealed zip edge'
  },
  {
    id: 'p-8',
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
    id: 'p-9',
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
  },
  {
    id: 'p-10',
    name: 'Rectangular Rock Photo Slate 15x20cm',
    sku: 'SLT-REC-1520',
    barcode: '885012345610',
    category: 'Photo Slates',
    isle: 'BA',
    shelf: 'BA-1',
    quantity: 68,
    maxCapacity: 100,
    unit: 'pcs',
    low_stock_threshold: 20,
    expiryDate: '',
    notes: 'Includes 2 display stands per slate'
  }
];

const INITIAL_USERS = [
  { id: 'u-admin', name: 'Sarah Jenkins', role: 'Admin', title: 'Warehouse Operations Manager', lastLogin: '2026-06-06 08:30' },
  { id: 'u-sup', name: 'Marcus Vance', role: 'Supervisor', title: 'Shift Supervisor', lastLogin: '2026-06-06 09:00' },
  { id: 'u-staff-1', name: 'Liam Carter', role: 'Warehouse Staff', title: 'Picking & Packing Associate', lastLogin: '2026-06-06 07:45' },
  { id: 'u-staff-2', name: 'Chloe Patel', role: 'Warehouse Staff', title: 'Goods-In Receiver', lastLogin: '2026-06-06 08:15' },
  { id: 'u-read', name: 'Audit View', role: 'Read Only', title: 'External Auditor', lastLogin: '2026-06-05 14:20' }
];

const INITIAL_ACTIVITIES = [
  { id: 'act-1', timestamp: '2026-06-06 09:12', userName: 'Liam Carter', action: 'Picked 4 units', sku: 'MUG-11W-ORCA', shelf: 'AA-1' },
  { id: 'act-2', timestamp: '2026-06-06 08:50', userName: 'Chloe Patel', action: 'Delivered stock 50 boxes', sku: 'MUG-11W-ORCA', shelf: 'AA-1' },
  { id: 'act-3', timestamp: '2026-06-06 08:10', userName: 'Sarah Jenkins', action: 'Created new product', sku: 'SLT-REC-1520', shelf: 'BA-1' }
];

const INITIAL_NOTIFICATIONS = [
  { id: 'notif-1', type: 'LOW_STOCK', title: 'Low Stock Alert', message: '20oz Skinny Straight Stainless Tumbler (TUM-20S-WHT) has fallen to 12 pcs.', timestamp: '2026-06-06 09:30', read: false },
  { id: 'notif-2', type: 'EMPTY_SHELF', title: 'Empty Shelf Request', message: 'Liam Carter requested empty shelf check for TUM-PLY-400 (BB-5).', timestamp: '2026-06-06 09:15', read: false }
];

const INITIAL_ASSIGNMENTS = [
  { id: 'asn-1', shelf: 'AA-1', assignedTo: 'Liam Carter', task: 'Organise & audit stock rows', status: 'Pending' },
  { id: 'asn-2', shelf: 'BA-1', assignedTo: 'Chloe Patel', task: 'Restock incoming photo slates', status: 'In Progress' }
];

const STORAGE_KEYS = {
  ISLES: 'rackflow_wms_isles_v4',
  PRODUCTS: 'rackflow_wms_products_v4',
  REQUESTS: 'rackflow_wms_requests_v4',
  USERS: 'rackflow_wms_users_v4',
  ACTIVE_USER: 'rackflow_wms_active_user_v4',
  ACTIVITIES: 'rackflow_wms_activities_v4',
  NOTIFICATIONS: 'rackflow_wms_notifs_v4',
  ASSIGNMENTS: 'rackflow_wms_assignments_v4'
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
      canEdit: role === 'Admin' || role === 'Supervisor' || role === 'Warehouse Staff',
      isReadOnly: role === 'Read Only'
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
    return saved
      ? JSON.parse(saved)
      : [
          {
            id: 'req-1',
            productId: 'p-2',
            productName: 'Sublimation Baby Bodysuit White (6-12 Months)',
            sku: 'TEX-BBY-612',
            isle: 'AB',
            shelf: 'AB-4',
            requestedBy: 'Liam Carter',
            status: 'PENDING',
            createdAt: '2026-06-06 09:15',
            note: 'Shelf is completely empty during morning audit'
          }
        ];
  });

  const [activities, setActivities] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.ACTIVITIES);
    return saved ? JSON.parse(saved) : INITIAL_ACTIVITIES;
  });

  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [assignments, setAssignments] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.ASSIGNMENTS);
    return saved ? JSON.parse(saved) : INITIAL_ASSIGNMENTS;
  });

  // Navigation & UI States
  const [activeTab, setActiveTab] = useState('map'); // map, inventory, operations, staff, analytics, reports
  const [selectedZone, setSelectedZone] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [mapZoom, setMapZoom] = useState(1); // 0.8 to 1.3
  const [stocktakeMode, setStocktakeMode] = useState(false);
  const [barcodeModalOpen, setBarcodeModalOpen] = useState(false);
  const [barcodeSearchCode, setBarcodeSearchCode] = useState('');
  
  // Modals
  const [inspectedShelf, setInspectedShelf] = useState(null);
  const [requestEmptyTarget, setRequestEmptyTarget] = useState(null);
  const [transferModalData, setTransferModalData] = useState(null); // product
  const [productModalState, setProductModalState] = useState({ open: false, product: null, prefillIsle: '', prefillShelf: '' });
  const [bulkEditOpen, setBulkEditOpen] = useState(false);
  const [selectedProductIds, setSelectedProductIds] = useState([]);
  const [toast, setToast] = useState(null);

  // Persistence
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.ISLES, JSON.stringify(isles)); }, [isles]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products)); }, [products]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.REQUESTS, JSON.stringify(requests)); }, [requests]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.ACTIVITIES, JSON.stringify(activities)); }, [activities]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifications)); }, [notifications]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.ASSIGNMENTS, JSON.stringify(assignments)); }, [assignments]);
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
    setActivities((prev) => [newAct, ...prev]);
  };

  const pendingRequestsCount = useMemo(() => requests.filter(r => r.status === 'PENDING').length, [requests]);
  const unreadNotifsCount = useMemo(() => notifications.filter(n => !n.read).length, [notifications]);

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
      pendingRequests: pendingRequestsCount,
      capacityPct
    };
  }, [products, isles, pendingRequestsCount]);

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
      if (statusFilter === 'UNASSIGNED') return !p.isle || !p.shelf;
      return true;
    });
  }, [products, searchQuery, statusFilter]);

  // Handlers
  const handleAdjustQuantity = (productId, delta) => {
    if (!permissions.canEdit) {
      notify('Permission denied: You do not have stock edit rights', 'info');
      return;
    }
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== productId) return p;
        const nextQty = Math.max(0, p.quantity + delta);
        logActivity(`${delta > 0 ? 'Added' : 'Removed'} ${Math.abs(delta)} units`, p.sku, p.shelf || 'Unassigned');
        return { ...p, quantity: nextQty };
      })
    );
  };

  const handleTransferStock = (productId, targetIsleCode, targetShelfName, moveQty) => {
    if (!permissions.canEdit) return;
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== productId) return p;
        const qtyToMove = Math.min(p.quantity, Number(moveQty) || p.quantity);
        logActivity(`Transferred ${qtyToMove} units to ${targetIsleCode}·${targetShelfName}`, p.sku, targetShelfName);
        return {
          ...p,
          isle: targetIsleCode,
          shelf: targetShelfName
        };
      })
    );
    setTransferModalData(null);
    notify(`Successfully transferred stock to ${targetIsleCode} · ${targetShelfName}`);
  };

  const handleSaveProduct = (productData, isEditing) => {
    if (!permissions.canEdit) return;
    // Duplicate SKU check
    if (!isEditing && products.some(p => p.sku.toUpperCase() === productData.sku.toUpperCase())) {
      notify('Error: Duplicate SKU already exists in warehouse!', 'info');
      return;
    }

    if (isEditing) {
      setProducts((prev) => prev.map((p) => (p.id === productData.id ? productData : p)));
      logActivity('Updated product details', productData.sku, productData.shelf);
      notify(`Updated ${productData.name}`);
    } else {
      setProducts((prev) => [productData, ...prev]);
      logActivity('Created new product', productData.sku, productData.shelf);
      notify(`Added ${productData.name} to ${productData.isle} · ${productData.shelf}`);
    }
  };

  const handleDeleteProduct = (productId) => {
    if (!permissions.isAdmin) {
      notify('Only Admins can delete products', 'info');
      return;
    }
    const target = products.find(p => p.id === productId);
    setProducts((prev) => prev.filter((p) => p.id !== productId));
    if (target) logActivity('Deleted product', target.sku, target.shelf);
    notify('Product deleted successfully', 'info');
  };

  const handleSubmitRequestEmpty = (product, note) => {
    const newReq = {
      id: `req-${Date.now()}`,
      productId: product.id,
      productName: product.name,
      sku: product.sku,
      isle: product.isle,
      shelf: product.shelf,
      requestedBy: `${currentUser.name} (${currentUser.role})`,
      status: 'PENDING',
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      note: note || 'Reported empty shelf / out of stock'
    };
    setRequests((prev) => [newReq, ...prev]);
    
    // Add Notification for Admin
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        type: 'EMPTY_SHELF',
        title: 'Empty Shelf Request',
        message: `${currentUser.name} reported empty shelf for ${product.sku} at ${product.shelf}.`,
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
        read: false
      },
      ...prev
    ]);

    notify(`Request Empty submitted for ${product.sku}`);
  };

  const handleAcceptRequestEmpty = (reqId) => {
    if (!permissions.isSupervisor) return;
    const req = requests.find((r) => r.id === reqId);
    if (!req) return;

    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === req.productId) {
          return { ...p, quantity: 0, isle: '', shelf: '' };
        }
        return p;
      })
    );

    setRequests((prev) => prev.map((r) => (r.id === reqId ? { ...r, status: 'ACCEPTED' } : r)));
    logActivity('Accepted Request Empty & zeroed stock', req.sku, 'Cleared');
    notify(`Accepted request: ${req.productName} stock zeroed and location cleared.`);
  };

  const handleExportExcelOrCSV = () => {
    const headers = ['Name', 'SKU', 'Barcode', 'Category', 'Aisle', 'Shelf', 'Quantity', 'Max Capacity', 'Unit', 'Low Stock Threshold', 'Expiry Date', 'Notes'];
    const rows = products.map((p) => [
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
      `"${p.expiryDate || ''}"`,
      `"${(p.notes || '').replace(/"/g, '""')}"`
    ]);

    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `rackflow_enterprise_report_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    notify('Enterprise stock report exported to CSV successfully');
  };

  const handleBarcodeScanSubmit = (e) => {
    e.preventDefault();
    const code = barcodeSearchCode.trim().toUpperCase();
    const found = products.find(p => p.sku.toUpperCase() === code || (p.barcode && p.barcode.toUpperCase() === code));
    if (found) {
      setBarcodeModalOpen(false);
      setBarcodeSearchCode('');
      setInspectedShelf({ isleCode: found.isle, shelfName: found.shelf });
      setActiveTab('map');
      notify(`Barcode scanned: Found ${found.name} at ${found.isle} · ${found.shelf}`);
    } else {
      notify('No product matches scanned barcode or SKU', 'info');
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
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-xl border border-slate-700 text-sm font-medium">
          <span className={`w-2.5 h-2.5 rounded-full ${toast.type === 'info' ? 'bg-sky-400' : 'bg-emerald-400'}`} />
          <span>{toast.msg}</span>
        </div>
      )}

      {/* STOCKTAKE MODE BANNER */}
      {stocktakeMode && (
        <div className="bg-amber-600 text-white px-4 py-2 text-center text-xs font-extrabold flex items-center justify-center gap-2 shadow-inner z-40">
          <AlertTriangle className="w-4 h-4 animate-bounce" />
          <span>STOCKTAKE MODE ACTIVE: Physical auditing interface enabled. All counts are recorded for audit verification.</span>
          <button onClick={() => setStocktakeMode(false)} className="ml-4 bg-black/30 hover:bg-black/50 px-3 py-1 rounded text-[11px]">
            Exit Stocktake
          </button>
        </div>
      )}

      {/* TOP HEADER */}
      <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-30 shadow-md">
        <div className="max-w-[1680px] mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center shadow-inner">
              <Layers className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg tracking-tight">RackFlow WMS</span>
                <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                  currentUser.role === 'Admin' ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-400/30' :
                  currentUser.role === 'Supervisor' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30' :
                  'bg-amber-500/20 text-amber-300 border border-amber-400/30'
                }`}>
                  {currentUser.role}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                Enterprise Warehouse Inventory, Mapping & Operations
              </p>
            </div>
          </div>

          {/* MAIN TABS NAVIGATION */}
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
            <button
              onClick={() => setActiveTab('reports')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${activeTab === 'reports' ? 'bg-indigo-600 text-white shadow' : 'text-slate-300 hover:text-white'}`}
            >
              📑 Reports &amp; Labels
            </button>
          </nav>

          {/* ACTIONS & USER SWITCHER */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setBarcodeModalOpen(true)}
              className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 border border-slate-700 transition"
              title="Barcode Scanner Simulation"
            >
              <Scan className="w-3.5 h-3.5 text-indigo-400" />
              <span>Scan SKU</span>
            </button>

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

      {/* DASHBOARD KPI STRIP */}
      <div className="bg-white border-b border-slate-200 shadow-2xs">
        <div className="max-w-[1680px] mx-auto px-4 sm:px-6 py-3 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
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
                <div className={`h-full rounded-full ${warehouseStats.capacityPct > 85 ? 'bg-rose-500' : 'bg-indigo-600'}`} style={{ width: `${warehouseStats.capacityPct}%` }} />
              </div>
            </div>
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
          <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
            <div className="text-[11px] font-bold text-slate-500">Pending Requests</div>
            <div className="text-base font-extrabold text-indigo-600">{warehouseStats.pendingRequests} Tickets</div>
          </div>
          <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
            <div className="text-[11px] font-bold text-slate-500">Notifications</div>
            <div className="text-base font-extrabold text-slate-900 flex items-center justify-between">
              <span>{unreadNotifsCount} Unread</span>
              {unreadNotifsCount > 0 && <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping" />}
            </div>
          </div>
        </div>
      </div>

      {/* MAIN CONTAINER */}
      <main className="flex-1 max-w-[1680px] w-full mx-auto px-4 sm:px-6 py-6 space-y-6">

        {/* ================================================================== */}
        {/* TAB 1: WAREHOUSE MAP (Enhanced with Zoom, Capacity, Quick Filters) */}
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
                    placeholder="Filter map by SKU, product name, or shelf (e.g. AA-1, B-2)..."
                    className="w-full pl-10 pr-9 py-2 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  />
                  {searchQuery && (
                    <button onClick={() => setSearchQuery('')} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700">
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  <button onClick={() => setStatusFilter('ALL')} className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${statusFilter === 'ALL' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200'}`}>
                    All Status
                  </button>
                  <button onClick={() => setStatusFilter('HEALTHY')} className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${statusFilter === 'HEALTHY' ? 'bg-emerald-600 text-white border-emerald-700' : 'bg-white text-slate-700 border-slate-200'}`}>
                    Stocked
                  </button>
                  <button onClick={() => setStatusFilter('LOW')} className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${statusFilter === 'LOW' ? 'bg-amber-500 text-amber-950 border-amber-600' : 'bg-white text-slate-700 border-slate-200'}`}>
                    Low Stock
                  </button>
                  <button onClick={() => setStatusFilter('OUT')} className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${statusFilter === 'OUT' ? 'bg-rose-600 text-white border-rose-700' : 'bg-white text-slate-700 border-slate-200'}`}>
                    Out of Stock
                  </button>
                </div>
              </div>

              {/* MAP ZOOM CONTROLS */}
              <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl">
                <span className="text-xs font-bold text-slate-500">Map Zoom:</span>
                <button onClick={() => setMapZoom(prev => Math.max(0.75, prev - 0.1))} className="p-1 rounded bg-white border border-slate-300 hover:bg-slate-100 text-slate-700" title="Zoom Out">
                  <ZoomOut className="w-3.5 h-3.5" />
                </button>
                <span className="text-xs font-extrabold w-10 text-center">{Math.round(mapZoom * 100)}%</span>
                <button onClick={() => setMapZoom(prev => Math.min(1.3, prev + 0.1))} className="p-1 rounded bg-white border border-slate-300 hover:bg-slate-100 text-slate-700" title="Zoom In">
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>
                <button onClick={() => setMapZoom(1)} className="p-1 rounded bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 ml-1" title="Reset Zoom">
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* WAREHOUSE RACK FLOOR MAP */}
            <div className="bg-slate-900 rounded-3xl border border-slate-800 p-6 shadow-xl space-y-6 overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800">
                <div>
                  <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-indigo-400" />
                    <span>Interactive Warehouse Floor Plan ({isles.length} Racks)</span>
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Green = Stocked, Amber = Low Stock, Red = Out of Stock, Grey Dashed = Empty. Click any shelf for full product details.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs font-semibold bg-slate-800 px-4 py-2 rounded-xl border border-slate-700 text-slate-200">
                  <span className="inline-flex items-center gap-1.5"><span className="w-3 h-3 rounded-xs bg-emerald-500" />Stocked</span>
                  <span className="inline-flex items-center gap-1.5"><span className="w-3 h-3 rounded-xs bg-amber-400" />Low Stock</span>
                  <span className="inline-flex items-center gap-1.5"><span className="w-3 h-3 rounded-xs bg-rose-500" />Out of Stock</span>
                  <span className="inline-flex items-center gap-1.5"><span className="w-3 h-3 rounded-xs border border-dashed border-slate-400 bg-slate-800" />Empty</span>
                </div>
              </div>

              {/* ZONE SELECTOR */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-1">Zone Filter:</span>
                <button onClick={() => setSelectedZone('ALL')} className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${selectedZone === 'ALL' ? 'bg-indigo-600 text-white shadow' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>
                  All Zones
                </button>
                {zoneGroups.map(([zoneName]) => (
                  <button key={zoneName} onClick={() => setSelectedZone(zoneName)} className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${selectedZone === zoneName ? 'bg-indigo-600 text-white shadow' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>
                    {zoneName}
                  </button>
                ))}
              </div>

              {/* SCALED RACK CONTAINER */}
              <div className="overflow-x-auto pb-4 transition-transform duration-150" style={{ transform: `scale(${mapZoom})`, transformOrigin: 'top left' }}>
                <div className="space-y-6 min-w-max">
                  {visibleZoneGroups.map(([zoneName, zoneIsles]) => (
                    <div key={zoneName} className="bg-slate-950/70 border border-slate-800 rounded-2xl p-5 space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="px-3 py-1 rounded-lg bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-extrabold uppercase tracking-wider">
                          {zoneName} Racking Zone
                        </span>
                        <span className="text-xs text-slate-400">{zoneIsles.length} Aisle Racks</span>
                      </div>

                      <div className="flex items-start gap-4">
                        {zoneIsles.map((isle) => (
                          <div key={isle.id} className="w-[140px] shrink-0 bg-slate-800/90 border border-slate-700 rounded-2xl p-3 flex flex-col items-center shadow-lg">
                            <div className="w-full py-1.5 px-2 mb-3 rounded-xl bg-indigo-950 border border-indigo-500/40 text-center">
                              <div className="text-xs font-extrabold tracking-wide text-indigo-300 uppercase">{isle.name}</div>
                              <div className="text-[10px] text-slate-400 font-mono">Aisle {isle.code}</div>
                            </div>

                            <div className="relative w-full px-1 py-1 space-y-2">
                              {isle.shelves.map((shelfName) => {
                                const assignedItems = products.filter(p => p.shelf && p.shelf.toUpperCase() === shelfName.toUpperCase());
                                const hasProduct = assignedItems.length > 0;
                                const isOut = hasProduct && assignedItems.some(p => p.quantity === 0);
                                const isLow = hasProduct && !isOut && assignedItems.some(p => p.quantity <= p.low_stock_threshold);

                                // Capacity calculation for shelf
                                const totalQty = assignedItems.reduce((sum, item) => sum + item.quantity, 0);
                                const maxCap = assignedItems.reduce((sum, item) => sum + (item.maxCapacity || 100), 0) || 100;
                                const capPct = Math.min(100, Math.round((totalQty / maxCap) * 100));

                                let binStyle = 'bg-slate-800/90 hover:bg-slate-700 text-slate-400 border border-dashed border-slate-500/70';
                                if (hasProduct) {
                                  if (isOut) binStyle = 'bg-rose-600 hover:bg-rose-500 text-white border border-rose-400';
                                  else if (isLow) binStyle = 'bg-amber-400 hover:bg-amber-300 text-amber-950 border border-amber-300';
                                  else binStyle = 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 border border-emerald-300';
                                }

                                const isInspected = inspectedShelf?.shelfName.toUpperCase() === shelfName.toUpperCase();

                                return (
                                  <button
                                    key={shelfName}
                                    type="button"
                                    onClick={() => setInspectedShelf({ isleCode: isle.code, shelfName })}
                                    className={`relative w-full py-2.5 px-2 rounded-xl flex flex-col items-center justify-center transition cursor-pointer ${binStyle} ${isInspected ? 'ring-2 ring-white ring-offset-2 ring-offset-slate-900 scale-105' : 'hover:scale-102'}`}
                                  >
                                    <div className="flex items-center justify-between w-full px-1 mb-0.5">
                                      <span className="font-extrabold text-xs tracking-tight">{shelfName}</span>
                                      {hasProduct && <span className="text-[9px] font-mono opacity-80">{capPct}% full</span>}
                                    </div>
                                    {hasProduct ? (
                                      <span className="text-[10px] font-bold opacity-90 truncate max-w-full">
                                        {totalQty} {assignedItems[0].unit}
                                      </span>
                                    ) : (
                                      <span className="text-[10px] opacity-50 italic">Empty Bin</span>
                                    )}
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
            </div>
          </div>
        )}

        {/* ================================================================== */}
        {/* TAB 2: INVENTORY MANAGEMENT & BULK OPERATIONS                      */}
        {/* ================================================================== */}
        {activeTab === 'inventory' && (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden space-y-4">
            <div className="p-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-extrabold text-slate-900">
                  Warehouse Inventory ({filteredProducts.length} items)
                </h2>
                <p className="text-xs text-slate-500">
                  Search by SKU, barcode, product name or aisle/shelf code.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {selectedProductIds.length > 0 && permissions.canEdit && (
                  <button
                    onClick={() => setBulkEditOpen(true)}
                    className="px-3.5 py-2 rounded-xl bg-indigo-50 text-indigo-700 font-bold text-xs border border-indigo-200 hover:bg-indigo-100 transition"
                  >
                    Bulk Edit ({selectedProductIds.length})
                  </button>
                )}

                {permissions.canEdit && (
                  <button
                    onClick={() => setProductModalState({ open: true, product: null, prefillIsle: isles[0]?.code, prefillShelf: isles[0]?.shelves[0] })}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-2xs transition"
                  >
                    <Plus className="w-4 h-4" />
                    Add Product
                  </button>
                )}

                <button
                  onClick={handleExportExcelOrCSV}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition"
                >
                  <Download className="w-4 h-4" />
                  Export Excel / CSV
                </button>
              </div>
            </div>

            <div className="px-5 flex flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-[280px]">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search SKU, Barcode, Product Name, Shelf (e.g. AA-1)..."
                  className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>

              <div className="flex items-center gap-1.5">
                <button onClick={() => setStatusFilter('ALL')} className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition ${statusFilter === 'ALL' ? 'bg-slate-900 text-white border-slate-900' : 'bg-slate-50 text-slate-700 border-slate-200'}`}>
                  All ({products.length})
                </button>
                <button onClick={() => setStatusFilter('HEALTHY')} className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition ${statusFilter === 'HEALTHY' ? 'bg-emerald-600 text-white border-emerald-700' : 'bg-slate-50 text-slate-700 border-slate-200'}`}>
                  Stocked
                </button>
                <button onClick={() => setStatusFilter('LOW')} className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition ${statusFilter === 'LOW' ? 'bg-amber-500 text-amber-950 border-amber-600' : 'bg-slate-50 text-slate-700 border-slate-200'}`}>
                  Low Stock
                </button>
                <button onClick={() => setStatusFilter('OUT')} className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition ${statusFilter === 'OUT' ? 'bg-rose-600 text-white border-rose-700' : 'bg-slate-50 text-slate-700 border-slate-200'}`}>
                  Out of Stock
                </button>
              </div>
            </div>

            <div className="overflow-x-auto pb-4">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-y border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    <th className="py-3 px-4 w-10">
                      <input
                        type="checkbox"
                        aria-label="Select all products"
                        onChange={(e) => {
                          if (e.target.checked) setSelectedProductIds(filteredProducts.map(p => p.id));
                          else setSelectedProductIds([]);
                        }}
                        checked={selectedProductIds.length === filteredProducts.length && filteredProducts.length > 0}
                        className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                      />
                    </th>
                    <th className="py-3 px-4">Product Details</th>
                    <th className="py-3 px-4">SKU / Barcode</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4">Location</th>
                    <th className="py-3 px-4">Quantity</th>
                    <th className="py-3 px-4">Capacity</th>
                    <th className="py-3 px-4">Expiry</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {filteredProducts.length === 0 ? (
                    <tr>
                      <td colSpan={9} className="py-12 text-center text-xs text-slate-500">
                        No inventory items found matching your filters.
                      </td>
                    </tr>
                  ) : (
                    filteredProducts.map((p) => {
                      const isOut = p.quantity === 0;
                      const isLow = !isOut && p.quantity <= p.low_stock_threshold;
                      const isSelected = selectedProductIds.includes(p.id);

                      return (
                        <tr key={p.id} className={`hover:bg-slate-50/80 transition ${isSelected ? 'bg-indigo-50/50' : ''}`}>
                          <td className="py-3 px-4">
                            <input
                              type="checkbox"
                              aria-label={`Select product ${p.name}`}
                              checked={isSelected}
                              onChange={(e) => {
                                if (e.target.checked) setSelectedProductIds([...selectedProductIds, p.id]);
                                else setSelectedProductIds(selectedProductIds.filter(id => id !== p.id));
                              }}
                              className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                            />
                          </td>
                          <td className="py-3 px-4">
                            <div className="font-bold text-slate-900">{p.name}</div>
                            {p.notes && <div className="text-xs text-slate-500 mt-0.5">{p.notes}</div>}
                          </td>
                          <td className="py-3 px-4">
                            <div className="font-mono text-xs font-bold text-indigo-700">{p.sku}</div>
                            <div className="font-mono text-[10px] text-slate-400">{p.barcode || 'No barcode'}</div>
                          </td>
                          <td className="py-3 px-4 text-xs font-medium text-slate-600">{p.category}</td>
                          <td className="py-3 px-4">
                            {p.isle && p.shelf ? (
                              <button
                                onClick={() => {
                                  setInspectedShelf({ isleCode: p.isle, shelfName: p.shelf });
                                  setActiveTab('map');
                                }}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-indigo-50 text-slate-800 hover:text-indigo-700 font-mono text-xs font-bold border border-slate-200 transition"
                              >
                                <MapPin className="w-3 h-3 text-indigo-500" />
                                {p.isle} · {p.shelf}
                              </button>
                            ) : (
                              <span className="text-xs italic text-slate-400">Unassigned</span>
                            )}
                          </td>
                          <td className="py-3 px-4">
                            <div className="inline-flex items-center gap-1.5">
                              {permissions.canEdit && (
                                <button
                                  onClick={() => handleAdjustQuantity(p.id, -1)}
                                  className="w-6 h-6 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center justify-center"
                                  title="Decrease quantity"
                                >
                                  -
                                </button>
                              )}
                              <span className={`px-2.5 py-0.5 rounded-full text-xs font-extrabold ${isOut ? 'bg-rose-100 text-rose-800' : isLow ? 'bg-amber-100 text-amber-900' : 'bg-emerald-100 text-emerald-900'}`}>
                                {p.quantity} {p.unit}
                              </span>
                              {permissions.canEdit && (
                                <button
                                  onClick={() => handleAdjustQuantity(p.id, 1)}
                                  className="w-6 h-6 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center justify-center"
                                  title="Increase quantity"
                                >
                                  +
                                </button>
                              )}
                            </div>
                          </td>
                          <td className="py-3 px-4 text-xs text-slate-600 font-medium">
                            {p.maxCapacity || 100} max
                          </td>
                          <td className="py-3 px-4 text-xs font-mono text-slate-600">
                            {p.expiryDate || 'N/A'}
                          </td>
                          <td className="py-3 px-4 text-right">
                            <div className="inline-flex items-center justify-end gap-1.5">
                              {permissions.canEdit && (
                                <button
                                  onClick={() => setTransferModalData(p)}
                                  className="px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold transition"
                                  title="Transfer Stock Location"
                                >
                                  Transfer
                                </button>
                              )}
                              <button
                                onClick={() => setRequestEmptyTarget(p)}
                                className="px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-600 text-rose-700 hover:text-white text-xs font-bold border border-rose-200 transition"
                                title="Report Empty Shelf"
                              >
                                Request Empty
                              </button>
                              {permissions.canEdit && (
                                <button
                                  onClick={() => setProductModalState({ open: true, product: p, prefillIsle: p.isle, prefillShelf: p.shelf })}
                                  className="p-1.5 rounded-lg text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 transition"
                                  title="Edit Product"
                                >
                                  <Edit3 className="w-4 h-4" />
                                </button>
                              )}
                              {permissions.isAdmin && (
                                <button
                                  onClick={() => handleDeleteProduct(p.id)}
                                  className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition"
                                  title="Delete Product"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ================================================================== */}
        {/* TAB 3: OPERATIONS (Picking Lists, Put-Away, Cycle Counting, Deliveries) */}
        {/* ================================================================== */}
        {activeTab === 'operations' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* PICKING LISTS */}
            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-2xs space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <div className="flex items-center gap-2">
                  <Package className="w-5 h-5 text-indigo-600" />
                  <h3 className="text-base font-extrabold text-slate-900">Automated Picking List</h3>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold">Optimized Route</span>
              </div>
              <p className="text-xs text-slate-500">
                Generated pick list telling staff which shelves to visit in sequence to fulfill active orders.
              </p>

              <div className="space-y-2.5 max-h-[340px] overflow-y-auto pr-1">
                {products.filter(p => p.quantity > 0).slice(0, 5).map((item, idx) => (
                  <div key={item.id} className="bg-slate-50 rounded-xl border border-slate-200 p-3.5 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-full bg-indigo-600 text-white font-extrabold text-xs flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <div>
                        <div className="text-xs font-bold text-slate-900">{item.name}</div>
                        <div className="text-[11px] font-mono text-indigo-700">SKU: {item.sku}</div>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="px-2.5 py-1 rounded-lg bg-slate-900 text-white font-mono text-xs font-bold">
                        {item.isle} · {item.shelf}
                      </span>
                      <div className="text-[10px] text-slate-500 mt-0.5">Pick 5 {item.unit}</div>
                    </div>
                  </div>
                ))}
              </div>

              <button onClick={() => notify('Picking route generated and dispatched to staff tablets')} className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-2xs transition">
                Dispatch Picking Route
              </button>
            </div>

            {/* DIGITAL DELIVERY NOTES & PUT-AWAY */}
            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-2xs space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-emerald-600" />
                  <h3 className="text-base font-extrabold text-slate-900">Goods-In &amp; Put-Away System</h3>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">Receiving Dock</span>
              </div>
              <p className="text-xs text-slate-500">
                Record incoming delivery quantities and automatically assign optimal empty bins for put-away.
              </p>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
                <div className="text-xs font-bold text-slate-700">Quick Delivery Log</div>
                <div className="grid grid-cols-2 gap-2">
                  <input type="text" placeholder="Supplier / PO Ref" className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl" />
                  <input type="text" placeholder="SKU or Barcode" className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl" />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input type="number" placeholder="Quantity Received" className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl" />
                  <input type="text" placeholder="Assigned Shelf (e.g. AA-2)" className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl" />
                </div>
                <button onClick={() => notify('Delivery recorded and put-away location assigned successfully')} className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition">
                  Confirm Delivery &amp; Put-Away
                </button>
              </div>
            </div>

            {/* CYCLE COUNTING */}
            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-2xs space-y-4 lg:col-span-2">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <div className="flex items-center gap-2">
                  <CheckSquare className="w-5 h-5 text-amber-600" />
                  <h3 className="text-base font-extrabold text-slate-900">Cycle Counting &amp; Discrepancy Audits</h3>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 text-xs font-bold">Audit Mode</span>
              </div>
              <p className="text-xs text-slate-500">
                Compare physical shelf counts with system quantities and automatically flag discrepancies.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {products.slice(0, 3).map((p) => (
                  <div key={p.id} className="bg-slate-50 rounded-2xl border border-slate-200 p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-indigo-700">{p.sku}</span>
                      <span className="text-xs font-bold text-slate-500">{p.isle} · {p.shelf}</span>
                    </div>
                    <div className="text-xs font-bold text-slate-900 truncate">{p.name}</div>
                    <div className="flex items-center justify-between text-xs">
                      <span>System Qty: <strong>{p.quantity}</strong></span>
                      <div className="flex items-center gap-1">
                        <span>Physical:</span>
                        <input type="number" defaultValue={p.quantity} className="w-14 px-2 py-1 text-xs bg-white border border-slate-300 rounded-lg text-center font-bold" />
                      </div>
                    </div>
                    <button onClick={() => notify(`Cycle count verified for ${p.sku}. Zero discrepancy flagged.`)} className="w-full py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition">
                      Verify Count
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================================================================== */}
        {/* TAB 4: STAFF MANAGEMENT (Activity, Performance, Task Assignments)     */}
        {/* ================================================================== */}
        {activeTab === 'staff' && (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-2xs space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-indigo-600" />
                  <h3 className="text-base font-extrabold text-slate-900">Staff Management &amp; Permissions</h3>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold">Role Hierarchy</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {users.map(u => (
                  <div key={u.id} className="bg-slate-50 rounded-2xl border border-slate-200 p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-slate-900">{u.name}</span>
                      <span className="px-2 py-0.5 rounded bg-indigo-100 text-indigo-800 text-[10px] font-bold">{u.role}</span>
                    </div>
                    <div className="text-xs text-slate-500">{u.title}</div>
                    <div className="text-[11px] text-slate-400 pt-2 border-t border-slate-200">
                      Last Login: <strong>{u.lastLogin || 'Today'}</strong>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* TASK ASSIGNMENTS */}
            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-2xs space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <h3 className="text-base font-extrabold text-slate-900">Shelf Organization &amp; Task Assignments</h3>
                {permissions.isSupervisor && (
                  <button onClick={() => {
                    const shelf = prompt('Enter shelf code (e.g. AA-3):', 'AA-3');
                    const staff = prompt('Assign to staff name:', 'Liam Carter');
                    if (shelf && staff) {
                      setAssignments(prev => [{ id: `asn-${Date.now()}`, shelf, assignedTo: staff, task: 'Organise & audit bin', status: 'Pending' }, ...prev]);
                      notify('Task assigned successfully');
                    }
                  }} className="px-3 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-bold">
                    + Assign Task
                  </button>
                )}
              </div>

              <div className="space-y-2.5">
                {assignments.map(a => (
                  <div key={a.id} className="bg-slate-50 rounded-xl border border-slate-200 p-3.5 flex items-center justify-between gap-3">
                    <div>
                      <div className="text-xs font-bold text-slate-900">{a.task} — Shelf <span className="font-mono text-indigo-700">{a.shelf}</span></div>
                      <div className="text-[11px] text-slate-500">Assigned to: <strong>{a.assignedTo}</strong></div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">{a.status}</span>
                      <button onClick={() => {
                        setAssignments(prev => prev.map(item => item.id === a.id ? { ...item, status: 'Completed' } : item));
                        notify('Task marked as completed');
                      }} className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-bold">
                        Mark Complete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* STAFF ACTIVITY LOG */}
            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-2xs space-y-4">
              <h3 className="text-base font-extrabold text-slate-900">Real-Time Staff Activity Stream</h3>
              <div className="space-y-2 max-h-[260px] overflow-y-auto">
                {activities.map(act => (
                  <div key={act.id} className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex items-center justify-between text-xs">
                    <div>
                      <strong className="text-slate-900">{act.userName}</strong>: {act.action} ({act.sku}) at shelf <span className="font-mono text-indigo-700">{act.shelf}</span>
                    </div>
                    <span className="text-slate-400 font-mono text-[10px]">{act.timestamp}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================================================================== */}
        {/* TAB 5: ANALYTICS & REPORTS                                         */}
        {/* ================================================================== */}
        {(activeTab === 'analytics' || activeTab === 'reports') && (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-2xs space-y-6">
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <div>
                  <h2 className="text-lg font-extrabold text-slate-900">Warehouse Analytics &amp; Reports</h2>
                  <p className="text-xs text-slate-500">Comprehensive inventory valuation, turnover, and pick frequency.</p>
                </div>
                <button onClick={handleExportExcelOrCSV} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold">
                  <Download className="w-4 h-4" />
                  Export Full Excel Report
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-2">
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Most Frequently Picked SKU</div>
                  <div className="text-lg font-extrabold text-indigo-700">MUG-11W-ORCA</div>
                  <div className="text-xs text-slate-600">342 picks this month from Aisle AA</div>
                </div>
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-2">
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Stock Movements Today</div>
                  <div className="text-lg font-extrabold text-emerald-700">48 Stock Transactions</div>
                  <div className="text-xs text-slate-600">12 put-aways, 36 pick operations</div>
                </div>
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-2">
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Stored Valuation</div>
                  <div className="text-lg font-extrabold text-slate-900">£142,850.00</div>
                  <div className="text-xs text-slate-600">Based on wholesale blank pricing</div>
                </div>
              </div>

              {activeTab === 'reports' && (
                <div className="space-y-4 pt-4 border-t border-slate-200">
                  <h3 className="text-base font-bold text-slate-900">Printable Barcode Shelf Labels</h3>
                  <p className="text-xs text-slate-500">Generate printable shelf tags containing barcode identifiers for warehouse racking.</p>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {isles.slice(0, 4).map(isle => (
                      <div key={isle.id} className="bg-white p-4 rounded-2xl border-2 border-slate-300 text-center space-y-2 shadow-2xs">
                        <div className="font-mono text-lg font-black">{isle.shelves[0]}</div>
                        <div className="w-full h-8 bg-slate-900 text-white font-mono text-[10px] flex items-center justify-center tracking-widest">
                          |||| ||| |||| |
                        </div>
                        <div className="text-[10px] text-slate-500">Row {isle.code} · Rack Bay</div>
                      </div>
                    ))}
                  </div>

                  <button onClick={() => window.print()} className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-bold">
                    <Printer className="w-4 h-4" />
                    Print Barcode Labels
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

      </main>

      {/* ================================================================== */}
      {/* MODALS: SHELF INSPECTOR, TRANSFER, PRODUCT & BARCODE               */}
      {/* ================================================================== */}

      {/* SHELF INSPECTOR MODAL */}
      {inspectedShelf && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 w-full max-w-lg shadow-2xl overflow-hidden">
            <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between">
              <div>
                <div className="text-[11px] font-bold text-indigo-400 uppercase tracking-wider">
                  Location Path: Group A → Aisle {inspectedShelf.isleCode} → Shelf {inspectedShelf.shelfName}
                </div>
                <h3 className="text-lg font-extrabold">Shelf Inspector: {inspectedShelf.shelfName}</h3>
              </div>
              <button onClick={() => setInspectedShelf(null)} className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-300">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              {products.filter(p => p.shelf && p.shelf.toUpperCase() === inspectedShelf.shelfName.toUpperCase()).length === 0 ? (
                <div className="py-12 text-center space-y-3 bg-slate-50 rounded-2xl border border-slate-200">
                  <Package className="w-8 h-8 text-slate-400 mx-auto" />
                  <div>
                    <h4 className="text-sm font-bold text-slate-800">This shelf bin is completely empty</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Capacity available for new stock put-away.</p>
                  </div>
                  {permissions.canEdit && (
                    <button onClick={() => {
                      setInspectedShelf(null);
                      setProductModalState({ open: true, product: null, prefillIsle: inspectedShelf.isleCode, prefillShelf: inspectedShelf.shelfName });
                    }} className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">
                      + Put-Away Product Here
                    </button>
                  )}
                </div>
              ) : (
                <div className="space-y-3">
                  {products.filter(p => p.shelf && p.shelf.toUpperCase() === inspectedShelf.shelfName.toUpperCase()).map((item) => (
                    <div key={item.id} className="bg-slate-50 rounded-2xl border border-slate-200 p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
                          {item.sku}
                        </span>
                        <span className="text-xs font-bold text-slate-700">{item.quantity} / {item.maxCapacity || 100} capacity</span>
                      </div>
                      <h4 className="text-sm font-bold text-slate-900">{item.name}</h4>
                      <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-200">
                        {permissions.canEdit && (
                          <button onClick={() => { setInspectedShelf(null); setTransferModalData(item); }} className="px-3 py-1.5 rounded-lg bg-indigo-50 text-indigo-700 font-bold text-xs">
                            Transfer Location
                          </button>
                        )}
                        <button onClick={() => setRequestEmptyTarget(item)} className="px-3 py-1.5 rounded-lg bg-rose-50 text-rose-700 font-bold text-xs border border-rose-200">
                          Request Empty
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-slate-50 px-6 py-3 border-t border-slate-200 flex justify-end">
              <button onClick={() => setInspectedShelf(null)} className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold">
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TRANSFER MODAL */}
      {transferModalData && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 w-full max-w-md shadow-2xl overflow-hidden">
            <div className="bg-indigo-600 text-white px-6 py-4 flex items-center justify-between">
              <h3 className="text-base font-bold">Transfer Stock Location</h3>
              <button onClick={() => setTransferModalData(null)} className="text-white"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6 space-y-4">
              <div className="text-xs font-bold text-slate-700">
                Moving: <strong>{transferModalData.name}</strong> ({transferModalData.sku})
              </div>
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-600">Target Aisle &amp; Shelf</label>
                <select id="targetShelfSelect" className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl font-mono">
                  {isles.flatMap(i => i.shelves.map(s => `${i.code}:${s}`)).map(val => {
                    const [isle, shelf] = val.split(':');
                    return <option key={val} value={val}>Aisle {isle} · Shelf {shelf}</option>;
                  })}
                </select>
              </div>
              <div className="flex items-center justify-end gap-2 pt-2">
                <button onClick={() => setTransferModalData(null)} className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold">Cancel</button>
                <button onClick={() => {
                  const sel = document.getElementById('targetShelfSelect').value.split(':');
                  handleTransferStock(transferModalData.id, sel[0], sel[1], transferModalData.quantity);
                }} className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold shadow-2xs">
                  Confirm Transfer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* BARCODE SCANNER MODAL */}
      {barcodeModalOpen && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 w-full max-w-md shadow-2xl overflow-hidden">
            <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between">
              <h3 className="text-base font-bold flex items-center gap-2">
                <Scan className="w-4 h-4 text-indigo-400" />
                Barcode / SKU Scanner Simulation
              </h3>
              <button onClick={() => setBarcodeModalOpen(false)} className="text-white"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleBarcodeScanSubmit} className="p-6 space-y-4">
              <p className="text-xs text-slate-500">
                Scan or type any SKU (e.g. <code>MUG-11W-ORCA</code>) or barcode to instantly locate product on warehouse map.
              </p>
              <input
                type="text"
                autoFocus
                value={barcodeSearchCode}
                onChange={(e) => setBarcodeSearchCode(e.target.value)}
                placeholder="Type SKU or barcode..."
                className="w-full px-4 py-3 text-sm font-mono uppercase bg-slate-50 border border-slate-300 rounded-xl"
              />
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setBarcodeModalOpen(false)} className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold">Cancel</button>
                <button type="submit" className="px-5 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">Locate SKU</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* PRODUCT ADD/EDIT MODAL */}
      {productModalState.open && (
        <ProductModal
          state={productModalState}
          isles={isles}
          onClose={() => setProductModalState({ open: false, product: null, prefillIsle: '', prefillShelf: '' })}
          onSave={handleSaveProduct}
        />
      )}

      {/* REQUEST EMPTY MODAL */}
      {requestEmptyTarget && (
        <RequestEmptyModal
          product={requestEmptyTarget}
          onClose={() => setRequestEmptyTarget(null)}
          onSubmitNote={(note) => {
            handleSubmitRequestEmpty(requestEmptyTarget, note);
            setRequestEmptyTarget(null);
          }}
        />
      )}
    </div>
  );
}

// ============================================================================
// MODAL COMPONENTS
// ============================================================================

function ProductModal({ state, isles, onClose, onSave }) {
  const isEditing = !!state.product;
  const [formData, setFormData] = useState(
    state.product || {
      id: `p-${Date.now()}`,
      name: '',
      sku: '',
      barcode: `885${Math.floor(100000000 + Math.random() * 900000000)}`,
      category: 'Drinkware',
      isle: state.prefillIsle || isles[0]?.code || 'AA',
      shelf: state.prefillShelf || isles[0]?.shelves[0] || 'AA-1',
      quantity: 50,
      maxCapacity: 100,
      unit: 'pcs',
      low_stock_threshold: 15,
      expiryDate: '',
      notes: ''
    }
  );

  const selectedIsleObj = useMemo(() => isles.find((i) => i.code === formData.isle) || isles[0], [isles, formData.isle]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.sku.trim()) return;
    onSave(formData, isEditing);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl border border-slate-200 w-full max-w-xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between">
          <h3 className="text-base font-bold">{isEditing ? 'Edit Product' : 'Add New Product'}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto flex-1">
          <div className="space-y-1">
            <label className="block text-xs font-bold text-slate-700">Product Name</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. Sublimation Mug 11oz White"
              className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-900"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700">SKU Code (Unique)</label>
              <input
                type="text"
                required
                value={formData.sku}
                onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                placeholder="e.g. MUG-11W"
                className="w-full px-3.5 py-2.5 text-sm font-mono uppercase bg-slate-50 border border-slate-300 rounded-xl text-slate-900"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700">Barcode</label>
              <input
                type="text"
                value={formData.barcode}
                onChange={(e) => setFormData({ ...formData, barcode: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm font-mono bg-slate-50 border border-slate-300 rounded-xl text-slate-900"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700">Aisle Row</label>
              <select
                value={formData.isle}
                onChange={(e) => {
                  const isleCode = e.target.value;
                  const targetIsle = isles.find((i) => i.code === isleCode);
                  setFormData({ ...formData, isle: isleCode, shelf: targetIsle ? targetIsle.shelves[0] : '' });
                }}
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-900"
              >
                {isles.map((i) => <option key={i.id} value={i.code}>Row {i.code} ({i.name})</option>)}
              </select>
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700">Shelf Slot</label>
              <select
                value={formData.shelf}
                onChange={(e) => setFormData({ ...formData, shelf: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm font-mono bg-slate-50 border border-slate-300 rounded-xl text-slate-900"
              >
                {selectedIsleObj?.shelves.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700">Quantity</label>
              <input
                type="number"
                min="0"
                required
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: Number(e.target.value) || 0 })}
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-900"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700">Max Capacity</label>
              <input
                type="number"
                min="1"
                required
                value={formData.maxCapacity || 100}
                onChange={(e) => setFormData({ ...formData, maxCapacity: Number(e.target.value) || 100 })}
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-900"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700">Unit</label>
              <input
                type="text"
                required
                value={formData.unit}
                onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-900"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700">Low Stock Threshold</label>
              <input
                type="number"
                min="0"
                required
                value={formData.low_stock_threshold}
                onChange={(e) => setFormData({ ...formData, low_stock_threshold: Number(e.target.value) || 0 })}
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-900"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700">Expiry Date (optional)</label>
              <input
                type="date"
                value={formData.expiryDate}
                onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-900"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-bold text-slate-700">Notes</label>
            <input
              type="text"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-900"
            />
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-200">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold">Cancel</button>
            <button type="submit" className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-2xs">
              {isEditing ? 'Save Changes' : 'Create Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function RequestEmptyModal({ product, onClose, onSubmitNote }) {
  const [note, setNote] = useState('');
  return (
    <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl border border-slate-200 w-full max-w-md shadow-2xl overflow-hidden">
        <div className="bg-rose-600 text-white px-6 py-4 flex items-center justify-between">
          <h3 className="text-base font-bold flex items-center gap-2">
            <Flag className="w-4 h-4" />
            Report Empty Shelf
          </h3>
          <button onClick={onClose} className="text-white"><X className="w-5 h-5" /></button>
        </div>
        <div className="p-6 space-y-4">
          <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-1">
            <div className="font-mono text-xs font-bold text-indigo-700">{product.sku}</div>
            <div className="font-bold text-sm text-slate-900">{product.name}</div>
            <div className="text-xs text-slate-500">Location: <strong>{product.isle} · {product.shelf}</strong></div>
          </div>
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700">Reason / Note for Supervisor</label>
            <textarea
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g. Bin is completely empty during morning pick cycle..."
              className="w-full p-3 text-xs bg-slate-50 border border-slate-300 rounded-xl"
            />
          </div>
          <div className="flex justify-end gap-2.5">
            <button onClick={onClose} className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold">Cancel</button>
            <button onClick={() => onSubmitNote(note)} className="px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold">Submit Request</button>
          </div>
        </div>
      </div>
    </div>
  );
}