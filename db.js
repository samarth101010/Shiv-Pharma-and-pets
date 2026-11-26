/**
 * Shiv Pharma & Pet Shop - Persistent Database & Storage Layer
 * Supports atomic disk persistence, user hashing, product management, order processing, and prescriptions.
 */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const DATA_DIR = path.join(__dirname, 'data');
const UPLOADS_DIR = path.join(__dirname, 'uploads', 'prescriptions');
const DB_FILE = path.join(DATA_DIR, 'store.json');

// Ensure directories exist
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR, { recursive: true });

// Password hashing using Node.js crypto PBKDF2
function hashPassword(password, salt = null) {
  if (!salt) salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.pbkdf2Sync(password, salt, 1000, 64, 'sha512').toString('hex');
  return { salt, hash };
}

function verifyPassword(password, salt, hash) {
  const verifyHash = crypto.pbkdf2Sync(password, salt, 1000, 64, 'sha512').toString('hex');
  return verifyHash === hash;
}

// In-Memory Database Structure
let db = {
  users: [],
  products: [],
  orders: [],
  prescriptions: [],
  reviews: [],
  sessions: {}
};

// Load initial products from data.js if db file does not exist
function getInitialProducts() {
  try {
    const dataJsPath = path.join(__dirname, 'data.js');
    if (fs.existsSync(dataJsPath)) {
      const content = fs.readFileSync(dataJsPath, 'utf8');
      const match = content.match(/const PRODUCTS = (\[[\s\S]*?\]);/);
      if (match) {
        // Safe evaluation of products array
        const func = new Function(`return ${match[1]};`);
        return func();
      }
    }
  } catch (err) {
    console.error("Error loading products from data.js:", err.message);
  }
  return [];
}

// Save DB atomically to disk
function saveDb() {
  try {
    const tempFile = DB_FILE + '.tmp';
    fs.writeFileSync(tempFile, JSON.stringify(db, null, 2), 'utf8');
    fs.renameSync(tempFile, DB_FILE);
  } catch (err) {
    console.error("Failed to save database:", err.message);
  }
}

// Load DB from disk or initialize
function initDb() {
  if (fs.existsSync(DB_FILE)) {
    try {
      const content = fs.readFileSync(DB_FILE, 'utf8');
      db = JSON.parse(content);
      if (!db.users) db.users = [];
      if (!db.products) db.products = [];
      if (!db.orders) db.orders = [];
      if (!db.prescriptions) db.prescriptions = [];
      if (!db.reviews) db.reviews = [];
      if (!db.sessions) db.sessions = {};
    } catch (e) {
      console.error("Corrupt DB file, reinitializing...", e.message);
      db = { users: [], products: [], orders: [], prescriptions: [], reviews: [], sessions: {} };
    }
  }

  // Seed Admin if not exists
  const existingAdmin = db.users.find(u => u.role === 'admin' || u.email === 'admin@shivpetshop.com');
  if (!existingAdmin) {
    const { salt, hash } = hashPassword('admin123');
    db.users.push({
      id: 'user_admin_1',
      name: 'Shiv Pharma Admin',
      email: 'admin@shivpetshop.com',
      phone: '+919822012345',
      salt,
      hash,
      role: 'admin',
      createdAt: new Date().toISOString()
    });
  }

  // Seed Demo Customer if not exists
  const existingUser = db.users.find(u => u.email === 'customer@shivpetshop.com');
  if (!existingUser) {
    const { salt, hash } = hashPassword('user123');
    db.users.push({
      id: 'user_cust_1',
      name: 'Dr. Shubham Patil',
      email: 'customer@shivpetshop.com',
      phone: '+919822054321',
      salt,
      hash,
      role: 'customer',
      address: 'Near Kedgaon Devi Temple, Kedgaon, Ahmednagar',
      createdAt: new Date().toISOString()
    });
  }

  // Seed Products if empty
  if (db.products.length === 0) {
    const defaultProds = getInitialProducts();
    if (defaultProds.length > 0) {
      db.products = defaultProds;
    }
  }

  // Seed Demo Orders if empty
  if (db.orders.length === 0) {
    db.orders.push({
      id: 'ord_1',
      orderNumber: 'SHIV-2026-8910',
      userId: 'user_cust_1',
      customerName: 'Dr. Shubham Patil',
      customerPhone: '+91 98220 54321',
      customerEmail: 'customer@shivpetshop.com',
      deliveryAddress: 'Shop 2, Devi Road, Kedgaon, Ahilyanagar',
      pincode: '414005',
      items: [
        { name: 'Royal Canin Maxi Adult Dry Dog Food', size: '4 kg', price: 2550, quantity: 1 },
        { name: 'Drontal Plus Tasty Dog Dewormer Tablets', size: 'Strip of 2 Tablets', price: 240, quantity: 2 }
      ],
      subtotal: 3030,
      discount: 303,
      couponCode: 'SHIVPET10',
      deliveryFee: 0,
      grandTotal: 2727,
      paymentMethod: 'UPI',
      paymentStatus: 'Paid',
      orderStatus: 'Delivered',
      notes: 'Delivered in under 2 hours in Kedgaon',
      createdAt: new Date(Date.now() - 86400000 * 2).toISOString()
    });

    db.orders.push({
      id: 'ord_2',
      orderNumber: 'SHIV-2026-8924',
      userId: 'guest',
      customerName: 'Sneha Deshmukh',
      customerPhone: '+91 98901 23456',
      customerEmail: 'sneha@example.com',
      deliveryAddress: 'Flat 402, Gulmohar Pride, Savedi, Ahmednagar',
      pincode: '414003',
      items: [
        { name: 'Whiskas Adult Wet Cat Food (Ocean Fish & Salmon Gravy)', size: 'Pack of 12 (85g each)', price: 540, quantity: 2 },
        { name: 'Premium Bentonite Clumping Cat Litter (Lavender Fresh)', size: '5 kg Bag', price: 399, quantity: 1 }
      ],
      subtotal: 1479,
      discount: 147,
      couponCode: 'SHIVPET10',
      deliveryFee: 40,
      grandTotal: 1372,
      paymentMethod: 'Cash on Delivery',
      paymentStatus: 'Pending',
      orderStatus: 'Out for Delivery',
      notes: 'Customer requested evening delivery',
      createdAt: new Date(Date.now() - 3600000 * 4).toISOString()
    });
  }

  // Seed Demo Prescriptions if empty
  if (db.prescriptions.length === 0) {
    db.prescriptions.push({
      id: 'rx_1',
      rxNumber: 'RX-2026-401',
      userId: 'user_cust_1',
      customerName: 'Dr. Shubham Patil',
      customerPhone: '+91 98220 54321',
      petName: 'Rocky',
      petType: 'Dog (German Shepherd, 3 yrs)',
      fileName: 'vet_prescription_rocky.pdf',
      filePath: null,
      notes: 'Drontal Plus 2 tabs & HimCal 500ml as prescribed by Dr. Vikhe Patil Clinic',
      status: 'Approved',
      createdAt: new Date(Date.now() - 86400000).toISOString()
    });
  }

  saveDb();
  console.log(`[DB] Database initialized successfully. Products: ${db.products.length}, Orders: ${db.orders.length}, Users: ${db.users.length}`);
}

// User Operations
function registerUser({ name, email, phone, password, address = '' }) {
  const cleanEmail = email ? email.trim().toLowerCase() : '';
  const cleanPhone = phone ? phone.trim() : '';

  if (cleanEmail && db.users.find(u => u.email === cleanEmail)) {
    throw new Error('An account with this email already exists.');
  }
  if (cleanPhone && db.users.find(u => u.phone === cleanPhone)) {
    throw new Error('An account with this mobile number already exists.');
  }

  const { salt, hash } = hashPassword(password);
  const user = {
    id: 'user_' + crypto.randomUUID().slice(0, 8),
    name: name.trim(),
    email: cleanEmail,
    phone: cleanPhone,
    address: address.trim(),
    salt,
    hash,
    role: 'customer',
    createdAt: new Date().toISOString()
  };

  db.users.push(user);
  saveDb();
  return sanitizeUser(user);
}

function authenticateUser(identifier, password) {
  const clean = identifier.trim().toLowerCase();
  const user = db.users.find(u => u.email.toLowerCase() === clean || u.phone === identifier.trim());
  if (!user) {
    throw new Error('Account not found. Please check your email or phone number.');
  }
  if (!verifyPassword(password, user.salt, user.hash)) {
    throw new Error('Incorrect password. Please try again.');
  }

  // Generate session token
  const token = 'tok_' + crypto.randomBytes(24).toString('hex');
  db.sessions[token] = {
    userId: user.id,
    role: user.role,
    expiresAt: Date.now() + (86400000 * 7) // 7 days validity
  };
  saveDb();

  return { token, user: sanitizeUser(user) };
}

function getUserByToken(token) {
  if (!token) return null;
  const session = db.sessions[token];
  if (!session) return null;
  if (Date.now() > session.expiresAt) {
    delete db.sessions[token];
    saveDb();
    return null;
  }
  const user = db.users.find(u => u.id === session.userId);
  return user ? sanitizeUser(user) : null;
}

function logoutToken(token) {
  if (token && db.sessions[token]) {
    delete db.sessions[token];
    saveDb();
  }
}

function sanitizeUser(user) {
  const { salt, hash, ...safe } = user;
  return safe;
}

// Product Operations
function getAllProducts(filters = {}) {
  let list = [...db.products];

  if (filters.category) {
    list = list.filter(p => p.category === filters.category);
  }
  if (filters.petType && filters.petType !== 'all') {
    list = list.filter(p => p.petType === filters.petType || p.petType === 'all');
  }
  if (filters.brand) {
    list = list.filter(p => p.brand.toLowerCase() === filters.brand.toLowerCase());
  }
  if (filters.rxOnly === true || filters.rxOnly === 'true') {
    list = list.filter(p => p.rxRequired === true);
  }
  if (filters.search) {
    const q = filters.search.toLowerCase();
    list = list.filter(p => 
      p.name.toLowerCase().includes(q) || 
      p.brand.toLowerCase().includes(q) ||
      (p.description && p.description.toLowerCase().includes(q))
    );
  }

  return list;
}

function getProductById(id) {
  return db.products.find(p => p.id === id);
}

function createProduct(productData) {
  const newProduct = {
    id: 'prod-' + (db.products.length + 1) + '-' + Math.floor(Math.random() * 1000),
    rating: 4.8,
    reviewsCount: 1,
    createdAt: new Date().toISOString(),
    ...productData
  };
  db.products.unshift(newProduct);
  saveDb();
  return newProduct;
}

function updateProduct(id, updates) {
  const index = db.products.findIndex(p => p.id === id);
  if (index === -1) throw new Error('Product not found');
  db.products[index] = { ...db.products[index], ...updates };
  saveDb();
  return db.products[index];
}

function deleteProduct(id) {
  const initialLength = db.products.length;
  db.products = db.products.filter(p => p.id !== id);
  if (db.products.length === initialLength) throw new Error('Product not found');
  saveDb();
  return true;
}

// Order Operations
function createOrder(orderData) {
  const orderNum = 'SHIV-' + new Date().getFullYear() + '-' + Math.floor(1000 + Math.random() * 9000);
  const newOrder = {
    id: 'ord_' + crypto.randomUUID().slice(0, 8),
    orderNumber: orderNum,
    orderStatus: 'Pending',
    paymentStatus: orderData.paymentMethod === 'UPI' ? 'Paid' : 'Pending',
    createdAt: new Date().toISOString(),
    ...orderData
  };

  db.orders.unshift(newOrder);
  saveDb();
  return newOrder;
}

function getAllOrders() {
  return [...db.orders].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

function getOrderByNumber(orderNumber) {
  return db.orders.find(o => o.orderNumber === orderNumber);
}

function getUserOrders(userId) {
  return db.orders.filter(o => o.userId === userId).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

function updateOrderStatus(id, status, notes = '') {
  const order = db.orders.find(o => o.id === id || o.orderNumber === id);
  if (!order) throw new Error('Order not found');
  order.orderStatus = status;
  if (notes) order.notes = notes;
  if (status === 'Delivered') order.paymentStatus = 'Paid';
  saveDb();
  return order;
}

// Prescription Operations
function createPrescription(rxData) {
  const rxNum = 'RX-' + new Date().getFullYear() + '-' + Math.floor(100 + Math.random() * 900);
  const newRx = {
    id: 'rx_' + crypto.randomUUID().slice(0, 8),
    rxNumber: rxNum,
    status: 'Pending',
    createdAt: new Date().toISOString(),
    ...rxData
  };
  db.prescriptions.unshift(newRx);
  saveDb();
  return newRx;
}

function getAllPrescriptions() {
  return [...db.prescriptions].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

function updatePrescriptionStatus(id, status) {
  const rx = db.prescriptions.find(r => r.id === id || r.rxNumber === id);
  if (!rx) throw new Error('Prescription not found');
  rx.status = status;
  saveDb();
  return rx;
}

// Pet Passport Operations
function createPassport(passportData) {
  const passportId = 'PASS-' + new Date().getFullYear() + '-' + Math.floor(1000 + Math.random() * 9000);
  const newPassport = {
    id: 'pass_' + crypto.randomUUID().slice(0, 8),
    passportId: passportId,
    createdAt: new Date().toISOString(),
    ...passportData
  };
  if (!db.passports) db.passports = [];
  db.passports.unshift(newPassport);
  saveDb();
  return newPassport;
}

function getUserPassports(userId) {
  if (!db.passports) db.passports = [];
  return db.passports.filter(p => p.userId === userId || p.phone === userId);
}

// Stats & Metrics
function getAdminStats() {
  const totalOrders = db.orders.length;
  const totalRevenue = db.orders.reduce((sum, o) => sum + (o.grandTotal || 0), 0);
  const pendingOrders = db.orders.filter(o => o.orderStatus === 'Pending' || o.orderStatus === 'Out for Delivery').length;
  const pendingPrescriptions = db.prescriptions.filter(p => p.status === 'Pending').length;
  const totalProducts = db.products.length;
  const totalCustomers = db.users.filter(u => u.role !== 'admin').length;

  return {
    totalRevenue,
    totalOrders,
    pendingOrders,
    pendingPrescriptions,
    totalProducts,
    totalCustomers,
    recentOrders: db.orders.slice(0, 5),
    recentPrescriptions: db.prescriptions.slice(0, 5)
  };
}

// Initialize on load
initDb();

module.exports = {
  db,
  registerUser,
  authenticateUser,
  getUserByToken,
  logoutToken,
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  createOrder,
  getAllOrders,
  getOrderByNumber,
  getUserOrders,
  updateOrderStatus,
  createPrescription,
  getAllPrescriptions,
  updatePrescriptionStatus,
  createPassport,
  getUserPassports,
  getAdminStats,
  UPLOADS_DIR
};
