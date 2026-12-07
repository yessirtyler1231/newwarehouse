import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Warehouse,
  Search,
  Map as MapIcon,
  Package,
  AlertTriangle,
  LogOut,
  Plus,
  Trash2,
  Edit3,
  Upload,
  Download,
  Check,
  X,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Layers,
  Grid,
  Lock,
  Unlock,
  Move,
  Copy,
  Eye,
  ShieldCheck,
  User,
  CheckCircle2,
  XCircle,
  Sliders,
  RotateCcw,
  FileSpreadsheet,
  MapPin,
  Box,
  ArrowRight,
  Info,
  Menu,
  ChevronRight,
  Navigation,
  Sparkles,
  Image as ImageIcon
} from 'lucide-react';

// ============================================================================
// INITIAL SEED DATA & DEFAULT FLOORPLAN BLUEPRINT
// ============================================================================

const INITIAL_FLOOR_ELEMENTS = [
  // Floor Zones
  {
    id: 'zone-receiving',
    type: 'zone',
    name: 'RECEIVING DOCK A',
    x: 40,
    y: 40,
    width: 240,
    height: 110,
    color: '#e0f2fe',
    borderColor: '#0284c7',
    shelvesCount: 0,
  },
  {
    id: 'zone-packing',
    type: 'zone',
    name: 'PACKING & DISPATCH',
    x: 780,
    y: 40,
    width: 260,
    height: 110,
    color: '#fef3c7',
    borderColor: '#d97706',
    shelvesCount: 0,
  },
  // Aisles (Visual guides / floor lanes)
  {
    id: 'aisle-01',
    type: 'aisle',
    name: 'AISLE 01',
    x: 110,
    y: 190,
    width: 55,
    height: 440,
    color: '#f1f5f9',
    borderColor: '#94a3b8',
    shelvesCount: 0,
  },
  {
    id: 'aisle-02',
    type: 'aisle',
    name: 'AISLE 02',
    x: 340,
    y: 190,
    width: 55,
    height: 440,
    color: '#f1f5f9',
    borderColor: '#94a3b8',
    shelvesCount: 0,
  },
  {
    id: 'aisle-03',
    type: 'aisle',
    name: 'AISLE 03',
    x: 570,
    y: 190,
    width: 55,
    height: 440,
    color: '#f1f5f9',
    borderColor: '#94a3b8',
    shelvesCount: 0,
  },
  {
    id: 'aisle-04',
    type: 'aisle',
    name: 'AISLE 04',
    x: 800,
    y: 190,
    width: 55,
    height: 440,
    color: '#f1f5f9',
    borderColor: '#94a3b8',
    shelvesCount: 0,
  },
  // Racks along Aisle 01
  {
    id: 'rack-a1',
    type: 'rack',
    name: 'RACK A-01',
    x: 40,
    y: 200,
    width: 56,
    height: 130,
    color: '#1e293b',
    borderColor: '#334155',
    shelvesCount: 4,
  },
  {
    id: 'rack-a2',
    type: 'rack',
    name: 'RACK A-02',
    x: 40,
    y: 350,
    width: 56,
    height: 130,
    color: '#1e293b',
    borderColor: '#334155',
    shelvesCount: 4,
  },
  {
    id: 'rack-a3',
    type: 'rack',
    name: 'RACK A-03',
    x: 40,
    y: 500,
    width: 56,
    height: 130,
    color: '#1e293b',
    borderColor: '#334155',
    shelvesCount: 3,
  },
  // Racks between Aisle 01 & 02
  {
    id: 'rack-b1',
    type: 'rack',
    name: 'RACK B-01',
    x: 180,
    y: 200,
    width: 65,
    height: 130,
    color: '#1e293b',
    borderColor: '#334155',
    shelvesCount: 4,
  },
  {
    id: 'rack-b2',
    type: 'rack',
    name: 'RACK B-02',
    x: 180,
    y: 350,
    width: 65,
    height: 130,
    color: '#1e293b',
    borderColor: '#334155',
    shelvesCount: 4,
  },
  {
    id: 'rack-b3',
    type: 'rack',
    name: 'RACK B-03',
    x: 180,
    y: 500,
    width: 65,
    height: 130,
    color: '#1e293b',
    borderColor: '#334155',
    shelvesCount: 4,
  },
  {
    id: 'rack-b4',
    type: 'rack',
    name: 'RACK B-04',
    x: 260,
    y: 200,
    width: 65,
    height: 130,
    color: '#1e293b',
    borderColor: '#334155',
    shelvesCount: 4,
  },
  {
    id: 'rack-b5',
    type: 'rack',
    name: 'RACK B-05',
    x: 260,
    y: 350,
    width: 65,
    height: 130,
    color: '#1e293b',
    borderColor: '#334155',
    shelvesCount: 4,
  },
  {
    id: 'rack-b6',
    type: 'rack',
    name: 'RACK B-06',
    x: 260,
    y: 500,
    width: 65,
    height: 130,
    color: '#1e293b',
    borderColor: '#334155',
    shelvesCount: 4,
  },
  // Racks between Aisle 02 & 03
  {
    id: 'rack-c1',
    type: 'rack',
    name: 'RACK C-01',
    x: 410,
    y: 200,
    width: 65,
    height: 130,
    color: '#1e293b',
    borderColor: '#334155',
    shelvesCount: 4,
  },
  {
    id: 'rack-c2',
    type: 'rack',
    name: 'RACK C-02',
    x: 410,
    y: 350,
    width: 65,
    height: 130,
    color: '#1e293b',
    borderColor: '#334155',
    shelvesCount: 4,
  },
  {
    id: 'rack-c3',
    type: 'rack',
    name: 'RACK C-03',
    x: 490,
    y: 200,
    width: 65,
    height: 130,
    color: '#1e293b',
    borderColor: '#334155',
    shelvesCount: 4,
  },
  {
    id: 'rack-c4',
    type: 'rack',
    name: 'RACK C-04',
    x: 490,
    y: 350,
    width: 65,
    height: 130,
    color: '#1e293b',
    borderColor: '#334155',
    shelvesCount: 4,
  },
  // Racks along Aisle 03 & 04
  {
    id: 'rack-d1',
    type: 'rack',
    name: 'RACK D-01',
    x: 645,
    y: 200,
    width: 65,
    height: 200,
    color: '#1e293b',
    borderColor: '#334155',
    shelvesCount: 5,
  },
  {
    id: 'rack-d2',
    type: 'rack',
    name: 'RACK D-02',
    x: 645,
    y: 420,
    width: 65,
    height: 200,
    color: '#1e293b',
    borderColor: '#334155',
    shelvesCount: 5,
  },
  {
    id: 'rack-e1',
    type: 'rack',
    name: 'RACK E-01',
    x: 875,
    y: 200,
    width: 65,
    height: 200,
    color: '#1e293b',
    borderColor: '#334155',
    shelvesCount: 4,
  },
  {
    id: 'rack-e2',
    type: 'rack',
    name: 'RACK E-02',
    x: 875,
    y: 420,
    width: 65,
    height: 200,
    color: '#1e293b',
    borderColor: '#334155',
    shelvesCount: 4,
  },
];

const INITIAL_INVENTORY = [
  {
    id: 'prod-1',
    sku: 'SUB-1001',
    name: 'Sublimation Ceramic Mug 11oz (Box of 36)',
    category: 'Drinkware',
    barcode: '89012341001',
    quantity: 145,
    minStock: 30,
    rackId: 'rack-a1',
    shelfLevel: 1,
    binCode: 'A01-S1-B1',
  },
  {
    id: 'prod-2',
    sku: 'SUB-1002',
    name: '20oz Skinny Straight Tumbler Matte White',
    category: 'Drinkware',
    barcode: '89012341002',
    quantity: 18,
    minStock: 25,
    rackId: 'rack-a1',
    shelfLevel: 2,
    binCode: 'A01-S2-B1',
  },
  {
    id: 'prod-3',
    sku: 'INK-CMYK-400',
    name: 'SubliPro High-Density Ink Set (4x100ml)',
    category: 'Consumables',
    barcode: '89012342001',
    quantity: 64,
    minStock: 15,
    rackId: 'rack-b4',
    shelfLevel: 2,
    binCode: 'B04-S2-B3',
  },
  {
    id: 'prod-4',
    sku: 'PPR-A4-120G',
    name: 'Fast-Dry Sublimation Transfer Paper A4 (100 Sheets)',
    category: 'Paper & Media',
    barcode: '89012343001',
    quantity: 220,
    minStock: 50,
    rackId: 'rack-b1',
    shelfLevel: 1,
    binCode: 'B01-S1-B1',
  },
  {
    id: 'prod-5',
    sku: 'PPR-A3-120G',
    name: 'Fast-Dry Sublimation Transfer Paper A3 (100 Sheets)',
    category: 'Paper & Media',
    barcode: '89012343002',
    quantity: 0,
    minStock: 30,
    rackId: 'rack-b1',
    shelfLevel: 2,
    binCode: 'B01-S2-B1',
  },
  {
    id: 'prod-6',
    sku: 'APP-TEE-L-WHT',
    name: '100% Polyester Performance Tee - Large White',
    category: 'Apparel',
    barcode: '89012344001',
    quantity: 310,
    minStock: 60,
    rackId: 'rack-c1',
    shelfLevel: 3,
    binCode: 'C01-S3-B2',
  },
  {
    id: 'prod-7',
    sku: 'APP-HOOD-XL-GRY',
    name: 'Subli-Soft Fleece Hoodie - XL Heather Grey',
    category: 'Apparel',
    barcode: '89012344002',
    quantity: 12,
    minStock: 20,
    rackId: 'rack-c2',
    shelfLevel: 1,
    binCode: 'C02-S1-B1',
  },
  {
    id: 'prod-8',
    sku: 'TAPE-HEAT-10MM',
    name: 'Thermal Heat-Resistant Polyimide Tape 10mm x 33m',
    category: 'Accessories',
    barcode: '89012345001',
    quantity: 88,
    minStock: 25,
    rackId: 'rack-b4',
    shelfLevel: 3,
    binCode: 'B04-S3-B1',
  },
  {
    id: 'prod-9',
    sku: 'SLATE-SQ-15',
    name: 'Natural Rock Photo Slate Square 15x15cm',
    category: 'Blanks',
    barcode: '89012346001',
    quantity: 42,
    minStock: 15,
    rackId: 'rack-d1',
    shelfLevel: 2,
    binCode: 'D01-S2-B4',
  },
  {
    id: 'prod-10',
    sku: 'KEY-MDF-RND',
    name: 'Double-Sided MDF Round Keyring Blanks (50 Pack)',
    category: 'Blanks',
    barcode: '89012346002',
    quantity: 5,
    minStock: 15,
    rackId: 'rack-e1',
    shelfLevel: 1,
    binCode: 'E01-S1-B2',
  },
];

const INITIAL_REQUESTS = [
  {
    id: 'req-101',
    productId: 'prod-10',
    sku: 'KEY-MDF-RND',
    productName: 'Double-Sided MDF Round Keyring Blanks (50 Pack)',
    rackId: 'rack-e1',
    rackName: 'RACK E-01',
    shelfLevel: 1,
    currentQty: 5,
    requestedBy: 'Floor Staff (staff)',
    note: 'Checked bin E01-S1-B2 during morning pick — completely empty.',
    timestamp: new Date(Date.now() - 1000 * 60 * 35).toISOString(),
    status: 'pending',
  },
];

const STORAGE_KEYS = {
  ELEMENTS: 'wms_v1_elements',
  INVENTORY: 'wms_v1_inventory',
  REQUESTS: 'wms_v1_requests',
  BG_IMAGE: 'wms_v1_bg_image',
  BG_CONFIG: 'wms_v1_bg_config',
};

const CANVAS_WIDTH = 1100;
const CANVAS_HEIGHT = 720;
const GRID_SIZE = 10;

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

const snapToGrid = (val, grid = GRID_SIZE) => Math.round(val / grid) * grid;

const getStockStatus = (qty, minStock = 20) => {
  if (qty <= 0) return { label: 'Empty', color: 'red', badge: 'bg-red-100 text-red-700 border-red-200' };
  if (qty <= minStock) return { label: 'Low Stock', color: 'amber', badge: 'bg-amber-100 text-amber-800 border-amber-200' };
  return { label: 'In Stock', color: 'emerald', badge: 'bg-emerald-100 text-emerald-700 border-emerald-200' };
};

// Simple CSV Parser supporting quoted fields
const parseCSV = (text) => {
  const lines = text.split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length < 2) return [];
  const splitLine = (line) => {
    const result = [];
    let current = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      if (char === '"') {
        inQuotes = !inQuotes;
      } else if (char === ',' && !inQuotes) {
        result.push(current.trim());
        current = '';
      } else {
        current += char;
      }
    }
    result.push(current.trim());
    return result;
  };

  const headers = splitLine(lines[0]).map((h) => h.toLowerCase().replace(/[^a-z0-9]/g, ''));
  return lines.slice(1).map((line) => {
    const values = splitLine(line);
    const obj = {};
    headers.forEach((h, idx) => {
      obj[h] = values[idx] !== undefined ? values[idx] : '';
    });
    return obj;
  });
};

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  // Auth State
  const [user, setUser] = useState(null); // { username: 'warehouse' | 'staff', role: 'admin' | 'user' }
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Core Warehouse Data State (Persisted to localStorage)
  const [elements, setElements] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ELEMENTS);
      return saved ? JSON.parse(saved) : INITIAL_FLOOR_ELEMENTS;
    } catch {
      return INITIAL_FLOOR_ELEMENTS;
    }
  });

  const [inventory, setInventory] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.INVENTORY);
      return saved ? JSON.parse(saved) : INITIAL_INVENTORY;
    } catch {
      return INITIAL_INVENTORY;
    }
  });

  const [requests, setRequests] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.REQUESTS);
      return saved ? JSON.parse(saved) : INITIAL_REQUESTS;
    } catch {
      return INITIAL_REQUESTS;
    }
  });

  // Reference Floorplan Overlay State
  const [bgImage, setBgImage] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.BG_IMAGE) || null;
    } catch {
      return null;
    }
  });

  const [bgConfig, setBgConfig] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.BG_CONFIG);
      return saved
        ? JSON.parse(saved)
        : { opacity: 0.55, scale: 1, offsetX: 0, offsetY: 0, locked: true, visible: true };
    } catch {
      return { opacity: 0.55, scale: 1, offsetX: 0, offsetY: 0, locked: true, visible: true };
    }
  });

  // Navigation & UI State
  const [activeTab, setActiveTab] = useState('map'); // 'map' | 'inventory' | 'requests' | 'import'
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState(null);

  // Map & Editor State
  const [editMode, setEditMode] = useState(false);
  const [selectedElementId, setSelectedElementId] = useState(null);
  const [highlightedRackId, setHighlightedRackId] = useState(null);
  const [highlightedProductId, setHighlightedProductId] = useState(null);
  const [mapZoom, setMapZoom] = useState(0.95);
  const [mapPan, setMapPan] = useState({ x: 20, y: 20 });
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });
  const [showGrid, setShowGrid] = useState(true);
  const [showFloorplanPanel, setShowFloorplanPanel] = useState(false);

  // Dragging / Resizing Map Elements
  const [dragState, setDragState] = useState(null); // { id, mode: 'move' | 'resize', startX, startY, origX, origY, origW, origH }

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');

  // Modals State
  const [productModal, setProductModal] = useState({ open: false, mode: 'add', product: null, presetRackId: '', presetShelf: 1 });
  const [depletionModal, setDepletionModal] = useState({ open: false, product: null, note: '' });

  // Refs
  const mapContainerRef = useRef(null);
  const bgFileInputRef = useRef(null);
  const csvFileInputRef = useRef(null);

  // ============================================================================
  // PERSISTENCE EFFECTS
  // ============================================================================

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ELEMENTS, JSON.stringify(elements));
    } catch (e) {
      console.error('Failed saving elements', e);
    }
  }, [elements]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.INVENTORY, JSON.stringify(inventory));
    } catch (e) {
      console.error('Failed saving inventory', e);
    }
  }, [inventory]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.REQUESTS, JSON.stringify(requests));
    } catch (e) {
      console.error('Failed saving requests', e);
    }
  }, [requests]);

  useEffect(() => {
    try {
      if (bgImage) {
        localStorage.setItem(STORAGE_KEYS.BG_IMAGE, bgImage);
      } else {
        localStorage.removeItem(STORAGE_KEYS.BG_IMAGE);
      }
    } catch (e) {
      showToast('Image too large for browser storage; active for this session only.', 'amber');
    }
  }, [bgImage]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.BG_CONFIG, JSON.stringify(bgConfig));
    } catch (e) {
      console.error('Failed saving bg config', e);
    }
  }, [bgConfig]);

  // ============================================================================
  // HELPERS & DERIVED DATA
  // ============================================================================

  const showToast = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast((prev) => (prev && Date.now() - prev.id >= 3400 ? null : prev));
    }, 3500);
  };

  const isAdmin = user?.role === 'admin';

  const pendingRequestsCount = useMemo(
    () => requests.filter((r) => r.status === 'pending').length,
    [requests]
  );

  const racks = useMemo(
    () => elements.filter((el) => el.type === 'rack'),
    [elements]
  );

  const selectedElement = useMemo(
    () => elements.find((el) => el.id === selectedElementId) || null,
    [elements, selectedElementId]
  );

  const categories = useMemo(() => {
    const set = new Set(inventory.map((i) => i.category).filter(Boolean));
    return ['ALL', ...Array.from(set)];
  }, [inventory]);

  const filteredInventory = useMemo(() => {
    return inventory.filter((item) => {
      const q = searchQuery.toLowerCase().trim();
      const rack = elements.find((e) => e.id === item.rackId);
      const rackName = rack ? rack.name.toLowerCase() : '';

      const matchesSearch =
        !q ||
        item.sku.toLowerCase().includes(q) ||
        item.name.toLowerCase().includes(q) ||
        (item.barcode && item.barcode.toLowerCase().includes(q)) ||
        (item.category && item.category.toLowerCase().includes(q)) ||
        rackName.includes(q) ||
        (item.binCode && item.binCode.toLowerCase().includes(q));

      const matchesCategory = categoryFilter === 'ALL' || item.category === categoryFilter;

      const status = getStockStatus(item.quantity, item.minStock).label;
      const matchesStatus =
        statusFilter === 'ALL' ||
        (statusFilter === 'EMPTY' && item.quantity <= 0) ||
        (statusFilter === 'LOW' && item.quantity > 0 && item.quantity <= (item.minStock || 20)) ||
        (statusFilter === 'IN_STOCK' && item.quantity > (item.minStock || 20));

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [inventory, searchQuery, categoryFilter, statusFilter, elements]);

  // Compute aggregated rack status for visual color coding on map
  const rackStatusMap = useMemo(() => {
    const map = {};
    racks.forEach((rack) => {
      const items = inventory.filter((i) => i.rackId === rack.id);
      if (items.length === 0) {
        map[rack.id] = { status: 'unassigned', count: 0, totalQty: 0, hasEmpty: false, hasLow: false };
      } else {
        const totalQty = items.reduce((acc, i) => acc + Number(i.quantity || 0), 0);
        const hasEmpty = items.some((i) => Number(i.quantity) <= 0);
        const hasLow = items.some((i) => Number(i.quantity) > 0 && Number(i.quantity) <= (i.minStock || 20));
        map[rack.id] = {
          status: hasEmpty ? 'empty' : hasLow ? 'low' : 'healthy',
          count: items.length,
          totalQty,
          hasEmpty,
          hasLow,
        };
      }
    });
    return map;
  }, [racks, inventory]);

  // ============================================================================
  // AUTHENTICATION HANDLERS
  // ============================================================================

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setLoginError('');
    const uname = loginUsername.trim().toLowerCase();

    if (uname === 'warehouse') {
      if (loginPassword === 'Subli@009') {
        setUser({ username: 'warehouse', displayName: 'Warehouse Admin', role: 'admin' });
        setActiveTab('map');
        showToast('Welcome back, Warehouse Admin!');
      } else {
        setLoginError('Invalid Admin password. Hint: use the quick-fill button below.');
      }
    } else if (uname === 'staff' || uname === 'user' || uname.length > 0) {
      setUser({
        username: uname || 'staff',
        displayName: `Floor Staff (${uname || 'staff'})`,
        role: 'user',
      });
      setEditMode(false);
      setActiveTab('map');
      showToast('Signed in with Floor Staff (Read-Only Map & Stock Search) access.');
    } else {
      setLoginError('Please enter a username or select a quick login role.');
    }
  };

  const quickLoginAdmin = () => {
    setLoginUsername('warehouse');
    setLoginPassword('Subli@009');
    setLoginError('');
    setUser({ username: 'warehouse', displayName: 'Warehouse Admin', role: 'admin' });
    setActiveTab('map');
    showToast('Logged in as Admin (Full Edit & Approval Access)');
  };

  const quickLoginStaff = () => {
    setLoginUsername('staff');
    setLoginPassword('');
    setLoginError('');
    setUser({ username: 'staff', displayName: 'Floor Staff (staff)', role: 'user' });
    setEditMode(false);
    setActiveTab('map');
    showToast('Logged in as Floor Staff (Search & Locate Mode)');
  };

  const handleLogout = () => {
    setUser(null);
    setEditMode(false);
    setSelectedElementId(null);
    setHighlightedRackId(null);
    setHighlightedProductId(null);
  };

  // ============================================================================
  // MAP INTERACTION, DRAG & DROP, ZOOM/PAN
  // ============================================================================

  const locateProductOnMap = (product) => {
    setActiveTab('map');
    setHighlightedProductId(product.id);
    if (product.rackId) {
      setHighlightedRackId(product.rackId);
      setSelectedElementId(product.rackId);

      // Center map on the rack
      const rack = elements.find((el) => el.id === product.rackId);
      if (rack && mapContainerRef.current) {
        const containerW = mapContainerRef.current.clientWidth;
        const containerH = mapContainerRef.current.clientHeight;
        const targetZoom = 1.15;
        setMapZoom(targetZoom);
        const rackCenterX = rack.x + rack.width / 2;
        const rackCenterY = rack.y + rack.height / 2;
        setMapPan({
          x: containerW / 2 - rackCenterX * targetZoom,
          y: containerH / 2 - rackCenterY * targetZoom,
        });
      }
      showToast(`Located ${product.sku} in ${elements.find((e) => e.id === product.rackId)?.name || 'Rack'} (Shelf ${product.shelfLevel})`);
    } else {
      showToast('This product is not assigned to a rack yet.', 'amber');
    }
  };

  const handleCanvasMouseDown = (e) => {
    if (e.target.dataset.canvasBg === 'true') {
      setSelectedElementId(null);
      setIsPanning(true);
      setPanStart({ x: e.clientX - mapPan.x, y: e.clientY - mapPan.y });
    }
  };

  const handleElementMouseDown = (e, el, mode = 'move') => {
    e.stopPropagation();
    setSelectedElementId(el.id);

    if (isAdmin && editMode) {
      setDragState({
        id: el.id,
        mode,
        startX: e.clientX,
        startY: e.clientY,
        origX: el.x,
        origY: el.y,
        origW: el.width,
        origH: el.height,
      });
    }
  };

  const handleCanvasMouseMove = (e) => {
    if (dragState && isAdmin && editMode) {
      const dx = (e.clientX - dragState.startX) / mapZoom;
      const dy = (e.clientY - dragState.startY) / mapZoom;

      setElements((prev) =>
        prev.map((el) => {
          if (el.id !== dragState.id) return el;
          if (dragState.mode === 'move') {
            return {
              ...el,
              x: Math.max(0, Math.min(CANVAS_WIDTH - el.width, snapToGrid(dragState.origX + dx))),
              y: Math.max(0, Math.min(CANVAS_HEIGHT - el.height, snapToGrid(dragState.origY + dy))),
            };
          } else if (dragState.mode === 'resize') {
            return {
              ...el,
              width: Math.max(30, snapToGrid(dragState.origW + dx)),
              height: Math.max(30, snapToGrid(dragState.origH + dy)),
            };
          }
          return el;
        })
      );
      return;
    }

    if (isPanning) {
      setMapPan({
        x: e.clientX - panStart.x,
        y: e.clientY - panStart.y,
      });
    }
  };

  const handleCanvasMouseUp = () => {
    setDragState(null);
    setIsPanning(false);
  };

  const resetMapView = () => {
    setMapZoom(0.95);
    setMapPan({ x: 20, y: 20 });
    setHighlightedRackId(null);
    setHighlightedProductId(null);
  };

  // ============================================================================
  // FLOORPLAN ELEMENT CRUD (ADMIN)
  // ============================================================================

  const addFloorElement = (type) => {
    if (!isAdmin) return;
    const count = elements.filter((e) => e.type === type).length + 1;
    const defaults = {
      rack: {
        name: `RACK N-0${count}`,
        width: 65,
        height: 130,
        color: '#1e293b',
        borderColor: '#334155',
        shelvesCount: 4,
      },
      aisle: {
        name: `AISLE 0${count}`,
        width: 55,
        height: 360,
        color: '#f1f5f9',
        borderColor: '#94a3b8',
        shelvesCount: 0,
      },
      zone: {
        name: `STAGING ZONE ${count}`,
        width: 220,
        height: 110,
        color: '#ede9fe',
        borderColor: '#7c3aed',
        shelvesCount: 0,
      },
    };

    const cfg = defaults[type];
    const newEl = {
      id: `${type}-${Date.now()}`,
      type,
      name: cfg.name,
      x: 120 + (count % 5) * 20,
      y: 120 + (count % 5) * 20,
      width: cfg.width,
      height: cfg.height,
      color: cfg.color,
      borderColor: cfg.borderColor,
      shelvesCount: cfg.shelvesCount,
    };

    setElements((prev) => [...prev, newEl]);
    setSelectedElementId(newEl.id);
    setEditMode(true);
    showToast(`Added ${cfg.name} to floorplan`);
  };

  const duplicateElement = (el) => {
    if (!isAdmin || !el) return;
    const copy = {
      ...el,
      id: `${el.type}-${Date.now()}`,
      name: `${el.name} (Copy)`,
      x: Math.min(CANVAS_WIDTH - el.width, el.x + 30),
      y: Math.min(CANVAS_HEIGHT - el.height, el.y + 30),
    };
    setElements((prev) => [...prev, copy]);
    setSelectedElementId(copy.id);
    showToast(`Duplicated ${el.name}`);
  };

  const deleteElement = (id) => {
    if (!isAdmin) return;
    const target = elements.find((e) => e.id === id);
    setElements((prev) => prev.filter((e) => e.id !== id));
    // Unassign products from deleted rack
    setInventory((prev) =>
      prev.map((item) => (item.rackId === id ? { ...item, rackId: '', binCode: 'UNASSIGNED' } : item))
    );
    if (selectedElementId === id) setSelectedElementId(null);
    showToast(`Removed ${target?.name || 'element'} from floorplan`);
  };

  const updateSelectedElement = (patch) => {
    if (!isAdmin || !selectedElementId) return;
    setElements((prev) =>
      prev.map((el) => (el.id === selectedElementId ? { ...el, ...patch } : el))
    );
  };

  // ============================================================================
  // REFERENCE FLOORPLAN IMAGE UPLOAD
  // ============================================================================

  const handleBgImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setBgImage(ev.target.result);
      setBgConfig((prev) => ({ ...prev, visible: true, locked: false, opacity: 0.65 }));
      setShowFloorplanPanel(true);
      setEditMode(true);
      showToast('Reference floorplan uploaded! Drag/scale it to calibrate your racks.');
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  // ============================================================================
  // INVENTORY CRUD & CSV IMPORT / EXPORT
  // ============================================================================

  const handleSaveProduct = (formData) => {
    if (!isAdmin) return;
    const rack = elements.find((e) => e.id === formData.rackId);
    const autoBin = rack
      ? `${rack.name.replace(/^RACK\s*/i, '').replace(/\s+/g, '')}-S${formData.shelfLevel}`
      : 'UNASSIGNED';

    if (productModal.mode === 'add') {
      const newProd = {
        id: `prod-${Date.now()}`,
        sku: formData.sku.trim(),
        name: formData.name.trim(),
        category: formData.category.trim() || 'General',
        barcode: formData.barcode.trim(),
        quantity: Number(formData.quantity) || 0,
        minStock: Number(formData.minStock) || 15,
        rackId: formData.rackId || '',
        shelfLevel: Number(formData.shelfLevel) || 1,
        binCode: formData.binCode.trim() || autoBin,
      };
      setInventory((prev) => [newProd, ...prev]);
      showToast(`Added ${newProd.sku} to inventory`);
    } else if (productModal.mode === 'edit' && productModal.product) {
      setInventory((prev) =>
        prev.map((item) =>
          item.id === productModal.product.id
            ? {
                ...item,
                sku: formData.sku.trim(),
                name: formData.name.trim(),
                category: formData.category.trim() || 'General',
                barcode: formData.barcode.trim(),
                quantity: Number(formData.quantity) || 0,
                minStock: Number(formData.minStock) || 15,
                rackId: formData.rackId || '',
                shelfLevel: Number(formData.shelfLevel) || 1,
                binCode: formData.binCode.trim() || autoBin,
              }
            : item
        )
      );
      showToast(`Updated ${formData.sku}`);
    }
    setProductModal({ open: false, mode: 'add', product: null, presetRackId: '', presetShelf: 1 });
  };

  const handleDeleteProduct = (prod) => {
    if (!isAdmin) return;
    setInventory((prev) => prev.filter((p) => p.id !== prod.id));
    showToast(`Deleted ${prod.sku}`);
  };

  const handleQuickAdjustStock = (prodId, delta) => {
    if (!isAdmin) return;
    setInventory((prev) =>
      prev.map((p) =>
        p.id === prodId ? { ...p, quantity: Math.max(0, Number(p.quantity) + delta) } : p
      )
    );
  };

  const handleCSVUpload = (e) => {
    if (!isAdmin) return;
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const rows = parseCSV(ev.target.result);
        if (rows.length === 0) {
          showToast('CSV file appeared empty or invalid.', 'red');
          return;
        }

        let addedCount = 0;
        let updatedCount = 0;

        setInventory((prev) => {
          const updatedList = [...prev];

          rows.forEach((row, index) => {
            const sku = row.sku || row.itemcode || `SKU-${Date.now()}-${index}`;
            const name = row.name || row.productname || row.description || 'Unnamed Product';
            const category = row.category || 'General';
            const barcode = row.barcode || row.upc || '';
            const quantity = parseInt(row.quantity || row.qty || row.stock || '0', 10) || 0;
            const minStock = parseInt(row.minstock || row.reorderlevel || '15', 10) || 15;
            const shelfLevel = parseInt(row.shelf || row.shelflevel || row.level || '1', 10) || 1;

            // Match rack by name or id (e.g., "RACK A-01" or "A-01" or "rack-a1")
            const rawRack = (row.rack || row.rackname || row.location || '').toLowerCase().trim();
            const matchedRack = elements.find(
              (el) =>
                el.type === 'rack' &&
                (el.id.toLowerCase() === rawRack ||
                  el.name.toLowerCase() === rawRack ||
                  el.name.toLowerCase().replace(/^rack\s*/i, '') === rawRack.replace(/^rack\s*/i, ''))
            );

            const rackId = matchedRack ? matchedRack.id : '';
            const binCode =
              row.bincode ||
              row.bin ||
              (matchedRack
                ? `${matchedRack.name.replace(/^RACK\s*/i, '').replace(/\s+/g, '')}-S${shelfLevel}`
                : 'UNASSIGNED');

            const existingIdx = updatedList.findIndex(
              (item) => item.sku.toLowerCase() === sku.toLowerCase()
            );

            if (existingIdx >= 0) {
              updatedList[existingIdx] = {
                ...updatedList[existingIdx],
                name,
                category,
                barcode: barcode || updatedList[existingIdx].barcode,
                quantity,
                minStock,
                rackId: rackId || updatedList[existingIdx].rackId,
                shelfLevel,
                binCode,
              };
              updatedCount++;
            } else {
              updatedList.unshift({
                id: `prod-csv-${Date.now()}-${index}`,
                sku,
                name,
                category,
                barcode,
                quantity,
                minStock,
                rackId,
                shelfLevel,
                binCode,
              });
              addedCount++;
            }
          });

          return updatedList;
        });

        showToast(`CSV Imported: ${addedCount} added, ${updatedCount} updated.`);
      } catch (err) {
        console.error(err);
        showToast('Error parsing CSV file.', 'red');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const downloadSampleCSV = () => {
    const csvContent = [
      'SKU,Name,Category,Barcode,Quantity,MinStock,Rack,ShelfLevel,BinCode',
      'SUB-2050,"15oz Color-Changing Magic Mug (Box 36)",Drinkware,89012349901,96,20,"RACK A-02",1,A02-S1-B1',
      'VINYL-HTV-BLK,"Matte Black Heat Transfer Vinyl Roll 50cm",Media,89012349902,34,10,"RACK B-02",2,B02-S2-B1',
      'CUSH-40X40-LIN,"Linen Effect Sublimation Cushion Cover 40x40",Homeware,89012349903,150,40,"RACK C-03",3,C03-S3-B2',
      'CAP-TRUCK-NVY,"Foam Front Sublimation Trucker Cap Navy",Apparel,89012349904,12,25,"RACK E-02",2,E02-S2-B1',
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'warehouse_sample_import.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const exportInventoryCSV = () => {
    const headers = 'SKU,Name,Category,Barcode,Quantity,MinStock,Rack,ShelfLevel,BinCode';
    const rows = inventory.map((item) => {
      const rackName = elements.find((e) => e.id === item.rackId)?.name || 'UNASSIGNED';
      return [
        `"${item.sku}"`,
        `"${item.name.replace(/"/g, '""')}"`,
        `"${item.category}"`,
        `"${item.barcode || ''}"`,
        item.quantity,
        item.minStock || 15,
        `"${rackName}"`,
        item.shelfLevel || 1,
        `"${item.binCode || ''}"`,
      ].join(',');
    });

    const csvContent = [headers, ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `warehouse_stock_export_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Exported current inventory to CSV');
  };

  // ============================================================================
  // STOCK DEPLETION REQUEST WORKFLOW (USER -> ADMIN APPROVAL)
  // ============================================================================

  const openDepletionModal = (product) => {
    setDepletionModal({
      open: true,
      product,
      note: '',
    });
  };

  const submitDepletionRequest = (e) => {
    e.preventDefault();
    const prod = depletionModal.product;
    if (!prod) return;

    const existingPending = requests.find(
      (r) => r.productId === prod.id && r.status === 'pending'
    );
    if (existingPending) {
      showToast('An empty stock request is already pending for this item.', 'amber');
      setDepletionModal({ open: false, product: null, note: '' });
      return;
    }

    const rack = elements.find((el) => el.id === prod.rackId);
    const newReq = {
      id: `req-${Date.now()}`,
      productId: prod.id,
      sku: prod.sku,
      productName: prod.name,
      rackId: prod.rackId || '',
      rackName: rack ? rack.name : 'Unassigned Rack',
      shelfLevel: prod.shelfLevel || 1,
      currentQty: prod.quantity,
      requestedBy: user?.displayName || 'Floor Staff',
      note: depletionModal.note.trim() || 'Shelf verified empty on warehouse floor.',
      timestamp: new Date().toISOString(),
      status: 'pending',
    };

    setRequests((prev) => [newReq, ...prev]);
    setDepletionModal({ open: false, product: null, note: '' });
    showToast(`Empty stock report submitted for ${prod.sku}. Awaiting Admin approval.`);
  };

  const handleApproveRequest = (req) => {
    if (!isAdmin) return;
    // 1. Set product stock to 0 and mark shelf slot empty
    setInventory((prev) =>
      prev.map((item) =>
        item.id === req.productId || item.sku === req.sku
          ? { ...item, quantity: 0 }
          : item
      )
    );
    // 2. Mark request approved
    setRequests((prev) =>
      prev.map((r) =>
        r.id === req.id
          ? { ...r, status: 'approved', resolvedAt: new Date().toISOString(), resolvedBy: user.username }
          : r
      )
    );
    showToast(`Approved: ${req.sku} stock set to 0 & shelf marked empty on map.`);
  };

  const handleRejectRequest = (req) => {
    if (!isAdmin) return;
    setRequests((prev) =>
      prev.map((r) =>
        r.id === req.id
          ? { ...r, status: 'rejected', resolvedAt: new Date().toISOString(), resolvedBy: user.username }
          : r
      )
    );
    showToast(`Rejected depletion request for ${req.sku}`, 'amber');
  };

  const resetAllDemoData = () => {
    setElements(INITIAL_FLOOR_ELEMENTS);
    setInventory(INITIAL_INVENTORY);
    setRequests(INITIAL_REQUESTS);
    setBgImage(null);
    setBgConfig({ opacity: 0.55, scale: 1, offsetX: 0, offsetY: 0, locked: true, visible: true });
    setSelectedElementId(null);
    setHighlightedRackId(null);
    setHighlightedProductId(null);
    showToast('Warehouse data reset to factory defaults.');
  };

  // ============================================================================
  // RENDER: LOGIN SCREEN
  // ============================================================================

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col justify-center items-center p-4 relative overflow-hidden">
        {/* Subtle industrial blueprint grid background */}
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, #38bdf8 1px, transparent 1px), linear-gradient(to bottom, #38bdf8 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />

        <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-6 sm:p-8 relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-600/30">
              <Warehouse className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white tracking-tight">SubliGrid WMS</h1>
              <p className="text-xs text-slate-400">Visual Warehouse Mapping & Stock Control</p>
            </div>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                Username
              </label>
              <input
                type="text"
                value={loginUsername}
                onChange={(e) => setLoginUsername(e.target.value)}
                placeholder="warehouse or staff"
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                Password <span className="text-slate-500 normal-case font-normal">(Required for Admin)</span>
              </label>
              <input
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm"
              />
            </div>

            {loginError && (
              <div className="p-3 rounded-lg bg-red-950/60 border border-red-800/70 text-red-300 text-xs flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 text-red-400" />
                <span>{loginError}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-lg shadow-md transition-colors text-sm flex items-center justify-center gap-2"
            >
              <span>Sign In to Warehouse</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-slate-800">
            <p className="text-xs text-slate-400 text-center mb-3 font-medium">
              Quick Role Access (Demo & Floor Terminals)
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={quickLoginAdmin}
                className="p-3 rounded-xl bg-slate-800/90 hover:bg-slate-800 border border-slate-700 hover:border-blue-500/60 text-left transition-all group"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-blue-400 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Admin Login
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-blue-400" />
                </div>
                <div className="text-[11px] text-slate-400">
                  User: <code className="text-slate-200">warehouse</code>
                </div>
                <div className="text-[10px] text-slate-500">Full Map Edit, CSV & Approvals</div>
              </button>

              <button
                type="button"
                onClick={quickLoginStaff}
                className="p-3 rounded-xl bg-slate-800/90 hover:bg-slate-800 border border-slate-700 hover:border-emerald-500/60 text-left transition-all group"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5" />
                    Floor Staff
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-emerald-400" />
                </div>
                <div className="text-[11px] text-slate-400">
                  User: <code className="text-slate-200">staff</code>
                </div>
                <div className="text-[10px] text-slate-500">Locate Stock & Report Empty</div>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // RENDER: AUTHENTICATED APPLICATION SHELL
  // ============================================================================

  return (
    <div className="h-screen w-full bg-slate-100 text-slate-900 flex flex-col md:flex-row overflow-hidden select-none">
      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed bottom-4 right-4 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl shadow-xl border text-sm font-medium transition-all ${
            toast.type === 'red'
              ? 'bg-red-900 text-white border-red-700'
              : toast.type === 'amber'
              ? 'bg-amber-900 text-white border-amber-700'
              : 'bg-slate-900 text-white border-slate-700'
          }`}
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toast.message}</span>
        </div>
      )}

      {/* Mobile Top Header */}
      <div className="md:hidden bg-slate-900 text-white px-4 py-3 flex items-center justify-between border-b border-slate-800 shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
            <Warehouse className="w-4 h-4 text-white" />
          </div>
          <div>
            <div className="font-bold text-sm leading-tight">SubliGrid WMS</div>
            <div className="text-[11px] text-slate-400">{user.displayName}</div>
          </div>
        </div>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 rounded-lg bg-slate-800 text-slate-200"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside
        className={`${
          mobileMenuOpen ? 'fixed inset-0 z-40 flex' : 'hidden'
        } md:flex md:static w-full md:w-64 bg-slate-900 text-slate-200 flex-col justify-between border-r border-slate-800 shrink-0`}
      >
        <div>
          {/* Brand Header */}
          <div className="hidden md:flex items-center gap-3 px-5 py-5 border-b border-slate-800">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-600/20">
              <Warehouse className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-white tracking-tight text-base">SubliGrid WMS</h1>
              <span
                className={`inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full mt-0.5 ${
                  isAdmin
                    ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                    : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                }`}
              >
                {isAdmin ? <ShieldCheck className="w-3 h-3" /> : <User className="w-3 h-3" />}
                {isAdmin ? 'Admin Mode' : 'Staff View-Only'}
              </span>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="p-3 space-y-1.5">
            <button
              onClick={() => {
                setActiveTab('map');
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                activeTab === 'map'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                  : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-3">
                <MapIcon className="w-4 h-4" />
                Warehouse Map
              </span>
              {highlightedRackId && (
                <span className="w-2 h-2 rounded-full bg-sky-300 animate-ping" />
              )}
            </button>

            <button
              onClick={() => {
                setActiveTab('inventory');
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                activeTab === 'inventory'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                  : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-3">
                <Package className="w-4 h-4" />
                Stock & SKUs
              </span>
              <span className="text-xs bg-slate-800 text-slate-300 px-2 py-0.5 rounded-full">
                {inventory.length}
              </span>
            </button>

            <button
              onClick={() => {
                setActiveTab('requests');
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                activeTab === 'requests'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                  : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-3">
                <AlertTriangle className="w-4 h-4" />
                Depletion Requests
              </span>
              {pendingRequestsCount > 0 && (
                <span className="text-xs font-bold bg-amber-500 text-slate-950 px-2 py-0.5 rounded-full">
                  {pendingRequestsCount}
                </span>
              )}
            </button>

            {isAdmin && (
              <button
                onClick={() => {
                  setActiveTab('import');
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  activeTab === 'import'
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                    : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-3">
                  <FileSpreadsheet className="w-4 h-4" />
                  CSV Bulk Sync
                </span>
              </button>
            )}
          </nav>

          {/* Quick Stock Locator Widget inside Sidebar */}
          <div className="px-3 mt-4">
            <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                <Navigation className="w-3.5 h-3.5 text-blue-400" />
                Quick Floor Locator
              </div>
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-2.5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Type SKU or Name..."
                  className="w-full pl-8 pr-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
              </div>

              {searchQuery.trim() !== '' && (
                <div className="mt-2 max-h-48 overflow-y-auto space-y-1.5 pr-0.5">
                  {filteredInventory.length === 0 ? (
                    <div className="text-xs text-slate-500 py-2 text-center">No matching SKUs</div>
                  ) : (
                    filteredInventory.slice(0, 6).map((item) => {
                      const rack = elements.find((e) => e.id === item.rackId);
                      return (
                        <button
                          key={item.id}
                          onClick={() => {
                            locateProductOnMap(item);
                            setMobileMenuOpen(false);
                          }}
                          className="w-full text-left p-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-blue-500/50 transition-all"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold text-blue-400">{item.sku}</span>
                            <span
                              className={`text-[10px] font-semibold px-1.5 py-0.2 rounded ${
                                item.quantity <= 0
                                  ? 'bg-red-500/20 text-red-300'
                                  : 'bg-emerald-500/20 text-emerald-300'
                              }`}
                            >
                              Qty: {item.quantity}
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-300 truncate">{item.name}</div>
                          <div className="text-[10px] text-slate-400 mt-0.5 flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-sky-400" />
                            {rack ? `${rack.name} • Shelf ${item.shelfLevel}` : 'Unassigned'}
                          </div>
                        </button>
                      );
                    })
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer Controls */}
        <div className="p-3 border-t border-slate-800 space-y-2">
          {isAdmin && (
            <button
              onClick={resetAllDemoData}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Default Blueprint
            </button>
          )}
          <div className="flex items-center justify-between px-2 py-1.5 bg-slate-950/60 rounded-lg border border-slate-800/80">
            <div className="truncate">
              <div className="text-xs font-semibold text-white truncate">{user.displayName}</div>
              <div className="text-[10px] text-slate-400">
                {isAdmin ? 'Full Privileges' : 'Search & Depletion Only'}
              </div>
            </div>
            <button
              onClick={handleLogout}
              title="Sign Out"
              className="p-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-slate-800 transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* ========================================================================
          MAIN WORKSPACE AREA
      ======================================================================== */}
      <main className="flex-1 flex flex-col h-full overflow-hidden bg-slate-100">
        {/* ----------------------------------------------------------------------
            TAB 1: INTERACTIVE WAREHOUSE FLOORPLAN MAP
        ---------------------------------------------------------------------- */}
        {activeTab === 'map' && (
          <div className="flex-1 flex flex-col h-full overflow-hidden">
            {/* Map Top Toolbar */}
            <header className="bg-white border-b border-slate-200 px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 shrink-0 shadow-sm z-20">
              <div className="flex items-center gap-3">
                <h2 className="font-bold text-slate-800 text-base flex items-center gap-2">
                  <MapIcon className="w-4 h-4 text-blue-600" />
                  <span>Warehouse Floorplan</span>
                </h2>

                {/* Role Mode Pill / Admin Edit Switch */}
                {isAdmin ? (
                  <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-lg border border-slate-200">
                    <button
                      onClick={() => setEditMode(false)}
                      className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-all flex items-center gap-1.5 ${
                        !editMode
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <Eye className="w-3.5 h-3.5 text-blue-600" />
                      Inspect Mode
                    </button>
                    <button
                      onClick={() => setEditMode(true)}
                      className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-all flex items-center gap-1.5 ${
                        editMode
                          ? 'bg-blue-600 text-white shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <Move className="w-3.5 h-3.5" />
                      Floor Builder
                    </button>
                  </div>
                ) : (
                  <span className="text-xs bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-1 rounded-full font-medium">
                    Click any Rack to view shelves & report empty stock
                  </span>
                )}
              </div>

              {/* Admin Builder Actions */}
              <div className="flex flex-wrap items-center gap-2">
                {isAdmin && editMode && (
                  <>
                    <button
                      onClick={() => addFloorElement('rack')}
                      className="px-2.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm"
                    >
                      <Plus className="w-3.5 h-3.5 text-sky-400" />
                      Add Rack
                    </button>
                    <button
                      onClick={() => addFloorElement('aisle')}
                      className="px-2.5 py-1.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 rounded-lg text-xs font-semibold flex items-center gap-1.5"
                    >
                      <Plus className="w-3.5 h-3.5 text-slate-500" />
                      Add Aisle
                    </button>
                    <button
                      onClick={() => addFloorElement('zone')}
                      className="px-2.5 py-1.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 rounded-lg text-xs font-semibold flex items-center gap-1.5"
                    >
                      <Plus className="w-3.5 h-3.5 text-purple-500" />
                      Add Zone
                    </button>
                    <div className="h-5 w-px bg-slate-200 mx-0.5" />
                  </>
                )}

                {/* Reference Floorplan Image Upload & Controls (Admin) */}
                {isAdmin && (
                  <div className="flex items-center gap-1.5">
                    <input
                      ref={bgFileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleBgImageUpload}
                      className="hidden"
                    />
                    <button
                      onClick={() => bgFileInputRef.current?.click()}
                      className="px-2.5 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 rounded-lg text-xs font-semibold flex items-center gap-1.5"
                      title="Upload an image of your warehouse floorplan to trace racks directly over it"
                    >
                      <ImageIcon className="w-3.5 h-3.5" />
                      {bgImage ? 'Replace Floorplan Image' : 'Upload Reference Image'}
                    </button>
                    {bgImage && (
                      <button
                        onClick={() => setShowFloorplanPanel(!showFloorplanPanel)}
                        className={`p-1.5 rounded-lg border text-xs font-medium ${
                          showFloorplanPanel
                            ? 'bg-indigo-600 text-white border-indigo-600'
                            : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                        }`}
                        title="Calibrate Reference Image"
                      >
                        <Sliders className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                )}

                {/* Zoom & Grid Controls */}
                <div className="flex items-center bg-slate-100 rounded-lg border border-slate-200 p-0.5">
                  <button
                    onClick={() => setShowGrid(!showGrid)}
                    title="Toggle Blueprint Grid"
                    className={`p-1.5 rounded-md ${
                      showGrid ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500'
                    }`}
                  >
                    <Grid className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setMapZoom((z) => Math.max(0.45, +(z - 0.1).toFixed(2)))}
                    title="Zoom Out"
                    className="p-1.5 text-slate-600 hover:text-slate-900"
                  >
                    <ZoomOut className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-[11px] font-mono font-semibold px-1.5 text-slate-700">
                    {Math.round(mapZoom * 100)}%
                  </span>
                  <button
                    onClick={() => setMapZoom((z) => Math.min(2.0, +(z + 0.1).toFixed(2)))}
                    title="Zoom In"
                    className="p-1.5 text-slate-600 hover:text-slate-900"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={resetMapView}
                    title="Reset View"
                    className="p-1.5 text-slate-600 hover:text-slate-900"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </header>

            {/* Reference Image Calibration Bar (Collapsible) */}
            {isAdmin && bgImage && showFloorplanPanel && (
              <div className="bg-indigo-950 text-white px-4 py-2.5 flex flex-wrap items-center justify-between gap-4 text-xs border-b border-indigo-800 z-20">
                <div className="flex items-center gap-2 font-semibold text-indigo-200">
                  <Layers className="w-4 h-4 text-indigo-400" />
                  <span>Reference Floorplan Overlay Calibration:</span>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <label className="flex items-center gap-2">
                    <span className="text-indigo-300">Opacity:</span>
                    <input
                      type="range"
                      min="0.1"
                      max="1"
                      step="0.05"
                      value={bgConfig.opacity}
                      onChange={(e) =>
                        setBgConfig((p) => ({ ...p, opacity: parseFloat(e.target.value) }))
                      }
                      className="w-24 accent-indigo-400"
                    />
                    <span className="font-mono w-8">{Math.round(bgConfig.opacity * 100)}%</span>
                  </label>

                  <label className="flex items-center gap-2">
                    <span className="text-indigo-300">Scale:</span>
                    <input
                      type="range"
                      min="0.4"
                      max="2"
                      step="0.05"
                      value={bgConfig.scale}
                      onChange={(e) =>
                        setBgConfig((p) => ({ ...p, scale: parseFloat(e.target.value) }))
                      }
                      className="w-24 accent-indigo-400"
                    />
                    <span className="font-mono w-10">{Math.round(bgConfig.scale * 100)}%</span>
                  </label>

                  <div className="flex items-center gap-1">
                    <span className="text-indigo-300 mr-1">Nudge:</span>
                    <button
                      onClick={() => setBgConfig((p) => ({ ...p, offsetX: p.offsetX - 10 }))}
                      className="px-2 py-0.5 bg-indigo-900 hover:bg-indigo-800 rounded"
                    >
                      ←
                    </button>
                    <button
                      onClick={() => setBgConfig((p) => ({ ...p, offsetX: p.offsetX + 10 }))}
                      className="px-2 py-0.5 bg-indigo-900 hover:bg-indigo-800 rounded"
                    >
                      →
                    </button>
                    <button
                      onClick={() => setBgConfig((p) => ({ ...p, offsetY: p.offsetY - 10 }))}
                      className="px-2 py-0.5 bg-indigo-900 hover:bg-indigo-800 rounded"
                    >
                      ↑
                    </button>
                    <button
                      onClick={() => setBgConfig((p) => ({ ...p, offsetY: p.offsetY + 10 }))}
                      className="px-2 py-0.5 bg-indigo-900 hover:bg-indigo-800 rounded"
                    >
                      ↓
                    </button>
                  </div>

                  <button
                    onClick={() => setBgConfig((p) => ({ ...p, visible: !p.visible }))}
                    className="px-2.5 py-1 rounded bg-indigo-800 hover:bg-indigo-700 font-medium"
                  >
                    {bgConfig.visible ? 'Hide Image' : 'Show Image'}
                  </button>

                  <button
                    onClick={() => {
                      setBgImage(null);
                      setShowFloorplanPanel(false);
                      showToast('Removed reference floorplan image.');
                    }}
                    className="px-2.5 py-1 rounded bg-red-900/80 hover:bg-red-800 text-red-200 font-medium"
                  >
                    Remove
                  </button>
                </div>
              </div>
            )}

            {/* Main Split View: Interactive Map Canvas + Right Inspector Drawer */}
            <div className="flex-1 flex flex-col lg:flex-row overflow-hidden relative">
              {/* Interactive Canvas Viewport */}
              <div
                ref={mapContainerRef}
                onMouseDown={handleCanvasMouseDown}
                onMouseMove={handleCanvasMouseMove}
                onMouseUp={handleCanvasMouseUp}
                onMouseLeave={handleCanvasMouseUp}
                data-canvas-bg="true"
                className="flex-1 relative overflow-hidden bg-slate-200/80 cursor-grab active:cursor-grabbing"
              >
                {/* Floating Map Search Overlay for Staff & Admin */}
                <div className="absolute top-3 left-3 z-20 w-72 sm:w-80">
                  <div className="bg-white/95 backdrop-blur-md rounded-xl shadow-lg border border-slate-200/90 p-2">
                    <div className="relative flex items-center">
                      <Search className="w-4 h-4 text-slate-400 absolute left-2.5" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search SKU, Product, or Rack..."
                        className="w-full pl-8 pr-7 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 focus:outline-none focus:border-blue-500"
                      />
                      {searchQuery && (
                        <button
                          onClick={() => {
                            setSearchQuery('');
                            setHighlightedRackId(null);
                            setHighlightedProductId(null);
                          }}
                          className="absolute right-2 text-slate-400 hover:text-slate-700"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    {searchQuery.trim() !== '' && (
                      <div className="mt-1.5 max-h-56 overflow-y-auto divide-y divide-slate-100">
                        {filteredInventory.length === 0 ? (
                          <div className="py-3 text-center text-xs text-slate-500">
                            No products match "{searchQuery}"
                          </div>
                        ) : (
                          filteredInventory.map((prod) => {
                            const rack = elements.find((e) => e.id === prod.rackId);
                            const st = getStockStatus(prod.quantity, prod.minStock);
                            return (
                              <div
                                key={prod.id}
                                onClick={() => locateProductOnMap(prod)}
                                className="p-2 hover:bg-blue-50/80 cursor-pointer rounded-lg transition-colors flex items-center justify-between gap-2"
                              >
                                <div className="min-w-0">
                                  <div className="flex items-center gap-1.5">
                                    <span className="font-bold text-xs text-blue-700">
                                      {prod.sku}
                                    </span>
                                    <span
                                      className={`text-[10px] px-1.5 py-0.2 rounded border font-semibold ${st.badge}`}
                                    >
                                      {prod.quantity} left
                                    </span>
                                  </div>
                                  <div className="text-xs text-slate-700 truncate">{prod.name}</div>
                                  <div className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                                    <MapPin className="w-3 h-3 text-blue-500" />
                                    {rack ? `${rack.name} — Shelf ${prod.shelfLevel}` : 'Unassigned'}
                                  </div>
                                </div>
                                <span className="text-[10px] font-semibold text-blue-600 bg-blue-100 px-2 py-1 rounded shrink-0">
                                  Locate
                                </span>
                              </div>
                            );
                          })
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Floating Legend */}
                <div className="absolute bottom-3 left-3 z-20 bg-white/95 backdrop-blur-md px-3 py-2 rounded-xl shadow-md border border-slate-200 flex flex-wrap items-center gap-3 text-[11px] font-medium text-slate-700">
                  <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-sm bg-emerald-500 inline-block" />
                    In Stock
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-sm bg-amber-500 inline-block" />
                    Low Stock
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-sm bg-red-500 inline-block" />
                    Empty / Out
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-sm bg-slate-700 inline-block" />
                    Unassigned
                  </span>
                  {highlightedRackId && (
                    <span className="flex items-center gap-1.5 text-blue-700 font-bold">
                      <span className="w-3 h-3 rounded-sm bg-blue-500 animate-pulse inline-block" />
                      Located Target
                    </span>
                  )}
                </div>

                {/* Transformed Floorplan Artboard */}
                <div
                  data-canvas-bg="true"
                  style={{
                    width: CANVAS_WIDTH,
                    height: CANVAS_HEIGHT,
                    transform: `translate(${mapPan.x}px, ${mapPan.y}px) scale(${mapZoom})`,
                    transformOrigin: '0 0',
                  }}
                  className="bg-white shadow-2xl border-2 border-slate-300 relative transition-shadow"
                >
                  {/* Blueprint Grid Layer */}
                  {showGrid && (
                    <div
                      data-canvas-bg="true"
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        backgroundImage:
                          'linear-gradient(to right, #e2e8f0 1px, transparent 1px), linear-gradient(to bottom, #e2e8f0 1px, transparent 1px)',
                        backgroundSize: '20px 20px',
                      }}
                    />
                  )}

                  {/* User Uploaded Reference Floorplan Image Layer */}
                  {bgImage && bgConfig.visible && (
                    <img
                      src={bgImage}
                      alt="Warehouse Reference Floorplan"
                      draggable={false}
                      style={{
                        opacity: bgConfig.opacity,
                        transform: `translate(${bgConfig.offsetX}px, ${bgConfig.offsetY}px) scale(${bgConfig.scale})`,
                        transformOrigin: '0 0',
                      }}
                      className="absolute top-0 left-0 max-w-none pointer-events-none select-none"
                    />
                  )}

                  {/* Render Zones first, then Aisles, then Racks on top */}
                  {[...elements]
                    .sort((a, b) => {
                      const order = { zone: 1, aisle: 2, rack: 3 };
                      return (order[a.type] || 0) - (order[b.type] || 0);
                    })
                    .map((el) => {
                      const isSelected = selectedElementId === el.id;
                      const isHighlighted = highlightedRackId === el.id;
                      const rackInfo = el.type === 'rack' ? rackStatusMap[el.id] : null;

                      // Determine rack visual fill & status stripe
                      let statusStripeClass = 'bg-slate-500';
                      if (rackInfo) {
                        if (rackInfo.status === 'empty') statusStripeClass = 'bg-red-500';
                        else if (rackInfo.status === 'low') statusStripeClass = 'bg-amber-400';
                        else if (rackInfo.status === 'healthy') statusStripeClass = 'bg-emerald-500';
                      }

                      if (el.type === 'zone') {
                        return (
                          <div
                            key={el.id}
                            onMouseDown={(e) => handleElementMouseDown(e, el, 'move')}
                            style={{
                              left: el.x,
                              top: el.y,
                              width: el.width,
                              height: el.height,
                              backgroundColor: el.color || '#e0f2fe',
                              borderColor: isSelected ? '#2563eb' : el.borderColor || '#0284c7',
                            }}
                            className={`absolute border-2 border-dashed rounded-lg flex items-center justify-center p-2 transition-shadow ${
                              isSelected ? 'ring-2 ring-blue-500 z-10' : ''
                            } ${isAdmin && editMode ? 'cursor-move' : 'cursor-pointer'}`}
                          >
                            <span className="text-xs font-extrabold tracking-widest text-slate-700/80 uppercase text-center">
                              {el.name}
                            </span>

                            {isAdmin && editMode && isSelected && (
                              <div
                                onMouseDown={(e) => handleElementMouseDown(e, el, 'resize')}
                                className="w-3.5 h-3.5 bg-blue-600 border-2 border-white rounded-full absolute -bottom-1.5 -right-1.5 cursor-nwse-resize shadow"
                              />
                            )}
                          </div>
                        );
                      }

                      if (el.type === 'aisle') {
                        const isVertical = el.height >= el.width;
                        return (
                          <div
                            key={el.id}
                            onMouseDown={(e) => handleElementMouseDown(e, el, 'move')}
                            style={{
                              left: el.x,
                              top: el.y,
                              width: el.width,
                              height: el.height,
                              backgroundColor: el.color || '#f1f5f9',
                              borderColor: isSelected ? '#2563eb' : el.borderColor || '#cbd5e1',
                            }}
                            className={`absolute border rounded flex items-center justify-center ${
                              isSelected ? 'ring-2 ring-blue-500 z-10' : ''
                            } ${isAdmin && editMode ? 'cursor-move' : 'cursor-pointer'}`}
                          >
                            <span
                              style={{
                                writingMode: isVertical ? 'vertical-rl' : 'horizontal-tb',
                              }}
                              className="text-[11px] font-bold tracking-widest text-slate-400 uppercase"
                            >
                              {el.name}
                            </span>

                            {isAdmin && editMode && isSelected && (
                              <div
                                onMouseDown={(e) => handleElementMouseDown(e, el, 'resize')}
                                className="w-3.5 h-3.5 bg-blue-600 border-2 border-white rounded-full absolute -bottom-1.5 -right-1.5 cursor-nwse-resize shadow"
                              />
                            )}
                          </div>
                        );
                      }

                      // RACK ELEMENT
                      return (
                        <div
                          key={el.id}
                          onMouseDown={(e) => handleElementMouseDown(e, el, 'move')}
                          style={{
                            left: el.x,
                            top: el.y,
                            width: el.width,
                            height: el.height,
                            backgroundColor: el.color || '#1e293b',
                          }}
                          className={`absolute rounded-md shadow-md border-2 flex flex-col justify-between overflow-hidden transition-all ${
                            isHighlighted
                              ? 'border-blue-400 ring-4 ring-blue-500/60 animate-pulse z-20 scale-[1.03]'
                              : isSelected
                              ? 'border-sky-400 ring-2 ring-sky-400/50 z-20'
                              : 'border-slate-700 hover:border-slate-400 z-10'
                          } ${isAdmin && editMode ? 'cursor-move' : 'cursor-pointer'}`}
                        >
                          {/* Top Stock Health Bar */}
                          <div className={`h-2 w-full ${statusStripeClass}`} />

                          {/* Rack Label & Shelf Count */}
                          <div className="px-1 py-1 text-center flex-1 flex flex-col items-center justify-center">
                            <span className="text-[10px] font-extrabold text-white leading-tight tracking-tight break-words">
                              {el.name}
                            </span>
                            <span className="text-[9px] text-slate-300 mt-0.5 font-mono">
                              {el.shelvesCount || 4} Lvls
                            </span>
                            {rackInfo && rackInfo.count > 0 && (
                              <span className="mt-1 text-[9px] bg-white/15 text-white px-1.5 py-0.2 rounded font-semibold">
                                {rackInfo.count} SKU{rackInfo.count > 1 ? 's' : ''}
                              </span>
                            )}
                          </div>

                          {/* Shelf Bay Visual Lines */}
                          <div className="grid grid-cols-3 gap-px bg-slate-600/50 h-1.5">
                            <div className="bg-slate-800" />
                            <div className="bg-slate-800" />
                            <div className="bg-slate-800" />
                          </div>

                          {/* Resize Handle in Builder Mode */}
                          {isAdmin && editMode && isSelected && (
                            <div
                              onMouseDown={(e) => handleElementMouseDown(e, el, 'resize')}
                              className="w-3.5 h-3.5 bg-sky-400 border-2 border-slate-900 rounded-full absolute bottom-0.5 right-0.5 cursor-nwse-resize shadow z-30"
                            />
                          )}
                        </div>
                      );
                    })}
                </div>
              </div>

              {/* Right Sidebar: Rack / Element Inspector & Shelf Manager */}
              <aside className="w-full lg:w-96 bg-white border-t lg:border-t-0 lg:border-l border-slate-200 flex flex-col h-80 lg:h-full shrink-0 z-20 shadow-lg">
                {!selectedElement ? (
                  <div className="flex-1 flex flex-col items-center justify-center p-6 text-center text-slate-500">
                    <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center mb-3">
                      <Box className="w-6 h-6 text-slate-400" />
                    </div>
                    <h3 className="font-bold text-slate-800 text-sm mb-1">
                      Select Any Rack or Zone
                    </h3>
                    <p className="text-xs text-slate-500 max-w-xs leading-relaxed">
                      Click any rack on the warehouse floorplan to inspect its vertical shelf levels, view stored SKUs, or report empty stock.
                    </p>
                    {isAdmin && (
                      <div className="mt-4 p-3 rounded-xl bg-blue-50 border border-blue-100 text-left text-xs text-blue-800">
                        <span className="font-bold block mb-0.5">Admin Tip:</span>
                        Switch to <strong>Floor Builder</strong> above to drag, resize, add, or rename racks, aisles, and zones—or upload your own floorplan image!
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="flex-1 flex flex-col h-full overflow-hidden">
                    {/* Inspector Header */}
                    <div className="p-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 bg-blue-100 px-2 py-0.5 rounded">
                          {selectedElement.type}
                        </span>
                        <h3 className="font-bold text-slate-900 text-base mt-1">
                          {selectedElement.name}
                        </h3>
                      </div>
                      <div className="flex items-center gap-1">
                        {isAdmin && (
                          <>
                            <button
                              onClick={() => duplicateElement(selectedElement)}
                              title="Duplicate Element"
                              className="p-2 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50"
                            >
                              <Copy className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => deleteElement(selectedElement.id)}
                              title="Delete Element"
                              className="p-2 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </>
                        )}
                        <button
                          onClick={() => setSelectedElementId(null)}
                          className="p-2 rounded-lg text-slate-400 hover:text-slate-700"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Inspector Body */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                      {/* Admin Properties Editor */}
                      {isAdmin && (
                        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                          <div className="text-xs font-bold text-slate-700 flex items-center justify-between">
                            <span>Properties & Dimensions</span>
                            <span className="text-[10px] font-mono text-slate-400">
                              X:{selectedElement.x} Y:{selectedElement.y}
                            </span>
                          </div>

                          <div>
                            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                              Label / Name
                            </label>
                            <input
                              type="text"
                              value={selectedElement.name}
                              onChange={(e) => updateSelectedElement({ name: e.target.value })}
                              className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-medium text-slate-900 focus:outline-none focus:border-blue-500"
                            />
                          </div>

                          <div className="grid grid-cols-3 gap-2">
                            <div>
                              <label className="block text-[10px] font-semibold text-slate-500 mb-1">
                                Width (px)
                              </label>
                              <input
                                type="number"
                                step="5"
                                value={selectedElement.width}
                                onChange={(e) =>
                                  updateSelectedElement({ width: Math.max(30, Number(e.target.value)) })
                                }
                                className="w-full px-2 py-1 bg-white border border-slate-300 rounded text-xs"
                              />
                            </div>
                            <div>
                              <label className="block text-[10px] font-semibold text-slate-500 mb-1">
                                Height (px)
                              </label>
                              <input
                                type="number"
                                step="5"
                                value={selectedElement.height}
                                onChange={(e) =>
                                  updateSelectedElement({ height: Math.max(30, Number(e.target.value)) })
                                }
                                className="w-full px-2 py-1 bg-white border border-slate-300 rounded text-xs"
                              />
                            </div>
                            {selectedElement.type === 'rack' ? (
                              <div>
                                <label className="block text-[10px] font-semibold text-slate-500 mb-1">
                                  Shelves
                                </label>
                                <input
                                  type="number"
                                  min="1"
                                  max="10"
                                  value={selectedElement.shelvesCount || 4}
                                  onChange={(e) =>
                                    updateSelectedElement({
                                      shelvesCount: Math.max(1, Math.min(10, Number(e.target.value))),
                                    })
                                  }
                                  className="w-full px-2 py-1 bg-white border border-slate-300 rounded text-xs"
                                />
                              </div>
                            ) : (
                              <div>
                                <label className="block text-[10px] font-semibold text-slate-500 mb-1">
                                  Color
                                </label>
                                <input
                                  type="color"
                                  value={selectedElement.color || '#e0f2fe'}
                                  onChange={(e) => updateSelectedElement({ color: e.target.value })}
                                  className="w-full h-7 p-0.5 bg-white border border-slate-300 rounded cursor-pointer"
                                />
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Vertical Shelf Breakdown (For Racks) */}
                      {selectedElement.type === 'rack' && (
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                              Shelf Levels (Top → Bottom)
                            </h4>
                            {isAdmin && (
                              <button
                                onClick={() =>
                                  setProductModal({
                                    open: true,
                                    mode: 'add',
                                    product: null,
                                    presetRackId: selectedElement.id,
                                    presetShelf: 1,
                                  })
                                }
                                className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1"
                              >
                                <Plus className="w-3.5 h-3.5" />
                                Assign Product
                              </button>
                            )}
                          </div>

                          {/* Render Shelves from Top Level down to Level 1 */}
                          {Array.from(
                            { length: selectedElement.shelvesCount || 4 },
                            (_, idx) => (selectedElement.shelvesCount || 4) - idx
                          ).map((level) => {
                            const shelfItems = inventory.filter(
                              (i) => i.rackId === selectedElement.id && Number(i.shelfLevel) === level
                            );

                            return (
                              <div
                                key={level}
                                className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm"
                              >
                                <div className="bg-slate-100 px-3 py-1.5 border-b border-slate-200 flex items-center justify-between">
                                  <span className="text-xs font-bold text-slate-700">
                                    Shelf Level {level}{' '}
                                    <span className="text-[10px] font-normal text-slate-500">
                                      {level === 1
                                        ? '(Floor / Bottom)'
                                        : level === (selectedElement.shelvesCount || 4)
                                        ? '(Top)'
                                        : ''}
                                    </span>
                                  </span>
                                  {isAdmin && (
                                    <button
                                      onClick={() =>
                                        setProductModal({
                                          open: true,
                                          mode: 'add',
                                          product: null,
                                          presetRackId: selectedElement.id,
                                          presetShelf: level,
                                        })
                                      }
                                      className="text-[11px] font-semibold text-blue-600 hover:underline flex items-center gap-0.5"
                                    >
                                      <Plus className="w-3 h-3" /> Add Item
                                    </button>
                                  )}
                                </div>

                                <div className="p-2.5 space-y-2">
                                  {shelfItems.length === 0 ? (
                                    <div className="text-xs text-slate-400 italic py-1 text-center">
                                      Empty shelf slot
                                    </div>
                                  ) : (
                                    shelfItems.map((item) => {
                                      const st = getStockStatus(item.quantity, item.minStock);
                                      const isTargetProd = highlightedProductId === item.id;
                                      const hasPendingReq = requests.some(
                                        (r) => r.productId === item.id && r.status === 'pending'
                                      );

                                      return (
                                        <div
                                          key={item.id}
                                          className={`p-2.5 rounded-lg border transition-all ${
                                            isTargetProd
                                              ? 'bg-blue-50 border-blue-400 ring-2 ring-blue-300'
                                              : 'bg-slate-50/70 border-slate-200'
                                          }`}
                                        >
                                          <div className="flex items-start justify-between gap-2">
                                            <div>
                                              <div className="flex items-center gap-1.5 flex-wrap">
                                                <span className="text-xs font-extrabold text-slate-900">
                                                  {item.sku}
                                                </span>
                                                <span
                                                  className={`text-[10px] font-bold px-1.5 py-0.2 rounded border ${st.badge}`}
                                                >
                                                  {item.quantity} units
                                                </span>
                                              </div>
                                              <div className="text-xs text-slate-700 font-medium mt-0.5">
                                                {item.name}
                                              </div>
                                              <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                                                Bin: {item.binCode || `S${level}`}
                                              </div>
                                            </div>

                                            {isAdmin && (
                                              <button
                                                onClick={() =>
                                                  setProductModal({
                                                    open: true,
                                                    mode: 'edit',
                                                    product: item,
                                                  })
                                                }
                                                className="p-1 text-slate-400 hover:text-blue-600 rounded"
                                                title="Edit Product"
                                              >
                                                <Edit3 className="w-3.5 h-3.5" />
                                              </button>
                                            )}
                                          </div>

                                          {/* Action Row inside Shelf Item */}
                                          <div className="mt-2 pt-2 border-t border-slate-200/80 flex items-center justify-between gap-2">
                                            {isAdmin ? (
                                              <div className="flex items-center gap-1">
                                                <button
                                                  onClick={() => handleQuickAdjustStock(item.id, -1)}
                                                  className="w-6 h-6 rounded bg-white border border-slate-300 hover:bg-slate-100 text-xs font-bold"
                                                >
                                                  -
                                                </button>
                                                <button
                                                  onClick={() => handleQuickAdjustStock(item.id, 1)}
                                                  className="w-6 h-6 rounded bg-white border border-slate-300 hover:bg-slate-100 text-xs font-bold"
                                                >
                                                  +
                                                </button>
                                              </div>
                                            ) : (
                                              <span className="text-[10px] text-slate-500">
                                                {st.label}
                                              </span>
                                            )}

                                            {/* Report Empty / Request Depletion Button */}
                                            {item.quantity > 0 ? (
                                              hasPendingReq ? (
                                                <span className="text-[10px] font-semibold text-amber-700 bg-amber-100 px-2 py-1 rounded">
                                                  Empty Report Pending
                                                </span>
                                              ) : (
                                                <button
                                                  onClick={() => openDepletionModal(item)}
                                                  className="px-2 py-1 rounded bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-[11px] font-semibold flex items-center gap-1 transition-colors"
                                                >
                                                  <AlertTriangle className="w-3 h-3" />
                                                  Request Empty Stock
                                                </button>
                                              )
                                            ) : (
                                              <span className="text-[10px] font-bold text-red-600 uppercase">
                                                Shelf Empty (0)
                                              </span>
                                            )}
                                          </div>
                                        </div>
                                      );
                                    })
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </aside>
            </div>
          </div>
        )}

        {/* ----------------------------------------------------------------------
            TAB 2: INVENTORY & STOCK TABLE
        ---------------------------------------------------------------------- */}
        {activeTab === 'inventory' && (
          <div className="flex-1 flex flex-col h-full overflow-hidden">
            <header className="bg-white border-b border-slate-200 px-6 py-4 flex flex-wrap items-center justify-between gap-4 shrink-0">
              <div>
                <h2 className="text-lg font-bold text-slate-900">Warehouse Stock & SKUs</h2>
                <p className="text-xs text-slate-500">
                  Search items, locate exact rack/shelf positions on the map, or report empty bins.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {isAdmin && (
                  <>
                    <button
                      onClick={exportInventoryCSV}
                      className="px-3 py-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 rounded-xl text-xs font-semibold flex items-center gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Export CSV
                    </button>
                    <button
                      onClick={() =>
                        setProductModal({
                          open: true,
                          mode: 'add',
                          product: null,
                          presetRackId: racks[0]?.id || '',
                          presetShelf: 1,
                        })
                      }
                      className="px-3.5 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-sm"
                    >
                      <Plus className="w-4 h-4" />
                      Add New Product
                    </button>
                  </>
                )}
              </div>
            </header>

            {/* Filter Bar */}
            <div className="bg-slate-50 border-b border-slate-200 px-6 py-3 flex flex-wrap items-center gap-3 shrink-0">
              <div className="relative flex-1 min-w-[220px]">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by SKU, product name, barcode, bin, or rack..."
                  className="w-full pl-9 pr-4 py-2 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-blue-500"
                />
              </div>

              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-medium text-slate-700 focus:outline-none focus:border-blue-500"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat === 'ALL' ? 'All Categories' : cat}
                  </option>
                ))}
              </select>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-medium text-slate-700 focus:outline-none focus:border-blue-500"
              >
                <option value="ALL">All Stock Statuses</option>
                <option value="IN_STOCK">In Stock</option>
                <option value="LOW">Low Stock</option>
                <option value="EMPTY">Empty (0 Stock)</option>
              </select>
            </div>

            {/* Table Container */}
            <div className="flex-1 overflow-auto p-4 sm:p-6">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        <th className="py-3.5 px-4">SKU / Barcode</th>
                        <th className="py-3.5 px-4">Product Name</th>
                        <th className="py-3.5 px-4">Category</th>
                        <th className="py-3.5 px-4">Map Location</th>
                        <th className="py-3.5 px-4">Quantity</th>
                        <th className="py-3.5 px-4">Status</th>
                        <th className="py-3.5 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs">
                      {filteredInventory.length === 0 ? (
                        <tr>
                          <td colSpan="7" className="py-12 text-center text-slate-400">
                            No inventory items match your search filters.
                          </td>
                        </tr>
                      ) : (
                        filteredInventory.map((item) => {
                          const rack = elements.find((e) => e.id === item.rackId);
                          const st = getStockStatus(item.quantity, item.minStock);
                          const hasPending = requests.some(
                            (r) => r.productId === item.id && r.status === 'pending'
                          );

                          return (
                            <tr key={item.id} className="hover:bg-slate-50/90 transition-colors">
                              <td className="py-3 px-4">
                                <div className="font-bold text-slate-900">{item.sku}</div>
                                {item.barcode && (
                                  <div className="text-[10px] font-mono text-slate-400">
                                    {item.barcode}
                                  </div>
                                )}
                              </td>
                              <td className="py-3 px-4 font-medium text-slate-800 max-w-xs">
                                {item.name}
                              </td>
                              <td className="py-3 px-4">
                                <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 font-medium">
                                  {item.category}
                                </span>
                              </td>
                              <td className="py-3 px-4">
                                {rack ? (
                                  <div className="flex items-center gap-1.5">
                                    <span className="font-bold text-blue-700">{rack.name}</span>
                                    <span className="text-slate-400">•</span>
                                    <span className="text-slate-600 font-medium">
                                      Shelf {item.shelfLevel}
                                    </span>
                                    <span className="text-[10px] font-mono text-slate-400">
                                      ({item.binCode})
                                    </span>
                                  </div>
                                ) : (
                                  <span className="text-slate-400 italic">Unassigned</span>
                                )}
                              </td>
                              <td className="py-3 px-4">
                                <div className="flex items-center gap-1.5">
                                  {isAdmin && (
                                    <button
                                      onClick={() => handleQuickAdjustStock(item.id, -1)}
                                      className="w-6 h-6 rounded bg-slate-100 hover:bg-slate-200 font-bold text-slate-700"
                                    >
                                      -
                                    </button>
                                  )}
                                  <span className="font-mono font-bold text-sm w-10 text-center">
                                    {item.quantity}
                                  </span>
                                  {isAdmin && (
                                    <button
                                      onClick={() => handleQuickAdjustStock(item.id, 1)}
                                      className="w-6 h-6 rounded bg-slate-100 hover:bg-slate-200 font-bold text-slate-700"
                                    >
                                      +
                                    </button>
                                  )}
                                </div>
                              </td>
                              <td className="py-3 px-4">
                                <span
                                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${st.badge}`}
                                >
                                  {st.label}
                                </span>
                              </td>
                              <td className="py-3 px-4 text-right">
                                <div className="flex items-center justify-end gap-1.5">
                                  <button
                                    onClick={() => locateProductOnMap(item)}
                                    className="px-2.5 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold flex items-center gap-1 transition-colors"
                                    title="Show on Warehouse Map"
                                  >
                                    <MapPin className="w-3.5 h-3.5" />
                                    Find on Map
                                  </button>

                                  {item.quantity > 0 && !hasPending && (
                                    <button
                                      onClick={() => openDepletionModal(item)}
                                      className="px-2.5 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 font-semibold flex items-center gap-1 transition-colors"
                                      title="Report Empty Shelf"
                                    >
                                      <AlertTriangle className="w-3.5 h-3.5" />
                                      Report Empty
                                    </button>
                                  )}

                                  {hasPending && (
                                    <span className="px-2 py-1 rounded bg-amber-100 text-amber-800 text-[10px] font-bold">
                                      Pending Empty
                                    </span>
                                  )}

                                  {isAdmin && (
                                    <>
                                      <button
                                        onClick={() =>
                                          setProductModal({
                                            open: true,
                                            mode: 'edit',
                                            product: item,
                                          })
                                        }
                                        className="p-1.5 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-slate-100"
                                        title="Edit"
                                      >
                                        <Edit3 className="w-4 h-4" />
                                      </button>
                                      <button
                                        onClick={() => handleDeleteProduct(item)}
                                        className="p-1.5 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50"
                                        title="Delete"
                                      >
                                        <Trash2 className="w-4 h-4" />
                                      </button>
                                    </>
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
            </div>
          </div>
        )}

        {/* ----------------------------------------------------------------------
            TAB 3: STOCK DEPLETION REQUESTS (USER REPORTS & ADMIN APPROVALS)
        ---------------------------------------------------------------------- */}
        {activeTab === 'requests' && (
          <div className="flex-1 flex flex-col h-full overflow-hidden">
            <header className="bg-white border-b border-slate-200 px-6 py-4 flex flex-wrap items-center justify-between gap-4 shrink-0">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Empty Stock & Depletion Requests
                </h2>
                <p className="text-xs text-slate-500">
                  {isAdmin
                    ? 'Review floor staff reports. Approving automatically sets product quantity to 0 and marks the shelf empty.'
                    : 'Track your submitted empty-shelf reports awaiting Admin verification.'}
                </p>
              </div>
            </header>

            <div className="flex-1 overflow-auto p-4 sm:p-6 space-y-4">
              {requests.length === 0 ? (
                <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-500">
                  <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto mb-2" />
                  <p className="font-bold text-slate-800">No depletion requests</p>
                  <p className="text-xs mt-1">All shelves are up to date.</p>
                </div>
              ) : (
                requests.map((req) => (
                  <div
                    key={req.id}
                    className={`bg-white rounded-2xl border p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                      req.status === 'pending'
                        ? 'border-amber-300 bg-amber-50/20'
                        : 'border-slate-200 opacity-85'
                    }`}
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span
                          className={`text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full ${
                            req.status === 'pending'
                              ? 'bg-amber-100 text-amber-800 border border-amber-300'
                              : req.status === 'approved'
                              ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                              : 'bg-slate-200 text-slate-700'
                          }`}
                        >
                          {req.status}
                        </span>
                        <span className="font-extrabold text-sm text-slate-900">{req.sku}</span>
                        <span className="text-slate-400">•</span>
                        <span className="text-xs font-bold text-blue-700 flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" />
                          {req.rackName} (Shelf {req.shelfLevel})
                        </span>
                      </div>

                      <div className="text-sm font-semibold text-slate-800">{req.productName}</div>

                      <div className="text-xs text-slate-600 bg-slate-100 px-3 py-2 rounded-lg border border-slate-200/80">
                        <span className="font-semibold">Note:</span> "{req.note}"
                      </div>

                      <div className="text-[11px] text-slate-400 flex flex-wrap items-center gap-3 pt-1">
                        <span>Reported by: {req.requestedBy}</span>
                        <span>System Qty at Report: {req.currentQty}</span>
                        <span>{new Date(req.timestamp).toLocaleString()}</span>
                      </div>
                    </div>

                    {/* Action Controls */}
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => {
                          const prod = inventory.find((p) => p.id === req.productId);
                          if (prod) locateProductOnMap(prod);
                        }}
                        className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1.5"
                      >
                        <MapPin className="w-3.5 h-3.5" />
                        Inspect Shelf
                      </button>

                      {isAdmin && req.status === 'pending' && (
                        <>
                          <button
                            onClick={() => handleApproveRequest(req)}
                            className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm"
                          >
                            <Check className="w-4 h-4" />
                            Approve (Set Qty 0)
                          </button>
                          <button
                            onClick={() => handleRejectRequest(req)}
                            className="px-3 py-2 rounded-xl bg-white hover:bg-red-50 text-red-600 border border-red-200 text-xs font-semibold flex items-center gap-1"
                          >
                            <X className="w-4 h-4" />
                            Reject
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* ----------------------------------------------------------------------
            TAB 4: CSV BULK IMPORT / EXPORT (ADMIN ONLY)
        ---------------------------------------------------------------------- */}
        {activeTab === 'import' && isAdmin && (
          <div className="flex-1 overflow-auto p-4 sm:p-8">
            <div className="max-w-3xl mx-auto space-y-6">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Bulk CSV Inventory Sync</h2>
                <p className="text-xs text-slate-500 mt-1">
                  Upload a CSV spreadsheet to bulk-create products, update stock counts, and assign items directly to warehouse racks and shelf levels.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Upload Card */}
                <div className="bg-white rounded-2xl border-2 border-dashed border-blue-300 p-6 flex flex-col items-center justify-center text-center">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-3">
                    <Upload className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm">Upload Product CSV</h3>
                  <p className="text-xs text-slate-500 mt-1 mb-4">
                    Existing SKUs will be updated automatically; new SKUs will be added to their mapped racks.
                  </p>
                  <input
                    ref={csvFileInputRef}
                    type="file"
                    accept=".csv,text/csv"
                    onChange={handleCSVUpload}
                    className="hidden"
                  />
                  <button
                    onClick={() => csvFileInputRef.current?.click()}
                    className="px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold shadow-sm flex items-center gap-2"
                  >
                    <FileSpreadsheet className="w-4 h-4" />
                    Select .CSV File
                  </button>
                </div>

                {/* Template & Export Card */}
                <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                      <Info className="w-4 h-4 text-blue-600" />
                      CSV Format & Templates
                    </h3>
                    <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                      Include columns: <code className="bg-slate-100 px-1 rounded">SKU</code>,{' '}
                      <code className="bg-slate-100 px-1 rounded">Name</code>,{' '}
                      <code className="bg-slate-100 px-1 rounded">Category</code>,{' '}
                      <code className="bg-slate-100 px-1 rounded">Quantity</code>,{' '}
                      <code className="bg-slate-100 px-1 rounded">Rack</code> (e.g. RACK A-01), and{' '}
                      <code className="bg-slate-100 px-1 rounded">ShelfLevel</code>.
                    </p>
                  </div>

                  <div className="space-y-2.5 mt-5">
                    <button
                      onClick={downloadSampleCSV}
                      className="w-full py-2 px-3 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-semibold flex items-center justify-center gap-2"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Download Sample CSV Template
                    </button>
                    <button
                      onClick={exportInventoryCSV}
                      className="w-full py-2 px-3 bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 rounded-xl text-xs font-semibold flex items-center justify-center gap-2"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Export Current Warehouse Stock
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ========================================================================
          MODAL: ADD / EDIT PRODUCT (ADMIN)
      ======================================================================== */}
      {productModal.open && isAdmin && (
        <ProductFormModal
          mode={productModal.mode}
          product={productModal.product}
          presetRackId={productModal.presetRackId}
          presetShelf={productModal.presetShelf}
          racks={racks}
          onClose={() =>
            setProductModal({ open: false, mode: 'add', product: null, presetRackId: '', presetShelf: 1 })
          }
          onSave={handleSaveProduct}
        />
      )}

      {/* ========================================================================
          MODAL: REQUEST EMPTY STOCK / DEPLETION REPORT (ALL USERS)
      ======================================================================== */}
      {depletionModal.open && depletionModal.product && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-md overflow-hidden">
            <div className="px-5 py-4 bg-red-50 border-b border-red-100 flex items-center justify-between">
              <div className="flex items-center gap-2 text-red-800 font-bold text-sm">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                <span>Report Empty Shelf / Stock Depletion</span>
              </div>
              <button
                onClick={() => setDepletionModal({ open: false, product: null, note: '' })}
                className="text-slate-400 hover:text-slate-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={submitDepletionRequest} className="p-5 space-y-4">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
                <div className="font-bold text-slate-900">{depletionModal.product.sku}</div>
                <div className="text-slate-700">{depletionModal.product.name}</div>
                <div className="text-slate-500">
                  Location:{' '}
                  <strong>
                    {elements.find((e) => e.id === depletionModal.product.rackId)?.name || 'Unassigned'}
                  </strong>{' '}
                  • Shelf {depletionModal.product.shelfLevel} (System Qty: {depletionModal.product.quantity})
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Floor Note (Optional)
                </label>
                <textarea
                  rows="3"
                  value={depletionModal.note}
                  onChange={(e) => setDepletionModal((p) => ({ ...p, note: e.target.value }))}
                  placeholder="e.g., Last box picked for order #4920, shelf bin is completely empty."
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs focus:outline-none focus:border-red-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setDepletionModal({ open: false, product: null, note: '' })}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold shadow-sm"
                >
                  Submit Empty Stock Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// SUB-COMPONENT: PRODUCT ADD / EDIT MODAL
// ============================================================================

function ProductFormModal({ mode, product, presetRackId, presetShelf, racks, onClose, onSave }) {
  const [formData, setFormData] = useState({
    sku: product?.sku || '',
    name: product?.name || '',
    category: product?.category || 'Drinkware',
    barcode: product?.barcode || '',
    quantity: product?.quantity ?? 50,
    minStock: product?.minStock ?? 15,
    rackId: product?.rackId || presetRackId || (racks[0]?.id ?? ''),
    shelfLevel: product?.shelfLevel || presetShelf || 1,
    binCode: product?.binCode || '',
  });

  const selectedRack = racks.find((r) => r.id === formData.rackId);
  const maxShelves = selectedRack?.shelvesCount || 4;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.sku.trim() || !formData.name.trim()) return;
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-lg overflow-hidden">
        <div className="px-5 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <h3 className="font-bold text-slate-900 text-sm">
            {mode === 'add' ? 'Assign / Add Product to Rack' : `Edit Product: ${product?.sku}`}
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-700">
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">SKU Code *</label>
              <input
                type="text"
                required
                value={formData.sku}
                onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                placeholder="e.g., SUB-1050"
                className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Barcode / UPC</label>
              <input
                type="text"
                value={formData.barcode}
                onChange={(e) => setFormData({ ...formData, barcode: e.target.value })}
                placeholder="e.g., 89012345678"
                className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Product Name *</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., 11oz White Sublimation Mug (Case of 36)"
              className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Category</label>
              <input
                type="text"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Stock Quantity</label>
              <input
                type="number"
                min="0"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Low Stock Alert</label>
              <input
                type="number"
                min="0"
                value={formData.minStock}
                onChange={(e) => setFormData({ ...formData, minStock: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-100 space-y-3">
            <div className="font-bold text-blue-900 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-blue-600" />
              <span>Warehouse Map Assignment</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Target Rack</label>
                <select
                  value={formData.rackId}
                  onChange={(e) =>
                    setFormData({ ...formData, rackId: e.target.value, shelfLevel: 1 })
                  }
                  className="w-full px-2.5 py-2 bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-blue-500"
                >
                  <option value="">-- Unassigned --</option>
                  {racks.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Shelf Level</label>
                <select
                  value={formData.shelfLevel}
                  onChange={(e) => setFormData({ ...formData, shelfLevel: Number(e.target.value) })}
                  className="w-full px-2.5 py-2 bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-blue-500"
                >
                  {Array.from({ length: maxShelves }, (_, i) => i + 1).map((lvl) => (
                    <option key={lvl} value={lvl}>
                      Level {lvl} {lvl === 1 ? '(Bottom)' : lvl === maxShelves ? '(Top)' : ''}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Bin Label</label>
                <input
                  type="text"
                  value={formData.binCode}
                  onChange={(e) => setFormData({ ...formData, binCode: e.target.value })}
                  placeholder="Auto-generated"
                  className="w-full px-2.5 py-2 bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl font-semibold text-slate-600 hover:bg-slate-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold shadow-sm"
            >
              {mode === 'add' ? 'Save Product' : 'Update Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
