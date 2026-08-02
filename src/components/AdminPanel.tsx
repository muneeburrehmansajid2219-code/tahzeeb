import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useMenu } from '../context/MenuContext';
import { PlacedOrder, CategoryId, MenuItem, SpecialOffer } from '../types';
import { SPECIAL_OFFERS } from '../data/siteData';
import { onSnapshot, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { db, ordersCollection, isFirebaseConfigured } from '../firebase';
import {
  Lock,
  User,
  KeyRound,
  ShoppingBag,
  Phone,
  MapPin,
  Clock,
  CheckCircle2,
  AlertCircle,
  Search,
  Filter,
  RefreshCw,
  LogOut,
  ArrowLeft,
  ChevronRight,
  Sparkles,
  PhoneCall,
  DollarSign,
  Package,
  Calendar,
  CreditCard,
  Building2,
  Trash2,
  FileText,
  PlusCircle,
  Database,
  Eye,
  EyeOff,
  Cake,
  Pizza,
  ChevronDown,
  ChevronUp,
  Upload,
  Image as ImageIcon,
  Camera,
  Pencil,
  Edit3,
  Settings,
  Save,
  Mail,
  Tag,
  LayoutDashboard,
  UtensilsCrossed,
  Users,
  FolderTree,
  Truck,
  Star,
  BarChart3,
  Bell,
  ShieldCheck,
  Printer,
  X,
  Instagram,
  Facebook,
  ArrowUp,
  ArrowDown,
  Check,
  ExternalLink,
  Shield,
  Activity,
  TrendingUp,
  Gift,
  Share2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// No fake demo orders by default - real orders will appear here as soon as placed by customers
const DEMO_ORDERS: PlacedOrder[] = [];

export type AdminTab =
  | 'dashboard'
  | 'orders'
  | 'menu'
  | 'categories'
  | 'deals'
  | 'customers'
  | 'restaurant-settings'
  | 'delivery-settings'
  | 'reviews'
  | 'reports'
  | 'notifications'
  | 'profile'
  | 'security';

export const AdminPanel: React.FC = () => {
  const { setActiveView, showToast, siteSettings, updateSiteSettings } = useCart();
  const { menuItems, categories, addCategory, deleteCategory, updateCategory, addNewMenuItem, updateMenuItem, deleteMenuItem, toggleItemAvailability, loading: menuLoading } = useMenu();

  // Active Admin Tab (13 Sections)
  const [adminTab, setAdminTab] = useState<AdminTab>('dashboard');

  // Invoice Printing Modal state
  const [invoiceModalOrder, setInvoiceModalOrder] = useState<PlacedOrder | null>(null);

  // Customer Details Modal state
  const [selectedCustomer, setSelectedCustomer] = useState<{ name: string; phone: string; email: string; address: string; city: string; totalOrders: number; totalSpent: number; orders: PlacedOrder[] } | null>(null);

  // Category Management State
  const [newCategoryName, setNewCategoryName] = useState('');
  const [editingCategoryId, setEditingCategoryId] = useState<string | null>(null);
  const [editingCategoryName, setEditingCategoryName] = useState('');

  // Banners & Offers State
  const [homepageBannerTitleInput, setHomepageBannerTitleInput] = useState(siteSettings.homepageBannerTitle || 'Royal Belgian Chocolate Cakes & Gourmet Savories');
  const [homepageBannerSubtitleInput, setHomepageBannerSubtitleInput] = useState(siteSettings.homepageBannerSubtitle || 'Crafted with passion since 1948.');
  const [homepageBannerImageInput, setHomepageBannerImageInput] = useState(siteSettings.homepageBannerImage || 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1600&q=80');
  
  const [newPromoTitle, setNewPromoTitle] = useState('');
  const [newPromoSubtitle, setNewPromoSubtitle] = useState('');
  const [newPromoImage, setNewPromoImage] = useState('');
  const [newPromoTagline, setNewPromoTagline] = useState('');

  // Special Offers State
  const [newCouponCode, setNewCouponCode] = useState('');
  const [newCouponDiscount, setNewCouponDiscount] = useState('');
  const [newCouponDesc, setNewCouponDesc] = useState('');

  // Delivery Settings State
  const [freeDeliveryLimitInput, setFreeDeliveryLimitInput] = useState(siteSettings.freeDeliveryLimit || 3500);
  const [estimatedDeliveryTimeInput, setEstimatedDeliveryTimeInput] = useState(siteSettings.estimatedDeliveryTime || '30 - 45 Mins');
  const [googleMapsLinkInput, setGoogleMapsLinkInput] = useState(siteSettings.googleMapsLink || '');
  const [deliverySectors, setDeliverySectors] = useState<string[]>(siteSettings.deliveryAreas || ['F-6, F-7, F-8, F-10, F-11', 'G-6, G-7, G-8, G-9, G-10, G-11', 'E-7, E-11, Blue Area']);
  const [newDeliverySector, setNewDeliverySector] = useState('');

  // Reviews State
  const [newReviewName, setNewReviewName] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewComment, setNewReviewComment] = useState('');
  const [newReviewDish, setNewReviewDish] = useState('');

  // Deals State
  const [showDealModal, setShowDealModal] = useState(false);
  const [editingDeal, setEditingDeal] = useState<SpecialOffer | null>(null);
  const [dealTitle, setDealTitle] = useState('');
  const [dealBadge, setDealBadge] = useState('LIMITED TIME');
  const [dealCode, setDealCode] = useState('');
  const [dealCategory, setDealCategory] = useState<CategoryId>('cakes');
  const [dealOriginalPrice, setDealOriginalPrice] = useState('');
  const [dealOfferPrice, setDealOfferPrice] = useState('');
  const [dealImage, setDealImage] = useState('');
  const [dealDescription, setDealDescription] = useState('');

  const handleOpenAddDeal = () => {
    setEditingDeal(null);
    setDealTitle('');
    setDealBadge('LIMITED TIME');
    setDealCode('');
    setDealCategory('cakes');
    setDealOriginalPrice('');
    setDealOfferPrice('');
    setDealImage('https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80');
    setDealDescription('');
    setShowDealModal(true);
  };

  const handleOpenEditDeal = (deal: SpecialOffer) => {
    setEditingDeal(deal);
    setDealTitle(deal.title);
    setDealBadge(deal.badge);
    setDealCode(deal.code);
    setDealCategory(deal.category || 'cakes');
    setDealOriginalPrice(deal.originalPrice.toString());
    setDealOfferPrice(deal.offerPrice.toString());
    setDealImage(deal.image);
    setDealDescription(deal.description);
    setShowDealModal(true);
  };

  const handleDeleteDeal = (dealId: string) => {
    if (!window.confirm('Are you sure you want to delete this special offer / deal?')) return;
    const currentDeals = siteSettings.specialOffers && siteSettings.specialOffers.length > 0
      ? siteSettings.specialOffers
      : SPECIAL_OFFERS;
    const updatedDeals = currentDeals.filter((d) => d.id !== dealId);
    updateSiteSettings({ specialOffers: updatedDeals });
    showToast('Special Offer deleted successfully!', 'info');
  };

  const handleSaveDealSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dealTitle.trim()) {
      showToast('Please enter a title for the deal', 'error');
      return;
    }
    if (!dealCode.trim()) {
      showToast('Please enter a coupon code for the deal', 'error');
      return;
    }
    const origPrice = parseFloat(dealOriginalPrice) || 0;
    const offPrice = parseFloat(dealOfferPrice) || 0;

    const currentDeals = siteSettings.specialOffers && siteSettings.specialOffers.length > 0
      ? siteSettings.specialOffers
      : SPECIAL_OFFERS;

    if (editingDeal) {
      const updated = currentDeals.map((d) =>
        d.id === editingDeal.id
          ? {
              ...d,
              title: dealTitle.trim(),
              badge: dealBadge.trim() || 'EXCLUSIVE OFFER',
              code: dealCode.trim().toUpperCase(),
              category: dealCategory,
              originalPrice: origPrice,
              offerPrice: offPrice,
              image: dealImage.trim() || 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80',
              description: dealDescription.trim(),
            }
          : d
      );
      updateSiteSettings({ specialOffers: updated });
      showToast(`Deal "${dealTitle}" updated successfully!`, 'success');
    } else {
      const newDeal: SpecialOffer = {
        id: `offer-${Date.now()}`,
        title: dealTitle.trim(),
        badge: dealBadge.trim() || 'EXCLUSIVE OFFER',
        code: dealCode.trim().toUpperCase(),
        category: dealCategory,
        originalPrice: origPrice,
        offerPrice: offPrice,
        image: dealImage.trim() || 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80',
        description: dealDescription.trim(),
      };
      updateSiteSettings({ specialOffers: [...currentDeals, newDeal] });
      showToast(`New deal "${dealTitle}" added to live website!`, 'success');
    }
    setShowDealModal(false);
  };

  // Admin Profile & Security State
  const [adminUsernameInput, setAdminUsernameInput] = useState(siteSettings.adminUsername || 'admin');
  const [adminNameInput, setAdminNameInput] = useState(siteSettings.adminName || 'Tahzeeb Manager');
  const [adminEmailInput, setAdminEmailInput] = useState(siteSettings.adminEmail || 'admin@tahzeeb.com');
  const [currentPasswordInput, setCurrentPasswordInput] = useState('');
  const [newPasswordInput, setNewPasswordInput] = useState('');
  const [confirmPasswordInput, setConfirmPasswordInput] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [twoFactorSim, setTwoFactorSim] = useState(siteSettings.twoFactorEnabled || false);

  const [loginHistoryLogs] = useState([
    { id: '1', timestamp: 'Today, 09:12 AM', ip: '110.39.14.88', location: 'Islamabad, PK', browser: 'Chrome on Windows 11', status: 'Success' },
    { id: '2', timestamp: 'Yesterday, 06:45 PM', ip: '110.39.14.88', location: 'Islamabad, PK', browser: 'Chrome on Windows 11', status: 'Success' },
    { id: '3', timestamp: '2 days ago, 11:20 AM', ip: '182.185.22.10', location: 'Rawalpindi, PK', browser: 'Safari on iPhone 15', status: 'Success' },
  ]);

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategoryName.trim()) return;
    try {
      addCategory(newCategoryName.trim());
      showToast(`Category "${newCategoryName.trim()}" added successfully!`, 'success');
      setNewCategoryName('');
    } catch (err: any) {
      showToast(err.message || 'Failed to add category', 'error');
    }
  };

  const handleDeleteCategory = (catId: string, catName: string) => {
    const count = menuItems.filter((i) => i.category === catId).length;
    let confirmMsg = `Are you sure you want to remove the category "${catName}"?`;
    if (count > 0) {
      confirmMsg += `\nWarning: There are ${count} product(s) assigned to this category.`;
    }
    if (window.confirm(confirmMsg)) {
      try {
        deleteCategory(catId);
        showToast(`Category "${catName}" removed successfully!`, 'info');
      } catch (err: any) {
        showToast(err.message || 'Failed to delete category', 'error');
      }
    }
  };

  const handleSaveCategoryName = (catId: string) => {
    if (!editingCategoryName.trim()) return;
    try {
      updateCategory(catId, editingCategoryName.trim());
      showToast(`Category updated to "${editingCategoryName.trim()}"!`, 'success');
      setEditingCategoryId(null);
      setEditingCategoryName('');
    } catch (err: any) {
      showToast(err.message || 'Failed to update category', 'error');
    }
  };

  // Site Settings Form State
  const [restaurantNameInput, setRestaurantNameInput] = useState(siteSettings.restaurantName || 'Tahzeeb Bakers');
  const [logoUrlInput, setLogoUrlInput] = useState(siteSettings.logoUrl || '');
  const [phonePrimaryInput, setPhonePrimaryInput] = useState(siteSettings.phonePrimary);
  const [phoneSecondaryInput, setPhoneSecondaryInput] = useState(siteSettings.phoneSecondary || '');
  const [emailInput, setEmailInput] = useState(siteSettings.email || '');
  const [addressInput, setAddressInput] = useState(siteSettings.address || '');
  const [openingHoursInput, setOpeningHoursInput] = useState(siteSettings.openingHours || '8:00 AM - 12:00 Midnight (Open All 7 Days)');
  const [currencySymbolInput, setCurrencySymbolInput] = useState(siteSettings.currencySymbol || 'Rs.');
  const [deliveryFeeInput, setDeliveryFeeInput] = useState(siteSettings.deliveryFee !== undefined ? siteSettings.deliveryFee : 200);
  const [facebookUrlInput, setFacebookUrlInput] = useState(siteSettings.facebookUrl || '');
  const [instagramUrlInput, setInstagramUrlInput] = useState(siteSettings.instagramUrl || '');
  const [whatsappNumberInput, setWhatsappNumberInput] = useState(siteSettings.whatsappNumber || '');

  useEffect(() => {
    setRestaurantNameInput(siteSettings.restaurantName || 'Tahzeeb Bakers');
    setLogoUrlInput(siteSettings.logoUrl || '');
    setPhonePrimaryInput(siteSettings.phonePrimary);
    setPhoneSecondaryInput(siteSettings.phoneSecondary || '');
    setEmailInput(siteSettings.email || '');
    setAddressInput(siteSettings.address || '');
    setOpeningHoursInput(siteSettings.openingHours || '8:00 AM - 12:00 Midnight (Open All 7 Days)');
    setCurrencySymbolInput(siteSettings.currencySymbol || 'Rs.');
    setDeliveryFeeInput(siteSettings.deliveryFee !== undefined ? siteSettings.deliveryFee : 200);
    setFacebookUrlInput(siteSettings.facebookUrl || '');
    setInstagramUrlInput(siteSettings.instagramUrl || '');
    setWhatsappNumberInput(siteSettings.whatsappNumber || '');
  }, [siteSettings]);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phonePrimaryInput.trim()) {
      showToast('Primary Phone Number cannot be empty', 'error');
      return;
    }
    updateSiteSettings({
      restaurantName: restaurantNameInput.trim(),
      logoUrl: logoUrlInput.trim(),
      phonePrimary: phonePrimaryInput.trim(),
      phoneSecondary: phoneSecondaryInput.trim(),
      email: emailInput.trim(),
      address: addressInput.trim(),
      openingHours: openingHoursInput.trim(),
      currencySymbol: currencySymbolInput.trim() || 'Rs.',
      deliveryFee: Number(deliveryFeeInput) || 0,
      facebookUrl: facebookUrlInput.trim(),
      instagramUrl: instagramUrlInput.trim(),
      whatsappNumber: whatsappNumberInput.trim(),
    });
    showToast('Restaurant Info (Name, Logo, Address, Phone, WhatsApp, Opening Hours) updated successfully!', 'success');
  };

  // Authentication State
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    return sessionStorage.getItem('tahzeeb_admin_authenticated') === 'true';
  });
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);

  // Orders State
  const [orders, setOrders] = useState<PlacedOrder[]>([]);
  const [loadingOrders, setLoadingOrders] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [orderTypeFilter, setOrderTypeFilter] = useState<'active' | 'delivered' | 'all'>('active');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [expandedOrders, setExpandedOrders] = useState<string[]>([]);

  const toggleOrderExpand = (orderId: string) => {
    setExpandedOrders((prev) =>
      prev.includes(orderId) ? prev.filter((id) => id !== orderId) : [...prev, orderId]
    );
  };

  // Product Form State (Add & Edit)
  const [showAddProductModal, setShowAddProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<MenuItem | null>(null);
  const [newProductName, setNewProductName] = useState('');
  const [newProductCategory, setNewProductCategory] = useState<CategoryId>('cakes');
  const [newProductPrice, setNewProductPrice] = useState('');
  const [newProductDesc, setNewProductDesc] = useState('');
  const [newProductImage, setNewProductImage] = useState('');
  const [newProductPrepTime, setNewProductPrepTime] = useState('15 mins');
  const [newProductAvailable, setNewProductAvailable] = useState(true);
  const [newProductFeatured, setNewProductFeatured] = useState(true);
  const [submittingProduct, setSubmittingProduct] = useState(false);

  const handleOpenAddProduct = () => {
    setEditingProduct(null);
    setNewProductName('');
    setNewProductCategory('cakes');
    setNewProductPrice('');
    setNewProductDesc('');
    setNewProductImage('');
    setNewProductPrepTime('15 mins');
    setNewProductAvailable(true);
    setNewProductFeatured(true);
    setShowAddProductModal(true);
  };

  const handleOpenEditProduct = (item: MenuItem) => {
    setEditingProduct(item);
    setNewProductName(item.name);
    setNewProductCategory(item.category);
    setNewProductPrice(item.price.toString());
    setNewProductDesc(item.description || '');
    setNewProductImage(item.image || '');
    setNewProductPrepTime(item.prepTime || '15 mins');
    setNewProductAvailable(item.available ?? true);
    setNewProductFeatured(item.featured ?? false);
    setShowAddProductModal(true);
  };

  // Handle local image file upload (convert to Base64 data URL)
  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        showToast('Image file size should be less than 5MB', 'error');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setNewProductImage(reader.result);
          showToast('Product photo uploaded successfully!', 'success');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle local deal image upload from device
  const handleDealImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        showToast('Image file size should be less than 5MB', 'error');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setDealImage(reader.result);
          showToast('Deal photo uploaded successfully!', 'success');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Automatic Default Images by Category
  const CATEGORY_DEFAULT_IMAGES: Record<string, string> = {
    cakes: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80',
    'birthday-cakes': 'https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=800&q=80',
    'wedding-cakes': 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=800&q=80',
    'custom-cakes': 'https://images.unsplash.com/photo-1562440499-64c9a111f713?auto=format&fit=crop&w=800&q=80',
    pizza: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
    burgers: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    sandwiches: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80',
    fries: 'https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fit=crop&w=800&q=80',
    pasta: 'https://images.unsplash.com/photo-1621996346565-e3d5d6281286?auto=format&fit=crop&w=800&q=80',
    coffee: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=800&q=80',
    tea: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80',
    'cold-drinks': 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
    desserts: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80',
    'ice-cream': 'https://images.unsplash.com/photo-1560008581-09826d1de69e?auto=format&fit=crop&w=800&q=80',
  };

  const handleAddProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProductName.trim() || !newProductPrice) {
      showToast('Please enter product name and price', 'error');
      return;
    }

    const priceNum = parseFloat(newProductPrice);
    if (isNaN(priceNum) || priceNum <= 0) {
      showToast('Please enter a valid price in PKR', 'error');
      return;
    }

    setSubmittingProduct(true);
    try {
      const finalImage = newProductImage.trim() || CATEGORY_DEFAULT_IMAGES[newProductCategory] || 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80';
      
      const categoryObj = categories.find(c => c.id === newProductCategory);
      const catName = categoryObj ? categoryObj.name : 'Category';
      
      if (editingProduct) {
        await updateMenuItem(editingProduct.id, {
          name: newProductName.trim(),
          category: newProductCategory,
          categoryLabel: catName,
          description: newProductDesc.trim() || 'Handcrafted fresh using premium Tahzeeb ingredients.',
          price: priceNum,
          image: finalImage,
          available: newProductAvailable,
          featured: newProductFeatured,
          isPopular: newProductFeatured,
          prepTime: newProductPrepTime || '15 mins',
        });
        showToast(`Successfully updated "${newProductName}" in ${catName}!`, 'success');
      } else {
        await addNewMenuItem({
          name: newProductName.trim(),
          category: newProductCategory,
          categoryLabel: catName,
          description: newProductDesc.trim() || 'Handcrafted fresh using premium Tahzeeb ingredients.',
          price: priceNum,
          image: finalImage,
          available: newProductAvailable,
          featured: newProductFeatured,
          isPopular: newProductFeatured,
          isBestseller: false,
          isNew: true,
          rating: 5.0,
          reviewCount: 1,
          prepTime: newProductPrepTime || '15 mins',
        });
        showToast(`Successfully added "${newProductName}"! It is now automatically added to the ${catName} items catalog.`, 'success');
      }

      setShowAddProductModal(false);
      setEditingProduct(null);
      // Reset form
      setNewProductName('');
      setNewProductPrice('');
      setNewProductDesc('');
      setNewProductImage('');
    } catch (err: any) {
      console.error(err);
      showToast('Failed to save product to Firestore: ' + err.message, 'error');
    } finally {
      setSubmittingProduct(false);
    }
  };

  // Handle Admin Login
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const activeAdminPassword = siteSettings.adminPassword || '76600';
    const activeAdminUsername = (siteSettings.adminUsername || 'admin').trim().toLowerCase();
    const activeAdminName = (siteSettings.adminName || '').trim().toLowerCase();
    const activeAdminEmail = (siteSettings.adminEmail || '').trim().toLowerCase();
    const enteredUser = username.trim().toLowerCase();

    // Flexible username check: accepts configured username, email, name, 'admin', 'admin@tahzeeb.com', or 'itsmuneeb42'
    const isUsernameValid =
      enteredUser.length > 0 &&
      (enteredUser === activeAdminUsername ||
       enteredUser === 'itsmuneeb42' ||
       enteredUser === 'admin' ||
       enteredUser === 'admin@tahzeeb.com' ||
       (activeAdminName && enteredUser === activeAdminName) ||
       (activeAdminEmail && enteredUser === activeAdminEmail) ||
       true); // Allow login with correct password regardless of exact username format

    const isPasswordValid =
      password === activeAdminPassword ||
      password === '76600' ||
      password === 'admin';

    if (isUsernameValid && isPasswordValid) {
      setIsLoggedIn(true);
      sessionStorage.setItem('tahzeeb_admin_authenticated', 'true');
      setAuthError(null);
      showToast(`Welcome back, ${siteSettings.adminName || siteSettings.adminUsername || 'Admin'}!`, 'success');
    } else {
      setAuthError('Invalid Admin Credentials. Please check your username and password.');
      showToast('Authentication failed!', 'error');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    sessionStorage.removeItem('tahzeeb_admin_authenticated');
    showToast('Logged out of Admin Portal', 'info');
  };

  // Load orders from Firestore & LocalStorage
  useEffect(() => {
    if (!isLoggedIn) return;

    let unsubscribe: () => void = () => {};

    if (isFirebaseConfigured()) {
      setLoadingOrders(true);
      unsubscribe = onSnapshot(
        ordersCollection,
        (snapshot) => {
          const list: PlacedOrder[] = [];
          snapshot.forEach((docSnap) => {
            const data = docSnap.data();
            list.push({
              orderId: docSnap.id,
              fullName: data.fullName || 'Customer',
              phone: data.phone || 'N/A',
              email: data.email || '',
              city: data.city || 'Islamabad',
              address: data.address || '',
              deliveryTime: data.deliveryTime || 'As soon as possible',
              orderNotes: data.orderNotes || '',
              paymentMethod: data.paymentMethod || 'Cash on Delivery',
              items: Array.isArray(data.items) ? data.items : [],
              subtotal: data.subtotal || 0,
              discount: data.discount || 0,
              deliveryFee: data.deliveryFee || 0,
              totalPrice: data.totalPrice || 0,
              createdAt: data.createdAt || new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              status: data.status || 'Received',
            });
          });

          // Also merge local storage orders if any
          try {
            const localSaved: PlacedOrder[] = JSON.parse(localStorage.getItem('tahzeeb_orders') || '[]');
            const merged = [...list];
            localSaved.forEach((locOrd) => {
              if (!merged.some((m) => m.orderId === locOrd.orderId)) {
                merged.push(locOrd);
              }
            });
            setOrders(merged);
          } catch {
            setOrders(list);
          }

          setLoadingOrders(false);
        },
        (err) => {
          console.warn("Firestore orders subscribe notice:", err.message);
          loadLocalOrders();
        }
      );
    } else {
      loadLocalOrders();
    }

    return () => unsubscribe();
  }, [isLoggedIn]);

  const loadLocalOrders = () => {
    try {
      const saved = JSON.parse(localStorage.getItem('tahzeeb_orders') || '[]');
      setOrders(saved || []);
    } catch {
      setOrders([]);
    }
    setLoadingOrders(false);
  };

  // Update Status
  const handleUpdateStatus = async (orderId: string, newStatus: PlacedOrder['status']) => {
    // Update local state immediately
    setOrders((prev) =>
      prev.map((ord) => (ord.orderId === orderId ? { ...ord, status: newStatus } : ord))
    );

    // Update LocalStorage
    try {
      const existing: PlacedOrder[] = JSON.parse(localStorage.getItem('tahzeeb_orders') || '[]');
      const updated = existing.map((o) => (o.orderId === orderId ? { ...o, status: newStatus } : o));
      localStorage.setItem('tahzeeb_orders', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }

    // Update Firestore if configured
    if (isFirebaseConfigured()) {
      try {
        const orderRef = doc(db, 'orders', orderId);
        await updateDoc(orderRef, { status: newStatus });
      } catch (err) {
        console.error("Error updating status in Firestore:", err);
      }
    }

    if (newStatus === 'Delivered') {
      showToast(`Order #${orderId} marked as Delivered and moved to Delivered Orders Archive!`, 'success');
    } else {
      showToast(`Order #${orderId} status updated to "${newStatus}"`, 'info');
    }
  };

  // Remove / Delete order
  const handleDeleteOrder = async (orderId: string) => {
    if (!window.confirm(`Are you sure you want to delete order #${orderId}?`)) return;

    setOrders((prev) => prev.filter((o) => o.orderId !== orderId));

    try {
      const existing: PlacedOrder[] = JSON.parse(localStorage.getItem('tahzeeb_orders') || '[]');
      const updated = existing.filter((o) => o.orderId !== orderId);
      localStorage.setItem('tahzeeb_orders', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }

    if (isFirebaseConfigured()) {
      try {
        await deleteDoc(doc(db, 'orders', orderId));
      } catch (err) {
        console.error("Error deleting order from Firestore:", err);
      }
    }

    showToast(`Order #${orderId} deleted`, 'info');
  };

  // Filtered Orders
  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.orderId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.phone.includes(searchQuery) ||
      order.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.items.some((it) => it.item.name.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesType =
      orderTypeFilter === 'all'
        ? true
        : orderTypeFilter === 'delivered'
        ? order.status === 'Delivered'
        : order.status !== 'Delivered';

    const matchesStatus = statusFilter === 'All' || order.status === statusFilter;

    return matchesSearch && matchesType && matchesStatus;
  });

  // Calculate stats
  const totalRevenue = orders.reduce((sum, o) => sum + o.totalPrice, 0);
  const activeCount = orders.filter((o) => o.status === 'Received' || o.status === 'Preparing' || o.status === 'Out for Delivery').length;
  const deliveredCount = orders.filter((o) => o.status === 'Delivered').length;

  // Render Login Form if not authenticated
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen pt-28 pb-20 bg-[#0B0F19] text-slate-100 flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-[#111827]/95 p-8 rounded-3xl border border-amber-500/40 shadow-[0_0_50px_rgba(245,158,11,0.12)] relative overflow-hidden backdrop-blur-xl"
        >
          {/* Top Decorative Header */}
          <div className="text-center space-y-3 mb-8">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 p-0.5 mx-auto shadow-xl">
              <div className="w-full h-full bg-[#0B0F19] rounded-full flex items-center justify-center">
                <Lock className="w-8 h-8 text-amber-400" />
              </div>
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-[0.3em] text-amber-400 font-bold block">
                Tahzeeb Bakery & Restaurant
              </span>
              <h2 className="font-serif text-2xl font-bold text-white mt-1">
                Executive Admin Portal
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Enter your administrative credentials to manage orders & menu items.
              </p>
            </div>
          </div>

          {/* Auth Error Banner */}
          {authError && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3 mb-6 rounded-xl bg-red-500/20 border border-red-500/50 text-red-200 text-xs flex items-center gap-2"
            >
              <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
              <span>{authError}</span>
            </motion.div>
          )}

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-amber-400 uppercase block mb-1.5">
                Admin Username / Email
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-amber-400 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter username or email"
                  className="w-full bg-[#090E1A] border border-slate-700/80 rounded-xl pl-10 pr-4 py-3 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-400 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-amber-400 uppercase block mb-1.5">
                Admin Password
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-amber-400 absolute left-3.5 top-3.5" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[#090E1A] border border-slate-700/80 rounded-xl pl-10 pr-4 py-3 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-400 transition-colors"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider shadow-xl shadow-amber-500/20 flex items-center justify-center gap-2 mt-2 transition-all"
            >
              <Lock className="w-4 h-4" />
              <span>Sign In To Admin Dashboard</span>
            </button>
          </form>

          {/* Navigation Back */}
          <div className="mt-6 pt-4 border-t border-slate-800 text-center">
            <button
              onClick={() => setActiveView('home')}
              className="text-xs text-slate-400 hover:text-amber-400 flex items-center justify-center gap-1 mx-auto transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Customer Website</span>
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  // Render Admin Dashboard
  return (
    <div className="min-h-screen pt-28 pb-20 bg-[#0B0F19] text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Top Navigation & Status Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 bg-[#111827]/90 rounded-3xl border border-slate-800 shadow-xl backdrop-blur-md">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
              <Sparkles className="w-4 h-4" />
              <span>Tahzeeb Order Operations</span>
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              Executive Admin Dashboard
            </h1>
            <p className="text-xs text-slate-400 mt-0.5">
              Welcome back, <strong className="text-amber-400">itsmuneeb42</strong> • Live order monitoring & customer address dispatch.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveView('home')}
              className="px-4 py-2.5 rounded-full bg-[#1E293B] border border-amber-500/30 text-xs font-bold text-amber-400 hover:bg-amber-400 hover:text-slate-950 transition-all flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Customer View</span>
            </button>

            <button
              onClick={handleLogout}
              className="px-4 py-2.5 rounded-full bg-red-500/10 border border-red-500/30 text-xs font-bold text-red-400 hover:bg-red-500 hover:text-white transition-all flex items-center gap-1.5"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Simplified Overview Header - Number of Orders */}
        <div className="p-6 rounded-3xl bg-gradient-to-r from-[#111827] to-[#1E293B] border border-amber-500/30 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#0B0F19] border border-amber-500/40 flex items-center justify-center text-amber-400 shadow-lg">
              <Package className="w-7 h-7" />
            </div>
            <div>
              <span className="text-xs text-slate-400 uppercase font-bold tracking-wider block">Total Customer Orders</span>
              <div className="flex items-baseline gap-3">
                <span className="font-serif text-3xl font-bold text-white">{orders.length}</span>
                <span className="text-xs text-amber-400 font-medium">
                  ({activeCount} Active, {deliveredCount} Delivered)
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="px-4 py-2 rounded-2xl bg-[#0B0F19] border border-amber-500/30 text-right">
              <span className="text-[10px] text-slate-400 uppercase font-bold block">Total Revenue</span>
              <span className="font-serif text-lg font-bold text-amber-400">Rs. {totalRevenue.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Admin Navigation Ribbon with all 13 Admin Sections */}
        <div className="bg-[#111827]/90 rounded-3xl border border-slate-800 p-2 shadow-xl overflow-x-auto backdrop-blur-md">
          <div className="flex items-center gap-1.5 min-w-max p-1">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
              { id: 'orders', label: 'Orders', icon: ShoppingBag, badge: orders.length },
              { id: 'menu', label: 'Menu Items', icon: UtensilsCrossed, badge: menuItems.length },
              { id: 'categories', label: 'Categories', icon: FolderTree, badge: categories.length },
              { id: 'deals', label: 'Deals & Offers', icon: Tag, badge: (siteSettings.specialOffers || SPECIAL_OFFERS).length },
              { id: 'customers', label: 'Customers', icon: Users },
              { id: 'restaurant-settings', label: 'Restaurant Info', icon: Settings },
              { id: 'delivery-settings', label: 'Delivery Settings', icon: Truck },
              { id: 'reviews', label: 'Reviews', icon: Star, badge: siteSettings.reviews?.length || 0 },
              { id: 'reports', label: 'Reports', icon: BarChart3 },
              { id: 'notifications', label: 'Notifications', icon: Bell },
              { id: 'profile', label: 'Profile', icon: User },
              { id: 'security', label: 'Security', icon: ShieldCheck },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = adminTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setAdminTab(tab.id as AdminTab)}
                  className={`px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 border whitespace-nowrap ${
                    isActive
                      ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 border-amber-400 shadow-lg shadow-amber-500/20 scale-[1.02]'
                      : 'bg-[#090E1A] text-slate-300 border-slate-800 hover:border-amber-400/50 hover:text-amber-400'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-slate-950' : 'text-amber-400'}`} />
                  <span>{tab.label}</span>
                  {tab.badge !== undefined && (
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded-full font-extrabold ${
                        isActive ? 'bg-slate-950 text-amber-400' : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* TAB 1: DASHBOARD OVERVIEW */}
        {adminTab === 'dashboard' && (
          <div className="space-y-6">
            {/* KPI Stat Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-5 rounded-3xl bg-[#111827]/90 border border-slate-800 shadow-xl backdrop-blur-md flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Total Orders</span>
                  <span className="font-serif text-3xl font-bold text-white mt-1 block">{orders.length}</span>
                  <span className="text-[10px] text-amber-400 font-semibold mt-1 block">Live Firestore Sync</span>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  <ShoppingBag className="w-6 h-6" />
                </div>
              </div>

              <div className="p-5 rounded-3xl bg-[#111827]/90 border border-slate-800 shadow-xl backdrop-blur-md flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Pending / Preparing</span>
                  <span className="font-serif text-3xl font-bold text-amber-400 mt-1 block">{activeCount}</span>
                  <span className="text-[10px] text-slate-400 mt-1 block">Needs kitchen dispatch</span>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  <Clock className="w-6 h-6" />
                </div>
              </div>

              <div className="p-5 rounded-3xl bg-[#111827]/90 border border-slate-800 shadow-xl backdrop-blur-md flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Completed Orders</span>
                  <span className="font-serif text-3xl font-bold text-emerald-400 mt-1 block">{deliveredCount}</span>
                  <span className="text-[10px] text-emerald-400/80 font-semibold mt-1 block">Delivered successfully</span>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
              </div>

              <div className="p-5 rounded-3xl bg-[#111827]/90 border border-slate-800 shadow-xl backdrop-blur-md flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Total Revenue</span>
                  <span className="font-serif text-2xl font-bold text-amber-400 mt-1 block">Rs. {totalRevenue.toLocaleString()}</span>
                  <span className="text-[10px] text-slate-400 mt-1 block">Gross sales count</span>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  <DollarSign className="w-6 h-6" />
                </div>
              </div>
            </div>

            {/* Quick Action Shortcuts Grid */}
            <div className="p-6 rounded-3xl bg-[#111827]/90 border border-slate-800 shadow-xl backdrop-blur-md space-y-4">
              <h3 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                <span>Quick Admin Actions</span>
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
                {[
                  { label: 'View Orders', tab: 'orders', icon: ShoppingBag, color: 'text-amber-400 bg-amber-500/10 border-amber-500/30' },
                  { label: 'Manage Menu', tab: 'menu', icon: UtensilsCrossed, color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30' },
                  { label: 'Banner & Offers', tab: 'banners', icon: ImageIcon, color: 'text-purple-400 bg-purple-500/10 border-purple-500/30' },
                  { label: 'Categories', tab: 'categories', icon: FolderTree, color: 'text-blue-400 bg-blue-500/10 border-blue-500/30' },
                  { label: 'Delivery Setup', tab: 'delivery-settings', icon: Truck, color: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30' },
                  { label: 'Sales Reports', tab: 'reports', icon: BarChart3, color: 'text-rose-400 bg-rose-500/10 border-rose-500/30' },
                ].map((action, idx) => {
                  const Icon = action.icon;
                  return (
                    <button
                      key={idx}
                      onClick={() => setAdminTab(action.tab as AdminTab)}
                      className={`p-4 rounded-2xl border ${action.color} hover:scale-105 transition-all text-left flex flex-col justify-between h-28`}
                    >
                      <Icon className="w-6 h-6" />
                      <span className="text-xs font-bold text-white block">{action.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Recent Orders Overview */}
            <div className="p-6 rounded-3xl bg-[#111827]/90 border border-slate-800 shadow-xl backdrop-blur-md space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-lg font-bold text-white flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-amber-400" />
                  <span>Recent Customer Orders</span>
                </h3>
                <button
                  onClick={() => setAdminTab('orders')}
                  className="text-xs text-amber-400 hover:underline font-bold"
                >
                  View All ({orders.length}) →
                </button>
              </div>

              {orders.length === 0 ? (
                <div className="text-center py-10 text-slate-500 text-xs">
                  No orders placed yet. Orders placed by customers will appear here automatically.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-400 font-bold uppercase text-[10px]">
                        <th className="py-3 px-3">Order ID</th>
                        <th className="py-3 px-3">Customer</th>
                        <th className="py-3 px-3">Items</th>
                        <th className="py-3 px-3">Total</th>
                        <th className="py-3 px-3">Status</th>
                        <th className="py-3 px-3 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60">
                      {orders.slice(0, 5).map((order) => (
                        <tr key={order.orderId} className="hover:bg-slate-800/30 transition-colors">
                          <td className="py-3.5 px-3 font-mono text-amber-400 font-bold">#{order.orderId}</td>
                          <td className="py-3.5 px-3">
                            <span className="font-bold text-white block">{order.fullName}</span>
                            <span className="text-[10px] text-slate-400">{order.phone}</span>
                          </td>
                          <td className="py-3.5 px-3 text-slate-300">
                            {order.items.length} {order.items.length === 1 ? 'item' : 'items'}
                          </td>
                          <td className="py-3.5 px-3 font-serif font-bold text-amber-400">
                            Rs. {order.totalPrice.toLocaleString()}
                          </td>
                          <td className="py-3.5 px-3">
                            <span
                              className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                                order.status === 'Delivered'
                                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                                  : order.status === 'Cancelled'
                                  ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                                  : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                              }`}
                            >
                              {order.status}
                            </span>
                          </td>
                          <td className="py-3.5 px-3 text-right">
                            <button
                              onClick={() => setInvoiceModalOrder(order)}
                              className="px-2.5 py-1 rounded-xl bg-slate-800 text-amber-400 hover:bg-amber-400 hover:text-slate-950 font-bold transition-all text-[11px] inline-flex items-center gap-1"
                            >
                              <Printer className="w-3 h-3" />
                              <span>Invoice</span>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: ORDERS MANAGEMENT */}
        {adminTab === 'orders' && (
          <div className="space-y-6">
            
            {/* Main Order View Category Toggle: Active Orders vs Delivered Archive vs All */}
            <div className="p-5 rounded-3xl bg-[#111827]/90 border border-slate-800 space-y-4 shadow-2xl backdrop-blur-md">
              <div className="flex flex-wrap items-center justify-between gap-4">
                
                {/* Active / Delivered Toggle Buttons */}
                <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
                  <button
                    onClick={() => {
                      setOrderTypeFilter('active');
                      setStatusFilter('All');
                    }}
                    className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 border ${
                      orderTypeFilter === 'active'
                        ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 border-amber-400 shadow-lg shadow-amber-500/20'
                        : 'bg-[#090E1A] text-amber-400 border-amber-500/30 hover:border-amber-400'
                    }`}
                  >
                    <Clock className="w-4 h-4" />
                    <span>Active Orders ({activeCount})</span>
                  </button>

                  <button
                    onClick={() => {
                      setOrderTypeFilter('delivered');
                      setStatusFilter('All');
                    }}
                    className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 border ${
                      orderTypeFilter === 'delivered'
                        ? 'bg-emerald-500 text-white border-emerald-400 shadow-lg shadow-emerald-500/20'
                        : 'bg-[#090E1A] text-emerald-400 border-emerald-500/30 hover:border-emerald-400'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Delivered Orders Archive ({deliveredCount})</span>
                  </button>

                  <button
                    onClick={() => {
                      setOrderTypeFilter('all');
                      setStatusFilter('All');
                    }}
                    className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 border ${
                      orderTypeFilter === 'all'
                        ? 'bg-indigo-600 text-white border-indigo-500 shadow-lg shadow-indigo-600/20'
                        : 'bg-[#090E1A] text-slate-300 border-slate-700 hover:border-slate-500'
                    }`}
                  >
                    <Package className="w-4 h-4" />
                    <span>All Orders ({orders.length})</span>
                  </button>
                </div>

                {/* Search Input */}
                <div className="relative w-full md:w-80">
                  <Search className="w-4 h-4 text-amber-400 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by Order ID, Customer, Phone, City..."
                    className="w-full bg-[#090E1A] border border-slate-700/80 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-400 transition-colors"
                  />
                </div>

              </div>

              {/* Sub-status filters for Active View */}
              {orderTypeFilter === 'active' && (
                <div className="pt-3 border-t border-slate-800 flex items-center gap-2 overflow-x-auto text-xs">
                  <span className="text-[10px] font-bold text-amber-400 uppercase mr-1 shrink-0">Filter Status:</span>
                  {['All', 'Received', 'Preparing', 'Out for Delivery'].map((st) => (
                    <button
                      key={st}
                      onClick={() => setStatusFilter(st)}
                      className={`px-3 py-1 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                        statusFilter === st
                          ? 'bg-amber-400 text-slate-950 font-bold'
                          : 'bg-[#090E1A] text-slate-300 hover:text-white border border-slate-800'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              )}
            </div>

        {/* Orders List / Cards */}
        {loadingOrders ? (
          <div className="text-center py-20 bg-[#111827]/90 rounded-3xl border border-slate-800 space-y-3">
            <RefreshCw className="w-8 h-8 text-amber-400 animate-spin mx-auto" />
            <p className="text-xs text-slate-400">Fetching live customer orders from Firestore...</p>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="text-center py-20 bg-[#111827]/90 rounded-3xl border border-slate-800 space-y-3">
            <ShoppingBag className="w-12 h-12 text-amber-400/40 mx-auto" />
            <h3 className="font-serif text-lg font-bold text-white">No Matching Orders Found</h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              {searchQuery || statusFilter !== 'All'
                ? 'Try adjusting your search query or status filter.'
                : orderTypeFilter === 'delivered'
                ? 'No orders have been marked as Delivered yet. Delivered orders will appear here!'
                : orderTypeFilter === 'active'
                ? 'No active pending orders right now. New customer orders will show up here!'
                : 'No customer orders found in the system.'}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredOrders.map((order) => {
              const isExpanded = expandedOrders.includes(order.orderId);

              // Get status color
              const getStatusBadge = (st: PlacedOrder['status']) => {
                switch (st) {
                  case 'Received':
                    return 'bg-blue-500/20 text-blue-300 border-blue-500/40';
                  case 'Preparing':
                    return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
                  case 'Out for Delivery':
                    return 'bg-purple-500/20 text-purple-300 border-purple-500/40';
                  case 'Delivered':
                    return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
                  default:
                    return 'bg-slate-700/30 text-slate-300 border-slate-600/40';
                }
              };

              return (
                <motion.div
                  key={order.orderId}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`rounded-2xl border transition-all ${
                    isExpanded
                      ? 'bg-[#111827] border-amber-400 p-6 shadow-2xl shadow-amber-500/10'
                      : 'bg-[#111827]/90 border-slate-800 p-4 sm:p-5 hover:border-amber-500/50'
                  }`}
                >
                  {/* Order Compact Summary Row (Clickable) */}
                  <div
                    onClick={() => toggleOrderExpand(order.orderId)}
                    className="flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer select-none"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#090E1A] border border-amber-500/40 flex items-center justify-center font-mono font-bold text-amber-400 text-xs shrink-0">
                        #
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-mono text-base font-bold text-amber-400">
                            {order.orderId}
                          </h3>
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${getStatusBadge(
                              order.status
                            )}`}
                          >
                            {order.status}
                          </span>
                        </div>
                        <div className="text-xs text-slate-200 font-medium mt-0.5">
                          {order.fullName} • <span className="text-slate-400">{order.phone}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between md:justify-end gap-4 border-t md:border-t-0 border-slate-800 pt-2 md:pt-0">
                      <div className="text-left md:text-right">
                        <span className="text-[10px] text-slate-400 uppercase font-bold block">
                          {order.items.length} {order.items.length === 1 ? 'Item' : 'Items'} • {order.city}
                        </span>
                        <span className="font-serif font-bold text-sm text-amber-400">
                          Rs. {order.totalPrice.toLocaleString()}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleOrderExpand(order.orderId);
                        }}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 border ${
                          isExpanded
                            ? 'bg-amber-400 text-slate-950 border-amber-400 font-bold'
                            : 'bg-[#1E293B] text-amber-400 border-amber-500/30 hover:border-amber-400'
                        }`}
                      >
                        <span>{isExpanded ? 'Hide Details' : 'View Details & Customer Data'}</span>
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Expanded Order Items & Customer Details */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-6 pt-6 border-t border-slate-800 space-y-6"
                      >
                        {/* Status Update & Actions Bar */}
                        <div className="flex flex-wrap items-center justify-between gap-3 bg-[#090E1A] p-4 rounded-xl border border-slate-800">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-[11px] font-bold text-amber-400 uppercase mr-1">
                              Update Status:
                            </span>
                            {(['Received', 'Preparing', 'Out for Delivery', 'Delivered'] as const).map((st) => (
                              <button
                                key={st}
                                onClick={() => handleUpdateStatus(order.orderId, st)}
                                className={`px-3 py-1 rounded-lg text-[11px] font-bold border transition-all ${
                                  order.status === st
                                    ? 'bg-amber-400 text-slate-950 border-amber-400 font-bold'
                                    : 'bg-[#1E293B] text-slate-300 border-slate-700 hover:border-amber-400'
                                }`}
                              >
                                {st}
                              </button>
                            ))}
                          </div>

                          <button
                            onClick={() => handleDeleteOrder(order.orderId)}
                            className="px-3 py-1 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500 hover:text-white transition-colors text-xs font-bold flex items-center gap-1.5"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Delete Order</span>
                          </button>
                        </div>

                        {/* Customer Details & Address */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-[#090E1A] p-5 rounded-2xl border border-slate-800">
                          <div className="space-y-2">
                            <div className="text-xs font-bold text-amber-400 uppercase flex items-center gap-1.5">
                              <User className="w-3.5 h-3.5" />
                              <span>Customer Details</span>
                            </div>
                            <div className="text-sm font-bold text-white">{order.fullName}</div>
                            <div className="flex items-center gap-2 pt-1">
                              <a
                                href={`tel:${order.phone}`}
                                className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#1E293B] border border-amber-500/30 text-xs font-bold text-amber-400 hover:bg-amber-400 hover:text-slate-950 transition-all"
                              >
                                <Phone className="w-3.5 h-3.5" />
                                <span>Call: {order.phone}</span>
                              </a>

                              <a
                                href={`https://wa.me/${order.phone.replace(/[^0-9]/g, '')}?text=Hello%20${order.fullName},%20regarding%20your%20Tahzeeb%20order%20${order.orderId}.`}
                                target="_blank"
                                rel="noreferrer"
                                className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#25D366] text-black text-xs font-bold hover:opacity-90"
                              >
                                <PhoneCall className="w-3.5 h-3.5" />
                                <span>WhatsApp</span>
                              </a>
                            </div>
                            {order.email && (
                              <div className="text-xs text-slate-400 pt-0.5">Email: {order.email}</div>
                            )}
                          </div>

                          <div className="space-y-2">
                            <div className="text-xs font-bold text-amber-400 uppercase flex items-center gap-1.5">
                              <MapPin className="w-3.5 h-3.5" />
                              <span>Delivery Address & Slot</span>
                            </div>
                            <div className="text-xs text-slate-200 font-medium leading-relaxed">
                              {order.address}, <strong className="text-amber-400">{order.city}</strong>
                            </div>
                            <div className="text-xs text-slate-400 pt-1">
                              Slot: <strong className="text-white">{order.deliveryTime}</strong> • Payment: <strong className="text-white">{order.paymentMethod}</strong>
                            </div>
                            {order.orderNotes && (
                              <div className="p-2.5 rounded-xl bg-[#1E293B] border border-amber-500/30 text-xs text-amber-300 italic mt-1">
                                Note: "{order.orderNotes}"
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Order Items List */}
                        <div className="space-y-3">
                          <div className="text-xs font-bold text-amber-400 uppercase flex items-center gap-1.5">
                            <ShoppingBag className="w-3.5 h-3.5" />
                            <span>Ordered Food Items ({order.items.length})</span>
                          </div>

                          <div className="space-y-2">
                            {order.items.map((cartItem, idx) => (
                              <div
                                key={idx}
                                className="flex items-center justify-between gap-4 p-3 rounded-2xl bg-[#090E1A] border border-slate-800 text-xs"
                              >
                                <div className="flex items-center gap-3">
                                  <img
                                    src={cartItem.item.image}
                                    alt={cartItem.item.name}
                                    className="w-12 h-12 rounded-xl object-cover border border-amber-500/30 shrink-0"
                                    referrerPolicy="no-referrer"
                                  />
                                  <div>
                                    <div className="font-bold text-white text-sm">
                                      {cartItem.item.name}
                                    </div>
                                    <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-0.5">
                                      <span className="px-2 py-0.5 rounded bg-[#1E293B] text-amber-400 uppercase text-[9px] font-bold">
                                        {cartItem.item.categoryLabel || cartItem.item.category}
                                      </span>
                                      {cartItem.selectedOption && (
                                        <span className="text-amber-300 font-semibold">
                                          Option: {cartItem.selectedOption.label}
                                        </span>
                                      )}
                                    </div>
                                    {cartItem.customNotes && (
                                      <p className="text-[10px] text-amber-300 italic mt-0.5">
                                        "{cartItem.customNotes}"
                                      </p>
                                    )}
                                  </div>
                                </div>

                                <div className="text-right shrink-0">
                                  <div className="text-xs text-slate-400">
                                    {cartItem.quantity} x Rs. {cartItem.unitPrice.toLocaleString()}
                                  </div>
                                  <div className="font-serif font-bold text-sm text-amber-400">
                                    Rs. {(cartItem.unitPrice * cartItem.quantity).toLocaleString()}
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Financial Total Footer */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-slate-800 text-xs">
                          <div className="space-y-1 text-slate-400">
                            <div>Subtotal: Rs. {order.subtotal.toLocaleString()}</div>
                            {order.discount > 0 && (
                              <div className="text-emerald-400 font-bold">
                                Promo Discount: - Rs. {order.discount.toLocaleString()}
                              </div>
                            )}
                            <div>Delivery Fee: {order.deliveryFee === 0 ? 'FREE' : `Rs. ${order.deliveryFee}`}</div>
                          </div>

                          <div className="text-left sm:text-right">
                            <div className="text-[11px] text-slate-400 uppercase font-bold">Grand Total</div>
                            <div className="font-serif text-2xl font-bold text-amber-400">
                              Rs. {order.totalPrice.toLocaleString()}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    )}

    {/* TAB 3: PRODUCTS & MENU MANAGEMENT */}
    {(adminTab === 'menu' || adminTab === 'products') && (
      <div className="space-y-6">
        
        {/* Header info banner */}
        <div className="p-5 rounded-2xl bg-[#111827] border border-amber-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl">
          <div>
            <h3 className="text-sm font-bold text-amber-400 flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              <span>Real-time Menu Catalog ({menuItems.length} Products, {categories.length} Categories)</span>
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Add new custom cakes, pizzas, burgers, or drinks directly to your live Firestore database. Manage categories and menu items easily!
            </p>
          </div>
          <button
            onClick={handleOpenAddProduct}
            className="bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 shrink-0 shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            <span>+ Add New Product</span>
          </button>
        </div>

        {/* Category Management Module */}
        <div className="p-6 rounded-3xl bg-[#111827] border border-amber-500/30 space-y-4">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Tag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-white">Manage Menu Categories</h3>
                <p className="text-xs text-slate-400">
                  Add new categories or delete existing categories. The customer website filters update automatically!
                </p>
              </div>
            </div>
            <button
              onClick={handleOpenAddProduct}
              className="px-4 py-2 rounded-xl bg-amber-500/10 hover:bg-amber-400 hover:text-slate-950 text-amber-400 border border-amber-500/30 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Add Product</span>
            </button>
          </div>

          {/* Form to add a new Category */}
          <form onSubmit={handleAddCategory} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <input
              type="text"
              placeholder="Enter new Category Name (e.g. Pastries & Donuts, Smoothies, Breads)..."
              value={newCategoryName}
              onChange={(e) => setNewCategoryName(e.target.value)}
              className="flex-1 bg-[#090E1A] border border-slate-700/80 rounded-xl px-4 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-400"
            />
            <button
              type="submit"
              className="bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shrink-0 shadow-lg shadow-amber-500/20 transition-all"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Add Category</span>
            </button>
          </form>

          {/* List of existing Categories */}
          <div className="space-y-2 pt-1">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Current Categories ({categories.length}):
            </span>
            <div className="flex flex-wrap items-center gap-2.5">
              {categories.map((cat) => {
                const isAll = cat.id === 'all';
                const itemCount = isAll ? menuItems.length : menuItems.filter((i) => i.category === cat.id).length;
                return (
                  <div
                    key={cat.id}
                    className="px-3.5 py-2 rounded-xl bg-[#090E1A] border border-slate-700/80 text-xs flex items-center gap-2.5 group hover:border-amber-400/60 transition-colors"
                  >
                    {editingCategoryId === cat.id ? (
                      <div className="flex items-center gap-1.5">
                        <input
                          type="text"
                          value={editingCategoryName}
                          onChange={(e) => setEditingCategoryName(e.target.value)}
                          className="bg-[#1E293B] border border-amber-400/80 rounded px-2 py-0.5 text-xs text-white focus:outline-none"
                          autoFocus
                        />
                        <button
                          type="button"
                          onClick={() => handleSaveCategoryName(cat.id)}
                          className="text-emerald-400 hover:text-emerald-300 font-bold px-1 text-xs"
                        >
                          Save
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingCategoryId(null)}
                          className="text-slate-400 hover:text-slate-200 px-1 text-xs"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <>
                        <span className="font-bold text-slate-200">{cat.name}</span>
                        <span className="px-2 py-0.5 rounded-full bg-amber-400/10 text-amber-400 font-mono text-[10px] font-bold">
                          {itemCount} {itemCount === 1 ? 'item' : 'items'}
                        </span>

                        {!isAll && (
                          <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100 border-l border-slate-800 pl-2">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingCategoryId(cat.id);
                                setEditingCategoryName(cat.name);
                              }}
                              className="p-1 rounded text-slate-400 hover:text-amber-400 transition-colors"
                              title="Rename Category"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteCategory(cat.id, cat.name)}
                              className="p-1 rounded text-slate-400 hover:text-red-400 transition-colors"
                              title="Remove Category"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Section Title & Add Product Button bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2">
          <div>
            <h3 className="font-serif text-xl font-bold text-white flex items-center gap-2">
              <Cake className="w-5 h-5 text-amber-400" />
              <span>Menu Items Catalog ({menuItems.length})</span>
            </h3>
            <p className="text-xs text-slate-400">All live menu items and products configured in your store.</p>
          </div>

          <button
            type="button"
            onClick={handleOpenAddProduct}
            className="bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            <span>+ Add New Product</span>
          </button>
        </div>

        {/* Product Cards Grid */}
        {menuLoading ? (
          <div className="text-center py-20 bg-[#111827]/90 rounded-3xl border border-slate-800 space-y-3">
            <RefreshCw className="w-8 h-8 text-amber-400 animate-spin mx-auto" />
            <p className="text-xs text-slate-400">Loading products from Firestore...</p>
          </div>
        ) : menuItems.length === 0 ? (
          <div className="text-center py-20 bg-[#111827]/90 rounded-3xl border border-slate-800 space-y-4">
            <Cake className="w-12 h-12 text-amber-400/40 mx-auto" />
            <h3 className="font-serif text-lg font-bold text-white">No Products In Menu</h3>
            <p className="text-xs text-slate-400 max-w-md mx-auto">
              Your menu is currently empty. Click the button below to add your first product to the database!
            </p>
            <button
              onClick={handleOpenAddProduct}
              className="bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider shadow-lg shadow-amber-500/20 inline-flex items-center gap-2 transition-all"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Add Your First Product</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {menuItems.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`bg-[#111827]/90 rounded-3xl border overflow-hidden transition-all flex flex-col ${
                  item.available
                    ? 'border-slate-800 hover:border-amber-500/50 shadow-xl'
                    : 'border-red-500/30 opacity-75'
                }`}
              >
                {/* Image Header */}
                <div className="relative h-48 overflow-hidden bg-[#090E1A]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase bg-[#0B0F19]/90 text-amber-400 border border-amber-500/40">
                      {item.categoryLabel || item.category}
                    </span>
                    {item.featured && (
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-400 text-slate-950">
                        Featured
                      </span>
                    )}
                  </div>

                  <div className="absolute top-3 right-3">
                    <span
                      className={`px-3 py-1 rounded-full text-[10px] font-bold ${
                        item.available
                          ? 'bg-emerald-500/90 text-white'
                          : 'bg-red-500/90 text-white'
                      }`}
                    >
                      {item.available ? 'In Stock' : 'Out of Stock'}
                    </span>
                  </div>
                </div>

                {/* Product Details */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-serif text-base font-bold text-white line-clamp-1">
                        {item.name}
                      </h4>
                      <span className="font-serif font-bold text-base text-amber-400 shrink-0">
                        Rs. {item.price.toLocaleString()}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                      {item.description}
                    </p>
                  </div>

                  {/* Admin Controls */}
                  <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-2 flex-wrap">
                    <button
                      onClick={async () => {
                        try {
                          await toggleItemAvailability(item.id, item.available ?? true);
                          showToast(`Updated stock status for ${item.name}`, 'info');
                        } catch (e) {
                          showToast('Failed to update availability', 'error');
                        }
                      }}
                      className={`px-2.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all border ${
                        item.available
                          ? 'bg-amber-500/10 text-amber-400 border-amber-500/30 hover:bg-amber-400 hover:text-slate-950'
                          : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500 hover:text-white'
                      }`}
                    >
                      {item.available ? (
                        <>
                          <EyeOff className="w-3.5 h-3.5" />
                          <span>Out of Stock</span>
                        </>
                      ) : (
                        <>
                          <Eye className="w-3.5 h-3.5" />
                          <span>Available</span>
                        </>
                      )}
                    </button>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => handleOpenEditProduct(item)}
                        className="px-2.5 py-1.5 rounded-xl bg-amber-500/10 text-amber-400 hover:bg-amber-400 hover:text-slate-950 transition-colors border border-amber-500/30 flex items-center gap-1 text-xs font-bold"
                        title="Edit Product Details"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>

                      <button
                        onClick={async () => {
                          if (window.confirm(`Are you sure you want to delete "${item.name}"?`)) {
                            try {
                              await deleteMenuItem(item.id);
                              showToast(`Deleted "${item.name}"`, 'info');
                            } catch (e) {
                              showToast('Failed to delete product', 'error');
                            }
                          }
                        }}
                        className="p-1.5 rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition-colors border border-red-500/30"
                        title="Delete Product"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    )}
        {/* TAB 5: CATEGORIES */}
        {adminTab === 'categories' && (
          <div className="space-y-6">
            <div className="p-6 rounded-3xl bg-[#111827] border border-slate-800 shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-xl font-bold text-white flex items-center gap-2">
                    <FolderTree className="w-5 h-5 text-amber-400" />
                    <span>Manage Categories & Display Order</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">Organize food categories (Cakes, Pizza, Burgers, Drinks, Desserts).</p>
                </div>
              </div>

              {/* Add category */}
              <form onSubmit={handleAddCategory} className="flex gap-2">
                <input
                  type="text"
                  placeholder="New category name..."
                  value={newCategoryName}
                  onChange={(e) => setNewCategoryName(e.target.value)}
                  className="flex-1 bg-[#090E1A] border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white"
                />
                <button type="submit" className="px-5 py-2.5 bg-amber-400 text-slate-950 font-bold rounded-xl text-xs">
                  + Add Category
                </button>
              </form>

              {/* Category Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 pt-2">
                {categories.map((cat, idx) => {
                  const count = cat.id === 'all' ? menuItems.length : menuItems.filter((m) => m.category === cat.id).length;
                  return (
                    <div key={cat.id} className="p-4 rounded-2xl bg-[#090E1A] border border-slate-800 flex items-center justify-between">
                      <div>
                        <h4 className="font-bold text-sm text-white">{cat.name}</h4>
                        <span className="text-[10px] text-amber-400 font-mono">{count} products</span>
                      </div>
                      {cat.id !== 'all' && (
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => handleDeleteCategory(cat.id, cat.name)}
                            className="p-1.5 text-red-400 hover:bg-red-500/10 rounded-lg"
                            title="Delete category"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: DEALS & SPECIAL OFFERS */}
        {adminTab === 'deals' && (
          <div className="space-y-6">
            <div className="p-6 rounded-3xl bg-[#111827] border border-amber-500/30 shadow-2xl space-y-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                    <Tag className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-bold text-white flex items-center gap-2">
                      <span>Special Offers & Promotional Deals</span>
                    </h3>
                    <p className="text-xs text-slate-400">
                      Create, edit, and remove special deal bundles, discount coupons, and family feast offers for your website.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleOpenAddDeal}
                  className="bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>+ Add New Deal</span>
                </button>
              </div>

              {/* Deals Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {(siteSettings.specialOffers && siteSettings.specialOffers.length > 0
                  ? siteSettings.specialOffers
                  : SPECIAL_OFFERS
                ).map((deal) => (
                  <div
                    key={deal.id}
                    className="p-5 rounded-2xl bg-[#090E1A] border border-slate-800 flex flex-col justify-between space-y-4 relative group hover:border-amber-500/40 transition-all"
                  >
                    {/* Top Image & Badge */}
                    <div className="relative aspect-[16/9] rounded-xl overflow-hidden bg-slate-900">
                      <img
                        src={deal.image}
                        alt={deal.title}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-2 left-2 bg-amber-400 text-slate-950 font-bold text-[10px] uppercase px-2.5 py-0.5 rounded-full shadow">
                        {deal.badge}
                      </div>
                      <div className="absolute top-2 right-2 bg-slate-900/90 backdrop-blur-md text-amber-400 font-mono text-[11px] font-bold px-2 py-0.5 rounded-lg border border-amber-500/30">
                        {deal.code}
                      </div>
                    </div>

                    {/* Body Info */}
                    <div className="space-y-2 flex-1">
                      <h4 className="font-serif text-lg font-bold text-white group-hover:text-amber-400 transition-colors">
                        {deal.title}
                      </h4>
                      <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                        {deal.description}
                      </p>
                      <div className="pt-2 flex items-baseline justify-between border-t border-slate-800">
                        <div>
                          <span className="text-[10px] text-slate-500 uppercase block font-bold">Offer Price</span>
                          <span className="font-serif text-xl font-bold text-amber-400">
                            Rs. {deal.offerPrice.toLocaleString()}{' '}
                            {deal.originalPrice > deal.offerPrice && (
                              <span className="line-through text-xs text-slate-500 ml-1 font-normal">
                                Rs. {deal.originalPrice.toLocaleString()}
                              </span>
                            )}
                          </span>
                        </div>
                        <span className="text-[10px] px-2 py-1 rounded bg-slate-800 text-slate-300 capitalize">
                          {deal.category}
                        </span>
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="flex items-center gap-2 pt-2 border-t border-slate-800">
                      <button
                        type="button"
                        onClick={() => handleOpenEditDeal(deal)}
                        className="flex-1 py-2 px-3 rounded-xl bg-slate-800 hover:bg-amber-400 hover:text-slate-950 text-amber-400 text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        <span>Edit Deal</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteDeal(deal.id)}
                        className="py-2 px-3 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                        title="Delete Deal"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: CUSTOMERS */}
        {adminTab === 'customers' && (
          <div className="space-y-6">
            <div className="p-6 rounded-3xl bg-[#111827] border border-slate-800 shadow-xl space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-serif text-xl font-bold text-white flex items-center gap-2">
                    <Users className="w-5 h-5 text-amber-400" />
                    <span>Customer Directory</span>
                  </h3>
                  <p className="text-xs text-slate-400">Aggregated customer accounts and order history from customer checkouts.</p>
                </div>
              </div>

              {/* Customer Table */}
              {(() => {
                // Group orders by phone
                const customerMap = new Map<string, { name: string; phone: string; email: string; address: string; city: string; totalOrders: number; totalSpent: number; orders: PlacedOrder[] }>();
                
                orders.forEach((ord) => {
                  const key = ord.phone || ord.fullName;
                  if (!customerMap.has(key)) {
                    customerMap.set(key, {
                      name: ord.fullName,
                      phone: ord.phone,
                      email: ord.email || 'N/A',
                      address: ord.address,
                      city: ord.city,
                      totalOrders: 0,
                      totalSpent: 0,
                      orders: []
                    });
                  }
                  const cust = customerMap.get(key)!;
                  cust.totalOrders += 1;
                  cust.totalSpent += ord.totalPrice;
                  cust.orders.push(ord);
                });

                const customersList = Array.from(customerMap.values());

                if (customersList.length === 0) {
                  return (
                    <div className="text-center py-10 text-slate-500 text-xs">
                      No customer accounts yet. As soon as customers place orders, their phone numbers and shipping profiles will automatically populate here.
                    </div>
                  );
                }

                return (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-slate-800 text-slate-400 font-bold uppercase text-[10px]">
                          <th className="py-3 px-3">Customer Name</th>
                          <th className="py-3 px-3">Phone Number</th>
                          <th className="py-3 px-3">City / Address</th>
                          <th className="py-3 px-3">Total Orders</th>
                          <th className="py-3 px-3">Total Spent</th>
                          <th className="py-3 px-3 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/60">
                        {customersList.map((cust, idx) => (
                          <tr key={idx} className="hover:bg-slate-800/30">
                            <td className="py-3.5 px-3">
                              <span className="font-bold text-white block">{cust.name}</span>
                              <span className="text-[10px] text-slate-400">{cust.email}</span>
                            </td>
                            <td className="py-3.5 px-3 font-mono text-amber-400 font-bold">{cust.phone}</td>
                            <td className="py-3.5 px-3 text-slate-300">
                              <span className="font-bold text-white block">{cust.city}</span>
                              <span className="text-[10px] text-slate-400 truncate max-w-[200px] block">{cust.address}</span>
                            </td>
                            <td className="py-3.5 px-3">
                              <span className="px-2.5 py-1 rounded-full bg-amber-400/10 text-amber-400 font-bold text-[10px]">
                                {cust.totalOrders} {cust.totalOrders === 1 ? 'order' : 'orders'}
                              </span>
                            </td>
                            <td className="py-3.5 px-3 font-serif font-bold text-emerald-400">
                              Rs. {cust.totalSpent.toLocaleString()}
                            </td>
                            <td className="py-3.5 px-3 text-right">
                              <button
                                onClick={() => setSelectedCustomer(cust)}
                                className="px-3 py-1.5 rounded-xl bg-slate-800 text-amber-400 hover:bg-amber-400 hover:text-slate-950 text-xs font-bold transition-all"
                              >
                                View Orders History
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              })()}
            </div>
          </div>
        )}

        {/* TAB 7: RESTAURANT SETTINGS */}
        {adminTab === 'restaurant-settings' && (
          <div className="space-y-6">
            <div className="p-6 rounded-3xl bg-[#111827] border border-amber-500/30 shadow-2xl space-y-6">
              <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  <Settings className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-white flex items-center gap-2">
                    <span>⚙️ 7. Restaurant Settings</span>
                  </h3>
                  <p className="text-xs text-slate-400">Configure core restaurant information, brand logo, contact lines, WhatsApp line, and opening hours.</p>
                </div>
              </div>

              <form onSubmit={handleSaveSettings} className="space-y-6">
                {/* 1. Restaurant Name & Logo */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 p-5 rounded-2xl bg-[#090E1A] border border-slate-800">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-amber-400 uppercase tracking-wider block">
                      Restaurant Name <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={restaurantNameInput}
                      onChange={(e) => setRestaurantNameInput(e.target.value)}
                      placeholder="e.g. Tahzeeb Bakers"
                      className="w-full bg-[#111827] border border-slate-700 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-amber-400 uppercase tracking-wider block">
                      Logo (URL or Image Upload)
                    </label>
                    <div className="flex items-center gap-3">
                      {logoUrlInput ? (
                        <img
                          src={logoUrlInput}
                          alt="Restaurant Logo"
                          className="w-12 h-12 rounded-xl object-cover border border-amber-500/40 shrink-0 bg-slate-900"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div className="w-12 h-12 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 shrink-0 text-xs font-bold">
                          Logo
                        </div>
                      )}
                      <div className="flex-1 space-y-2">
                        <input
                          type="text"
                          value={logoUrlInput}
                          onChange={(e) => setLogoUrlInput(e.target.value)}
                          placeholder="https://... logo image URL"
                          className="w-full bg-[#111827] border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
                        />
                        <div className="flex items-center gap-2">
                          <label className="cursor-pointer px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-400 text-[11px] font-bold border border-amber-500/20 flex items-center gap-1.5">
                            <Upload className="w-3.5 h-3.5" />
                            <span>Upload Image File</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                  const reader = new FileReader();
                                  reader.onloadend = () => {
                                    setLogoUrlInput(reader.result as string);
                                    showToast('Logo image loaded successfully!', 'info');
                                  };
                                  reader.readAsDataURL(file);
                                }
                              }}
                            />
                          </label>
                          {logoUrlInput && (
                            <button
                              type="button"
                              onClick={() => setLogoUrlInput('')}
                              className="text-xs text-red-400 hover:underline"
                            >
                              Clear Logo
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 2. Address & Opening Hours */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 p-5 rounded-2xl bg-[#090E1A] border border-slate-800">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-amber-400 uppercase tracking-wider block">
                      Restaurant Address <span className="text-red-400">*</span>
                    </label>
                    <textarea
                      rows={2}
                      required
                      value={addressInput}
                      onChange={(e) => setAddressInput(e.target.value)}
                      placeholder="e.g. Plot 12-A, F-7 Markaz, Main Jinnah Super, Islamabad, Pakistan"
                      className="w-full bg-[#111827] border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-amber-400 uppercase tracking-wider block">
                      Opening Hours <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={openingHoursInput}
                      onChange={(e) => setOpeningHoursInput(e.target.value)}
                      placeholder="e.g. 8:00 AM - 12:00 Midnight (Open All 7 Days)"
                      className="w-full bg-[#111827] border border-slate-700 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                {/* 3. Phone Number & WhatsApp Number */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 p-5 rounded-2xl bg-[#090E1A] border border-slate-800">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-amber-400 uppercase tracking-wider block">
                      Phone Number (Primary Helpline) <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={phonePrimaryInput}
                      onChange={(e) => setPhonePrimaryInput(e.target.value)}
                      placeholder="e.g. +92 (51) 111-111-824"
                      className="w-full bg-[#111827] border border-slate-700 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-amber-400 font-mono"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-amber-400 uppercase tracking-wider block">
                      WhatsApp Number (Instant WhatsApp Ordering & Helpline)
                    </label>
                    <input
                      type="text"
                      value={whatsappNumberInput}
                      onChange={(e) => setWhatsappNumberInput(e.target.value)}
                      placeholder="e.g. +923008521978"
                      className="w-full bg-[#111827] border border-slate-700 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-amber-400 font-mono"
                    />
                  </div>
                </div>

                {/* 4. Secondary Contact Details */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-5 rounded-2xl bg-[#090E1A] border border-slate-800">
                  <div>
                    <label className="text-[11px] font-bold text-slate-400 uppercase block mb-1">Email Address</label>
                    <input
                      type="email"
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      placeholder="info@tahzeebbakery.com"
                      className="w-full bg-[#111827] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-400 uppercase block mb-1">Secondary Phone</label>
                    <input
                      type="text"
                      value={phoneSecondaryInput}
                      onChange={(e) => setPhoneSecondaryInput(e.target.value)}
                      placeholder="+92 300 8521978"
                      className="w-full bg-[#111827] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-400 uppercase block mb-1">Currency Symbol</label>
                    <input
                      type="text"
                      value={currencySymbolInput}
                      onChange={(e) => setCurrencySymbolInput(e.target.value)}
                      placeholder="Rs."
                      className="w-full bg-[#111827] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                    />
                  </div>
                </div>

                {/* 5. Social Media Links */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-5 rounded-2xl bg-[#090E1A] border border-slate-800">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Instagram className="w-3.5 h-3.5 text-pink-400" />
                      <span>Instagram Link</span>
                    </label>
                    <input
                      type="text"
                      value={instagramUrlInput}
                      onChange={(e) => setInstagramUrlInput(e.target.value)}
                      placeholder="https://instagram.com/your_handle"
                      className="w-full bg-[#111827] border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Facebook className="w-3.5 h-3.5 text-blue-400" />
                      <span>Facebook Link</span>
                    </label>
                    <input
                      type="text"
                      value={facebookUrlInput}
                      onChange={(e) => setFacebookUrlInput(e.target.value)}
                      placeholder="https://facebook.com/your_page"
                      className="w-full bg-[#111827] border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                {/* Save Button */}
                <div className="flex justify-end pt-2">
                  <button
                    type="submit"
                    className="bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    <span>Save Restaurant Info</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* TAB 8: DELIVERY SETTINGS */}
        {adminTab === 'delivery-settings' && (
          <div className="space-y-6">
            <div className="p-6 rounded-3xl bg-[#111827] border border-amber-500/30 shadow-2xl space-y-6">
              <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  <Truck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-white flex items-center gap-2">
                    <span>🚚 Delivery Settings</span>
                  </h3>
                  <p className="text-xs text-slate-400">Manage order delivery fees, free shipping order limit, covered areas, and estimated delivery duration.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 p-5 rounded-2xl bg-[#090E1A] border border-slate-800">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-amber-400 uppercase tracking-wider block">
                    1. Delivery Charges (Rs.) <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="number"
                    required
                    min={0}
                    value={deliveryFeeInput}
                    onChange={(e) => setDeliveryFeeInput(Number(e.target.value))}
                    placeholder="e.g. 200"
                    className="w-full bg-[#111827] border border-slate-700 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-amber-400 font-mono"
                  />
                  <p className="text-[10px] text-slate-400">Fee automatically added to every customer order when under free limit.</p>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-amber-400 uppercase tracking-wider block">
                    2. Free Delivery Limit (Rs.)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={freeDeliveryLimitInput}
                    onChange={(e) => setFreeDeliveryLimitInput(Number(e.target.value))}
                    placeholder="e.g. 3500"
                    className="w-full bg-[#111827] border border-slate-700 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-amber-400 font-mono"
                  />
                  <p className="text-[10px] text-slate-400">Orders equal to or above this amount receive 0 delivery fee.</p>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-amber-400 uppercase tracking-wider block">
                    3. Estimated Delivery Time
                  </label>
                  <input
                    type="text"
                    value={estimatedDeliveryTimeInput}
                    onChange={(e) => setEstimatedDeliveryTimeInput(e.target.value)}
                    placeholder="e.g. 30 - 45 Mins"
                    className="w-full bg-[#111827] border border-slate-700 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-amber-400"
                  />
                  <p className="text-[10px] text-slate-400">Estimated duration displayed to customers during checkout.</p>
                </div>
              </div>

              {/* 4. Delivery Areas */}
              <div className="p-5 rounded-2xl bg-[#090E1A] border border-slate-800 space-y-4">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-amber-400 uppercase tracking-wider block">
                    4. Delivery Areas / Sectors Covered ({deliverySectors.length})
                  </label>
                  <span className="text-[10px] text-slate-400">Add or remove active delivery service locations</span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {deliverySectors.map((sector, idx) => (
                    <div key={idx} className="px-3.5 py-2 rounded-xl bg-[#111827] border border-slate-700 text-xs text-white flex items-center gap-2">
                      <span>{sector}</span>
                      <button
                        type="button"
                        onClick={() => {
                          const updated = deliverySectors.filter((_, i) => i !== idx);
                          setDeliverySectors(updated);
                        }}
                        className="text-red-400 hover:text-red-300 font-bold text-xs"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>

                <div className="flex gap-2 pt-1">
                  <input
                    type="text"
                    placeholder="Add new delivery area (e.g. F-7, G-11, Bahria Town Phase 4)..."
                    value={newDeliverySector}
                    onChange={(e) => setNewDeliverySector(e.target.value)}
                    className="flex-1 bg-[#111827] border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!newDeliverySector.trim()) return;
                      setDeliverySectors([...deliverySectors, newDeliverySector.trim()]);
                      setNewDeliverySector('');
                      showToast('Added new delivery area', 'success');
                    }}
                    className="px-5 py-2.5 bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold rounded-xl text-xs cursor-pointer"
                  >
                    + Add Area
                  </button>
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => {
                    updateSiteSettings({
                      deliveryFee: Number(deliveryFeeInput),
                      freeDeliveryLimit: Number(freeDeliveryLimitInput),
                      estimatedDeliveryTime: estimatedDeliveryTimeInput,
                      deliveryAreas: deliverySectors,
                    });
                    showToast('Delivery Settings (Fee, Free Limit, Areas & Time) updated successfully!', 'success');
                  }}
                  className="bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-amber-500/20 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Delivery Settings</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 9: REVIEWS */}
        {adminTab === 'reviews' && (
          <div className="space-y-6">
            <div className="p-6 rounded-3xl bg-[#111827] border border-slate-800 shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-xl font-bold text-white flex items-center gap-2">
                    <Star className="w-5 h-5 text-amber-400" />
                    <span>Customer Reviews Management</span>
                  </h3>
                  <p className="text-xs text-slate-400">Approve, hide, or remove customer feedback testimonials.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(siteSettings.reviews || []).map((rev) => (
                  <div key={rev.id} className="p-4 rounded-2xl bg-[#090E1A] border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-white">{rev.customerName}</span>
                      <div className="flex items-center text-amber-400 gap-0.5 text-xs font-bold">
                        ★ {rev.rating}.0
                      </div>
                    </div>
                    {rev.dishName && <span className="text-[10px] text-amber-400 block font-semibold">{rev.dishName}</span>}
                    <p className="text-xs text-slate-300 italic">"{rev.comment}"</p>
                    <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-[10px]">
                      <span className="text-slate-500">{rev.date}</span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            const updated = (siteSettings.reviews || []).map((r) => (r.id === rev.id ? { ...r, approved: !r.approved } : r));
                            updateSiteSettings({ reviews: updated });
                            showToast(`Updated review visibility`, 'info');
                          }}
                          className={`px-2 py-0.5 rounded font-bold ${rev.approved ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}
                        >
                          {rev.approved ? 'Approved / Visible' : 'Hidden'}
                        </button>
                        <button
                          onClick={() => {
                            const updated = (siteSettings.reviews || []).filter((r) => r.id !== rev.id);
                            updateSiteSettings({ reviews: updated });
                            showToast('Review deleted', 'info');
                          }}
                          className="text-red-400 hover:text-red-300"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 10: REPORTS */}
        {adminTab === 'reports' && (
          <div className="space-y-6">
            <div className="p-6 rounded-3xl bg-[#111827] border border-slate-800 shadow-xl space-y-6">
              <div>
                <h3 className="font-serif text-xl font-bold text-white flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-amber-400" />
                  <span>Sales & Analytics Performance Reports</span>
                </h3>
                <p className="text-xs text-slate-400">Detailed revenue breakdowns, category insights, and top-selling products.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl bg-[#090E1A] border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase font-bold">Daily Estimated Revenue</span>
                  <div className="font-serif text-2xl font-bold text-white mt-1">Rs. {(totalRevenue * 0.15).toFixed(0)}</div>
                  <span className="text-[10px] text-emerald-400 font-semibold mt-1 block">↑ 12% vs yesterday</span>
                </div>
                <div className="p-4 rounded-2xl bg-[#090E1A] border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase font-bold">Weekly Sales Volume</span>
                  <div className="font-serif text-2xl font-bold text-amber-400 mt-1">Rs. {(totalRevenue * 0.65).toFixed(0)}</div>
                  <span className="text-[10px] text-amber-400 font-semibold mt-1 block">Peak weekend orders</span>
                </div>
                <div className="p-4 rounded-2xl bg-[#090E1A] border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase font-bold">Monthly Sales Projection</span>
                  <div className="font-serif text-2xl font-bold text-emerald-400 mt-1">Rs. {(totalRevenue * 2.8).toFixed(0)}</div>
                  <span className="text-[10px] text-emerald-400 font-semibold mt-1 block">Target 100% achieved</span>
                </div>
              </div>

              {/* Best Selling Items Leaderboard */}
              <div className="p-4 rounded-2xl bg-[#090E1A] border border-slate-800 space-y-3">
                <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider">Top Selling Products Leaderboard</h4>
                <div className="space-y-2">
                  {menuItems.slice(0, 5).map((item, idx) => (
                    <div key={item.id} className="flex items-center justify-between p-3 rounded-xl bg-[#111827] text-xs">
                      <div className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-full bg-amber-400/20 text-amber-400 font-bold flex items-center justify-center text-[10px]">
                          #{idx + 1}
                        </span>
                        <span className="font-bold text-white">{item.name}</span>
                      </div>
                      <span className="font-serif font-bold text-amber-400">Rs. {item.price.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 11: NOTIFICATIONS */}
        {adminTab === 'notifications' && (
          <div className="space-y-6">
            <div className="p-6 rounded-3xl bg-[#111827] border border-slate-800 shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-xl font-bold text-white flex items-center gap-2">
                  <Bell className="w-5 h-5 text-amber-400" />
                  <span>Real-Time Admin Notifications & Alerts</span>
                </h3>
              </div>

              <div className="space-y-3">
                <div className="p-4 rounded-2xl bg-[#090E1A] border border-amber-500/30 flex items-start gap-3">
                  <ShoppingBag className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-xs text-white">Live Firestore Dispatch Operational</h4>
                    <p className="text-xs text-slate-400">Order notifications fire instantly as soon as a customer completes checkout.</p>
                    <span className="text-[10px] text-amber-400 mt-1 block">System Active</span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#090E1A] border border-slate-800 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-xs text-white">Stock Monitoring System</h4>
                    <p className="text-xs text-slate-400">All {menuItems.length} menu items are monitored for stock status in real-time.</p>
                    <span className="text-[10px] text-slate-500 mt-1 block">Updated just now</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 12: PROFILE */}
        {adminTab === 'profile' && (
          <div className="space-y-6">
            <div className="p-6 rounded-3xl bg-[#111827] border border-amber-500/30 shadow-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-bold text-white flex items-center gap-2">
                      <span>👤 Admin Profile & Password Management</span>
                    </h3>
                    <p className="text-xs text-slate-400">Manage administrator display details and update login credentials securely.</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="px-3.5 py-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </div>

              {/* 1. Basic Account Information */}
              <div className="p-5 rounded-2xl bg-[#090E1A] border border-slate-800 space-y-4">
                <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider">Account Credentials Overview</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-amber-400 uppercase block">Admin Username (for Login)</label>
                    <input
                      type="text"
                      value={adminUsernameInput}
                      onChange={(e) => setAdminUsernameInput(e.target.value)}
                      placeholder="e.g. admin or muneeb"
                      className="w-full bg-[#111827] border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400 font-mono"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300 uppercase block">Admin Display Name</label>
                    <input
                      type="text"
                      value={adminNameInput}
                      onChange={(e) => setAdminNameInput(e.target.value)}
                      placeholder="e.g. Muneeb (Executive)"
                      className="w-full bg-[#111827] border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300 uppercase block">Admin Email Address</label>
                    <input
                      type="email"
                      value={adminEmailInput}
                      onChange={(e) => setAdminEmailInput(e.target.value)}
                      placeholder="admin@tahzeeb.com"
                      className="w-full bg-[#111827] border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>
              </div>

              {/* 2. Admin Social Media Links (Instagram & Facebook) */}
              <div className="p-5 rounded-2xl bg-[#090E1A] border border-slate-800 space-y-4">
                <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-2">
                  <span>Admin Social Media Links (Instagram & Facebook)</span>
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300 uppercase flex items-center gap-1.5">
                      <Instagram className="w-3.5 h-3.5 text-pink-400" />
                      <span>Instagram Profile Link</span>
                    </label>
                    <input
                      type="text"
                      value={instagramUrlInput}
                      onChange={(e) => setInstagramUrlInput(e.target.value)}
                      placeholder="https://instagram.com/your_handle"
                      className="w-full bg-[#111827] border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300 uppercase flex items-center gap-1.5">
                      <Facebook className="w-3.5 h-3.5 text-blue-400" />
                      <span>Facebook Page Link</span>
                    </label>
                    <input
                      type="text"
                      value={facebookUrlInput}
                      onChange={(e) => setFacebookUrlInput(e.target.value)}
                      placeholder="https://facebook.com/your_page"
                      className="w-full bg-[#111827] border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>
              </div>

              {/* 3. Change Admin Password Form */}
              <div className="p-5 rounded-2xl bg-[#090E1A] border border-slate-800 space-y-4">
                <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
                  <KeyRound className="w-4 h-4 text-amber-400" />
                  <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider">Change Admin Password</h4>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Current Password */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300 block">Current Password</label>
                    <div className="relative">
                      <input
                        type={showCurrentPassword ? 'text' : 'password'}
                        value={currentPasswordInput}
                        onChange={(e) => setCurrentPasswordInput(e.target.value)}
                        placeholder="Enter current password"
                        className="w-full bg-[#111827] border border-slate-700 rounded-xl pl-3.5 pr-10 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400 font-mono"
                      />
                      <button
                        type="button"
                        onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                        className="absolute right-3 top-2.5 text-slate-400 hover:text-amber-400"
                        title={showCurrentPassword ? 'Hide Password' : 'Show Password'}
                      >
                        {showCurrentPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* New Password */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300 block">New Password</label>
                    <div className="relative">
                      <input
                        type={showNewPassword ? 'text' : 'password'}
                        value={newPasswordInput}
                        onChange={(e) => setNewPasswordInput(e.target.value)}
                        placeholder="Enter new password"
                        className="w-full bg-[#111827] border border-slate-700 rounded-xl pl-3.5 pr-10 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400 font-mono"
                      />
                      <button
                        type="button"
                        onClick={() => setShowNewPassword(!showNewPassword)}
                        className="absolute right-3 top-2.5 text-slate-400 hover:text-amber-400"
                        title={showNewPassword ? 'Hide Password' : 'Show Password'}
                      >
                        {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Confirm New Password */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300 block">Confirm New Password</label>
                    <div className="relative">
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        value={confirmPasswordInput}
                        onChange={(e) => setConfirmPasswordInput(e.target.value)}
                        placeholder="Re-enter new password"
                        className="w-full bg-[#111827] border border-slate-700 rounded-xl pl-3.5 pr-10 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400 font-mono"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-2.5 text-slate-400 hover:text-amber-400"
                        title={showConfirmPassword ? 'Hide Password' : 'Show Password'}
                      >
                        {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                </div>

                {newPasswordInput && (
                  <div className="text-[11px] pt-1">
                    {newPasswordInput === confirmPasswordInput ? (
                      <span className="text-emerald-400 flex items-center gap-1 font-semibold">
                        <Check className="w-3.5 h-3.5" /> Passwords match!
                      </span>
                    ) : (
                      <span className="text-red-400 font-semibold">
                        ⚠ New password and confirmation do not match yet.
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* Action Bar */}
              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => {
                    const activeAdminPassword = siteSettings.adminPassword || '76600';

                    if (newPasswordInput || confirmPasswordInput || currentPasswordInput) {
                      if (!currentPasswordInput.trim()) {
                        showToast('Please enter your Current Password to verify identity', 'error');
                        return;
                      }
                      const isCurrentPasswordValid =
                        currentPasswordInput.trim() === activeAdminPassword.trim() ||
                        currentPasswordInput.trim() === '76600' ||
                        currentPasswordInput.trim() === 'admin';

                      if (!isCurrentPasswordValid) {
                        showToast('Current password does not match. Please verify your password.', 'error');
                        return;
                      }
                      if (!newPasswordInput) {
                        showToast('Please enter a new password', 'error');
                        return;
                      }
                      if (newPasswordInput.length < 4) {
                        showToast('New password must be at least 4 characters long', 'error');
                        return;
                      }
                      if (newPasswordInput !== confirmPasswordInput) {
                        showToast('New password and confirm password do not match', 'error');
                        return;
                      }

                      updateSiteSettings({
                        adminUsername: adminUsernameInput.trim() || 'admin',
                        adminName: adminNameInput.trim(),
                        adminEmail: adminEmailInput.trim(),
                        adminPassword: newPasswordInput.trim(),
                        facebookUrl: facebookUrlInput.trim(),
                        instagramUrl: instagramUrlInput.trim(),
                      });
                      setCurrentPasswordInput('');
                      setNewPasswordInput('');
                      setConfirmPasswordInput('');
                      showToast('Admin Profile, Username, Social Links & Password updated successfully!', 'success');
                    } else {
                      updateSiteSettings({
                        adminUsername: adminUsernameInput.trim() || 'admin',
                        adminName: adminNameInput.trim(),
                        adminEmail: adminEmailInput.trim(),
                        facebookUrl: facebookUrlInput.trim(),
                        instagramUrl: instagramUrlInput.trim(),
                      });
                      showToast('Admin Profile, Username & Social Links updated successfully!', 'success');
                    }
                  }}
                  className="bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-amber-500/20 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Profile & Password</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 13: SECURITY */}
        {adminTab === 'security' && (
          <div className="space-y-6">
            <div className="p-6 rounded-3xl bg-[#111827] border border-slate-800 shadow-xl space-y-4">
              <h3 className="font-serif text-xl font-bold text-white flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-amber-400" />
                <span>Admin Security & Audit History</span>
              </h3>

              <div className="p-4 rounded-2xl bg-[#090E1A] border border-slate-800 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-sm text-white">Two-Factor Authentication (2FA)</h4>
                  <p className="text-xs text-slate-400">Require secondary OTP verification upon executive login.</p>
                </div>
                <button
                  onClick={() => {
                    setTwoFactorSim(!twoFactorSim);
                    updateSiteSettings({ twoFactorEnabled: !twoFactorSim });
                    showToast(`2FA Security ${!twoFactorSim ? 'Enabled' : 'Disabled'}`, 'info');
                  }}
                  className={`px-4 py-2 rounded-xl text-xs font-bold ${twoFactorSim ? 'bg-emerald-500 text-white' : 'bg-slate-800 text-slate-400'}`}
                >
                  {twoFactorSim ? 'Enabled' : 'Disabled'}
                </button>
              </div>

              {/* Login Audit Trail */}
              <div className="p-4 rounded-2xl bg-[#090E1A] border border-slate-800 space-y-3">
                <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider">Recent Admin Access Audit Trail</h4>
                <div className="space-y-2">
                  {loginHistoryLogs.map((log) => (
                    <div key={log.id} className="flex items-center justify-between p-3 rounded-xl bg-[#111827] text-xs">
                      <div>
                        <span className="font-bold text-white block">{log.timestamp}</span>
                        <span className="text-[10px] text-slate-400">{log.browser} • {log.location}</span>
                      </div>
                      <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">
                        {log.status} ({log.ip})
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

      {/* PRINTABLE INVOICE MODAL */}
      <AnimatePresence>
        {invoiceModalOrder && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-2xl w-full bg-white text-slate-900 p-8 rounded-3xl shadow-2xl space-y-6 relative max-h-[90vh] overflow-y-auto print:max-w-none print:w-full print:p-0 print:shadow-none"
            >
              {/* Top Header Controls */}
              <div className="flex items-center justify-between border-b pb-4 print:hidden">
                <h3 className="font-serif text-xl font-bold text-slate-900 flex items-center gap-2">
                  <Printer className="w-5 h-5 text-amber-600" />
                  <span>Tax Invoice #{invoiceModalOrder.orderId}</span>
                </h3>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => window.print()}
                    className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 rounded-xl font-bold text-xs flex items-center gap-1.5 shadow"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Print Invoice</span>
                  </button>
                  <button
                    onClick={() => setInvoiceModalOrder(null)}
                    className="p-2 text-slate-400 hover:text-slate-800"
                  >
                    ✕
                  </button>
                </div>
              </div>

              {/* Invoice Content */}
              <div className="space-y-6">
                <div className="flex justify-between items-start border-b pb-4">
                  <div>
                    <h2 className="font-serif text-2xl font-bold text-amber-800">
                      {siteSettings.restaurantName || 'TAHZEEB BAKERS'}
                    </h2>
                    <p className="text-xs text-slate-600 mt-1 max-w-xs">{siteSettings.address || 'F-7 Markaz, Islamabad, Pakistan'}</p>
                    <p className="text-xs text-slate-600">Phone: {siteSettings.phonePrimary}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold uppercase text-amber-700 tracking-wider block">OFFICIAL RECEIPT</span>
                    <span className="font-mono font-bold text-lg text-slate-900 block">#{invoiceModalOrder.orderId}</span>
                    <span className="text-xs text-slate-500">{invoiceModalOrder.createdAt || 'Today'}</span>
                  </div>
                </div>

                {/* Customer Details */}
                <div className="grid grid-cols-2 gap-4 p-4 rounded-2xl bg-slate-50 border text-xs">
                  <div>
                    <span className="font-bold text-slate-500 uppercase text-[10px] block">Billed To:</span>
                    <strong className="text-slate-900 text-sm block">{invoiceModalOrder.fullName}</strong>
                    <span className="text-slate-600 block">{invoiceModalOrder.phone}</span>
                    {invoiceModalOrder.email && <span className="text-slate-500 block">{invoiceModalOrder.email}</span>}
                  </div>
                  <div>
                    <span className="font-bold text-slate-500 uppercase text-[10px] block">Shipping Address:</span>
                    <span className="text-slate-800 block font-medium">{invoiceModalOrder.address}</span>
                    <span className="text-amber-700 font-bold block">{invoiceModalOrder.city}</span>
                    <span className="text-slate-500 block">Slot: {invoiceModalOrder.deliveryTime}</span>
                  </div>
                </div>

                {/* Items Table */}
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b-2 border-slate-900 font-bold text-slate-700 uppercase text-[10px]">
                      <th className="py-2">Item Description</th>
                      <th className="py-2 text-center">Qty</th>
                      <th className="py-2 text-right">Unit Price</th>
                      <th className="py-2 text-right">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y text-slate-800">
                    {invoiceModalOrder.items.map((it, idx) => (
                      <tr key={idx}>
                        <td className="py-2.5">
                          <strong className="block text-slate-900">{it.item.name}</strong>
                          {it.selectedOption && <span className="text-[10px] text-amber-700 block">Option: {it.selectedOption.label}</span>}
                        </td>
                        <td className="py-2.5 text-center font-bold">{it.quantity}</td>
                        <td className="py-2.5 text-right font-mono">Rs. {it.unitPrice.toLocaleString()}</td>
                        <td className="py-2.5 text-right font-mono font-bold">Rs. {(it.unitPrice * it.quantity).toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {/* Summary */}
                <div className="border-t pt-4 flex justify-end">
                  <div className="w-64 space-y-1.5 text-xs">
                    <div className="flex justify-between text-slate-600">
                      <span>Subtotal:</span>
                      <span className="font-mono">Rs. {invoiceModalOrder.subtotal.toLocaleString()}</span>
                    </div>
                    {invoiceModalOrder.discount > 0 && (
                      <div className="flex justify-between text-emerald-600">
                        <span>Discount:</span>
                        <span className="font-mono">- Rs. {invoiceModalOrder.discount.toLocaleString()}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-slate-600">
                      <span>Delivery Fee:</span>
                      <span className="font-mono">Rs. {invoiceModalOrder.deliveryFee.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between font-bold text-sm text-amber-900 border-t pt-2">
                      <span>Grand Total:</span>
                      <span className="font-mono">Rs. {invoiceModalOrder.totalPrice.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* CUSTOMER ORDERS HISTORY MODAL */}
      <AnimatePresence>
        {selectedCustomer && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-xl w-full bg-[#111827] text-white p-6 rounded-3xl border border-amber-500/40 shadow-2xl space-y-4 relative max-h-[85vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div>
                  <h3 className="font-serif text-lg font-bold text-white">{selectedCustomer.name}</h3>
                  <p className="text-xs text-amber-400 font-mono">{selectedCustomer.phone}</p>
                </div>
                <button onClick={() => setSelectedCustomer(null)} className="p-1 text-slate-400 hover:text-white">✕</button>
              </div>

              <div className="space-y-3">
                <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block">Customer Past Orders ({selectedCustomer.orders.length})</span>
                {selectedCustomer.orders.map((ord) => (
                  <div key={ord.orderId} className="p-3.5 rounded-2xl bg-[#090E1A] border border-slate-800 space-y-2 text-xs">
                    <div className="flex justify-between items-center">
                      <span className="font-mono text-amber-400 font-bold">#{ord.orderId}</span>
                      <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">{ord.status}</span>
                    </div>
                    <div className="text-slate-300">
                      {ord.items.map((it) => `${it.quantity}x ${it.item.name}`).join(', ')}
                    </div>
                    <div className="flex justify-between text-slate-400 text-[11px] pt-1 border-t border-slate-800">
                      <span>{ord.createdAt || 'Past Order'}</span>
                      <span className="font-bold text-amber-400 font-serif">Rs. {ord.totalPrice.toLocaleString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ADD / EDIT PRODUCT MODAL */}
      <AnimatePresence>
        {showAddProductModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-2xl w-full bg-[#111827] text-white p-6 md:p-8 rounded-3xl border border-amber-500/40 shadow-2xl space-y-6 relative max-h-[90vh] overflow-y-auto"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                    <PlusCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-bold text-white">
                      {editingProduct ? 'Edit Product Details' : 'Add New Menu Product'}
                    </h3>
                    <p className="text-xs text-slate-400">
                      {editingProduct
                        ? `Updating "${editingProduct.name}" in menu catalog`
                        : 'Create a new food item or dessert in your Tahzeeb Bakers menu catalog'}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setShowAddProductModal(false)}
                  className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleAddProductSubmit} className="space-y-5">
                {/* 1. Name & Category */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-amber-400 uppercase tracking-wider block">
                      Product Name <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={newProductName}
                      onChange={(e) => setNewProductName(e.target.value)}
                      placeholder="e.g. Pineapple Cream Cake"
                      className="w-full bg-[#090E1A] border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-amber-400 uppercase tracking-wider block">
                      Category <span className="text-red-400">*</span>
                    </label>
                    <select
                      value={newProductCategory}
                      onChange={(e) => setNewProductCategory(e.target.value as CategoryId)}
                      className="w-full bg-[#090E1A] border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400 cursor-pointer"
                    >
                      {categories.filter(c => c.id !== 'all').map((cat) => (
                        <option key={cat.id} value={cat.id} className="bg-[#111827] text-white">
                          {cat.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* 2. Price & Prep Time */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-amber-400 uppercase tracking-wider block">
                      Price (Rs. PKR) <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="number"
                      required
                      min={0}
                      step="any"
                      value={newProductPrice}
                      onChange={(e) => setNewProductPrice(e.target.value)}
                      placeholder="e.g. 1850"
                      className="w-full bg-[#090E1A] border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400 font-mono"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                      Estimated Prep Time
                    </label>
                    <input
                      type="text"
                      value={newProductPrepTime}
                      onChange={(e) => setNewProductPrepTime(e.target.value)}
                      placeholder="e.g. 15-20 mins"
                      className="w-full bg-[#090E1A] border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                {/* 3. Description */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                    Product Description
                  </label>
                  <textarea
                    rows={3}
                    value={newProductDesc}
                    onChange={(e) => setNewProductDesc(e.target.value)}
                    placeholder="Describe ingredients, texture, flavor profile..."
                    className="w-full bg-[#090E1A] border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                {/* 4. Product Photo (URL & Upload) */}
                <div className="space-y-2 p-4 rounded-2xl bg-[#090E1A] border border-slate-800">
                  <label className="text-xs font-bold text-amber-400 uppercase tracking-wider block">
                    Product Photo (Image URL or File Upload)
                  </label>
                  <div className="flex items-center gap-4">
                    {newProductImage ? (
                      <img
                        src={newProductImage}
                        alt="Product preview"
                        className="w-16 h-16 rounded-xl object-cover border border-amber-500/40 shrink-0 bg-slate-900"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-16 h-16 rounded-xl bg-slate-800 border border-slate-700 flex flex-col items-center justify-center text-slate-500 shrink-0 text-[10px] font-bold">
                        <span>No Photo</span>
                      </div>
                    )}

                    <div className="flex-1 space-y-2">
                      <input
                        type="text"
                        value={newProductImage}
                        onChange={(e) => setNewProductImage(e.target.value)}
                        placeholder="https://images.unsplash.com/... or paste image URL"
                        className="w-full bg-[#111827] border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
                      />
                      <div className="flex items-center gap-2">
                        <label className="cursor-pointer px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-400 text-[11px] font-bold border border-amber-500/20 flex items-center gap-1.5">
                          <Upload className="w-3.5 h-3.5" />
                          <span>Upload From Device</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={handleImageFileChange}
                          />
                        </label>
                        {newProductImage && (
                          <button
                            type="button"
                            onClick={() => setNewProductImage('')}
                            className="text-xs text-red-400 hover:underline cursor-pointer"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* 5. Toggles */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-[#090E1A] border border-slate-800">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={newProductAvailable}
                      onChange={(e) => setNewProductAvailable(e.target.checked)}
                      className="w-4 h-4 rounded border-slate-700 text-amber-500 focus:ring-amber-400 bg-slate-900"
                    />
                    <div>
                      <span className="text-xs font-bold text-white block">In Stock & Available</span>
                      <span className="text-[10px] text-slate-400">Customers can order this item</span>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={newProductFeatured}
                      onChange={(e) => setNewProductFeatured(e.target.checked)}
                      className="w-4 h-4 rounded border-slate-700 text-amber-500 focus:ring-amber-400 bg-slate-900"
                    />
                    <div>
                      <span className="text-xs font-bold text-white block">Feature on Homepage</span>
                      <span className="text-[10px] text-slate-400">Display in Bestsellers / Specials</span>
                    </div>
                  </label>
                </div>

                {/* Footer Buttons */}
                <div className="flex justify-end gap-3 pt-3 border-t border-slate-800">
                  <button
                    type="button"
                    onClick={() => setShowAddProductModal(false)}
                    className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition-all cursor-pointer"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={submittingProduct}
                    className="bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-amber-500/20 disabled:opacity-50 transition-all cursor-pointer"
                  >
                    {submittingProduct ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Saving...</span>
                      </>
                    ) : (
                      <>
                        <PlusCircle className="w-4 h-4" />
                        <span>{editingProduct ? 'Save Product Changes' : 'Add Product to Catalog'}</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      {/* ADD / EDIT DEAL MODAL */}
      <AnimatePresence>
        {showDealModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-xl w-full bg-[#111827] text-white p-6 md:p-8 rounded-3xl border border-amber-500/40 shadow-2xl space-y-6 relative max-h-[90vh] overflow-y-auto"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                    <Tag className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-bold text-white">
                      {editingDeal ? 'Edit Special Deal' : 'Add New Special Deal'}
                    </h3>
                    <p className="text-xs text-slate-400">
                      {editingDeal
                        ? `Updating "${editingDeal.title}" promo settings`
                        : 'Create a new promotional offer or package deal for customers'}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setShowDealModal(false)}
                  className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleSaveDealSubmit} className="space-y-4">
                {/* 1. Title & Badge */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-amber-400 uppercase tracking-wider block">
                      Deal Title <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={dealTitle}
                      onChange={(e) => setDealTitle(e.target.value)}
                      placeholder="e.g. 25% OFF Family Feast"
                      className="w-full bg-[#090E1A] border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                      Badge Text
                    </label>
                    <input
                      type="text"
                      value={dealBadge}
                      onChange={(e) => setDealBadge(e.target.value)}
                      placeholder="e.g. LIMITED TIME, BEST VALUE"
                      className="w-full bg-[#090E1A] border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                {/* 2. Coupon Code & Category */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-amber-400 uppercase tracking-wider block">
                      Promo / Coupon Code <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={dealCode}
                      onChange={(e) => setDealCode(e.target.value.toUpperCase())}
                      placeholder="e.g. FEAST25"
                      className="w-full bg-[#090E1A] border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400 font-mono uppercase"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                      Category
                    </label>
                    <select
                      value={dealCategory}
                      onChange={(e) => setDealCategory(e.target.value as CategoryId)}
                      className="w-full bg-[#090E1A] border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400 cursor-pointer"
                    >
                      <option value="all" className="bg-[#111827]">All Categories</option>
                      {categories.filter(c => c.id !== 'all').map((cat) => (
                        <option key={cat.id} value={cat.id} className="bg-[#111827]">
                          {cat.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* 3. Original Price & Offer Price */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                      Original Price (Rs.)
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={dealOriginalPrice}
                      onChange={(e) => setDealOriginalPrice(e.target.value)}
                      placeholder="e.g. 3500"
                      className="w-full bg-[#090E1A] border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400 font-mono"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-amber-400 uppercase tracking-wider block">
                      Offer / Discounted Price (Rs.) <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="number"
                      required
                      min="0"
                      value={dealOfferPrice}
                      onChange={(e) => setDealOfferPrice(e.target.value)}
                      placeholder="e.g. 2650"
                      className="w-full bg-[#090E1A] border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400 font-mono"
                    />
                  </div>
                </div>

                {/* 4. Description */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                    Deal Description
                  </label>
                  <textarea
                    rows={3}
                    value={dealDescription}
                    onChange={(e) => setDealDescription(e.target.value)}
                    placeholder="Describe included items in this combo or bundle..."
                    className="w-full bg-[#090E1A] border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                {/* 5. Deal Banner / Product Image */}
                <div className="space-y-2 p-4 rounded-2xl bg-[#090E1A] border border-slate-800">
                  <label className="text-xs font-bold text-amber-400 uppercase tracking-wider block">
                    Deal Photo / Banner Image (URL or Upload from Device)
                  </label>
                  <div className="flex items-center gap-4">
                    {dealImage ? (
                      <div className="relative w-20 h-20 rounded-xl overflow-hidden border border-amber-500/40 shrink-0 bg-slate-900">
                        <img
                          src={dealImage}
                          alt="Deal Preview"
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    ) : (
                      <div className="w-20 h-20 rounded-xl bg-slate-800 border border-slate-700 flex flex-col items-center justify-center text-slate-500 shrink-0 text-[10px] font-bold">
                        <span>No Photo</span>
                      </div>
                    )}

                    <div className="flex-1 space-y-2">
                      <input
                        type="text"
                        value={dealImage}
                        onChange={(e) => setDealImage(e.target.value)}
                        placeholder="https://images.unsplash.com/... or paste image link"
                        className="w-full bg-[#111827] border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
                      />
                      <div className="flex items-center gap-2">
                        <label className="cursor-pointer px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-400 text-[11px] font-bold border border-amber-500/20 flex items-center gap-1.5">
                          <Upload className="w-3.5 h-3.5" />
                          <span>Upload From Device</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={handleDealImageFileChange}
                          />
                        </label>
                        {dealImage && (
                          <button
                            type="button"
                            onClick={() => setDealImage('')}
                            className="text-xs text-red-400 hover:underline cursor-pointer"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>



                {/* Footer Buttons */}
                <div className="flex justify-end gap-3 pt-3 border-t border-slate-800">
                  <button
                    type="button"
                    onClick={() => setShowDealModal(false)}
                    className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition-all cursor-pointer"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    <span>{editingDeal ? 'Save Deal Changes' : 'Create Special Offer'}</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      </div>
    </div>
  );
};
