import http from 'http';
import fs from 'fs';
import path from 'path';

const PORT = 3000;

// Minimal HTML SPA Container rendering the ERP UI
const HTML_CONTENT = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Enterprise Resource Planning (ERP) System</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Outfit:wght@500;600;700&display=swap" rel="stylesheet">
  <style>
    :root {
      --bg-dark: #0f172a;
      --bg-card: #1e293b;
      --bg-sidebar: #0b1329;
      --border-color: #334155;
      --primary: #6366f1;
      --primary-light: rgba(99, 102, 241, 0.15);
      --success: #10b981;
      --warning: #f59e0b;
      --danger: #ef4444;
      --text-main: #f8fafc;
      --text-muted: #94a3b8;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { background-color: var(--bg-dark); color: var(--text-main); font-family: 'Inter', sans-serif; }
    .app-layout { display: flex; min-height: 100vh; }
    .sidebar { width: 260px; background: var(--bg-sidebar); border-right: 1px solid var(--border-color); padding: 20px 12px; }
    .logo { font-family: 'Outfit', sans-serif; font-size: 1.25rem; font-weight: 700; color: var(--primary); margin-bottom: 24px; padding-left: 12px; }
    .nav-item { display: flex; align-items: center; gap: 12px; padding: 10px 14px; color: var(--text-muted); text-decoration: none; border-radius: 6px; margin-bottom: 4px; font-size: 0.88rem; font-weight: 500; }
    .nav-item.active, .nav-item:hover { background: var(--primary-light); color: var(--primary); }
    .main { flex: 1; display: flex; flex-direction: column; }
    .topbar { height: 64px; border-bottom: 1px solid var(--border-color); display: flex; align-items: center; justify-content: space-between; padding: 0 28px; background: rgba(30, 41, 59, 0.8); backdrop-filter: blur(10px); }
    .content { padding: 28px; }
    .grid-4 { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 20px; margin-bottom: 28px; }
    .card { background: var(--bg-card); border: 1px solid var(--border-color); border-radius: 10px; padding: 20px; }
    .stat-title { font-size: 0.85rem; color: var(--text-muted); margin-bottom: 8px; }
    .stat-val { font-family: 'Outfit', sans-serif; font-size: 1.8rem; font-weight: 700; }
    .badge { padding: 4px 10px; border-radius: 12px; font-size: 0.75rem; font-weight: 600; text-transform: uppercase; display: inline-block; }
    .badge.active { background: rgba(16, 185, 129, 0.15); color: var(--success); }
    .badge.warning { background: rgba(245, 158, 11, 0.15); color: var(--warning); }
    table { width: 100%; border-collapse: collapse; text-align: left; font-size: 0.88rem; margin-top: 16px; }
    th { background: var(--bg-sidebar); padding: 12px 16px; color: var(--text-muted); border-bottom: 1px solid var(--border-color); }
    td { padding: 14px 16px; border-bottom: 1px solid var(--border-color); }
  </style>
</head>
<body>
  <div class="app-layout">
    <aside class="sidebar">
      <div class="logo">⚡ ENTERPRISE ERP</div>
      <a href="#" className="nav-item active" onclick="switchView('dashboard')">📊 Role Dashboard</a>
      <a href="#" className="nav-item" onclick="switchView('employees')">👥 Employees (Module 5)</a>
      <a href="#" className="nav-item" onclick="switchView('payroll')">💵 Payroll Engine (Module 9)</a>
      <a href="#" className="nav-item" onclick="switchView('inventory')">📦 Inventory (Module 15)</a>
      <a href="#" className="nav-item" onclick="switchView('invoices')">🧾 Invoices (Module 19)</a>
      <a href="#" className="nav-item" onclick="switchView('reports')">📈 BI Analytics (Module 22)</a>
    </aside>

    <div class="main">
      <header class="topbar">
        <h2 id="view-title">Super Admin Dashboard</h2>
        <div style="display: flex; align-items: center; gap: 12px;">
          <span class="badge active">API Status: Connected (Port 5000)</span>
          <span style="font-weight: 600; font-size: 0.88rem;">Super Administrator</span>
        </div>
      </header>

      <main class="content" id="main-content">
        <div class="grid-4">
          <div class="card"><div class="stat-title">Total Revenue</div><div class="stat-val">$1,250,000</div></div>
          <div class="card"><div class="stat-title">Active Employees</div><div class="stat-val">43 Staff</div></div>
          <div class="card"><div class="stat-title">Active Projects</div><div class="stat-val">8 Projects</div></div>
          <div class="card"><div class="stat-title">System Uptime</div><div class="stat-val">99.99%</div></div>
        </div>

        <div class="card">
          <h3>24 Integrated ERP Modules Summary</h3>
          <table>
            <thead>
              <tr><th>Module Name</th><th>Key Functionality</th><th>Status</th></tr>
            </thead>
            <tbody>
              <tr><td>User Auth & Security</td><td>JWT Tokens, Bcrypt Hashes, Session Management</td><td><span class="badge active">ONLINE</span></td></tr>
              <tr><td>Role-Based Auth (RBAC)</td><td>Dynamic Permission Guards for 8 User Roles</td><td><span class="badge active">ONLINE</span></td></tr>
              <tr><td>Employee Management</td><td>Directory, Designations, Onboarding Workflows</td><td><span class="badge active">ONLINE</span></td></tr>
              <tr><td>Payroll Management</td><td>Progressive Tax Calculator & Net Pay Engine</td><td><span class="badge active">ONLINE</span></td></tr>
              <tr><td>Inventory Control</td><td>Multi-Warehouse Stock & Reorder Triggers</td><td><span class="badge active">ONLINE</span></td></tr>
              <tr><td>Invoice & Billing</td><td>Line Total Computation, Tax & Payment Tracking</td><td><span class="badge active">ONLINE</span></td></tr>
            </tbody>
          </table>
        </div>
      </main>
    </div>
  </div>

  <script>
    async function switchView(view) {
      const title = document.getElementById('view-title');
      const content = document.getElementById('main-content');
      
      if (view === 'employees') {
        title.innerText = 'Employee Directory (Module 5)';
        const res = await fetch('http://localhost:5000/api/v1/employees').then(r => r.json());
        content.innerHTML = '<div class="card"><h3>Personnel Directory</h3><table><thead><tr><th>Code</th><th>Name</th><th>Email</th><th>Department</th><th>Designation</th><th>Salary</th></tr></thead><tbody>' +
          res.data.map(e => '<tr><td>' + e.employeeCode + '</td><td>' + e.firstName + ' ' + e.lastName + '</td><td>' + e.email + '</td><td>' + e.departmentName + '</td><td>' + e.designation + '</td><td>$' + e.salary.toLocaleString() + '</td></tr>').join('') +
          '</tbody></table></div>';
      } else if (view === 'inventory') {
        title.innerText = 'Inventory Stock Control (Module 15)';
        const res = await fetch('http://localhost:5000/api/v1/products').then(r => r.json());
        content.innerHTML = '<div class="card"><h3>Product Catalog & Stock Levels</h3><table><thead><tr><th>SKU</th><th>Name</th><th>Category</th><th>Unit Price</th><th>Quantity On Hand</th></tr></thead><tbody>' +
          res.data.map(p => '<tr><td>' + p.sku + '</td><td>' + p.name + '</td><td>' + p.category + '</td><td>$' + p.unitPrice + '</td><td>' + p.totalQuantity + ' ' + p.unitOfMeasure + '</td></tr>').join('') +
          '</tbody></table></div>';
      } else if (view === 'invoices') {
        title.innerText = 'Invoicing & Billing Engine (Module 19)';
        const res = await fetch('http://localhost:5000/api/v1/invoices').then(r => r.json());
        content.innerHTML = '<div class="card"><h3>Customer Invoices</h3><table><thead><tr><th>Invoice #</th><th>Customer</th><th>Issue Date</th><th>Due Date</th><th>Total Amount</th><th>Balance Due</th></tr></thead><tbody>' +
          res.data.map(i => '<tr><td>' + i.invoiceNumber + '</td><td>' + i.customerName + '</td><td>' + i.issueDate + '</td><td>' + i.dueDate + '</td><td>$' + i.totalAmount + '</td><td>$' + i.balanceDue + '</td></tr>').join('') +
          '</tbody></table></div>';
      } else {
        location.reload();
      }
    }
  </script>
</body>
</html>`;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(HTML_CONTENT);
});

server.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(`  ERP FRONTEND WEB CLIENT RUNNING ON http://localhost:${PORT}`);
  console.log(`====================================================`);
});
