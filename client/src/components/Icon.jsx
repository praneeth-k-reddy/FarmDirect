import {
  LayoutDashboard, Package, Sprout, Users, ShoppingBag, ShoppingCart, Wallet,
  TrendingUp, BarChart3, MapPin, Truck, Bell, Settings, Search,
  CircleUserRound, Star, Warehouse, PackagePlus, Pencil, Trash2, LogOut,
  Leaf, CheckCircle2, Clock, Shield, Boxes, ClipboardList,
  IndianRupee, AlertCircle, Info, Check, X, Plus, Minus, ArrowRight,
  ArrowLeft, Eye, Calendar, Award, Sun, Droplets, HeartHandshake, Store,
  FileText, MessageSquare, RefreshCw, Filter, SlidersHorizontal, Loader
} from 'lucide-react';

/**
 * Central icon registry — every icon used in the app is mapped here
 * so sizes, strokes and styling stay consistent everywhere.
 */
export const ICONS = {
  dashboard: LayoutDashboard,
  products: Package,
  farmers: Sprout,
  customers: Users,
  orders: ShoppingBag,
  cart: ShoppingCart,
  payments: Wallet,
  revenue: TrendingUp,
  analytics: BarChart3,
  location: MapPin,
  delivery: Truck,
  notifications: Bell,
  settings: Settings,
  search: Search,
  profile: CircleUserRound,
  reviews: Star,
  inventory: Warehouse,
  addProduct: PackagePlus,
  edit: Pencil,
  delete: Trash2,
  logout: LogOut,
  leaf: Leaf,
  check: CheckCircle2,
  clock: Clock,
  shield: Shield,
  boxes: Boxes,
  clipboard: ClipboardList,
  rupee: IndianRupee,
  alert: AlertCircle,
  info: Info,
  close: X,
  plus: Plus,
  minus: Minus,
  arrowRight: ArrowRight,
  arrowLeft: ArrowLeft,
  view: Eye,
  calendar: Calendar,
  award: Award,
  sun: Sun,
  water: Droplets,
  community: HeartHandshake,
  store: Store,
  document: FileText,
  message: MessageSquare,
  refresh: RefreshCw,
  filter: Filter,
  sliders: SlidersHorizontal,
  loading: Loader,
  truck: Truck,
};

/**
 * Icon — consistent Lucide icon rendering.
 *
 * @param {string} name    key from ICONS
 * @param {string} size    'sm' | 'md' | 'lg' | 'xl' | 'hero'
 * @param {string} color   text color class (e.g. 'text-forest')
 */
export const Icon = ({ name, size = 'md', color = '', className = '' }) => {
  const Cmp = ICONS[name];
  if (!Cmp) return null;

  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
    xl: 'w-8 h-8',
    hero: 'w-12 h-12 sm:w-14 sm:h-14',
  };

  return <Cmp className={`${sizes[size] || sizes.md} ${color} ${className}`} strokeWidth={2} />;
};

/**
 * IconBox — premium rounded icon container used on dashboard stat cards,
 * feature cards and section headers. Soft sage background, forest icon,
 * subtle shadow, hover lift.
 *
 * @param {string} name    key from ICONS
 * @param {string} size    'sm' | 'md' | 'lg' | 'xl'
 * @param {string} variant 'sage' | 'forest' | 'white' | 'glass'
 */
export const IconBox = ({ name, size = 'md', variant = 'sage', className = '' }) => {
  const Cmp = ICONS[name];
  if (!Cmp) return null;

  const boxes = {
    sm: 'w-9 h-9 rounded-xl',
    md: 'w-12 h-12 rounded-2xl',
    lg: 'w-16 h-16 rounded-2xl',
    xl: 'w-20 h-20 rounded-3xl',
  };

  const iconSizes = { sm: 'w-4 h-4', md: 'w-5 h-5', lg: 'w-7 h-7', xl: 'w-10 h-10' };

  const variants = {
    sage: 'bg-sage text-forest',
    forest: 'bg-gradient-to-br from-forest to-leaf text-white shadow-glass',
    white: 'bg-white text-forest border border-sage',
    glass: 'bg-white/85 backdrop-blur-md text-forest border border-white/50 shadow-glass-sm',
  };

  return (
    <div
      className={`${boxes[size] || boxes.md} ${variants[variant]} flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 ${className}`}
    >
      <Cmp className={iconSizes[size] || iconSizes.md} strokeWidth={2} />
    </div>
  );
};

export default Icon;
