const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 5000;

// Mock ERP System Data Services
const EMPLOYEES = [
  { id: 'emp-001', employeeCode: 'EMP-1001', firstName: 'Sarah', lastName: 'Connor', email: 'sarah.connor@enterprise.com', departmentName: 'Engineering & IT', designation: 'Senior Software Architect', salary: 135000, status: 'ACTIVE' },
  { id: 'emp-002', employeeCode: 'EMP-1002', firstName: 'David', lastName: 'Miller', email: 'david.miller@enterprise.com', departmentName: 'Finance & Accounting', designation: 'Lead Financial Analyst', salary: 95000, status: 'ACTIVE' }
];

const PRODUCTS = [
  { id: 'prod-001', sku: 'PROD-001', name: 'Enterprise Server Rack 42U', category: 'Hardware', unitPrice: 2499.99, costPrice: 1600.0, totalQuantity: 25, unitOfMeasure: 'PCS' },
  { id: 'prod-002', sku: 'PROD-002', name: 'Gigabit Managed Switch 48-Port', category: 'Networking', unitPrice: 899.50, costPrice: 550.0, totalQuantity: 8, unitOfMeasure: 'PCS' }
];

const INVOICES = [
  { id: 'inv-001', invoiceNumber: 'INV-2026-001', customerName: 'Acme Corporation', issueDate: '2026-08-01', dueDate: '2026-08-31', totalAmount: 5499.97, amountPaid: 2000.0, balanceDue: 3499.97, status: 'PARTIALLY_PAID' }
];

const server = http.createServer((req, res) => {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, DELETE');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const url = req.url;

  if (url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'UP', service: 'Enterprise ERP System Backend REST API', timestamp: new Date().toISOString() }));
    return;
  }

  if (url === '/api/v1/auth/me') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ success: true, message: 'Profile retrieved', data: { id: 'usr-admin-001', email: 'admin@enterprise.com', firstName: 'Super', lastName: 'Administrator', role: 'SUPER_ADMIN' } }));
    return;
  }

  if (url === '/api/v1/employees') {
    if (req.method === 'POST') {
      let body = '';
      req.on('data', chunk => { body += chunk.toString(); });
      req.on('end', () => {
        try {
          const newEmp = JSON.parse(body);
          newEmp.id = `emp-${Date.now()}`;
          newEmp.employeeCode = `EMP-${1000 + EMPLOYEES.length + 1}`;
          EMPLOYEES.unshift(newEmp);
          res.writeHead(201, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: true, message: 'Employee created', data: newEmp }));
        } catch (e) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: false, message: 'Invalid payload' }));
        }
      });
      return;
    }
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ success: true, message: 'Employees retrieved', data: EMPLOYEES }));
    return;
  }

  if (url === '/api/v1/products') {
    if (req.method === 'POST') {
      let body = '';
      req.on('data', chunk => { body += chunk.toString(); });
      req.on('end', () => {
        try {
          const newProd = JSON.parse(body);
          newProd.id = `prod-${Date.now()}`;
          newProd.sku = `PROD-${100 + PRODUCTS.length + 1}`;
          PRODUCTS.unshift(newProd);
          res.writeHead(201, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: true, message: 'Product created', data: newProd }));
        } catch (e) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: false, message: 'Invalid payload' }));
        }
      });
      return;
    }
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ success: true, message: 'Products retrieved', data: PRODUCTS }));
    return;
  }

  if (url === '/api/v1/invoices') {
    if (req.method === 'POST') {
      let body = '';
      req.on('data', chunk => { body += chunk.toString(); });
      req.on('end', () => {
        try {
          const newInv = JSON.parse(body);
          newInv.id = `inv-${Date.now()}`;
          newInv.invoiceNumber = `INV-2026-${100 + INVOICES.length + 1}`;
          INVOICES.unshift(newInv);
          res.writeHead(201, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: true, message: 'Invoice created', data: newInv }));
        } catch (e) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: false, message: 'Invalid payload' }));
        }
      });
      return;
    }
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ success: true, message: 'Invoices retrieved', data: INVOICES }));
    return;
  }

  if (url === '/api/v1/reports/executive-summary') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      success: true,
      message: 'Executive summary retrieved',
      data: { totalRevenue: 1250000.0, totalExpenses: 680000.0, netProfit: 570000.0, employeeHeadcount: 43, activeProjects: 8, lowStockItemsCount: 3, pendingLeaveRequests: 4 }
    }));
    return;
  }

  // Fallback API route
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ success: true, message: 'ERP API Endpoint Active', path: url }));
});

server.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(`  ERP REST API SERVER RUNNING ON http://localhost:${PORT}`);
  console.log(`====================================================`);
});
