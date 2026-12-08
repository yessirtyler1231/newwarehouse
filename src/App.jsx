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
  Grid,
  Lock,
  Move,
  Copy,
  Eye,
  EyeOff,
  ShieldCheck,
  User,
  CheckCircle2,
  Sliders,
  RotateCcw,
  FileSpreadsheet,
  MapPin,
  Box,
  ArrowRight,
  Info,
  Menu,
  Navigation,
  Image as ImageIcon,
  KeyRound,
  RotateCw,
  Crosshair,
  Users,
  HardDrive,
  Tag,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

// ============================================================================
// INITIAL BLUEPRINT & SEED DATA
// ============================================================================

const INITIAL_FLOOR_ELEMENTS = [
  // Aisles (AISLE 01 .. AISLE 04)
  {
    id: 'aisle-01',
    type: 'aisle',
    name: 'AISLE 01',
    subLabel: '',
    x: 132,
    y: 108,
    width: 56,
    height: 522,
    color: '#ffffff',
    borderColor: '#cbd5e1',
    shelvesCount: 0,
    shelfNames: {},
    fontSize: 11,
    rotation: 0,
  },
  {
    id: 'aisle-02',
    type: 'aisle',
    name: 'AISLE 02',
    subLabel: '',
    x: 344,
    y: 108,
    width: 56,
    height: 522,
    color: '#ffffff',
    borderColor: '#cbd5e1',
    shelvesCount: 0,
    shelfNames: {},
    fontSize: 11,
    rotation: 0,
  },
  {
    id: 'aisle-03',
    type: 'aisle',
    name: 'AISLE 03',
    subLabel: '',
    x: 556,
    y: 108,
    width: 56,
    height: 522,
    color: '#ffffff',
    borderColor: '#cbd5e1',
    shelvesCount: 0,
    shelfNames: {},
    fontSize: 11,
    rotation: 0,
  },
  {
    id: 'aisle-04',
    type: 'aisle',
    name: 'AISLE 04',
    subLabel: '',
    x: 768,
    y: 108,
    width: 56,
    height: 522,
    color: '#ffffff',
    borderColor: '#cbd5e1',
    shelvesCount: 0,
    shelfNames: {},
    fontSize: 11,
    rotation: 0,
  },
  // Red divider strips between paired rack columns (B/C, D/E, F/G)
  {
    id: 'divider-bc',
    type: 'zone',
    name: '',
    subLabel: '',
    x: 274,
    y: 40,
    width: 24,
    height: 550,
    color: '#ff0000',
    borderColor: '#ef4444',
    shelvesCount: 0,
    shelfNames: {},
    fontSize: 10,
    rotation: 0,
  },
  {
    id: 'divider-de',
    type: 'zone',
    name: '',
    subLabel: '',
    x: 486,
    y: 40,
    width: 24,
    height: 550,
    color: '#ff0000',
    borderColor: '#ef4444',
    shelvesCount: 0,
    shelfNames: {},
    fontSize: 10,
    rotation: 0,
  },
  {
    id: 'divider-fg',
    type: 'zone',
    name: '',
    subLabel: '',
    x: 698,
    y: 40,
    width: 24,
    height: 550,
    color: '#ff0000',
    borderColor: '#ef4444',
    shelvesCount: 0,
    shelfNames: {},
    fontSize: 10,
    rotation: 0,
  },
  // Bottom Row Rooms & Loading Bay (equally spaced along bottom row)
  {
    id: 'zone-toilet',
    type: 'zone',
    name: 'TOILET',
    subLabel: '',
    x: 24,
    y: 616,
    width: 170,
    height: 82,
    color: '#eef2ff',
    borderColor: '#93c5fd',
    shelvesCount: 0,
    shelfNames: {},
    fontSize: 12,
    rotation: 0,
  },
  {
    id: 'zone-lewis-office',
    type: 'zone',
    name: 'LEWIS\nOFFICE',
    subLabel: '',
    x: 204,
    y: 616,
    width: 104,
    height: 82,
    color: '#eef2ff',
    borderColor: '#93c5fd',
    shelvesCount: 0,
    shelfNames: {},
    fontSize: 12,
    rotation: 0,
  },
  {
    id: 'zone-collection-room',
    type: 'zone',
    name: 'COLLECTION\nROOM',
    subLabel: '',
    x: 318,
    y: 616,
    width: 104,
    height: 82,
    color: '#eef2ff',
    borderColor: '#93c5fd',
    shelvesCount: 0,
    shelfNames: {},
    fontSize: 12,
    rotation: 0,
  },
  {
    id: 'zone-kitchen',
    type: 'zone',
    name: 'KITCHEN',
    subLabel: '',
    x: 432,
    y: 616,
    width: 136,
    height: 82,
    color: '#eef2ff',
    borderColor: '#93c5fd',
    shelvesCount: 0,
    shelfNames: {},
    fontSize: 12,
    rotation: 0,
  },
  {
    id: 'zone-karls-office',
    type: 'zone',
    name: 'KARLS\nOFFICE',
    subLabel: '',
    x: 578,
    y: 616,
    width: 104,
    height: 82,
    color: '#eef2ff',
    borderColor: '#93c5fd',
    shelvesCount: 0,
    shelfNames: {},
    fontSize: 12,
    rotation: 0,
  },
  {
    id: 'zone-loading-pallets',
    type: 'zone',
    name: 'LOADING & PALLETS',
    subLabel: '',
    x: 692,
    y: 616,
    width: 310,
    height: 82,
    color: '#fef08a',
    borderColor: '#eab308',
    shelvesCount: 0,
    shelfNames: {},
    fontSize: 15,
    rotation: 0,
  },
  // Column 1 (Left of AISLE 01): A .. AG (7 rows x 6 Lvls)
  { id: 'rack-ag', type: 'rack', name: 'AG', subLabel: '', x: 56, y: 40, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 6, shelfNames: {}, fontSize: 14, rotation: 0 },
  { id: 'rack-af', type: 'rack', name: 'AF', subLabel: '', x: 56, y: 120, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 6, shelfNames: {}, fontSize: 14, rotation: 0 },
  { id: 'rack-ae', type: 'rack', name: 'AE', subLabel: '', x: 56, y: 200, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 6, shelfNames: {}, fontSize: 14, rotation: 0 },
  { id: 'rack-ad', type: 'rack', name: 'AD', subLabel: '', x: 56, y: 280, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 6, shelfNames: {}, fontSize: 14, rotation: 0 },
  { id: 'rack-ac', type: 'rack', name: 'AC', subLabel: '', x: 56, y: 360, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 6, shelfNames: {}, fontSize: 14, rotation: 0 },
  { id: 'rack-ab', type: 'rack', name: 'AB', subLabel: '', x: 56, y: 440, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 6, shelfNames: {}, fontSize: 14, rotation: 0 },
  { id: 'rack-a',  type: 'rack', name: 'A',  subLabel: '', x: 56, y: 520, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 6, shelfNames: {}, fontSize: 15, rotation: 0 },

  // Column 2 (Right of AISLE 01): B .. BG (7 rows x 6 Lvls)
  { id: 'rack-bg', type: 'rack', name: 'BG', subLabel: '', x: 198, y: 40, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 6, shelfNames: {}, fontSize: 14, rotation: 0 },
  { id: 'rack-bf', type: 'rack', name: 'BF', subLabel: '', x: 198, y: 120, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 6, shelfNames: {}, fontSize: 14, rotation: 0 },
  { id: 'rack-be', type: 'rack', name: 'BE', subLabel: '', x: 198, y: 200, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 6, shelfNames: {}, fontSize: 14, rotation: 0 },
  { id: 'rack-bd', type: 'rack', name: 'BD', subLabel: '', x: 198, y: 280, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 6, shelfNames: {}, fontSize: 14, rotation: 0 },
  { id: 'rack-bc', type: 'rack', name: 'BC', subLabel: '', x: 198, y: 360, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 6, shelfNames: {}, fontSize: 14, rotation: 0 },
  { id: 'rack-bb', type: 'rack', name: 'BB', subLabel: '', x: 198, y: 440, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 6, shelfNames: {}, fontSize: 14, rotation: 0 },
  { id: 'rack-b',  type: 'rack', name: 'B',  subLabel: '', x: 198, y: 520, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 6, shelfNames: {}, fontSize: 15, rotation: 0 },

  // Column 3 (Left of AISLE 02): C .. CG (7 rows x 6 Lvls)
  { id: 'rack-cg', type: 'rack', name: 'CG', subLabel: '', x: 274, y: 40, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 6, shelfNames: {}, fontSize: 14, rotation: 0 },
  { id: 'rack-cf', type: 'rack', name: 'CF', subLabel: '', x: 274, y: 120, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 6, shelfNames: {}, fontSize: 14, rotation: 0 },
  { id: 'rack-ce', type: 'rack', name: 'CE', subLabel: '', x: 274, y: 200, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 6, shelfNames: {}, fontSize: 14, rotation: 0 },
  { id: 'rack-cd', type: 'rack', name: 'CD', subLabel: '', x: 274, y: 280, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 6, shelfNames: {}, fontSize: 14, rotation: 0 },
  { id: 'rack-cc', type: 'rack', name: 'CC', subLabel: '', x: 274, y: 360, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 6, shelfNames: {}, fontSize: 14, rotation: 0 },
  { id: 'rack-cb', type: 'rack', name: 'CB', subLabel: '', x: 274, y: 440, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 6, shelfNames: {}, fontSize: 14, rotation: 0 },
  { id: 'rack-c',  type: 'rack', name: 'C',  subLabel: '', x: 274, y: 520, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 6, shelfNames: {}, fontSize: 15, rotation: 0 },

  // Column 4 (Right of AISLE 02): D .. DG (7 rows x 6 Lvls)
  { id: 'rack-dg', type: 'rack', name: 'DG', subLabel: '', x: 410, y: 40, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 6, shelfNames: {}, fontSize: 14, rotation: 0 },
  { id: 'rack-df', type: 'rack', name: 'DF', subLabel: '', x: 410, y: 120, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 6, shelfNames: {}, fontSize: 14, rotation: 0 },
  { id: 'rack-de', type: 'rack', name: 'DE', subLabel: '', x: 410, y: 200, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 6, shelfNames: {}, fontSize: 14, rotation: 0 },
  { id: 'rack-dd', type: 'rack', name: 'DD', subLabel: '', x: 410, y: 280, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 6, shelfNames: {}, fontSize: 14, rotation: 0 },
  { id: 'rack-dc', type: 'rack', name: 'DC', subLabel: '', x: 410, y: 360, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 6, shelfNames: {}, fontSize: 14, rotation: 0 },
  { id: 'rack-db', type: 'rack', name: 'DB', subLabel: '', x: 410, y: 440, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 6, shelfNames: {}, fontSize: 14, rotation: 0 },
  { id: 'rack-d',  type: 'rack', name: 'D',  subLabel: '', x: 410, y: 520, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 6, shelfNames: {}, fontSize: 15, rotation: 0 },

  // Column 5 (Left of AISLE 03): E .. EG (7 rows x 6 Lvls)
  { id: 'rack-eg', type: 'rack', name: 'EG', subLabel: '', x: 486, y: 40, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 6, shelfNames: {}, fontSize: 14, rotation: 0 },
  { id: 'rack-ef', type: 'rack', name: 'EF', subLabel: '', x: 486, y: 120, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 6, shelfNames: {}, fontSize: 14, rotation: 0 },
  { id: 'rack-ee', type: 'rack', name: 'EE', subLabel: '', x: 486, y: 200, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 6, shelfNames: {}, fontSize: 14, rotation: 0 },
  { id: 'rack-ed', type: 'rack', name: 'ED', subLabel: '', x: 486, y: 280, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 6, shelfNames: {}, fontSize: 14, rotation: 0 },
  { id: 'rack-ec', type: 'rack', name: 'EC', subLabel: '', x: 486, y: 360, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 6, shelfNames: {}, fontSize: 14, rotation: 0 },
  { id: 'rack-eb', type: 'rack', name: 'EB', subLabel: '', x: 486, y: 440, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 6, shelfNames: {}, fontSize: 14, rotation: 0 },
  { id: 'rack-e',  type: 'rack', name: 'E',  subLabel: '', x: 486, y: 520, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 6, shelfNames: {}, fontSize: 15, rotation: 0 },

  // Column 6 (Right of AISLE 03): F .. FG (7 rows x 6 Lvls)
  { id: 'rack-fg', type: 'rack', name: 'FG', subLabel: '', x: 622, y: 40, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 6, shelfNames: {}, fontSize: 14, rotation: 0 },
  { id: 'rack-ff', type: 'rack', name: 'FF', subLabel: '', x: 622, y: 120, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 6, shelfNames: {}, fontSize: 14, rotation: 0 },
  { id: 'rack-fe', type: 'rack', name: 'FE', subLabel: '', x: 622, y: 200, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 6, shelfNames: {}, fontSize: 14, rotation: 0 },
  { id: 'rack-fd', type: 'rack', name: 'FD', subLabel: '', x: 622, y: 280, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 6, shelfNames: {}, fontSize: 14, rotation: 0 },
  { id: 'rack-fc', type: 'rack', name: 'FC', subLabel: '', x: 622, y: 360, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 6, shelfNames: {}, fontSize: 14, rotation: 0 },
  { id: 'rack-fb', type: 'rack', name: 'FB', subLabel: '', x: 622, y: 440, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 6, shelfNames: {}, fontSize: 14, rotation: 0 },
  { id: 'rack-f',  type: 'rack', name: 'F',  subLabel: '', x: 622, y: 520, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 6, shelfNames: {}, fontSize: 15, rotation: 0 },

  // Column 7 (Left of AISLE 04): G .. GG (7 rows x 8 Lvls)
  { id: 'rack-gg', type: 'rack', name: 'GG', subLabel: '', x: 698, y: 40, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 8, shelfNames: {}, fontSize: 14, rotation: 0 },
  { id: 'rack-gf', type: 'rack', name: 'GF', subLabel: '', x: 698, y: 120, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 8, shelfNames: {}, fontSize: 14, rotation: 0 },
  { id: 'rack-ge', type: 'rack', name: 'GE', subLabel: '', x: 698, y: 200, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 8, shelfNames: {}, fontSize: 14, rotation: 0 },
  { id: 'rack-gd', type: 'rack', name: 'GD', subLabel: '', x: 698, y: 280, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 8, shelfNames: {}, fontSize: 14, rotation: 0 },
  { id: 'rack-gc', type: 'rack', name: 'GC', subLabel: '', x: 698, y: 360, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 8, shelfNames: {}, fontSize: 14, rotation: 0 },
  { id: 'rack-gb', type: 'rack', name: 'GB', subLabel: '', x: 698, y: 440, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 8, shelfNames: {}, fontSize: 14, rotation: 0 },
  { id: 'rack-g',  type: 'rack', name: 'G',  subLabel: '', x: 698, y: 520, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 8, shelfNames: {}, fontSize: 15, rotation: 0 },

  // Column 8 (Right of AISLE 04): H .. HG (7 rows x 8 Lvls)
  { id: 'rack-hg', type: 'rack', name: 'HG', subLabel: '', x: 834, y: 40, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 8, shelfNames: {}, fontSize: 14, rotation: 0 },
  { id: 'rack-hf', type: 'rack', name: 'HF', subLabel: '', x: 834, y: 120, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 8, shelfNames: {}, fontSize: 14, rotation: 0 },
  { id: 'rack-he', type: 'rack', name: 'HE', subLabel: '', x: 834, y: 200, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 8, shelfNames: {}, fontSize: 14, rotation: 0 },
  { id: 'rack-hd', type: 'rack', name: 'HD', subLabel: '', x: 834, y: 280, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 8, shelfNames: {}, fontSize: 14, rotation: 0 },
  { id: 'rack-hc', type: 'rack', name: 'HC', subLabel: '', x: 834, y: 360, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 8, shelfNames: {}, fontSize: 14, rotation: 0 },
  { id: 'rack-hb', type: 'rack', name: 'HB', subLabel: '', x: 834, y: 440, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 8, shelfNames: {}, fontSize: 14, rotation: 0 },
  { id: 'rack-h',  type: 'rack', name: 'H',  subLabel: '', x: 834, y: 520, width: 68, height: 66, color: '#0f172a', borderColor: '#1e293b', shelvesCount: 8, shelfNames: {}, fontSize: 15, rotation: 0 },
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
    rackId: 'rack-a',
    shelfLevel: 6,
    binCode: 'A-1-B1',
  },
  {
    id: 'prod-2',
    sku: 'SUB-1002',
    name: '20oz Skinny Straight Tumbler Matte White',
    category: 'Drinkware',
    barcode: '89012341002',
    quantity: 18,
    minStock: 25,
    rackId: 'rack-ab',
    shelfLevel: 5,
    binCode: 'AB-2-B1',
  },
  {
    id: 'prod-3',
    sku: 'INK-CMYK-400',
    name: 'SubliPro High-Density Ink Set (4x100ml)',
    category: 'Consumables',
    barcode: '89012342001',
    quantity: 64,
    minStock: 15,
    rackId: 'rack-bd',
    shelfLevel: 4,
    binCode: 'BD-3-B3',
  },
  {
    id: 'prod-4',
    sku: 'PPR-A4-120G',
    name: 'Fast-Dry Sublimation Transfer Paper A4 (100 Sheets)',
    category: 'Paper & Media',
    barcode: '89012343001',
    quantity: 220,
    minStock: 50,
    rackId: 'rack-b',
    shelfLevel: 6,
    binCode: 'B-1-B1',
  },
  {
    id: 'prod-5',
    sku: 'PPR-A3-120G',
    name: 'Fast-Dry Sublimation Transfer Paper A3 (100 Sheets)',
    category: 'Paper & Media',
    barcode: '89012343002',
    quantity: 0,
    minStock: 30,
    rackId: 'rack-c',
    shelfLevel: 5,
    binCode: 'C-2-B1',
  },
  {
    id: 'prod-6',
    sku: 'APP-TEE-L-WHT',
    name: '100% Polyester Performance Tee - Large White',
    category: 'Apparel',
    barcode: '89012344001',
    quantity: 310,
    minStock: 60,
    rackId: 'rack-d',
    shelfLevel: 4,
    binCode: 'D-3-B2',
  },
  {
    id: 'prod-7',
    sku: 'APP-HOOD-XL-GRY',
    name: 'Subli-Soft Fleece Hoodie - XL Heather Grey',
    category: 'Apparel',
    barcode: '89012344002',
    quantity: 12,
    minStock: 20,
    rackId: 'rack-de',
    shelfLevel: 6,
    binCode: 'DE-1-B1',
  },
  {
    id: 'prod-8',
    sku: 'TAPE-HEAT-10MM',
    name: 'Thermal Heat-Resistant Polyimide Tape 10mm x 33m',
    category: 'Accessories',
    barcode: '89012345001',
    quantity: 88,
    minStock: 25,
    rackId: 'rack-ef',
    shelfLevel: 4,
    binCode: 'EF-3-B1',
  },
  {
    id: 'prod-9',
    sku: 'SLATE-SQ-15',
    name: 'Natural Rock Photo Slate Square 15x15cm',
    category: 'Blanks',
    barcode: '89012346001',
    quantity: 42,
    minStock: 15,
    rackId: 'rack-fg',
    shelfLevel: 5,
    binCode: 'FG-2-B4',
  },
  {
    id: 'prod-10',
    sku: 'KEY-MDF-RND',
    name: 'Double-Sided MDF Round Keyring Blanks (50 Pack)',
    category: 'Blanks',
    barcode: '89012346002',
    quantity: 0,
    minStock: 15,
    rackId: 'rack-gg',
    shelfLevel: 8,
    binCode: 'GG-1-B2',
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

const DEFAULT_STAFF_CREDS = {
  username: 'staff',
  password: 'Staff@123',
};

const STORAGE_KEYS = {
  ELEMENTS: 'ws_v3_elements',
  INVENTORY: 'ws_v2_inventory',
  REQUESTS: 'ws_v2_requests',
  BG_IMAGE: 'ws_v2_bg_image',
  BG_CONFIG: 'ws_v2_bg_config',
  STAFF_CREDS: 'ws_v2_staff_creds',
  SESSION_USER: 'ws_v2_session_user',
  SAVED_LAYOUTS: 'ws_v3_saved_layouts',
};

const CANVAS_WIDTH = 1120;
const CANVAS_HEIGHT = 720;
const GRID_SIZE = 10;

// Derive shelf prefix from rack name: e.g., "A" -> "A", "EE" -> "E", "RACK A-01" -> "A-01"
const getRackShelfPrefix = (rackName = '') => {
  const cleaned = String(rackName || '').trim().replace(/^RACK\s*/i, '').trim();
  if (!cleaned) return 'RACK';
  if (/^[A-Z]{2,}$/.test(cleaned) && cleaned[0] === cleaned[1]) {
    return cleaned[0];
  }
  return cleaned;
};

// Format shelf name according to rack name and shelf count:
// Top level (level === count) => "<Prefix>-1 (Highest)"
// Bottom level (level === 1) => "<Prefix>-<count> (Lowest)"
// Middle levels => "<Prefix>-<indexFromTop>"
const getDefaultShelfLabel = (rackName, shelvesCount, level) => {
  const total = Math.max(1, Number(shelvesCount) || 1);
  const lvl = Math.max(1, Math.min(total, Number(level) || 1));
  const prefix = getRackShelfPrefix(rackName);
  const indexFromTop = total - lvl + 1;
  if (indexFromTop === 1) {
    return `${prefix}-1 (Highest)`;
  }
  if (indexFromTop === total) {
    return `${prefix}-${total} (Lowest)`;
  }
  return `${prefix}-${indexFromTop}`;
};

// Determine locate highlight color ('red' when empty/out-of-stock, 'green' when stock is available)
const getLocateHighlightTone = (product, allInventory = []) => {
  if (product) {
    return Number(product.quantity) <= 0 ? 'red' : 'green';
  }
  return null;
};

// ============================================================================
// ERROR BOUNDARY (PREVENTS BLANK SCREEN CRASHES)
// ============================================================================

class WorkspaceErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || 'An unexpected rendering error occurred.',
    };
  }

  componentDidCatch(error, info) {
    console.error('Warehouse Stocking render error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200 shadow-lg p-6 text-center space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h2 className="text-base font-bold text-slate-900">Display Recovery Triggered</h2>
            <p className="text-xs text-slate-500">{this.state.errorMessage}</p>
            <button
              type="button"
              onClick={() => this.setState({ hasError: false, errorMessage: '' })}
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold"
            >
              Reload View
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

const snapToGrid = (val, grid = GRID_SIZE) => Math.round(val / grid) * grid;

const getStockStatus = (qty, minStock = 20) => {
  if (qty <= 0) {
    return {
      label: 'Empty',
      dot: 'bg-rose-500',
      badge: 'bg-rose-50 text-rose-700 border-rose-200/90',
    };
  }
  if (qty <= minStock) {
    return {
      label: 'Low Stock',
      dot: 'bg-amber-500',
      badge: 'bg-amber-50 text-amber-700 border-amber-200/90',
    };
  }
  return {
    label: 'In Stock',
    dot: 'bg-emerald-500',
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200/90',
  };
};

// RFC-compliant CSV parser supporting quoted fields with commas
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
  return (
    <WorkspaceErrorBoundary>
      <WarehouseStockingApp />
    </WorkspaceErrorBoundary>
  );
}

function WarehouseStockingApp() {
  // Authentication & Credentials State (Persisted Across Page Refreshes)
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SESSION_USER);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  }); // { username, displayName, role: 'admin' | 'user' }
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  const [staffCreds, setStaffCreds] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.STAFF_CREDS);
      return saved ? JSON.parse(saved) : DEFAULT_STAFF_CREDS;
    } catch {
      return DEFAULT_STAFF_CREDS;
    }
  });

  // Core Warehouse Data State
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

  const [savedLayouts, setSavedLayouts] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SAVED_LAYOUTS);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [saveLayoutModal, setSaveLayoutModal] = useState({ open: false, name: '' });
  const [returnToSearchAfterLocate, setReturnToSearchAfterLocate] = useState(false);

  // Navigation & UI State
  const [activeTab, setActiveTab] = useState('map'); // 'map' | 'inventory' | 'requests' | 'import' | 'access'
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState(null);

  // Map & Floor Builder State
  const [editMode, setEditMode] = useState(false);
  const [selectedElementId, setSelectedElementId] = useState(null);
  const [selectedElementIds, setSelectedElementIds] = useState([]);
  const [inlineRenameId, setInlineRenameId] = useState(null);
  const [inlineRenameValue, setInlineRenameValue] = useState('');
  const [highlightedRackId, setHighlightedRackId] = useState(null);
  const [highlightedRackTone, setHighlightedRackTone] = useState('green'); // 'green' | 'red'
  const [highlightedProductId, setHighlightedProductId] = useState(null);
  const [mapZoom, setMapZoom] = useState(0.85);
  const [mapPan, setMapPan] = useState({ x: 16, y: 16 });
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });
  const [showGrid, setShowGrid] = useState(true);
  const [snapEnabled, setSnapEnabled] = useState(true);
  const [showFloorplanPanel, setShowFloorplanPanel] = useState(false);
  const [mapSearchOpen, setMapSearchOpen] = useState(false);
  const [mobileInspectorExpanded, setMobileInspectorExpanded] = useState(true);

  // Touch Gesture State for Mobile Pinch-to-Zoom & 1-Finger Pan
  const touchStateRef = useRef({
    mode: null, // 'pan' | 'pinch'
    startX: 0,
    startY: 0,
    origPanX: 0,
    origPanY: 0,
    initialDist: 0,
    initialZoom: 1,
  });

  // Dragging / Resizing Map Elements
  const [dragState, setDragState] = useState(null);

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');

  // Modals State
  const [productModal, setProductModal] = useState({
    open: false,
    mode: 'add',
    product: null,
    presetRackId: '',
    presetShelf: 1,
  });
  const [shelfAssignModal, setShelfAssignModal] = useState({
    open: false,
    rackId: '',
    shelfLevel: 1,
  });
  const [depletionModal, setDepletionModal] = useState({ open: false, product: null, note: '' });

  // Staff Credentials Form State (Admin Access Tab)
  const [staffUserDraft, setStaffUserDraft] = useState(staffCreds.username);
  const [staffPassDraft, setStaffPassDraft] = useState(staffCreds.password);

  // Refs
  const mapContainerRef = useRef(null);
  const bgFileInputRef = useRef(null);
  const csvFileInputRef = useRef(null);
  const hasAutoFittedRef = useRef(false);
  const ignoreNextGlobalClearRef = useRef(false);

  const isMobileViewport = () =>
    typeof window !== 'undefined' &&
    (window.innerWidth < 768 ||
      (mapContainerRef.current && mapContainerRef.current.clientWidth < 640));

  // Clear active Locate highlight when the user clicks anywhere else after locating
  useEffect(() => {
    if (!highlightedRackId && !highlightedProductId) return;
    const handleGlobalPointerDown = () => {
      if (ignoreNextGlobalClearRef.current) {
        ignoreNextGlobalClearRef.current = false;
        return;
      }
      setHighlightedRackId(null);
      setHighlightedProductId(null);
      setHighlightedRackTone('green');
    };
    window.addEventListener('pointerdown', handleGlobalPointerDown);
    return () => window.removeEventListener('pointerdown', handleGlobalPointerDown);
  }, [highlightedRackId, highlightedProductId]);

  // ============================================================================
  // PERSISTENCE EFFECTS (LOCAL STORAGE)
  // ============================================================================

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(STORAGE_KEYS.SESSION_USER, JSON.stringify(user));
      } else {
        localStorage.removeItem(STORAGE_KEYS.SESSION_USER);
      }
    } catch (e) {
      console.error(e);
    }
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ELEMENTS, JSON.stringify(elements));
    } catch (e) {
      console.error(e);
    }
  }, [elements]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.INVENTORY, JSON.stringify(inventory));
    } catch (e) {
      console.error(e);
    }
  }, [inventory]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.REQUESTS, JSON.stringify(requests));
    } catch (e) {
      console.error(e);
    }
  }, [requests]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.STAFF_CREDS, JSON.stringify(staffCreds));
    } catch (e) {
      console.error(e);
    }
  }, [staffCreds]);

  useEffect(() => {
    try {
      if (bgImage) {
        localStorage.setItem(STORAGE_KEYS.BG_IMAGE, bgImage);
      } else {
        localStorage.removeItem(STORAGE_KEYS.BG_IMAGE);
      }
    } catch {
      showToast('Reference image is large; active for current session.', 'amber');
    }
  }, [bgImage]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.BG_CONFIG, JSON.stringify(bgConfig));
    } catch (e) {
      console.error(e);
    }
  }, [bgConfig]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.SAVED_LAYOUTS, JSON.stringify(savedLayouts));
    } catch (e) {
      console.error(e);
    }
  }, [savedLayouts]);

  // ============================================================================
  // AUTHENTICATION HANDLERS
  // ============================================================================

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setLoginError('');
    const uname = loginUsername.trim();
    const pwd = loginPassword;

    if (!uname || !pwd) {
      setLoginError('Please enter both a username and password.');
      return;
    }

    setIsAuthenticating(true);
    setTimeout(() => {
      setIsAuthenticating(false);
      if (uname === 'warehouse' && pwd === 'Subli@009') {
        setUser({
          username: 'warehouse',
          displayName: 'Warehouse Admin',
          role: 'admin',
        });
        setActiveTab('map');
        hasAutoFittedRef.current = false;
        setLoginUsername('');
        setLoginPassword('');
        return;
      }

      if (uname === staffCreds.username && pwd === staffCreds.password) {
        setUser({
          username: staffCreds.username,
          displayName: `Floor Staff (${staffCreds.username})`,
          role: 'user',
        });
        setActiveTab('map');
        setEditMode(false);
        hasAutoFittedRef.current = false;
        setLoginUsername('');
        setLoginPassword('');
        return;
      }

      setLoginError('Invalid username or password. Please verify your credentials and try again.');
    }, 180);
  };

  const handleLogout = () => {
    setUser(null);
    setEditMode(false);
    setSelectedElementId(null);
    setHighlightedRackId(null);
    setHighlightedProductId(null);
    setInlineRenameId(null);
    setMobileMenuOpen(false);
    hasAutoFittedRef.current = false;
  };

  // ============================================================================
  // HELPERS & DERIVED METRICS
  // ============================================================================

  const showToast = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast((prev) => (prev && Date.now() - prev.id >= 3400 ? null : prev));
    }, 3500);
  };

  const isAdmin = user?.role === 'admin';

  // Enforce strict role boundaries if user is not Admin
  useEffect(() => {
    if (!isAdmin) {
      if (editMode) setEditMode(false);
      if (activeTab === 'requests' || activeTab === 'import' || activeTab === 'access') {
        setActiveTab('map');
      }
    }
  }, [isAdmin, editMode, activeTab]);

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

  const selectedElements = useMemo(
    () => elements.filter((el) => selectedElementIds.includes(el.id)),
    [elements, selectedElementIds]
  );

  const categories = useMemo(() => {
    const set = new Set(inventory.map((i) => i.category).filter(Boolean));
    return ['ALL', ...Array.from(set)];
  }, [inventory]);

  const metrics = useMemo(() => {
    const totalUnits = inventory.reduce((sum, i) => sum + Number(i.quantity || 0), 0);
    const emptyCount = inventory.filter((i) => Number(i.quantity) <= 0).length;
    const lowCount = inventory.filter(
      (i) => Number(i.quantity) > 0 && Number(i.quantity) <= (i.minStock || 20)
    ).length;
    return {
      totalSkus: inventory.length,
      totalUnits,
      emptyCount,
      lowCount,
      totalRacks: racks.length,
    };
  }, [inventory, racks]);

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

      const matchesStatus =
        statusFilter === 'ALL' ||
        (statusFilter === 'EMPTY' && item.quantity <= 0) ||
        (statusFilter === 'LOW' && item.quantity > 0 && item.quantity <= (item.minStock || 20)) ||
        (statusFilter === 'IN_STOCK' && item.quantity > (item.minStock || 20));

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [inventory, searchQuery, categoryFilter, statusFilter, elements]);

  const rackStatusMap = useMemo(() => {
    const map = {};
    racks.forEach((rack) => {
      const items = inventory.filter((i) => i.rackId === rack.id);
      if (items.length === 0) {
        map[rack.id] = { status: 'unassigned', count: 0, totalQty: 0 };
      } else {
        const totalQty = items.reduce((acc, i) => acc + Number(i.quantity || 0), 0);
        const hasEmpty = items.some((i) => Number(i.quantity) <= 0);
        const hasLow = items.some(
          (i) => Number(i.quantity) > 0 && Number(i.quantity) <= (i.minStock || 20)
        );
        map[rack.id] = {
          status: hasEmpty ? 'empty' : hasLow ? 'low' : 'healthy',
          count: items.length,
          totalQty,
        };
      }
    });
    return map;
  }, [racks, inventory]);

  // ============================================================================
  // RESPONSIVE AUTO-FIT MAP CALCULATION (MOBILE & DESKTOP)
  // ============================================================================

  const fitMapToViewport = () => {
    const container = mapContainerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const isMobile = rect.width < 640;
    const padding = isMobile ? 16 : 48;
    const scaleX = (rect.width - padding) / CANVAS_WIDTH;
    const scaleY = (rect.height - padding) / CANVAS_HEIGHT;
    const optimalZoom = isMobile
      ? Math.max(0.22, Number(Math.min(scaleX, scaleY).toFixed(2)))
      : Math.max(0.26, Math.min(1.05, Number(Math.min(scaleX, scaleY).toFixed(2))));

    const scaledW = CANVAS_WIDTH * optimalZoom;
    const scaledH = CANVAS_HEIGHT * optimalZoom;
    const offsetX = Math.max(4, Math.round((rect.width - scaledW) / 2));
    const offsetY = Math.max(4, Math.round((rect.height - scaledH) / 2));

    setMapZoom(optimalZoom);
    setMapPan({ x: offsetX, y: offsetY });
  };

  useEffect(() => {
    if (!user || activeTab !== 'map') return;
    const timer = setTimeout(() => {
      if (!hasAutoFittedRef.current || isMobileViewport()) {
        fitMapToViewport();
        hasAutoFittedRef.current = true;
      }
    }, 60);

    const handleResize = () => {
      if (window.innerWidth < 768) {
        fitMapToViewport();
      }
    };
    window.addEventListener('resize', handleResize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', handleResize);
    };
  }, [user, activeTab]);

  // ============================================================================
  // MAP INTERACTION, TOUCH GESTURES, DRAG/RESIZE, ZOOM/PAN
  // ============================================================================

  const locateProductOnMap = (product, fromInventoryPage = false) => {
    ignoreNextGlobalClearRef.current = true;
    setActiveTab('map');
    setReturnToSearchAfterLocate(Boolean(fromInventoryPage));
    setHighlightedProductId(product.id);
    const tone = getLocateHighlightTone(product, inventory) || 'green';
    setHighlightedRackTone(tone);

    if (product.rackId) {
      setHighlightedRackId(product.rackId);
      setSelectedElementId(product.rackId);
      setSelectedElementIds([product.rackId]);
      setMobileInspectorExpanded(true);

      const rack = elements.find((el) => el.id === product.rackId);
      if (rack && mapContainerRef.current) {
        const containerW = mapContainerRef.current.clientWidth;
        const containerH = mapContainerRef.current.clientHeight;
        const isMobile = containerW < 640;
        if (isMobile) {
          fitMapToViewport();
        } else {
          const targetZoom = 1.05;
          setMapZoom(targetZoom);
          const rackCenterX = rack.x + rack.width / 2;
          const rackCenterY = rack.y + rack.height / 2;
          setMapPan({
            x: containerW / 2 - rackCenterX * targetZoom,
            y: containerH / 2 - rackCenterY * targetZoom,
          });
        }
      }
      const rackObj = elements.find((e) => e.id === product.rackId);
      const shelfLabel =
        rackObj?.shelfNames?.[product.shelfLevel] ||
        getDefaultShelfLabel(rackObj?.name, rackObj?.shelvesCount || 4, product.shelfLevel);
      showToast(
        `Located ${product.sku} (${Number(product.quantity) <= 0 ? 'Out of Stock' : `${product.quantity} in stock`}) at ${rackObj?.name || 'Rack'} — ${shelfLabel}`,
        Number(product.quantity) <= 0 ? 'red' : 'success'
      );
    } else {
      showToast('This SKU is not assigned to a rack yet.', 'amber');
    }
  };

  const handleCloseMapToSearch = () => {
    setReturnToSearchAfterLocate(false);
    setHighlightedRackId(null);
    setHighlightedProductId(null);
    setHighlightedRackTone('green');
    setActiveTab('inventory');
  };

  const handleCanvasMouseDown = (e) => {
    if (isMobileViewport()) return;
    if (e.target.dataset.canvasBg === 'true') {
      if (!e.shiftKey) {
        setSelectedElementId(null);
        setSelectedElementIds([]);
      }
      setInlineRenameId(null);
      setIsPanning(true);
      setPanStart({ x: e.clientX - mapPan.x, y: e.clientY - mapPan.y });
    }
  };

  const handleElementMouseDown = (e, el, mode = 'move') => {
    e.stopPropagation();
    setMobileInspectorExpanded(true);

    const multiSelectKey = e.shiftKey || e.metaKey || e.ctrlKey;
    let activeIds = selectedElementIds;

    if (multiSelectKey && isAdmin) {
      if (selectedElementIds.includes(el.id)) {
        activeIds = selectedElementIds.filter((id) => id !== el.id);
        setSelectedElementIds(activeIds);
        setSelectedElementId(activeIds[activeIds.length - 1] || null);
      } else {
        activeIds = [...selectedElementIds, el.id];
        setSelectedElementIds(activeIds);
        setSelectedElementId(el.id);
      }
    } else if (!selectedElementIds.includes(el.id)) {
      activeIds = [el.id];
      setSelectedElementIds(activeIds);
      setSelectedElementId(el.id);
    } else {
      setSelectedElementId(el.id);
    }

    if (isAdmin && editMode && mode === 'move') {
      const movingIds = activeIds.includes(el.id) ? activeIds : [el.id];
      const initialPositions = {};
      elements.forEach((item) => {
        if (movingIds.includes(item.id)) {
          initialPositions[item.id] = { x: item.x, y: item.y };
        }
      });

      setDragState({
        id: el.id,
        ids: movingIds,
        initialPositions,
        mode,
        startX: e.clientX,
        startY: e.clientY,
        origX: el.x,
        origY: el.y,
        origW: el.width,
        origH: el.height,
      });
    } else if (isAdmin && editMode && mode === 'resize') {
      setDragState({
        id: el.id,
        ids: [el.id],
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

  const handleElementDoubleClick = (e, el) => {
    e.stopPropagation();
    if (!isAdmin) return;
    setSelectedElementId(el.id);
    setInlineRenameId(el.id);
    setInlineRenameValue(el.name);
  };

  const commitInlineRename = () => {
    if (!isAdmin || !inlineRenameId) return;
    const trimmed = inlineRenameValue.trim();
    if (trimmed) {
      setElements((prev) =>
        prev.map((el) => (el.id === inlineRenameId ? { ...el, name: trimmed } : el))
      );
      showToast(`Renamed to "${trimmed}"`);
    }
    setInlineRenameId(null);
  };

  const handleCanvasMouseMove = (e) => {
    if (dragState && isAdmin && editMode) {
      const dx = (e.clientX - dragState.startX) / mapZoom;
      const dy = (e.clientY - dragState.startY) / mapZoom;
      const applySnap = (v) => (snapEnabled ? snapToGrid(v) : Math.round(v));

      setElements((prev) =>
        prev.map((el) => {
          if (dragState.mode === 'move' && dragState.ids?.includes(el.id)) {
            const startPos = dragState.initialPositions?.[el.id] || { x: el.x, y: el.y };
            return {
              ...el,
              x: Math.max(0, Math.min(CANVAS_WIDTH - el.width, applySnap(startPos.x + dx))),
              y: Math.max(0, Math.min(CANVAS_HEIGHT - el.height, applySnap(startPos.y + dy))),
            };
          } else if (dragState.mode === 'resize' && el.id === dragState.id) {
            const nextW = Math.max(20, applySnap(dragState.origW + dx));
            const nextH = Math.max(20, applySnap(dragState.origH + dy));
            if (selectedElementIds.length > 1 && selectedElementIds.includes(el.id)) {
              return {
                ...el,
                width: nextW,
                height: nextH,
              };
            }
            return {
              ...el,
              width: nextW,
              height: nextH,
            };
          }
          return el;
        })
      );
      return;
    }

    if (isPanning && !isMobileViewport()) {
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

  // Mobile Touch Pan & Pinch-to-Zoom Handlers (Map is locked in one full-view position on mobile)
  const handleTouchStart = () => {
    if (isMobileViewport()) return;
  };

  const handleTouchMove = () => {
    if (isMobileViewport()) return;
  };

  const handleTouchEnd = () => {
    touchStateRef.current.mode = null;
  };

  const resetMapView = () => {
    setHighlightedRackId(null);
    setHighlightedProductId(null);
    setHighlightedRackTone('green');
    fitMapToViewport();
  };

  const handleSaveNamedLayout = (e) => {
    e.preventDefault();
    if (!isAdmin) return;
    const layoutName =
      saveLayoutModal.name.trim() || `Layout ${savedLayouts.length + 1}`;
    const snapshot = {
      id: `layout-${Date.now()}`,
      name: layoutName,
      savedAt: new Date().toISOString(),
      elements: JSON.parse(JSON.stringify(elements)),
      inventory: JSON.parse(JSON.stringify(inventory)),
      bgImage,
      bgConfig: JSON.parse(JSON.stringify(bgConfig)),
    };
    setSavedLayouts((prev) => [snapshot, ...prev]);
    setSaveLayoutModal({ open: false, name: '' });
    showToast(`Saved layout "${layoutName}" to Admin Settings`);
  };

  const handleApplySavedLayout = (layout) => {
    if (!isAdmin || !layout) return;
    setElements(JSON.parse(JSON.stringify(layout.elements || [])));
    if (Array.isArray(layout.inventory)) {
      setInventory(JSON.parse(JSON.stringify(layout.inventory)));
    }
    setBgImage(layout.bgImage || null);
    if (layout.bgConfig) {
      setBgConfig(JSON.parse(JSON.stringify(layout.bgConfig)));
    }
    setSelectedElementId(null);
    setSelectedElementIds([]);
    setHighlightedRackId(null);
    setHighlightedProductId(null);
    hasAutoFittedRef.current = false;
    showToast(`Loaded layout "${layout.name}"`);
  };

  const handleDeleteSavedLayout = (layoutId) => {
    if (!isAdmin) return;
    setSavedLayouts((prev) => prev.filter((l) => l.id !== layoutId));
    showToast('Removed saved layout');
  };

  // ============================================================================
  // FLOORPLAN ELEMENT CRUD & BULK MULTI-SELECTION (ADMIN)
  // ============================================================================

  const addFloorElement = (type) => {
    if (!isAdmin) return;
    const count = elements.filter((e) => e.type === type).length + 1;
    const defaults = {
      rack: {
        name: `RACK N-0${count}`,
        subLabel: '',
        width: 68,
        height: 66,
        color: '#0f172a',
        borderColor: '#334155',
        shelvesCount: 6,
        fontSize: 14,
      },
      aisle: {
        name: `AISLE 0${count}`,
        subLabel: '',
        width: 56,
        height: 360,
        color: '#ffffff',
        borderColor: '#cbd5e1',
        shelvesCount: 0,
        fontSize: 11,
      },
      zone: {
        name: `ZONE 0${count}`,
        subLabel: 'Custom Area',
        width: 220,
        height: 100,
        color: '#eef2ff',
        borderColor: '#a5b4fc',
        shelvesCount: 0,
        fontSize: 12,
      },
      label: {
        name: `CUSTOM LABEL ${count}`,
        subLabel: '',
        width: 150,
        height: 42,
        color: '#ffffff',
        borderColor: '#94a3b8',
        shelvesCount: 0,
        fontSize: 12,
      },
    };

    const cfg = defaults[type];
    const newEl = {
      id: `${type}-${Date.now()}`,
      type,
      name: cfg.name,
      subLabel: cfg.subLabel,
      x: 140 + (count % 5) * 20,
      y: 140 + (count % 5) * 20,
      width: cfg.width,
      height: cfg.height,
      color: cfg.color,
      borderColor: cfg.borderColor,
      shelvesCount: cfg.shelvesCount,
      shelfNames: {},
      fontSize: cfg.fontSize,
      rotation: 0,
    };

    setElements((prev) => [...prev, newEl]);
    setSelectedElementId(newEl.id);
    setSelectedElementIds([newEl.id]);
    setEditMode(true);
    showToast(`Added ${cfg.name} to floorplan`);
  };

  const rotateElement = (el) => {
    if (!isAdmin || !el) return;
    setElements((prev) =>
      prev.map((item) =>
        item.id === el.id
          ? {
              ...item,
              width: item.height,
              height: item.width,
            }
          : item
      )
    );
    showToast(`Rotated ${el.name}`);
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
    setSelectedElementIds([copy.id]);
    showToast(`Duplicated ${el.name}`);
  };

  const deleteElement = (id) => {
    if (!isAdmin) return;
    const target = elements.find((e) => e.id === id);
    setElements((prev) => prev.filter((e) => e.id !== id));
    setInventory((prev) =>
      prev.map((item) => (item.rackId === id ? { ...item, rackId: '', binCode: 'UNASSIGNED' } : item))
    );
    setSelectedElementIds((prev) => prev.filter((itemId) => itemId !== id));
    if (selectedElementId === id) setSelectedElementId(null);
    showToast(`Removed ${target?.name || 'element'}`);
  };

  const bulkDeleteSelectedElements = () => {
    if (!isAdmin || selectedElementIds.length === 0) return;
    const count = selectedElementIds.length;
    setElements((prev) => prev.filter((e) => !selectedElementIds.includes(e.id)));
    setInventory((prev) =>
      prev.map((item) =>
        selectedElementIds.includes(item.rackId)
          ? { ...item, rackId: '', binCode: 'UNASSIGNED' }
          : item
      )
    );
    setSelectedElementIds([]);
    setSelectedElementId(null);
    showToast(`Deleted ${count} selected item${count > 1 ? 's' : ''}`);
  };

  const bulkUpdateSelectedElements = (patch) => {
    if (!isAdmin || selectedElementIds.length === 0) return;
    setElements((prev) =>
      prev.map((el) => (selectedElementIds.includes(el.id) ? { ...el, ...patch } : el))
    );
  };

  const updateSelectedElement = (patch) => {
    if (!isAdmin || !selectedElementId) return;
    setElements((prev) =>
      prev.map((el) => {
        if (el.id === selectedElementId) {
          return { ...el, ...patch };
        }
        if (
          selectedElementIds.length > 1 &&
          selectedElementIds.includes(el.id) &&
          (Object.prototype.hasOwnProperty.call(patch, 'width') ||
            Object.prototype.hasOwnProperty.call(patch, 'height'))
        ) {
          return {
            ...el,
            ...(Object.prototype.hasOwnProperty.call(patch, 'width') ? { width: patch.width } : {}),
            ...(Object.prototype.hasOwnProperty.call(patch, 'height') ? { height: patch.height } : {}),
          };
        }
        return el;
      })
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
      setBgConfig((prev) => ({ ...prev, visible: true, locked: false, opacity: 0.6 }));
      setShowFloorplanPanel(true);
      setEditMode(true);
      showToast('Reference floorplan loaded. Align your racks over the layout.');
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

  const handleRemoveProductFromShelf = (prod) => {
    if (!isAdmin || !prod) return;
    setInventory((prev) =>
      prev.map((item) =>
        item.id === prod.id
          ? {
              ...item,
              rackId: '',
              shelfLevel: 1,
              binCode: 'UNASSIGNED',
            }
          : item
      )
    );
    showToast(`Removed ${prod.sku} from shelf`);
  };

  const handleConfirmMultiShelfAssign = (selectedProductIds, rackId, shelfLevel) => {
    if (!isAdmin || !rackId || !Array.isArray(selectedProductIds) || selectedProductIds.length === 0) {
      setShelfAssignModal({ open: false, rackId: '', shelfLevel: 1 });
      return;
    }

    const rack = elements.find((e) => e.id === rackId);
    const rackPrefix = rack
      ? rack.name.replace(/^RACK\s*/i, '').replace(/\s+/g, '')
      : 'RACK';
    const nextLevel = Number(shelfLevel) || 1;

    setInventory((prev) =>
      prev.map((item) => {
        if (!selectedProductIds.includes(item.id)) return item;
        return {
          ...item,
          rackId,
          shelfLevel: nextLevel,
          binCode: `${rackPrefix}-S${nextLevel}`,
        };
      })
    );

    setShelfAssignModal({ open: false, rackId: '', shelfLevel: 1 });
    showToast(
      `Assigned ${selectedProductIds.length} product${
        selectedProductIds.length > 1 ? 's' : ''
      } to ${rack?.name || 'Rack'} • Level ${nextLevel}`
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
          showToast('CSV file is empty or formatted incorrectly.', 'red');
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

        showToast(`CSV Sync Complete: ${addedCount} added, ${updatedCount} updated.`);
      } catch (err) {
        console.error(err);
        showToast('Failed to parse CSV file.', 'red');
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
    link.setAttribute('download', 'warehouse_stocking_template.csv');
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
    link.setAttribute(
      'download',
      `warehouse_stocking_export_${new Date().toISOString().slice(0, 10)}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Exported inventory CSV');
  };

  // ============================================================================
  // STOCK DEPLETION REQUEST WORKFLOW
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
      showToast('Empty stock report already submitted to Admin.', 'amber');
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
    showToast(`Sent to Admin: ${prod.sku} empty stock request.`);
  };

  const handleApproveRequest = (req) => {
    if (!isAdmin) return;
    setInventory((prev) =>
      prev.map((item) =>
        item.id === req.productId || item.sku === req.sku ? { ...item, quantity: 0 } : item
      )
    );
    setRequests((prev) =>
      prev.map((r) =>
        r.id === req.id
          ? { ...r, status: 'approved', resolvedAt: new Date().toISOString(), resolvedBy: user.username }
          : r
      )
    );
    showToast(`Approved: ${req.sku} stock set to 0 & shelf marked empty.`);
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
    showToast(`Declined request for ${req.sku}`, 'amber');
  };

  const handleSaveStaffCredentials = (e) => {
    e.preventDefault();
    if (!isAdmin) return;
    if (!staffUserDraft.trim() || !staffPassDraft.trim()) {
      showToast('Username and password cannot be empty.', 'red');
      return;
    }
    setStaffCreds({
      username: staffUserDraft.trim(),
      password: staffPassDraft.trim(),
    });
    showToast('Updated Floor Staff login credentials.');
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
    showToast('Floorplan & inventory reset to default blueprint.');
  };

  // ============================================================================
  // RENDER: CLEAN WHITE ARCHITECTURAL LOGIN SCREEN
  // ============================================================================

  if (!user) {
    return (
      <div className="min-h-screen bg-white text-slate-900 flex flex-col justify-between p-6 sm:p-10 relative overflow-hidden">
        {/* Subtle Architectural Dot Pattern on Crisp White */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.45]"
          style={{
            backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />

        {/* Top Minimal Brand Header */}
        <header className="relative z-10 flex items-center justify-between max-w-6xl w-full mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center shadow-sm">
              <Warehouse className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold tracking-tight text-slate-900">
              Warehouse Stocking
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-xs font-medium text-slate-400">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>System Online</span>
          </div>
        </header>

        {/* Centered Login Card */}
        <main className="relative z-10 w-full max-w-[400px] mx-auto my-auto py-8">
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-[0_20px_50px_-12px_rgba(15,23,42,0.08)] p-7 sm:p-9">
            <div className="mb-7">
              <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600 mb-4">
                <KeyRound className="w-5 h-5" />
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                Sign in to Warehouse Stocking
              </h1>
              <p className="text-sm text-slate-500 mt-1.5">
                Enter your assigned credentials to access inventory and floor mapping.
              </p>
            </div>

            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="ws-username"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Username
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    id="ws-username"
                    type="text"
                    autoComplete="username"
                    value={loginUsername}
                    onChange={(e) => {
                      setLoginUsername(e.target.value);
                      if (loginError) setLoginError('');
                    }}
                    placeholder="Enter username"
                    className="w-full pl-10 pr-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-600 focus:ring-3 focus:ring-indigo-600/10 transition-all"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="ws-password"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    id="ws-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={loginPassword}
                    onChange={(e) => {
                      setLoginPassword(e.target.value);
                      if (loginError) setLoginError('');
                    }}
                    placeholder="Enter password"
                    className="w-full pl-10 pr-10 py-2.5 bg-white border border-slate-300 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-600 focus:ring-3 focus:ring-indigo-600/10 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-2.5 p-0.5 text-slate-400 hover:text-slate-600 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {loginError && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0 text-rose-600 mt-0.5" />
                  <span>{loginError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isAuthenticating}
                className="w-full py-2.5 px-4 bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white font-semibold rounded-xl shadow-sm transition-all text-sm flex items-center justify-center gap-2 mt-2 cursor-pointer"
              >
                <span>{isAuthenticating ? 'Verifying...' : 'Continue'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </main>

        {/* Minimal Footer */}
        <footer className="relative z-10 text-center text-xs text-slate-400">
          Warehouse Stocking • Inventory Location &amp; Floor Management
        </footer>
      </div>
    );
  }

  // ============================================================================
  // RENDER: EXECUTIVE LIGHT-MODE SAAS WORKSPACE
  // ============================================================================

  return (
    <div className="h-screen w-full bg-slate-50 text-slate-900 flex flex-col md:flex-row overflow-hidden select-none">
      {/* Floating Toast Notification */}
      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl shadow-lg border text-xs font-semibold transition-all ${
            toast.type === 'red'
              ? 'bg-rose-600 text-white border-rose-500'
              : toast.type === 'amber'
              ? 'bg-amber-600 text-white border-amber-500'
              : 'bg-slate-900 text-white border-slate-800'
          }`}
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toast.message}</span>
        </div>
      )}

      {/* Mobile Header */}
      <div className="md:hidden bg-white text-slate-900 px-4 py-3 flex items-center justify-between border-b border-slate-200 shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center">
            <Warehouse className="w-4 h-4 text-white" />
          </div>
          <div>
            <div className="font-bold text-sm leading-tight">Warehouse Stocking</div>
            <div className="text-[11px] text-slate-500">{user.displayName}</div>
          </div>
        </div>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 rounded-lg bg-slate-100 text-slate-700"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Crisp White Sidebar Navigation */}
      <aside
        className={`${
          mobileMenuOpen ? 'fixed inset-0 z-40 flex' : 'hidden'
        } md:flex md:static w-full md:w-64 bg-white text-slate-700 flex-col justify-between border-r border-slate-200/90 shrink-0`}
      >
        <div className="flex flex-col h-full overflow-y-auto">
          {/* Brand Header */}
          <div className="hidden md:flex items-center gap-3 px-5 py-5 border-b border-slate-100">
            <div className="w-9 h-9 rounded-xl bg-slate-900 flex items-center justify-center shadow-xs shrink-0">
              <Warehouse className="w-4.5 h-4.5 text-white" />
            </div>
            <div className="min-w-0">
              <h1 className="font-bold text-slate-900 tracking-tight text-sm truncate">
                Warehouse Stocking
              </h1>
              <span
                className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-md mt-0.5 ${
                  isAdmin
                    ? 'bg-indigo-50 text-indigo-700 border border-indigo-200/70'
                    : 'bg-emerald-50 text-emerald-700 border border-emerald-200/70'
                }`}
              >
                {isAdmin ? <ShieldCheck className="w-3 h-3" /> : <User className="w-3 h-3" />}
                {isAdmin ? 'Administrator' : 'Floor Staff'}
              </span>
            </div>
          </div>

          {/* Primary Navigation */}
          <nav className="p-3 space-y-1">
            <button
              onClick={() => {
                setActiveTab('map');
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                activeTab === 'map'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <MapIcon className="w-4 h-4" />
                Floorplan Map
              </span>
              {highlightedRackId && (
                <span className="w-2 h-2 rounded-full bg-indigo-400 animate-ping" />
              )}
            </button>

            <button
              onClick={() => {
                setActiveTab('inventory');
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                activeTab === 'inventory'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Package className="w-4 h-4" />
                Inventory &amp; SKUs
              </span>
              <span
                className={`text-[11px] px-2 py-0.5 rounded-full font-mono ${
                  activeTab === 'inventory'
                    ? 'bg-white/15 text-white'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                {inventory.length}
              </span>
            </button>

            {isAdmin && (
              <>
                <button
                  onClick={() => {
                    setActiveTab('requests');
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    activeTab === 'requests'
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <AlertTriangle className="w-4 h-4" />
                    Empty Stock Requests
                  </span>
                  {pendingRequestsCount > 0 && (
                    <span className="text-[11px] font-bold bg-amber-500 text-white px-2 py-0.5 rounded-full">
                      {pendingRequestsCount}
                    </span>
                  )}
                </button>

                <button
                  onClick={() => {
                    setActiveTab('import');
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    activeTab === 'import'
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <FileSpreadsheet className="w-4 h-4" />
                    CSV Bulk Import
                  </span>
                </button>

                <button
                  onClick={() => {
                    setActiveTab('access');
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    activeTab === 'access'
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Users className="w-4 h-4" />
                    Staff Access
                  </span>
                </button>
              </>
            )}
          </nav>

          {/* Instant SKU Locator Widget */}
          <div className="px-3 mt-2">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
              <div className="text-[11px] font-bold text-slate-700 mb-2 flex items-center gap-1.5">
                <Navigation className="w-3.5 h-3.5 text-indigo-600" />
                <span>Quick Product Finder</span>
              </div>
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search SKU or name..."
                  className="w-full pl-8 pr-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-500"
                />
              </div>

              {searchQuery.trim() !== '' && (
                <div className="mt-2 max-h-48 overflow-y-auto space-y-1.5">
                  {filteredInventory.length === 0 ? (
                    <div className="text-xs text-slate-400 py-2 text-center">No matching SKUs</div>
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
                          className="w-full text-left p-2 rounded-lg bg-white hover:bg-indigo-50/70 border border-slate-200/80 hover:border-indigo-300 transition-all"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold text-indigo-600 font-mono">
                              {item.sku}
                            </span>
                            <span
                              className={`text-[10px] font-semibold px-1.5 py-0.2 rounded ${
                                item.quantity <= 0
                                  ? 'bg-rose-50 text-rose-700'
                                  : 'bg-emerald-50 text-emerald-700'
                              }`}
                            >
                              {item.quantity}
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-700 truncate font-medium">
                            {item.name}
                          </div>
                          <div className="text-[10px] text-slate-500 mt-0.5 flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-indigo-500" />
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

          {/* Live Warehouse Summary Mini-Stats */}
          <div className="px-3 mt-3">
            <div className="p-3 rounded-xl bg-white border border-slate-200/80 grid grid-cols-2 gap-2 text-center">
              <div className="p-1.5 rounded-lg bg-slate-50">
                <div className="text-sm font-bold text-slate-900 font-mono">
                  {metrics.totalUnits.toLocaleString()}
                </div>
                <div className="text-[10px] text-slate-500 font-medium">Total Units</div>
              </div>
              <div className="p-1.5 rounded-lg bg-slate-50">
                <div className="text-sm font-bold text-rose-600 font-mono">{metrics.emptyCount}</div>
                <div className="text-[10px] text-slate-500 font-medium">Empty SKUs</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom User Profile & Sign Out */}
        <div className="p-3 border-t border-slate-100 space-y-2 bg-white">
          <div className="flex items-center justify-between px-2.5 py-2 bg-slate-50 rounded-xl border border-slate-200/70">
            <div className="min-w-0">
              <div className="text-xs font-bold text-slate-900 truncate">{user.displayName}</div>
              <div className="text-[10px] text-slate-500">
                {isAdmin ? 'Full Warehouse Control' : 'Search & Depletion Access'}
              </div>
            </div>
            <button
              onClick={handleLogout}
              title="Sign Out"
              className="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* ========================================================================
          MAIN CONTENT VIEWPORT
      ======================================================================== */}
      <main className="flex-1 flex flex-col h-full overflow-hidden bg-slate-50">
        {/* ----------------------------------------------------------------------
            TAB 1: INTERACTIVE FLOORPLAN MAP
        ---------------------------------------------------------------------- */}
        {activeTab === 'map' && (
          <div className="flex-1 flex flex-col h-full overflow-hidden">
            {/* Top Map Toolbar */}
            <header className="bg-white border-b border-slate-200/90 px-3 sm:px-4 py-2 flex flex-wrap items-center justify-between gap-2 shrink-0 z-20">
              <div className="flex items-center gap-2 sm:gap-3">
                {returnToSearchAfterLocate && (
                  <button
                    type="button"
                    onClick={handleCloseMapToSearch}
                    title="Close Map and Return to Product Search"
                    className="px-2.5 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold flex items-center gap-1 transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>Close Map</span>
                  </button>
                )}

                <h2 className="font-bold text-slate-900 text-xs sm:text-base flex items-center gap-1.5 sm:gap-2">
                  <MapIcon className="w-4 h-4 text-indigo-600" />
                  <span>Floorplan</span>
                </h2>

                {isAdmin ? (
                  <div className="flex items-center gap-1 bg-slate-100 p-0.5 sm:p-1 rounded-xl border border-slate-200/80">
                    <button
                      onClick={() => {
                        setEditMode(false);
                        setInlineRenameId(null);
                      }}
                      className={`px-2 sm:px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-semibold transition-all flex items-center gap-1 ${
                        !editMode
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <Eye className="w-3.5 h-3.5 text-indigo-600" />
                      Inspect
                    </button>
                    <button
                      onClick={() => setEditMode(true)}
                      className={`px-2 sm:px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-semibold transition-all flex items-center gap-1 ${
                        editMode
                          ? 'bg-slate-900 text-white shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <Move className="w-3.5 h-3.5" />
                      Edit Layout
                    </button>
                  </div>
                ) : (
                  <span className="hidden sm:inline-flex text-xs bg-slate-100 text-slate-600 border border-slate-200 px-2.5 py-1 rounded-full font-medium">
                    Tap any rack to view shelves
                  </span>
                )}
              </div>

              {/* Map Action Tools */}
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                {isAdmin && editMode && (
                  <>
                    <button
                      onClick={() => addFloorElement('rack')}
                      className="px-2 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-semibold flex items-center gap-1 shadow-xs"
                    >
                      <Plus className="w-3.5 h-3.5 text-indigo-400" />
                      Rack
                    </button>
                    <button
                      onClick={() => addFloorElement('aisle')}
                      className="px-2 py-1.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 rounded-lg text-xs font-semibold flex items-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5 text-slate-500" />
                      Aisle
                    </button>
                    <button
                      onClick={() => addFloorElement('zone')}
                      className="px-2 py-1.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 rounded-lg text-xs font-semibold flex items-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5 text-indigo-500" />
                      Zone
                    </button>
                    <button
                      onClick={() => addFloorElement('label')}
                      className="px-2 py-1.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 rounded-lg text-xs font-semibold flex items-center gap-1"
                    >
                      <Tag className="w-3.5 h-3.5 text-emerald-600" />
                      Label
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSaveLayoutModal({
                          open: true,
                          name: `Layout ${savedLayouts.length + 1}`,
                        })
                      }
                      className="px-2.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold flex items-center gap-1 shadow-xs"
                    >
                      <Check className="w-3.5 h-3.5" />
                      Save Layout
                    </button>
                    <div className="hidden sm:block h-5 w-px bg-slate-200 mx-0.5" />
                  </>
                )}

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
                      className="px-2.5 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200/80 rounded-lg text-xs font-semibold flex items-center gap-1.5"
                    >
                      <ImageIcon className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">
                        {bgImage ? 'Change Reference' : 'Upload Reference'}
                      </span>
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

                {/* Zoom, Fit & Snap Controls */}
                <div className="flex items-center bg-slate-100 rounded-xl border border-slate-200/80 p-0.5">
                  <button
                    onClick={() => setShowGrid(!showGrid)}
                    title="Toggle Blueprint Grid"
                    className={`hidden sm:block p-1.5 rounded-lg ${
                      showGrid ? 'bg-white text-indigo-600 shadow-xs' : 'text-slate-500'
                    }`}
                  >
                    <Grid className="w-3.5 h-3.5" />
                  </button>
                  {isAdmin && editMode && (
                    <button
                      onClick={() => setSnapEnabled(!snapEnabled)}
                      title="Snap to 10px Grid"
                      className={`px-2 py-1 rounded-lg text-[10px] font-bold ${
                        snapEnabled ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500'
                      }`}
                    >
                      SNAP
                    </button>
                  )}
                  <button
                    onClick={() => setMapZoom((z) => Math.max(0.25, +(z - 0.1).toFixed(2)))}
                    title="Zoom Out"
                    className="p-1.5 text-slate-600 hover:text-slate-900"
                  >
                    <ZoomOut className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-[11px] font-mono font-semibold px-1 text-slate-700">
                    {Math.round(mapZoom * 100)}%
                  </span>
                  <button
                    onClick={() => setMapZoom((z) => Math.min(2.2, +(z + 0.1).toFixed(2)))}
                    title="Zoom In"
                    className="p-1.5 text-slate-600 hover:text-slate-900"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={resetMapView}
                    title="Fit Entire Map to Screen"
                    className="px-2 py-1 text-[11px] font-bold text-indigo-600 hover:bg-white rounded-lg flex items-center gap-1"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Fit</span>
                  </button>
                </div>
              </div>
            </header>

            {/* Reference Floorplan Calibration Popover (Admin) */}
            {isAdmin && bgImage && showFloorplanPanel && (
              <div className="bg-white border-b border-slate-200 px-4 py-3 flex flex-wrap items-center gap-4 text-xs z-20 shadow-xs">
                <div className="font-bold text-slate-800 flex items-center gap-1.5">
                  <ImageIcon className="w-4 h-4 text-indigo-600" />
                  <span>Reference Calibration:</span>
                </div>

                <label className="flex items-center gap-2">
                  <span className="text-slate-500 font-medium">Opacity</span>
                  <input
                    type="range"
                    min="0.1"
                    max="1"
                    step="0.05"
                    value={bgConfig.opacity}
                    onChange={(e) =>
                      setBgConfig((p) => ({ ...p, opacity: parseFloat(e.target.value) }))
                    }
                    className="w-24 accent-indigo-600"
                  />
                  <span className="font-mono w-9">{Math.round(bgConfig.opacity * 100)}%</span>
                </label>

                <label className="flex items-center gap-2">
                  <span className="text-slate-500 font-medium">Scale</span>
                  <input
                    type="range"
                    min="0.4"
                    max="2.2"
                    step="0.02"
                    value={bgConfig.scale}
                    onChange={(e) =>
                      setBgConfig((p) => ({ ...p, scale: parseFloat(e.target.value) }))
                    }
                    className="w-24 accent-indigo-600"
                  />
                  <span className="font-mono w-10">{Math.round(bgConfig.scale * 100)}%</span>
                </label>

                <div className="flex items-center gap-1.5">
                  <span className="text-slate-500 font-medium">Nudge:</span>
                  <button
                    onClick={() => setBgConfig((p) => ({ ...p, offsetX: p.offsetX - 5 }))}
                    className="px-2 py-1 bg-slate-100 hover:bg-slate-200 rounded font-mono"
                  >
                    ←
                  </button>
                  <button
                    onClick={() => setBgConfig((p) => ({ ...p, offsetX: p.offsetX + 5 }))}
                    className="px-2 py-1 bg-slate-100 hover:bg-slate-200 rounded font-mono"
                  >
                    →
                  </button>
                  <button
                    onClick={() => setBgConfig((p) => ({ ...p, offsetY: p.offsetY - 5 }))}
                    className="px-2 py-1 bg-slate-100 hover:bg-slate-200 rounded font-mono"
                  >
                    ↑
                  </button>
                  <button
                    onClick={() => setBgConfig((p) => ({ ...p, offsetY: p.offsetY + 5 }))}
                    className="px-2 py-1 bg-slate-100 hover:bg-slate-200 rounded font-mono"
                  >
                    ↓
                  </button>
                </div>

                <button
                  onClick={() => setBgConfig((p) => ({ ...p, visible: !p.visible }))}
                  className="px-2.5 py-1 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 font-semibold"
                >
                  {bgConfig.visible ? 'Hide Image' : 'Show Image'}
                </button>

                <button
                  onClick={() => {
                    setBgImage(null);
                    setShowFloorplanPanel(false);
                    showToast('Removed reference floorplan');
                  }}
                  className="px-2.5 py-1 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 font-semibold ml-auto"
                >
                  Remove Image
                </button>
              </div>
            )}

            {/* Interactive Map Viewport + Right/Bottom Inspector Drawer */}
            <div className="flex-1 flex flex-col lg:flex-row overflow-hidden relative">
              <div
                ref={mapContainerRef}
                onMouseDown={handleCanvasMouseDown}
                onMouseMove={handleCanvasMouseMove}
                onMouseUp={handleCanvasMouseUp}
                onMouseLeave={handleCanvasMouseUp}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
                data-canvas-bg="true"
                className="flex-1 relative overflow-hidden bg-slate-100 cursor-grab active:cursor-grabbing touch-none"
              >
                {/* Floating Map Legend */}
                <div className="hidden sm:flex absolute bottom-3 left-3 z-20 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-xl shadow-sm border border-slate-200/90 flex-wrap items-center gap-3 text-[11px] font-semibold text-slate-600">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
                    In Stock
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" />
                    Low Stock
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" />
                    Empty Slot
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-400 inline-block" />
                    Unassigned
                  </span>
                  {highlightedRackId && (
                    <span className="flex items-center gap-1.5 text-indigo-600 font-bold">
                      <Crosshair className="w-3.5 h-3.5 animate-spin" />
                      Located Target
                    </span>
                  )}
                </div>

                {/* Floorplan Artboard */}
                <div
                  data-canvas-bg="true"
                  style={{
                    width: CANVAS_WIDTH,
                    height: CANVAS_HEIGHT,
                    transform: `translate(${mapPan.x}px, ${mapPan.y}px) scale(${mapZoom})`,
                    transformOrigin: '0 0',
                  }}
                  className="bg-white shadow-xl border border-slate-300/90 rounded-lg relative"
                >
                  {/* Blueprint Grid */}
                  {showGrid && (
                    <div
                      data-canvas-bg="true"
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        backgroundImage:
                          'linear-gradient(to right, #f1f5f9 1px, transparent 1px), linear-gradient(to bottom, #f1f5f9 1px, transparent 1px)',
                        backgroundSize: '20px 20px',
                      }}
                    />
                  )}

                  {/* Reference Floorplan Image Overlay */}
                  {bgImage && bgConfig.visible && (
                    <img
                      src={bgImage}
                      alt="Warehouse Reference"
                      draggable={false}
                      style={{
                        opacity: bgConfig.opacity,
                        transform: `translate(${bgConfig.offsetX}px, ${bgConfig.offsetY}px) scale(${bgConfig.scale})`,
                        transformOrigin: '0 0',
                      }}
                      className="absolute top-0 left-0 max-w-none pointer-events-none select-none"
                    />
                  )}

                  {/* Floor Elements: Zones -> Aisles -> Labels -> Racks */}
                  {[...elements]
                    .sort((a, b) => {
                      const order = { zone: 1, aisle: 2, label: 3, rack: 4 };
                      return (order[a.type] || 0) - (order[b.type] || 0);
                    })
                    .map((el) => {
                      const isSelected =
                        selectedElementId === el.id || selectedElementIds.includes(el.id);
                      const isHighlighted = highlightedRackId === el.id;
                      const isEditingInline = isAdmin && inlineRenameId === el.id;
                      const rackInfo = el.type === 'rack' ? rackStatusMap[el.id] : null;
                      const elFontSize = el.fontSize || (el.type === 'rack' ? 14 : 11);

                      let statusStripeClass = 'bg-slate-400';
                      if (rackInfo) {
                        if (rackInfo.status === 'empty') statusStripeClass = 'bg-rose-500';
                        else if (rackInfo.status === 'low') statusStripeClass = 'bg-amber-400';
                        else if (rackInfo.status === 'healthy') statusStripeClass = 'bg-emerald-500';
                      }

                      const highlightClass = isHighlighted
                        ? highlightedRackTone === 'red'
                          ? '!bg-rose-600 !border-rose-300 ring-4 ring-rose-400/80 shadow-[0_0_24px_rgba(244,63,94,0.85)] z-30 scale-[1.05]'
                          : '!bg-emerald-600 !border-emerald-300 ring-4 ring-emerald-400/80 shadow-[0_0_24px_rgba(16,185,129,0.85)] z-30 scale-[1.05]'
                        : '';

                      if (el.type === 'zone') {
                        return (
                          <div
                            key={el.id}
                            onMouseDown={(e) => handleElementMouseDown(e, el, 'move')}
                            onDoubleClick={(e) => handleElementDoubleClick(e, el)}
                            style={{
                              left: el.x,
                              top: el.y,
                              width: el.width,
                              height: el.height,
                              backgroundColor: isHighlighted
                                ? undefined
                                : el.color || '#eff6ff',
                              borderColor: isHighlighted
                                ? undefined
                                : isSelected
                                ? '#4f46e5'
                                : el.borderColor || '#93c5fd',
                            }}
                            className={`absolute border-2 border-dashed rounded-xl flex flex-col items-center justify-center p-1 transition-all ${highlightClass} ${
                              isSelected ? 'ring-2 ring-indigo-500 z-10' : ''
                            } ${isAdmin && editMode ? 'cursor-move' : 'cursor-pointer'}`}
                          >
                            {isEditingInline ? (
                              <input
                                type="text"
                                autoFocus
                                value={inlineRenameValue}
                                onChange={(e) => setInlineRenameValue(e.target.value)}
                                onBlur={commitInlineRename}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') commitInlineRename();
                                  if (e.key === 'Escape') setInlineRenameId(null);
                                }}
                                onMouseDown={(e) => e.stopPropagation()}
                                className="w-full max-w-[90%] px-2 py-0.5 text-center text-xs font-bold bg-white border border-indigo-500 rounded text-slate-900 focus:outline-none"
                              />
                            ) : (
                              <>
                                {el.name && (
                                  <span
                                    style={{ fontSize: `${elFontSize}px` }}
                                    className={`font-bold tracking-widest uppercase text-center whitespace-pre-line leading-tight ${
                                      isHighlighted ? 'text-white' : 'text-slate-700'
                                    }`}
                                  >
                                    {el.name}
                                  </span>
                                )}
                                {el.subLabel && (
                                  <span className="text-[10px] text-slate-500 mt-0.5 text-center">
                                    {el.subLabel}
                                  </span>
                                )}
                              </>
                            )}

                            {isAdmin && editMode && isSelected && (
                              <div
                                onMouseDown={(e) => handleElementMouseDown(e, el, 'resize')}
                                className="w-3.5 h-3.5 bg-indigo-600 border-2 border-white rounded-full absolute -bottom-1.5 -right-1.5 cursor-nwse-resize shadow"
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
                            onDoubleClick={(e) => handleElementDoubleClick(e, el)}
                            style={{
                              left: el.x,
                              top: el.y,
                              width: el.width,
                              height: el.height,
                              backgroundColor: el.color || '#ffffff',
                              borderColor: isSelected ? '#4f46e5' : el.borderColor || '#cbd5e1',
                            }}
                            className={`absolute border rounded-lg flex items-center justify-center ${
                              isSelected ? 'ring-2 ring-indigo-500 z-10' : ''
                            } ${isAdmin && editMode ? 'cursor-move' : 'cursor-pointer'}`}
                          >
                            {isEditingInline ? (
                              <input
                                type="text"
                                autoFocus
                                value={inlineRenameValue}
                                onChange={(e) => setInlineRenameValue(e.target.value)}
                                onBlur={commitInlineRename}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') commitInlineRename();
                                  if (e.key === 'Escape') setInlineRenameId(null);
                                }}
                                onMouseDown={(e) => e.stopPropagation()}
                                className="w-28 px-1.5 py-0.5 text-center text-[11px] font-bold bg-white border border-indigo-500 rounded text-slate-900 z-30 focus:outline-none"
                              />
                            ) : (
                              <span
                                style={{
                                  writingMode: isVertical ? 'vertical-rl' : 'horizontal-tb',
                                  fontSize: `${elFontSize}px`,
                                }}
                                className="font-bold tracking-widest text-slate-400 uppercase"
                              >
                                {el.name}
                              </span>
                            )}

                            {isAdmin && editMode && isSelected && (
                              <div
                                onMouseDown={(e) => handleElementMouseDown(e, el, 'resize')}
                                className="w-3.5 h-3.5 bg-indigo-600 border-2 border-white rounded-full absolute -bottom-1.5 -right-1.5 cursor-nwse-resize shadow"
                              />
                            )}
                          </div>
                        );
                      }

                      if (el.type === 'label') {
                        return (
                          <div
                            key={el.id}
                            onMouseDown={(e) => handleElementMouseDown(e, el, 'move')}
                            onDoubleClick={(e) => handleElementDoubleClick(e, el)}
                            style={{
                              left: el.x,
                              top: el.y,
                              width: el.width,
                              height: el.height,
                              backgroundColor: el.color || '#ffffff',
                              borderColor: isSelected ? '#4f46e5' : el.borderColor || '#94a3b8',
                            }}
                            className={`absolute border rounded-lg shadow-2xs flex flex-col items-center justify-center px-2 ${
                              isSelected ? 'ring-2 ring-indigo-500 z-20' : 'z-10'
                            } ${isAdmin && editMode ? 'cursor-move' : 'cursor-pointer'}`}
                          >
                            {isEditingInline ? (
                              <input
                                type="text"
                                autoFocus
                                value={inlineRenameValue}
                                onChange={(e) => setInlineRenameValue(e.target.value)}
                                onBlur={commitInlineRename}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') commitInlineRename();
                                  if (e.key === 'Escape') setInlineRenameId(null);
                                }}
                                onMouseDown={(e) => e.stopPropagation()}
                                className="w-full px-1.5 py-0.5 text-center text-xs font-bold bg-white border border-indigo-500 rounded text-slate-900 focus:outline-none"
                              />
                            ) : (
                              <>
                                <span
                                  style={{ fontSize: `${elFontSize}px` }}
                                  className="font-bold text-slate-800 tracking-wide text-center leading-tight"
                                >
                                  {el.name}
                                </span>
                                {el.subLabel && (
                                  <span className="text-[9px] text-slate-500 text-center">
                                    {el.subLabel}
                                  </span>
                                )}
                              </>
                            )}

                            {isAdmin && editMode && isSelected && (
                              <div
                                onMouseDown={(e) => handleElementMouseDown(e, el, 'resize')}
                                className="w-3.5 h-3.5 bg-indigo-600 border-2 border-white rounded-full absolute -bottom-1.5 -right-1.5 cursor-nwse-resize shadow"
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
                          onDoubleClick={(e) => handleElementDoubleClick(e, el)}
                          style={{
                            left: el.x,
                            top: el.y,
                            width: el.width,
                            height: el.height,
                            backgroundColor: isHighlighted
                              ? undefined
                              : el.color || '#0f172a',
                          }}
                          className={`absolute rounded-lg shadow-md border-2 flex flex-col justify-between overflow-hidden transition-all ${
                            isHighlighted
                              ? highlightClass
                              : isSelected
                              ? 'border-indigo-400 ring-2 ring-indigo-400/50 z-20'
                              : 'border-slate-800 hover:border-slate-500 z-10'
                          } ${isAdmin && editMode ? 'cursor-move' : 'cursor-pointer'}`}
                        >
                          <div className={`h-1.5 w-full ${statusStripeClass}`} />

                          <div className="px-1 py-0.5 text-center flex-1 flex flex-col items-center justify-center">
                            {isEditingInline ? (
                              <input
                                type="text"
                                autoFocus
                                value={inlineRenameValue}
                                onChange={(e) => setInlineRenameValue(e.target.value)}
                                onBlur={commitInlineRename}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') commitInlineRename();
                                  if (e.key === 'Escape') setInlineRenameId(null);
                                }}
                                onMouseDown={(e) => e.stopPropagation()}
                                className="w-full px-1 py-0.5 text-center text-[10px] font-bold bg-white border border-indigo-400 rounded text-slate-900 focus:outline-none"
                              />
                            ) : (
                              <>
                                <span
                                  style={{ fontSize: `${elFontSize}px` }}
                                  className="font-bold text-white leading-none tracking-tight break-words"
                                >
                                  {el.name}
                                </span>
                                {el.subLabel && (
                                  <span className="text-[8px] text-indigo-300 leading-tight truncate max-w-full mt-0.5">
                                    {el.subLabel}
                                  </span>
                                )}
                                <span className="text-[10px] text-slate-300 mt-1 font-mono font-semibold">
                                  {el.shelvesCount || 6} Lvls
                                </span>
                                {rackInfo && rackInfo.count > 0 && (
                                  <span className="mt-0.5 text-[9px] bg-white/10 text-slate-100 px-1.5 py-0.2 rounded font-semibold">
                                    {rackInfo.count} SKU{rackInfo.count > 1 ? 's' : ''}
                                  </span>
                                )}
                              </>
                            )}
                          </div>

                          <div className="grid grid-cols-3 gap-px bg-slate-700/60 h-1">
                            <div className="bg-slate-900" />
                            <div className="bg-slate-900" />
                            <div className="bg-slate-900" />
                          </div>

                          {isAdmin && editMode && isSelected && (
                            <div
                              onMouseDown={(e) => handleElementMouseDown(e, el, 'resize')}
                              className="w-3.5 h-3.5 bg-indigo-400 border-2 border-slate-900 rounded-full absolute bottom-0.5 right-0.5 cursor-nwse-resize shadow z-30"
                            />
                          )}
                        </div>
                      );
                    })}
                </div>
              </div>

              {/* Right Sidebar (Desktop) / Collapsible Bottom-Sheet Drawer (Mobile) */}
              <aside
                className={`${
                  !selectedElement && selectedElementIds.length === 0
                    ? 'hidden lg:flex'
                    : mobileInspectorExpanded
                    ? 'flex h-[52vh] lg:h-full'
                    : 'flex h-14 lg:h-full'
                } w-full lg:w-96 bg-white border-t lg:border-t-0 lg:border-l border-slate-200/90 flex-col shrink-0 z-20 transition-all shadow-lg lg:shadow-none`}
              >
                {isAdmin && selectedElementIds.length > 1 ? (
                  <div className="flex-1 flex flex-col h-full overflow-hidden">
                    <div className="px-4 py-3 border-b border-slate-100 bg-white flex items-center justify-between">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded-md">
                          Multi-Select
                        </span>
                        <h3 className="font-bold text-slate-900 text-sm sm:text-base mt-0.5">
                          {selectedElementIds.length} Items Selected
                        </h3>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={bulkDeleteSelectedElements}
                          title="Delete Selected"
                          className="p-2 rounded-lg text-rose-600 hover:bg-rose-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            setSelectedElementIds([]);
                            setSelectedElementId(null);
                          }}
                          className="p-2 rounded-lg text-slate-400 hover:text-slate-700"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="p-4 space-y-4 overflow-y-auto text-xs">
                      <p className="text-slate-500">
                        Hold <kbd className="px-1.5 py-0.5 bg-slate-100 rounded border">Shift</kbd> and click or drag items to edit them together.
                      </p>

                      <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-3">
                        <div className="font-bold text-slate-800">Bulk Edit Selected</div>
                        <div className="grid grid-cols-2 gap-2.5">
                          <div>
                            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                              Width (All)
                            </label>
                            <input
                              type="number"
                              step="2"
                              defaultValue={selectedElement?.width || 68}
                              onChange={(e) =>
                                bulkUpdateSelectedElements({
                                  width: Math.max(20, Number(e.target.value) || 20),
                                })
                              }
                              className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg font-mono"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                              Height (All)
                            </label>
                            <input
                              type="number"
                              step="2"
                              defaultValue={selectedElement?.height || 66}
                              onChange={(e) =>
                                bulkUpdateSelectedElements({
                                  height: Math.max(20, Number(e.target.value) || 20),
                                })
                              }
                              className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg font-mono"
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-2.5">
                          <div>
                            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                              Text Size (px)
                            </label>
                            <input
                              type="number"
                              min="8"
                              max="36"
                              defaultValue={selectedElement?.fontSize || 14}
                              onChange={(e) =>
                                bulkUpdateSelectedElements({
                                  fontSize: Math.max(8, Math.min(36, Number(e.target.value) || 12)),
                                })
                              }
                              className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg font-mono"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                              Shelves Count
                            </label>
                            <input
                              type="number"
                              min="1"
                              max="12"
                              defaultValue={selectedElement?.shelvesCount || 6}
                              onChange={(e) =>
                                bulkUpdateSelectedElements({
                                  shelvesCount: Math.max(1, Math.min(12, Number(e.target.value) || 1)),
                                })
                              }
                              className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg font-mono"
                            />
                          </div>
                        </div>
                        <div className="flex items-center justify-between pt-1">
                          <span className="text-[11px] font-semibold text-slate-600">Fill Color</span>
                          <input
                            type="color"
                            defaultValue={selectedElement?.color || '#0f172a'}
                            onChange={(e) => bulkUpdateSelectedElements({ color: e.target.value })}
                            className="w-12 h-7 p-0.5 bg-white border border-slate-300 rounded-lg cursor-pointer"
                          />
                        </div>
                      </div>

                      <button
                        onClick={bulkDeleteSelectedElements}
                        className="w-full py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold flex items-center justify-center gap-2"
                      >
                        <Trash2 className="w-4 h-4" />
                        Delete All {selectedElementIds.length} Selected
                      </button>
                    </div>
                  </div>
                ) : !selectedElement ? (
                  <div className="flex-1 flex flex-col items-center justify-center p-6 text-center text-slate-500">
                    <div className="w-12 h-12 rounded-2xl bg-slate-100 border border-slate-200/80 flex items-center justify-center mb-3">
                      <Box className="w-5 h-5 text-slate-500" />
                    </div>
                    <h3 className="font-bold text-slate-900 text-sm mb-1">
                      Select a Rack or Zone
                    </h3>
                    <p className="text-xs text-slate-500 max-w-xs leading-relaxed">
                      Click any rack on the map to view its vertical shelf cross-section, inspect stored SKUs, or report empty slots.
                    </p>
                  </div>
                ) : (
                  <div className="flex-1 flex flex-col h-full overflow-hidden">
                    {/* Inspector Header (Tappable on mobile to expand/collapse) */}
                    <div
                      onClick={() => setMobileInspectorExpanded((v) => !v)}
                      className="px-4 py-3 border-b border-slate-100 bg-white flex items-center justify-between cursor-pointer lg:cursor-default"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded-md">
                            {selectedElement.type}
                          </span>
                          {selectedElement.subLabel && (
                            <span className="text-[11px] text-slate-500 truncate">
                              {selectedElement.subLabel}
                            </span>
                          )}
                        </div>
                        <h3 className="font-bold text-slate-900 text-sm sm:text-base mt-0.5 truncate">
                          {selectedElement.name}
                        </h3>
                      </div>
                      <div
                        className="flex items-center gap-1"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          onClick={() => setMobileInspectorExpanded((v) => !v)}
                          title={mobileInspectorExpanded ? 'Collapse Panel' : 'Expand Panel'}
                          className="lg:hidden p-2 rounded-lg text-slate-500 hover:bg-slate-100"
                        >
                          {mobileInspectorExpanded ? (
                            <ChevronDown className="w-4 h-4" />
                          ) : (
                            <ChevronUp className="w-4 h-4" />
                          )}
                        </button>
                        {isAdmin && (
                          <>
                            <button
                              onClick={() => rotateElement(selectedElement)}
                              title="Rotate 90°"
                              className="p-2 rounded-lg text-slate-500 hover:text-indigo-600 hover:bg-indigo-50"
                            >
                              <RotateCw className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => duplicateElement(selectedElement)}
                              title="Duplicate"
                              className="p-2 rounded-lg text-slate-500 hover:text-indigo-600 hover:bg-indigo-50"
                            >
                              <Copy className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => deleteElement(selectedElement.id)}
                              title="Delete"
                              className="p-2 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </>
                        )}
                        <button
                          onClick={() => {
                            setSelectedElementId(null);
                            setSelectedElementIds([]);
                          }}
                          className="p-2 rounded-lg text-slate-400 hover:text-slate-700"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Inspector Body */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                      {/* Admin Properties Box — Rename Anything & Text Size */}
                      {isAdmin && (
                        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-3">
                          <div className="text-xs font-bold text-slate-800 flex items-center justify-between">
                            <span>Rename, Text Size &amp; Dimensions</span>
                            <span className="text-[10px] font-mono text-slate-400">
                              X:{selectedElement.x} Y:{selectedElement.y}
                            </span>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            <div>
                              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                                Primary Name
                              </label>
                              <input
                                type="text"
                                value={selectedElement.name}
                                onChange={(e) => updateSelectedElement({ name: e.target.value })}
                                placeholder="e.g., A or AISLE 01"
                                className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-semibold text-slate-900 focus:outline-none focus:border-indigo-500"
                              />
                            </div>
                            <div>
                              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                                Sub-Label / Notes
                              </label>
                              <input
                                type="text"
                                value={selectedElement.subLabel || ''}
                                onChange={(e) =>
                                  updateSelectedElement({ subLabel: e.target.value })
                                }
                                placeholder="e.g., Heavy Pallets"
                                className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs text-slate-800 focus:outline-none focus:border-indigo-500"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-3 gap-2">
                            <div>
                              <label className="block text-[10px] font-semibold text-slate-500 mb-1">
                                Width
                              </label>
                              <input
                                type="number"
                                step="2"
                                value={selectedElement.width}
                                onChange={(e) =>
                                  updateSelectedElement({
                                    width: Math.max(20, Number(e.target.value)),
                                  })
                                }
                                className="w-full px-2 py-1 bg-white border border-slate-300 rounded-lg text-xs font-mono"
                              />
                            </div>
                            <div>
                              <label className="block text-[10px] font-semibold text-slate-500 mb-1">
                                Height
                              </label>
                              <input
                                type="number"
                                step="2"
                                value={selectedElement.height}
                                onChange={(e) =>
                                  updateSelectedElement({
                                    height: Math.max(20, Number(e.target.value)),
                                  })
                                }
                                className="w-full px-2 py-1 bg-white border border-slate-300 rounded-lg text-xs font-mono"
                              />
                            </div>
                            <div>
                              <label className="block text-[10px] font-semibold text-slate-500 mb-1">
                                Text Size (px)
                              </label>
                              <input
                                type="number"
                                min="8"
                                max="36"
                                value={selectedElement.fontSize || (selectedElement.type === 'rack' ? 14 : 11)}
                                onChange={(e) =>
                                  updateSelectedElement({
                                    fontSize: Math.max(8, Math.min(36, Number(e.target.value) || 12)),
                                  })
                                }
                                className="w-full px-2 py-1 bg-white border border-slate-300 rounded-lg text-xs font-mono"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-2">
                            {selectedElement.type === 'rack' && (
                              <div>
                                <label className="block text-[10px] font-semibold text-slate-500 mb-1">
                                  Shelves
                                </label>
                                <input
                                  type="number"
                                  min="1"
                                  max="12"
                                  value={selectedElement.shelvesCount || 6}
                                  onChange={(e) =>
                                    updateSelectedElement({
                                      shelvesCount: Math.max(
                                        1,
                                        Math.min(12, Number(e.target.value))
                                      ),
                                    })
                                  }
                                  className="w-full px-2 py-1 bg-white border border-slate-300 rounded-lg text-xs font-mono"
                                />
                              </div>
                            )}
                            <div>
                              <label className="block text-[10px] font-semibold text-slate-500 mb-1">
                                Color
                              </label>
                              <input
                                type="color"
                                value={selectedElement.color || '#0f172a'}
                                onChange={(e) => updateSelectedElement({ color: e.target.value })}
                                className="w-full h-7 p-0.5 bg-white border border-slate-300 rounded-lg cursor-pointer"
                              />
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Vertical Shelf Cross-Section (Auto-named from Rack Name & Shelf Count) */}
                      {selectedElement.type === 'rack' && (
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <h4 className="text-xs font-bold text-slate-800">
                              Shelf Levels (Top → Floor)
                            </h4>
                            {isAdmin && (
                              <button
                                onClick={() =>
                                  setProductModal({
                                    open: true,
                                    mode: 'add',
                                    product: null,
                                    presetRackId: selectedElement.id,
                                    presetShelf: selectedElement.shelvesCount || 6,
                                  })
                                }
                                className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
                              >
                                <Plus className="w-3.5 h-3.5" />
                                Assign SKU
                              </button>
                            )}
                          </div>

                          {Array.from(
                            { length: selectedElement.shelvesCount || 6 },
                            (_, idx) => (selectedElement.shelvesCount || 6) - idx
                          ).map((level) => {
                            const shelfItems = inventory.filter(
                              (i) =>
                                i.rackId === selectedElement.id && Number(i.shelfLevel) === level
                            );
                            const computedShelfLabel = getDefaultShelfLabel(
                              selectedElement.name,
                              selectedElement.shelvesCount || 6,
                              level
                            );
                            const customShelfName = selectedElement.shelfNames?.[level] || '';

                            return (
                              <div
                                key={level}
                                className="rounded-xl border border-slate-200/90 bg-white overflow-hidden shadow-2xs"
                              >
                                <div className="bg-slate-50 px-3 py-1.5 border-b border-slate-200/80 flex items-center justify-between gap-2">
                                  <div className="flex items-center gap-1.5 flex-1 min-w-0">
                                    {isAdmin ? (
                                      <input
                                        type="text"
                                        value={customShelfName || computedShelfLabel}
                                        onChange={(e) =>
                                          updateSelectedElement({
                                            shelfNames: {
                                              ...(selectedElement.shelfNames || {}),
                                              [level]: e.target.value,
                                            },
                                          })
                                        }
                                        className="w-full bg-transparent hover:bg-white focus:bg-white px-1.5 py-0.5 rounded border border-transparent focus:border-indigo-400 text-xs font-bold text-slate-800 focus:outline-none"
                                      />
                                    ) : (
                                      <span className="text-xs font-bold text-slate-800 truncate">
                                        {customShelfName || computedShelfLabel}
                                      </span>
                                    )}
                                  </div>
                                  {isAdmin && (
                                    <button
                                      onClick={() =>
                                        setShelfAssignModal({
                                          open: true,
                                          rackId: selectedElement.id,
                                          shelfLevel: level,
                                        })
                                      }
                                      className="text-[11px] font-semibold text-indigo-600 hover:underline flex items-center gap-0.5 shrink-0"
                                    >
                                      <Plus className="w-3 h-3" /> Add
                                    </button>
                                  )}
                                </div>

                                <div className="p-2.5 space-y-2">
                                  {shelfItems.length === 0 ? (
                                    <div className="text-xs text-slate-400 italic py-1 text-center">
                                      No items on this shelf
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
                                          className={`p-2.5 rounded-xl border transition-all ${
                                            isTargetProd
                                              ? 'bg-indigo-50/70 border-indigo-400 ring-2 ring-indigo-200'
                                              : 'bg-slate-50/60 border-slate-200/80'
                                          }`}
                                        >
                                          <div className="flex items-start justify-between gap-2">
                                            <div>
                                              <div className="flex items-center gap-1.5 flex-wrap">
                                                <span className="text-xs font-bold text-slate-900 font-mono">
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
                                              <div className="flex items-center gap-1 shrink-0">
                                                <button
                                                  onClick={() =>
                                                    setProductModal({
                                                      open: true,
                                                      mode: 'edit',
                                                      product: item,
                                                    })
                                                  }
                                                  className="p-1 text-slate-400 hover:text-indigo-600 rounded"
                                                  title="Edit Item"
                                                >
                                                  <Edit3 className="w-3.5 h-3.5" />
                                                </button>
                                                <button
                                                  onClick={() => handleRemoveProductFromShelf(item)}
                                                  className="p-1 text-slate-400 hover:text-rose-600 rounded"
                                                  title="Remove from Shelf"
                                                >
                                                  <Trash2 className="w-3.5 h-3.5" />
                                                </button>
                                              </div>
                                            )}
                                          </div>

                                          <div className="mt-2 pt-2 border-t border-slate-200/70 flex items-center justify-between gap-2">
                                            {isAdmin ? (
                                              <div className="flex items-center gap-1">
                                                <button
                                                  onClick={() => handleQuickAdjustStock(item.id, -1)}
                                                  className="w-6 h-6 rounded-md bg-white border border-slate-300 hover:bg-slate-100 text-xs font-bold"
                                                >
                                                  -
                                                </button>
                                                <button
                                                  onClick={() => handleQuickAdjustStock(item.id, 1)}
                                                  className="w-6 h-6 rounded-md bg-white border border-slate-300 hover:bg-slate-100 text-xs font-bold"
                                                >
                                                  +
                                                </button>
                                              </div>
                                            ) : (
                                              <span className="text-[10px] font-medium text-slate-500">
                                                {st.label}
                                              </span>
                                            )}

                                            {item.quantity > 0 ? (
                                              hasPendingReq ? (
                                                <span className="text-[10px] font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-md">
                                                  Empty Report Pending
                                                </span>
                                              ) : (
                                                <button
                                                  onClick={() => openDepletionModal(item)}
                                                  className="px-2 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-[11px] font-semibold flex items-center gap-1 transition-colors"
                                                >
                                                  <AlertTriangle className="w-3 h-3" />
                                                  Request Empty
                                                </button>
                                              )
                                            ) : (
                                              <span className="text-[10px] font-bold text-rose-600 uppercase">
                                                Empty (0)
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
            TAB 2: INVENTORY & SKU CATALOG
        ---------------------------------------------------------------------- */}
        {activeTab === 'inventory' && (
          <div className="flex-1 flex flex-col h-full overflow-hidden">
            <header className="bg-white border-b border-slate-200/90 px-6 py-4 flex flex-wrap items-center justify-between gap-4 shrink-0">
              <div>
                <h2 className="text-lg font-bold text-slate-900">Product Search &amp; Inventory</h2>
                <p className="text-xs text-slate-500">
                  Search stock by SKU or name, click Locate to view on the map, or report empty slots.
                </p>
              </div>

              {isAdmin && (
                <div className="flex flex-wrap items-center gap-2.5">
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
                    className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-xs"
                  >
                    <Plus className="w-4 h-4" />
                    Add Product
                  </button>
                </div>
              )}
            </header>

            {/* Filter Controls */}
            <div className="bg-white border-b border-slate-200/80 px-6 py-3 flex flex-wrap items-center gap-3 shrink-0">
              <div className="relative flex-1 min-w-[220px]">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter by SKU, product name, barcode, bin, or rack..."
                  className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-indigo-500 focus:bg-white"
                />
              </div>

              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-none focus:border-indigo-500"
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
                className="px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-none focus:border-indigo-500"
              >
                <option value="ALL">All Statuses</option>
                <option value="IN_STOCK">In Stock</option>
                <option value="LOW">Low Stock</option>
                <option value="EMPTY">Empty (0)</option>
              </select>
            </div>

            {/* Table */}
            <div className="flex-1 overflow-auto p-4 sm:p-6">
              <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50/80 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        <th className="py-3.5 px-4">SKU / Barcode</th>
                        <th className="py-3.5 px-4">Product</th>
                        <th className="py-3.5 px-4">Category</th>
                        <th className="py-3.5 px-4">Floor Location</th>
                        <th className="py-3.5 px-4">Quantity</th>
                        <th className="py-3.5 px-4">Status</th>
                        <th className="py-3.5 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs">
                      {filteredInventory.length === 0 ? (
                        <tr>
                          <td colSpan="7" className="py-12 text-center text-slate-400">
                            No products match your search criteria.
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
                            <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                              <td className="py-3 px-4">
                                <div className="font-bold text-slate-900 font-mono">{item.sku}</div>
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
                                    <span className="font-bold text-indigo-700">{rack.name}</span>
                                    <span className="text-slate-300">•</span>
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
                                      className="w-6 h-6 rounded-md bg-slate-100 hover:bg-slate-200 font-bold text-slate-700"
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
                                      className="w-6 h-6 rounded-md bg-slate-100 hover:bg-slate-200 font-bold text-slate-700"
                                    >
                                      +
                                    </button>
                                  )}
                                </div>
                              </td>
                              <td className="py-3 px-4">
                                <span
                                  className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${st.badge}`}
                                >
                                  <span className={`w-1.5 h-1.5 rounded-full ${st.dot}`} />
                                  {st.label}
                                </span>
                              </td>
                              <td className="py-3 px-4 text-right">
                                <div className="flex items-center justify-end gap-1.5">
                                  <button
                                    onClick={() => locateProductOnMap(item, true)}
                                    className="px-2.5 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-semibold flex items-center gap-1 transition-colors"
                                  >
                                    <MapPin className="w-3.5 h-3.5" />
                                    Locate
                                  </button>

                                  {item.quantity > 0 && !hasPending && (
                                    <button
                                      onClick={() => openDepletionModal(item)}
                                      className="px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 font-semibold flex items-center gap-1 transition-colors"
                                    >
                                      <AlertTriangle className="w-3.5 h-3.5" />
                                      Report Empty
                                    </button>
                                  )}

                                  {hasPending && (
                                    <span className="px-2 py-1 rounded-md bg-amber-50 border border-amber-200 text-amber-700 text-[10px] font-bold">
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
                                        className="p-1.5 rounded-lg text-slate-500 hover:text-indigo-600 hover:bg-slate-100"
                                        title="Edit"
                                      >
                                        <Edit3 className="w-4 h-4" />
                                      </button>
                                      <button
                                        onClick={() => handleDeleteProduct(item)}
                                        className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50"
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
            TAB 3: EMPTY STOCK REQUESTS & ADMIN APPROVALS (ADMIN ONLY)
        ---------------------------------------------------------------------- */}
        {activeTab === 'requests' && isAdmin && (
          <div className="flex-1 flex flex-col h-full overflow-hidden">
            <header className="bg-white border-b border-slate-200/90 px-6 py-4 shrink-0">
              <h2 className="text-lg font-bold text-slate-900">Empty Stock Requests</h2>
              <p className="text-xs text-slate-500">
                Approve floor reports to automatically set stock to 0 and mark the shelf empty.
              </p>
            </header>

            <div className="flex-1 overflow-auto p-4 sm:p-6 space-y-3.5">
              {requests.length === 0 ? (
                <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-500">
                  <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto mb-2" />
                  <p className="font-bold text-slate-800">No pending requests</p>
                  <p className="text-xs mt-1">All warehouse shelf levels are verified.</p>
                </div>
              ) : (
                requests.map((req) => (
                  <div
                    key={req.id}
                    className={`bg-white rounded-2xl border p-4 sm:p-5 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                      req.status === 'pending'
                        ? 'border-amber-300 bg-amber-50/20'
                        : 'border-slate-200/90 opacity-85'
                    }`}
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span
                          className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full ${
                            req.status === 'pending'
                              ? 'bg-amber-100 text-amber-800 border border-amber-300'
                              : req.status === 'approved'
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {req.status}
                        </span>
                        <span className="font-bold text-sm text-slate-900 font-mono">{req.sku}</span>
                        <span className="text-slate-300">•</span>
                        <span className="text-xs font-bold text-indigo-700 flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" />
                          {req.rackName} (Shelf {req.shelfLevel})
                        </span>
                      </div>

                      <div className="text-sm font-semibold text-slate-800">{req.productName}</div>

                      <div className="text-xs text-slate-600 bg-slate-50 px-3 py-2 rounded-xl border border-slate-200/80">
                        "{req.note}"
                      </div>

                      <div className="text-[11px] text-slate-400 flex flex-wrap items-center gap-3 pt-0.5">
                        <span>Reported by: {req.requestedBy}</span>
                        <span>System Qty: {req.currentQty}</span>
                        <span>{new Date(req.timestamp).toLocaleString()}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => {
                          const prod = inventory.find((p) => p.id === req.productId);
                          if (prod) locateProductOnMap(prod);
                        }}
                        className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1.5"
                      >
                        <MapPin className="w-3.5 h-3.5" />
                        View on Map
                      </button>

                      {isAdmin && req.status === 'pending' && (
                        <>
                          <button
                            onClick={() => handleApproveRequest(req)}
                            className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-2xs"
                          >
                            <Check className="w-4 h-4" />
                            Approve (Set Qty 0)
                          </button>
                          <button
                            onClick={() => handleRejectRequest(req)}
                            className="px-3 py-2 rounded-xl bg-white hover:bg-rose-50 text-rose-600 border border-rose-200 text-xs font-semibold flex items-center gap-1"
                          >
                            <X className="w-4 h-4" />
                            Decline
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
                <h2 className="text-xl font-bold text-slate-900">CSV Bulk Inventory Sync</h2>
                <p className="text-xs text-slate-500 mt-1">
                  Upload a CSV file to bulk-import new SKUs, update stock quantities, and assign racks &amp; shelf levels automatically.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="bg-white rounded-2xl border-2 border-dashed border-slate-300 hover:border-indigo-400 transition-colors p-6 flex flex-col items-center justify-center text-center">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-3">
                    <Upload className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm">Upload Product CSV</h3>
                  <p className="text-xs text-slate-500 mt-1 mb-4">
                    Matching SKUs update in place; new SKUs are placed directly onto their assigned racks.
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
                    className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold shadow-xs flex items-center gap-2"
                  >
                    <FileSpreadsheet className="w-4 h-4" />
                    Choose .CSV File
                  </button>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200/90 p-6 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                      <Info className="w-4 h-4 text-indigo-600" />
                      Supported CSV Columns
                    </h3>
                    <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                      Headers supported: <code className="bg-slate-100 px-1.5 py-0.5 rounded">SKU</code>,{' '}
                      <code className="bg-slate-100 px-1.5 py-0.5 rounded">Name</code>,{' '}
                      <code className="bg-slate-100 px-1.5 py-0.5 rounded">Category</code>,{' '}
                      <code className="bg-slate-100 px-1.5 py-0.5 rounded">Quantity</code>,{' '}
                      <code className="bg-slate-100 px-1.5 py-0.5 rounded">Rack</code>, and{' '}
                      <code className="bg-slate-100 px-1.5 py-0.5 rounded">ShelfLevel</code>.
                    </p>
                  </div>

                  <div className="space-y-2.5 mt-5">
                    <button
                      onClick={downloadSampleCSV}
                      className="w-full py-2.5 px-3 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-semibold flex items-center justify-center gap-2"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Download Sample Template
                    </button>
                    <button
                      onClick={exportInventoryCSV}
                      className="w-full py-2.5 px-3 bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 rounded-xl text-xs font-semibold flex items-center justify-center gap-2"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Export Current Inventory
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ----------------------------------------------------------------------
            TAB 5: ADMIN STAFF ACCESS & SYSTEM SETTINGS
        ---------------------------------------------------------------------- */}
        {activeTab === 'access' && isAdmin && (
          <div className="flex-1 overflow-auto p-4 sm:p-8">
            <div className="max-w-2xl mx-auto space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Floor Staff Access &amp; Settings</h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Manage credentials for Floor Staff accounts (view-only map, SKU search, and empty-stock reporting).
                  </p>
                </div>

                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border bg-slate-100 text-slate-600 border-slate-200">
                  <HardDrive className="w-3.5 h-3.5 text-slate-500" />
                  <span>Local Browser Storage</span>
                </div>
              </div>

              <form
                onSubmit={handleSaveStaffCredentials}
                className="bg-white rounded-2xl border border-slate-200/90 p-6 space-y-4 shadow-2xs"
              >
                <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <Users className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">Floor Staff Login Credentials</h3>
                    <p className="text-xs text-slate-500">
                      Saved locally in this browser for Floor Staff sign-in.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Staff Username
                    </label>
                    <input
                      type="text"
                      value={staffUserDraft}
                      onChange={(e) => setStaffUserDraft(e.target.value)}
                      className="w-full px-3.5 py-2 bg-white border border-slate-300 rounded-xl text-sm text-slate-900 focus:outline-none focus:border-indigo-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Staff Password
                    </label>
                    <input
                      type="text"
                      value={staffPassDraft}
                      onChange={(e) => setStaffPassDraft(e.target.value)}
                      className="w-full px-3.5 py-2 bg-white border border-slate-300 rounded-xl text-sm text-slate-900 font-mono focus:outline-none focus:border-indigo-600"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end pt-2">
                  <button
                    type="submit"
                    className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold shadow-2xs"
                  >
                    Save Staff Credentials
                  </button>
                </div>
              </form>

              <div className="bg-white rounded-2xl border border-slate-200/90 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Reset Floorplan &amp; Sample Data</h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Restore the default rack blueprint and initial sample SKUs.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={resetAllDemoData}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold flex items-center gap-1.5 shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset Blueprint
                </button>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200/90 p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">Saved Layouts</h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Select a saved layout snapshot to restore its racks, shelves, and products.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setSaveLayoutModal({
                        open: true,
                        name: `Layout ${savedLayouts.length + 1}`,
                      })
                    }
                    className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Save Current Layout
                  </button>
                </div>

                {savedLayouts.length === 0 ? (
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-500 text-center">
                    No saved layouts yet. Use <strong>Save Layout</strong> on the map to store a snapshot with all products.
                  </div>
                ) : (
                  <div className="divide-y divide-slate-100 border border-slate-200/80 rounded-xl overflow-hidden">
                    {savedLayouts.map((layout) => (
                      <div
                        key={layout.id}
                        className="p-3.5 bg-white hover:bg-slate-50/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div>
                          <div className="text-xs font-bold text-slate-900">{layout.name}</div>
                          <div className="text-[11px] text-slate-500 mt-0.5">
                            Saved {new Date(layout.savedAt).toLocaleString()} •{' '}
                            {(layout.elements || []).filter((e) => e.type === 'rack').length} racks •{' '}
                            {(layout.inventory || []).length} products
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleApplySavedLayout(layout)}
                            className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold"
                          >
                            Select Layout
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteSavedLayout(layout.id)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                            title="Delete Saved Layout"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ========================================================================
          MODAL: SAVE NAMED LAYOUT SNAPSHOT (ADMIN)
      ======================================================================== */}
      {saveLayoutModal.open && isAdmin && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-md overflow-hidden">
            <div className="px-5 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                Save Layout &amp; Products
              </h3>
              <button
                type="button"
                onClick={() => setSaveLayoutModal({ open: false, name: '' })}
                className="text-slate-400 hover:text-slate-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSaveNamedLayout} className="p-5 space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1.5">
                  Layout Name
                </label>
                <input
                  type="text"
                  autoFocus
                  value={saveLayoutModal.name}
                  onChange={(e) => setSaveLayoutModal((p) => ({ ...p, name: e.target.value }))}
                  placeholder="e.g., Main Floor Layout v1"
                  className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm text-slate-900 focus:outline-none focus:border-indigo-600"
                />
              </div>
              <p className="text-slate-500">
                Saves all floorplan elements, shelves, reference overlay settings, and current product assignments to <strong>Staff Access &amp; Settings</strong>.
              </p>
              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSaveLayoutModal({ open: false, name: '' })}
                  className="px-4 py-2 rounded-xl font-semibold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold shadow-2xs"
                >
                  Save to Settings
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================
          MODAL: MULTI-SELECT PRODUCTS FOR SHELF LEVEL (ADMIN)
      ======================================================================== */}
      {shelfAssignModal.open && isAdmin && (
        <ShelfProductsPickerModal
          rack={elements.find((e) => e.id === shelfAssignModal.rackId)}
          shelfLevel={shelfAssignModal.shelfLevel}
          inventory={inventory}
          elements={elements}
          onClose={() => setShelfAssignModal({ open: false, rackId: '', shelfLevel: 1 })}
          onConfirm={(selectedIds) =>
            handleConfirmMultiShelfAssign(
              selectedIds,
              shelfAssignModal.rackId,
              shelfAssignModal.shelfLevel
            )
          }
        />
      )}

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
            setProductModal({
              open: false,
              mode: 'add',
              product: null,
              presetRackId: '',
              presetShelf: 1,
            })
          }
          onSave={handleSaveProduct}
        />
      )}

      {/* ========================================================================
          MODAL: REQUEST EMPTY STOCK (STAFF & ADMIN)
      ======================================================================== */}
      {depletionModal.open && depletionModal.product && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-md overflow-hidden">
            <div className="px-5 py-4 bg-rose-50/80 border-b border-rose-100 flex items-center justify-between">
              <div className="flex items-center gap-2 text-rose-800 font-bold text-sm">
                <AlertTriangle className="w-4.5 h-4.5 text-rose-600" />
                <span>Report Empty Shelf / Zero Stock</span>
              </div>
              <button
                onClick={() => setDepletionModal({ open: false, product: null, note: '' })}
                className="text-slate-400 hover:text-slate-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={submitDepletionRequest} className="p-5 space-y-4">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs space-y-1">
                <div className="font-bold text-slate-900 font-mono">
                  {depletionModal.product.sku}
                </div>
                <div className="text-slate-700 font-medium">{depletionModal.product.name}</div>
                <div className="text-slate-500">
                  Location:{' '}
                  <strong>
                    {elements.find((e) => e.id === depletionModal.product.rackId)?.name ||
                      'Unassigned'}
                  </strong>{' '}
                  • Shelf {depletionModal.product.shelfLevel} (Current Qty:{' '}
                  {depletionModal.product.quantity})
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Operator Note (Optional)
                </label>
                <textarea
                  rows="3"
                  value={depletionModal.note}
                  onChange={(e) => setDepletionModal((p) => ({ ...p, note: e.target.value }))}
                  placeholder="e.g., Last box picked; shelf bin is now completely empty."
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs focus:outline-none focus:border-rose-500"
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
                  className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold shadow-2xs"
                >
                  Submit Empty Request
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
// MULTI-SELECT PRODUCT PICKER MODAL FOR SHELF LEVELS (ADMIN)
// ============================================================================

function ShelfProductsPickerModal({
  rack,
  shelfLevel,
  inventory,
  elements,
  onClose,
  onConfirm,
}) {
  const [query, setQuery] = useState('');
  const [selectedIds, setSelectedIds] = useState(() =>
    inventory
      .filter((item) => item.rackId === rack?.id && Number(item.shelfLevel) === Number(shelfLevel))
      .map((item) => item.id)
  );

  const filteredProducts = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return inventory;
    return inventory.filter(
      (item) =>
        item.sku.toLowerCase().includes(q) ||
        item.name.toLowerCase().includes(q) ||
        (item.category && item.category.toLowerCase().includes(q)) ||
        (item.barcode && item.barcode.toLowerCase().includes(q))
    );
  }, [inventory, query]);

  const toggleProduct = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]
    );
  };

  const shelfDisplay =
    rack?.shelfNames?.[shelfLevel] || `Level ${shelfLevel}`;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-2xl max-h-[85vh] flex flex-col overflow-hidden">
        <div className="px-5 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-3">
          <div>
            <h3 className="font-bold text-slate-900 text-sm sm:text-base">
              Select Products for {rack?.name || 'Rack'} • {shelfDisplay}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Choose one or more products from your catalog and confirm to place them on this shelf.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 p-1 rounded-lg"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-5 py-3 border-b border-slate-100 bg-white flex flex-wrap items-center justify-between gap-2">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products by SKU, name, or category..."
              className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-indigo-500 focus:bg-white"
            />
          </div>
          <span className="text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2.5 py-1 rounded-lg">
            {selectedIds.length} selected
          </span>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-slate-100 px-5">
          {filteredProducts.length === 0 ? (
            <div className="py-10 text-center text-xs text-slate-400">
              No products match "{query}".
            </div>
          ) : (
            filteredProducts.map((item) => {
              const checked = selectedIds.includes(item.id);
              const currentRack = elements.find((el) => el.id === item.rackId);
              const st = getStockStatus(item.quantity, item.minStock);

              return (
                <label
                  key={item.id}
                  className={`py-3 flex items-center justify-between gap-3 cursor-pointer transition-colors ${
                    checked ? 'bg-indigo-50/50 -mx-5 px-5' : 'hover:bg-slate-50/70'
                  }`}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleProduct(item.id)}
                      className="mt-1 w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs font-bold text-slate-900 font-mono">
                          {item.sku}
                        </span>
                        <span
                          className={`text-[10px] font-bold px-1.5 py-0.2 rounded border ${st.badge}`}
                        >
                          {item.quantity} units
                        </span>
                        {currentRack && (
                          <span className="text-[10px] text-slate-500 bg-slate-100 px-2 py-0.2 rounded">
                            Currently: {currentRack.name} (Lvl {item.shelfLevel})
                          </span>
                        )}
                      </div>
                      <div className="text-xs font-medium text-slate-800 truncate mt-0.5">
                        {item.name}
                      </div>
                    </div>
                  </div>
                </label>
              );
            })
          )}
        </div>

        <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => onConfirm(selectedIds)}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-2xs"
          >
            Confirm ({selectedIds.length})
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// PRODUCT FORM MODAL COMPONENT (ADMIN ADD / EDIT SKU)
// ============================================================================

function ProductFormModal({ mode, product, presetRackId, presetShelf, racks, onClose, onSave }) {
  const [formData, setFormData] = useState(() => ({
    sku: product?.sku || '',
    name: product?.name || '',
    category: product?.category || 'Drinkware',
    barcode: product?.barcode || '',
    quantity: product?.quantity ?? 25,
    minStock: product?.minStock ?? 15,
    rackId: product?.rackId || presetRackId || racks[0]?.id || '',
    shelfLevel: product?.shelfLevel || presetShelf || 1,
    binCode: product?.binCode || '',
  }));

  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.sku.trim() || !formData.name.trim()) {
      setError('SKU and Product Name are required.');
      return;
    }
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-lg overflow-hidden">
        <div className="px-5 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <h3 className="font-bold text-slate-900 text-sm sm:text-base">
            {mode === 'add' ? 'Add New Warehouse Product' : `Edit Product — ${product?.sku}`}
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-700">
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4 text-xs">
          {error && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 font-semibold">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">SKU Code *</label>
              <input
                type="text"
                required
                value={formData.sku}
                onChange={(e) => setFormData((p) => ({ ...p, sku: e.target.value }))}
                placeholder="e.g., SUB-3001"
                className="w-full px-3 py-2 border border-slate-300 rounded-xl font-mono focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Category</label>
              <input
                type="text"
                value={formData.category}
                onChange={(e) => setFormData((p) => ({ ...p, category: e.target.value }))}
                placeholder="e.g., Drinkware, Apparel"
                className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Product Name *</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
              placeholder="e.g., 11oz Sublimation Ceramic Mug (Box of 36)"
              className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Stock Quantity</label>
              <input
                type="number"
                min="0"
                value={formData.quantity}
                onChange={(e) => setFormData((p) => ({ ...p, quantity: e.target.value }))}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl font-mono focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Low Stock Alert</label>
              <input
                type="number"
                min="0"
                value={formData.minStock}
                onChange={(e) => setFormData((p) => ({ ...p, minStock: e.target.value }))}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl font-mono focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Barcode / EAN</label>
              <input
                type="text"
                value={formData.barcode}
                onChange={(e) => setFormData((p) => ({ ...p, barcode: e.target.value }))}
                placeholder="Optional"
                className="w-full px-3 py-2 border border-slate-300 rounded-xl font-mono focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2 border-t border-slate-100">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Assigned Rack</label>
              <select
                value={formData.rackId}
                onChange={(e) => setFormData((p) => ({ ...p, rackId: e.target.value }))}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl bg-white focus:outline-none focus:border-indigo-500"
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
              <input
                type="number"
                min="1"
                max="10"
                value={formData.shelfLevel}
                onChange={(e) => setFormData((p) => ({ ...p, shelfLevel: e.target.value }))}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl font-mono focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Bin Code</label>
              <input
                type="text"
                value={formData.binCode}
                onChange={(e) => setFormData((p) => ({ ...p, binCode: e.target.value }))}
                placeholder="Auto-generated"
                className="w-full px-3 py-2 border border-slate-300 rounded-xl font-mono focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl font-semibold text-slate-600 hover:bg-slate-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold shadow-2xs"
            >
              {mode === 'add' ? 'Save & Place on Map' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
