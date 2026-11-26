/**
 * Shiv Pharma & Pet Shop - Full-Stack Production Server & REST API
 * Zero external npm dependencies (Pure Node.js standard library)
 * Kedgaon, Ahmednagar (Ahilyanagar), Maharashtra
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');
const db = require('./db');

const PORT = process.env.PORT || 3000;
const DIR = __dirname;

const MIME_TYPES = {
  '.html': 'text/html; charset=UTF-8',
  '.js': 'application/javascript; charset=UTF-8',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf'
};

// Helper: JSON response sender
function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization'
  });
  res.end(JSON.stringify(data));
}

// Helper: Read JSON body from request
function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
      // 10MB limit
      if (body.length > 10 * 1024 * 1024) {
        reject(new Error('Payload too large'));
      }
    });
    req.on('end', () => {
      if (!body) return resolve({});
      try {
        resolve(JSON.parse(body));
      } catch (err) {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

// Helper: Extract Bearer token from header
function getAuthToken(req) {
  const header = req.headers['authorization'];
  if (!header) return null;
  const parts = header.split(' ');
  return parts.length === 2 && parts[0] === 'Bearer' ? parts[1] : null;
}

// Helper: Authenticate user or admin
function authenticate(req, requiredRole = null) {
  const token = getAuthToken(req);
  if (!token) return null;
  const user = db.getUserByToken(token);
  if (!user) return null;
  if (requiredRole && user.role !== requiredRole && user.role !== 'admin') {
    return null;
  }
  return user;
}

const server = http.createServer(async (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  const method = req.method.toUpperCase();

  // Handle CORS preflight
  if (method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization'
    });
    return res.end();
  }

  // ==========================================
  // API ROUTING: AUTHENTICATION
  // ==========================================

  // Register
  if (pathname === '/api/auth/register' && method === 'POST') {
    try {
      const body = await parseBody(req);
      if (!body.name || (!body.email && !body.phone) || !body.password) {
        return sendJson(res, 400, { error: 'Please provide full name, email or phone, and a password.' });
      }
      const user = db.registerUser(body);
      const auth = db.authenticateUser(body.email || body.phone, body.password);
      return sendJson(res, 201, { message: 'Registration successful', ...auth });
    } catch (err) {
      return sendJson(res, 400, { error: err.message });
    }
  }

  // Login
  if (pathname === '/api/auth/login' && method === 'POST') {
    try {
      const body = await parseBody(req);
      if (!body.login || !body.password) {
        return sendJson(res, 400, { error: 'Please enter your email/phone and password.' });
      }
      const auth = db.authenticateUser(body.login, body.password);
      return sendJson(res, 200, { message: 'Login successful', ...auth });
    } catch (err) {
      return sendJson(res, 401, { error: err.message });
    }
  }

  // Current User / Me
  if (pathname === '/api/auth/me' && method === 'GET') {
    const user = authenticate(req);
    if (!user) return sendJson(res, 401, { error: 'Unauthorized. Please log in.' });
    const userOrders = db.getUserOrders(user.id);
    return sendJson(res, 200, { user, orders: userOrders });
  }

  // Logout
  if (pathname === '/api/auth/logout' && method === 'POST') {
    const token = getAuthToken(req);
    db.logoutToken(token);
    return sendJson(res, 200, { message: 'Logged out successfully' });
  }

  // ==========================================
  // API ROUTING: PRODUCTS
  // ==========================================

  // Get Products
  if (pathname === '/api/products' && method === 'GET') {
    const products = db.getAllProducts(parsedUrl.query);
    return sendJson(res, 200, products);
  }

  // Get Single Product
  if (pathname.startsWith('/api/products/') && method === 'GET') {
    const id = pathname.replace('/api/products/', '');
    const product = db.getProductById(id);
    if (!product) return sendJson(res, 404, { error: 'Product not found' });
    return sendJson(res, 200, product);
  }

  // Create Product (Admin Only)
  if (pathname === '/api/products' && method === 'POST') {
    const user = authenticate(req, 'admin');
    if (!user) return sendJson(res, 403, { error: 'Admin access required' });

    try {
      const body = await parseBody(req);
      if (!body.name || !body.brand || !body.variants) {
        return sendJson(res, 400, { error: 'Product name, brand, and variants are required.' });
      }
      const newProduct = db.createProduct(body);
      return sendJson(res, 201, newProduct);
    } catch (err) {
      return sendJson(res, 500, { error: err.message });
    }
  }

  // Update Product (Admin Only)
  if (pathname.startsWith('/api/products/') && method === 'PUT') {
    const user = authenticate(req, 'admin');
    if (!user) return sendJson(res, 403, { error: 'Admin access required' });

    try {
      const id = pathname.replace('/api/products/', '');
      const body = await parseBody(req);
      const updated = db.updateProduct(id, body);
      return sendJson(res, 200, updated);
    } catch (err) {
      return sendJson(res, 404, { error: err.message });
    }
  }

  // Delete Product (Admin Only)
  if (pathname.startsWith('/api/products/') && method === 'DELETE') {
    const user = authenticate(req, 'admin');
    if (!user) return sendJson(res, 403, { error: 'Admin access required' });

    try {
      const id = pathname.replace('/api/products/', '');
      db.deleteProduct(id);
      return sendJson(res, 200, { message: 'Product deleted successfully' });
    } catch (err) {
      return sendJson(res, 404, { error: err.message });
    }
  }

  // ==========================================
  // API ROUTING: ORDERS
  // ==========================================

  // Create Order
  if (pathname === '/api/orders' && method === 'POST') {
    try {
      const body = await parseBody(req);
      if (!body.items || body.items.length === 0 || !body.customerName || !body.customerPhone || !body.deliveryAddress) {
        return sendJson(res, 400, { error: 'Please provide items, name, phone, and delivery address.' });
      }

      // Check user session if logged in
      const user = authenticate(req);
      if (user) body.userId = user.id;

      const order = db.createOrder(body);
      return sendJson(res, 201, { message: 'Order placed successfully', order });
    } catch (err) {
      return sendJson(res, 500, { error: err.message });
    }
  }

  // Get Orders (Admin gets all, Customer gets theirs)
  if (pathname === '/api/orders' && method === 'GET') {
    const user = authenticate(req);
    if (!user) return sendJson(res, 401, { error: 'Unauthorized' });

    if (user.role === 'admin') {
      const allOrders = db.getAllOrders();
      return sendJson(res, 200, allOrders);
    } else {
      const userOrders = db.getUserOrders(user.id);
      return sendJson(res, 200, userOrders);
    }
  }

  // Track Order by Order Number (Public)
  if (pathname.startsWith('/api/orders/track/') && method === 'GET') {
    const orderNum = pathname.replace('/api/orders/track/', '');
    const order = db.getOrderByNumber(orderNum);
    if (!order) return sendJson(res, 404, { error: 'Order not found' });
    return sendJson(res, 200, order);
  }

  // Update Order Status (Admin Only)
  if (pathname.startsWith('/api/orders/') && pathname.endsWith('/status') && method === 'PATCH') {
    const user = authenticate(req, 'admin');
    if (!user) return sendJson(res, 403, { error: 'Admin access required' });

    try {
      const id = pathname.replace('/api/orders/', '').replace('/status', '');
      const body = await parseBody(req);
      if (!body.status) return sendJson(res, 400, { error: 'Status is required' });
      const updated = db.updateOrderStatus(id, body.status, body.notes);
      return sendJson(res, 200, updated);
    } catch (err) {
      return sendJson(res, 404, { error: err.message });
    }
  }

  // ==========================================
  // API ROUTING: PRESCRIPTIONS
  // ==========================================

  // Submit Prescription
  if (pathname === '/api/prescriptions' && method === 'POST') {
    try {
      const body = await parseBody(req);
      if (!body.customerName || !body.customerPhone || !body.petType) {
        return sendJson(res, 400, { error: 'Owner name, phone, and pet type are required.' });
      }

      let filePath = null;
      let fileName = body.fileName || 'prescription.jpg';

      // Save base64 image if uploaded
      if (body.fileBase64) {
        try {
          const buffer = Buffer.from(body.fileBase64.replace(/^data:[^;]+;base64,/, ''), 'base64');
          const ext = path.extname(fileName) || '.jpg';
          const savedFileName = `rx_${Date.now()}_${Math.random().toString(36).slice(2, 7)}${ext}`;
          filePath = path.join(db.UPLOADS_DIR, savedFileName);
          fs.writeFileSync(filePath, buffer);
          fileName = savedFileName;
        } catch (e) {
          console.error('Failed saving rx file:', e.message);
        }
      }

      const user = authenticate(req);
      const rx = db.createPrescription({
        userId: user ? user.id : 'guest',
        customerName: body.customerName,
        customerPhone: body.customerPhone,
        petName: body.petName || 'My Pet',
        petType: body.petType,
        fileName: fileName,
        filePath: filePath ? `/uploads/prescriptions/${fileName}` : null,
        notes: body.notes || 'Submitted via Shiv Pharma Website',
      });

      return sendJson(res, 201, { message: 'Prescription uploaded successfully', prescription: rx });
    } catch (err) {
      return sendJson(res, 500, { error: err.message });
    }
  }

  // Get Prescriptions (Admin Only)
  if (pathname === '/api/prescriptions' && method === 'GET') {
    const user = authenticate(req, 'admin');
    if (!user) return sendJson(res, 403, { error: 'Admin access required' });
    const list = db.getAllPrescriptions();
    return sendJson(res, 200, list);
  }

  // Update Prescription Status (Admin Only)
  if (pathname.startsWith('/api/prescriptions/') && pathname.endsWith('/status') && method === 'PATCH') {
    const user = authenticate(req, 'admin');
    if (!user) return sendJson(res, 403, { error: 'Admin access required' });

    try {
      const id = pathname.replace('/api/prescriptions/', '').replace('/status', '');
      const body = await parseBody(req);
      const updated = db.updatePrescriptionStatus(id, body.status);
      return sendJson(res, 200, updated);
    } catch (err) {
      return sendJson(res, 404, { error: err.message });
    }
  }

  // ==========================================
  // API ROUTING: PET HEALTH PASSPORTS
  // ==========================================
  if (pathname === '/api/passports' && method === 'POST') {
    try {
      const body = await parseBody(req);
      if (!body.petName || !body.petType || !body.weight) {
        return sendJson(res, 400, { error: 'Pet name, type, and weight are required.' });
      }
      const user = authenticate(req);
      if (user) body.userId = user.id;
      const passport = db.createPassport(body);
      return sendJson(res, 201, { message: 'Pet Health Passport created', passport });
    } catch (err) {
      return sendJson(res, 500, { error: err.message });
    }
  }

  if (pathname === '/api/passports' && method === 'GET') {
    const user = authenticate(req);
    const userId = user ? user.id : parsedUrl.query.phone;
    if (!userId) return sendJson(res, 200, []);
    const list = db.getUserPassports(userId);
    return sendJson(res, 200, list);
  }

  // ==========================================
  // API ROUTING: ADMIN STATS
  // ==========================================
  if (pathname === '/api/admin/stats' && method === 'GET') {
    const user = authenticate(req, 'admin');
    if (!user) return sendJson(res, 403, { error: 'Admin access required' });
    const stats = db.getAdminStats();
    return sendJson(res, 200, stats);
  }

  // ==========================================
  // STATIC FILE SERVING
  // ==========================================

  // Admin Route -> admin.html
  if (pathname === '/admin' || pathname === '/admin/') {
    const adminPath = path.join(DIR, 'admin.html');
    return fs.readFile(adminPath, (err, content) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        return res.end('Admin panel not found: ' + err.message);
      }
      res.writeHead(200, { 'Content-Type': 'text/html; charset=UTF-8' });
      res.end(content);
    });
  }

  // Uploaded files serving
  if (pathname.startsWith('/uploads/')) {
    const uploadFilePath = path.join(DIR, pathname);
    return fs.readFile(uploadFilePath, (err, content) => {
      if (err) {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        return res.end('File not found');
      }
      const ext = path.extname(uploadFilePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
      res.end(content);
    });
  }

  // General Static File Serving (index.html, data.js, etc.)
  let safePath = path.join(DIR, pathname === '/' ? 'index.html' : pathname);
  const ext = path.extname(safePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  fs.readFile(safePath, (err, content) => {
    if (err) {
      if (err.code === 'ENOENT') {
        // Fallback to index.html for SPA
        fs.readFile(path.join(DIR, 'index.html'), (err2, fallback) => {
          if (err2) {
            res.writeHead(404, { 'Content-Type': 'text/plain' });
            res.end('404 Not Found');
          } else {
            res.writeHead(200, { 'Content-Type': 'text/html; charset=UTF-8' });
            res.end(fallback);
          }
        });
      } else {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('Server error: ' + err.code);
      }
    } else {
      res.writeHead(200, {
        'Content-Type': contentType,
        'Cache-Control': 'no-cache',
        'Access-Control-Allow-Origin': '*'
      });
      res.end(content);
    }
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`====================================================`);
  console.log(`🚀 SHIV PHARMA & PET SHOP - PRODUCTION SERVER LIVE`);
  console.log(`📍 Kedgaon, Ahmednagar (Ahilyanagar), Maharashtra`);
  console.log(`🌐 Storefront: http://localhost:${PORT}/`);
  console.log(`🛡️  Admin Panel: http://localhost:${PORT}/admin`);
  console.log(`🔑 Admin Login: admin@shivpetshop.com / admin123`);
  console.log(`📦 REST API: http://localhost:${PORT}/api/products`);
  console.log(`====================================================`);
});

module.exports = server;

