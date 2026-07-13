/**
 * Steak House - Admin Dashboard Control Panel
 * Hash-router routing manager supporting search, sorting, filtering, database updates, and UTF-8 CSV exports.
 */

class AdminPortal {
    constructor() {
        this.isAuthenticated = sessionStorage.getItem('steakhouse_admin_auth') === 'true';
        this.leads = [];
        this.sortField = 'created_at';
        this.sortAsc = false; // newest submissions first
        
        this.init();
    }

    init() {
        // Monitor hash router
        window.addEventListener('hashchange', () => this.handleNavigation());
        this.handleNavigation();
    }

    handleNavigation() {
        const hash = window.location.hash;
        const mainContent = document.getElementById('main-site-content');
        const adminWrapper = document.getElementById('admin-dashboard-section');

        if (hash === '#admin') {
            // Enter Admin view
            if (mainContent) mainContent.style.display = 'none';
            if (adminWrapper) {
                adminWrapper.style.display = 'block';
                this.renderView();
            }
        } else {
            // Return to Main site
            if (mainContent) mainContent.style.display = 'block';
            if (adminWrapper) {
                adminWrapper.style.display = 'none';
                adminWrapper.innerHTML = ''; // clean cache
            }
        }
    }

    renderView() {
        const wrapper = document.getElementById('admin-dashboard-section');
        if (!wrapper) return;

        if (!this.isAuthenticated) {
            this.renderLoginView(wrapper);
        } else {
            this.renderDashboardView(wrapper);
        }
    }

    renderLoginView(container) {
        // Fetch current credentials
        const currentUrl = localStorage.getItem('supabase_url') || '';
        const currentKey = localStorage.getItem('supabase_key') || '';

        container.innerHTML = `
            <div style="background-color: var(--bg-light); min-height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 40px 20px;">
                <div class="admin-login-container" style="margin-bottom: 20px;">
                    <div style="text-align: center; margin-bottom: 25px;">
                        <span style="width: 55px; height: 55px; background-color: var(--primary-color); color: var(--accent-color); border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-size: 1.6rem; border: 1px solid var(--accent-color); margin-bottom: 15px;">
                            <i class="fa-solid fa-lock"></i>
                        </span>
                        <h3 style="font-size: 1.35rem; color: var(--primary-color); font-weight: 800;">بوابة إدارة ستيك هاوس</h3>
                        <p style="font-size: 0.8rem; color: var(--text-slate); margin-top: 5px;">Steak House - Admin Control Panel</p>
                    </div>
                    
                    <form id="admin-login-form">
                        <div class="form-group" style="margin-bottom: 15px;">
                            <label class="form-label" for="login-email" style="color: var(--primary-color);">البريد الإلكتروني / Admin Email</label>
                            <input type="email" id="login-email" class="form-control" placeholder="admin@steakhouse.sa" style="background-color: white; color: var(--text-dark); border-color: var(--border-color);" required>
                        </div>
                        
                        <div class="form-group" style="margin-bottom: 20px;">
                            <label class="form-label" for="login-pass" style="color: var(--primary-color);">كلمة المرور / Admin Password</label>
                            <input type="password" id="login-pass" class="form-control" placeholder="••••••••" style="background-color: white; color: var(--text-dark); border-color: var(--border-color);" required>
                            <span class="field-error" id="login-error-msg" style="display: none; margin-top: 8px;">بيانات الدخول غير صحيحة / Incorrect credentials.</span>
                        </div>
                        
                        <button type="submit" class="btn btn-primary btn-full">
                            <span>تسجيل الدخول / Secure Sign In</span>
                        </button>
                    </form>
                    
                    <div style="text-align: center; margin-top: 25px;">
                        <a href="#" style="font-size: 0.85rem; font-weight: 700; color: var(--secondary-color);">
                            <i class="fa-solid fa-arrow-left"></i> العودة للموقع / Back to Site
                        </a>
                    </div>
                </div>

                <!-- Supabase Cloud Credentials Panel -->
                <div class="admin-setup-panel" style="width: 100%; max-width: 440px;">
                    <h4 style="font-weight: 700; margin-bottom: 10px; color: var(--primary-color);"><i class="fa-solid fa-cloud-arrow-up" style="color: var(--accent-color);"></i> Supabase Database Setup</h4>
                    <p style="font-size: 0.75rem; color: var(--text-slate); margin-bottom: 15px;">Configure connection details to sync reservation leads to Supabase cloud. Leave blank to run fully local.</p>
                    
                    <div class="form-group" style="margin-bottom: 10px;">
                        <label class="form-label" for="setup-url" style="font-size: 0.7rem; color: var(--text-slate);">Supabase Project URL</label>
                        <input type="text" id="setup-url" class="form-control" placeholder="https://xxxx.supabase.co" style="background-color: white; color: var(--text-dark); border-color: var(--border-color); font-size: 0.8rem; padding: 8px 12px;" value="${currentUrl}">
                    </div>
                    
                    <div class="form-group" style="margin-bottom: 15px;">
                        <label class="form-label" for="setup-key" style="font-size: 0.7rem; color: var(--text-slate);">Supabase Anon API Key</label>
                        <input type="password" id="setup-key" class="form-control" placeholder="eyJhbG..." style="background-color: white; color: var(--text-dark); border-color: var(--border-color); font-size: 0.8rem; padding: 8px 12px;" value="${currentKey}">
                    </div>
                    
                    <button id="save-setup-btn" class="btn btn-secondary btn-full" style="padding: 8px 15px; font-size: 0.8rem; height: auto;">
                        <i class="fa-solid fa-save"></i> Save Database Credentials
                    </button>
                    <div id="setup-save-success" style="display:none; color: #27ae60; font-size: 0.75rem; font-weight: bold; margin-top: 8px; text-align: center;">Credentials saved! Please reload page to apply.</div>
                </div>
            </div>
        `;

        // Save Supabase Config settings
        document.getElementById('save-setup-btn').addEventListener('click', () => {
            const url = document.getElementById('setup-url').value.trim();
            const key = document.getElementById('setup-key').value.trim();
            
            localStorage.setItem('supabase_url', url);
            localStorage.setItem('supabase_key', key);
            
            const success = document.getElementById('setup-save-success');
            success.style.display = 'block';
            setTimeout(() => {
                success.style.display = 'none';
            }, 3000);
        });

        // Form Login submit handler
        const form = document.getElementById('admin-login-form');
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const emailInput = document.getElementById('login-email');
            const passInput = document.getElementById('login-pass');
            const errMsg = document.getElementById('login-error-msg');
            errMsg.style.display = 'none';

            const email = emailInput.value.trim();
            const password = passInput.value;

            // Attempt Supabase Auth login if Supabase is active
            if (window.App && window.App.db && window.App.db.supabaseClient) {
                try {
                    const { data, error } = await window.App.db.supabaseClient.auth.signInWithPassword({
                        email: email,
                        password: password
                    });

                    if (error) throw error;

                    this.isAuthenticated = true;
                    sessionStorage.setItem('steakhouse_admin_auth', 'true');
                    this.renderView();
                    return;
                } catch (err) {
                    console.warn("Supabase Auth failed, trying offline credentials:", err);
                }
            }

            // Fallback: Default administrator user
            if (email === 'admin@steakhouse.sa' && password === 'AdminSteak2026') {
                this.isAuthenticated = true;
                sessionStorage.setItem('steakhouse_admin_auth', 'true');
                this.renderView();
            } else {
                errMsg.style.display = 'block';
                passInput.classList.add('invalid');
                passInput.value = '';
            }
        });
    }

    async renderDashboardView(container) {
        container.innerHTML = `
            <div style="background-color: var(--bg-light); min-height: 100vh; padding: 40px 0;">
                <div class="container">
                    <div class="admin-dashboard-container">
                        <div class="admin-header">
                            <div>
                                <h2 style="margin: 0; padding-bottom: 0; font-weight: 800; font-size: 1.5rem; color: var(--accent-color);">لوحة إدارة الحجوزات والموائد</h2>
                                <p style="font-size: 0.8rem; color: rgba(255,255,255,0.7); margin-top: 4px;">Steak House - Reservation Leads Database Table</p>
                            </div>
                            <div style="display: flex; gap: 12px; flex-wrap: wrap;">
                                <button id="export-csv-btn" class="btn btn-accent" style="padding: 10px 18px; font-size: 0.85rem; height: auto;">
                                    <i class="fa-solid fa-file-csv"></i> تصدير البيانات / Export CSV
                                </button>
                                <button id="admin-logout-btn" class="btn btn-secondary" style="padding: 10px 18px; font-size: 0.85rem; border-color: rgba(255,255,255,0.3); color: white; height: auto;">
                                    <i class="fa-solid fa-right-from-bracket"></i> خروج / Logout
                                </button>
                            </div>
                        </div>

                        <!-- Filters Grid -->
                        <div class="admin-filters">
                            <div class="form-group" style="margin-bottom: 0;">
                                <label class="form-label" for="search-filter" style="color: var(--accent-color); font-size: 0.75rem;">بحث / Search</label>
                                <input type="text" id="search-filter" class="form-control" placeholder="اسم الضيف، الجوال..." style="background-color: var(--bg-dark); color: var(--text-light); border-color: var(--border-color);">
                            </div>
                            <div class="form-group" style="margin-bottom: 0;">
                                <label class="form-label" for="interest-filter" style="color: var(--accent-color); font-size: 0.75rem;">الاهتمام / Interest</label>
                                <select id="interest-filter" class="form-control" style="background-color: var(--bg-dark); color: var(--text-light); border-color: var(--border-color); font-weight: 600;">
                                    <option value="">-- الكل / All --</option>
                                    <option value="Lunch/Dinner">غداء / عشاء / Lunch/Dinner</option>
                                    <option value="Corporate Event">مناسبة شركات / Corporate Event</option>
                                    <option value="Birthday Party">حفلة عيد ميلاد / Birthday Party</option>
                                    <option value="VIP Catering">VIP ضيافة خاصة / VIP Catering</option>
                                </select>
                            </div>
                            <div class="form-group" style="margin-bottom: 0;">
                                <label class="form-label" for="status-filter" style="color: var(--accent-color); font-size: 0.75rem;">الحالة / Status</label>
                                <select id="status-filter" class="form-control" style="background-color: var(--bg-dark); color: var(--text-light); border-color: var(--border-color); font-weight: 600;">
                                    <option value="">-- الكل / All --</option>
                                    <option value="New">جديد / New</option>
                                    <option value="Contacted">تم التواصل / Contacted</option>
                                    <option value="Won">مؤكد (Won)</option>
                                    <option value="Lost">ملغي (Lost)</option>
                                </select>
                            </div>
                            <div class="form-group" style="margin-bottom: 0;">
                                <label class="form-label" for="city-filter" style="color: var(--accent-color); font-size: 0.75rem;">المدينة / City</label>
                                <select id="city-filter" class="form-control" style="background-color: var(--bg-dark); color: var(--text-light); border-color: var(--border-color); font-weight: 600;">
                                    <option value="">-- الكل / All --</option>
                                    <option value="Riyadh">الرياض / Riyadh</option>
                                    <option value="Jeddah">جدة / Jeddah</option>
                                    <option value="Khobar">الخبر / Khobar</option>
                                </select>
                            </div>
                        </div>

                        <!-- Leads Responsive Table -->
                        <div class="table-responsive">
                            <table class="admin-table" id="leads-data-table">
                                <thead>
                                    <tr>
                                        <th data-field="name">الاسم / Guest Name <span class="sort-icon"></span></th>
                                        <th data-field="phone">الهاتف / Mobile <span class="sort-icon"></span></th>
                                        <th data-field="interest">الاهتمام / Interest <span class="sort-icon"></span></th>
                                        <th data-field="preferred_date">تاريخ الحجز / Booking Date <span class="sort-icon"></span></th>
                                        <th data-field="city">الفرع / Branch <span class="sort-icon"></span></th>
                                        <th data-field="area">المنطقة / Area <span class="sort-icon"></span></th>
                                        <th data-field="status">الحالة / Status <span class="sort-icon"></span></th>
                                        <th data-field="created_at">تقديم الطلب / Submitted <span class="sort-icon"></span></th>
                                    </tr>
                                </thead>
                                <tbody id="leads-table-rows">
                                    <tr>
                                        <td colspan="8" style="text-align: center; padding: 40px; color: var(--text-slate);">
                                            جاري تحميل بيانات الحجز... / Loading reservations leads...
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Bind interactive elements
        document.getElementById('admin-logout-btn').addEventListener('click', () => this.handleLogout());
        document.getElementById('export-csv-btn').addEventListener('click', () => this.triggerCSVExport());
        
        // Bind search and filter events
        document.getElementById('search-filter').addEventListener('input', () => this.refreshDataGrid());
        document.getElementById('interest-filter').addEventListener('change', () => this.refreshDataGrid());
        document.getElementById('status-filter').addEventListener('change', () => this.refreshDataGrid());
        document.getElementById('city-filter').addEventListener('change', () => this.refreshDataGrid());

        // Setup table headers for sorting
        const headers = document.querySelectorAll('#leads-data-table th');
        headers.forEach(header => {
            const field = header.getAttribute('data-field');
            if (field) {
                header.addEventListener('click', () => this.handleSort(field, header));
            }
        });

        // Load data from database
        await this.loadLeadsData();
    }

    async loadLeadsData() {
        if (!window.App || !window.App.db) return;

        try {
            const { data, error } = await window.App.db.getLeads();
            if (error) throw error;
            this.leads = data || [];
            this.refreshDataGrid();
        } catch (err) {
            console.error("Failed to load leads: ", err);
            document.getElementById('leads-table-rows').innerHTML = `
                <tr>
                    <td colspan="7" style="text-align: center; padding: 40px; color: #FF4500; font-weight: bold;">
                        خطأ في جلب البيانات / Failed to retrieve records: ${err.message}
                    </td>
                </tr>
            `;
        }
    }

    handleSort(field, element) {
        if (this.sortField === field) {
            this.sortAsc = !this.sortAsc;
        } else {
            this.sortField = field;
            this.sortAsc = true;
        }

        // Apply classes
        const headers = document.querySelectorAll('#leads-data-table th');
        headers.forEach(h => {
            h.classList.remove('sorted-asc', 'sorted-desc');
        });

        element.classList.add(this.sortAsc ? 'sorted-asc' : 'sorted-desc');
        this.refreshDataGrid();
    }

    refreshDataGrid() {
        const tbody = document.getElementById('leads-table-rows');
        if (!tbody) return;

        const searchVal = document.getElementById('search-filter').value.toLowerCase().trim();
        const interestVal = document.getElementById('interest-filter').value;
        const statusVal = document.getElementById('status-filter').value;
        const cityVal = document.getElementById('city-filter').value;

        // 1. Filter Leads
        let filtered = this.leads.filter(lead => {
            const matchesSearch = !searchVal || 
                (lead.name || '').toLowerCase().includes(searchVal) || 
                (lead.phone || '').toLowerCase().includes(searchVal) ||
                (lead.email || '').toLowerCase().includes(searchVal) ||
                (lead.city || '').toLowerCase().includes(searchVal) ||
                (lead.area || '').toLowerCase().includes(searchVal) ||
                (lead.message || '').toLowerCase().includes(searchVal);
                
            const matchesInterest = !interestVal || lead.interest === interestVal;
            const matchesStatus = !statusVal || lead.status === statusVal;
            const matchesCity = !cityVal || lead.city === cityVal;

            return matchesSearch && matchesInterest && matchesStatus && matchesCity;
        });

        // 2. Sort Leads
        filtered.sort((a, b) => {
            let valA = a[this.sortField] || '';
            let valB = b[this.sortField] || '';

            if (this.sortField === 'preferred_date' || this.sortField === 'created_at') {
                valA = new Date(valA);
                valB = new Date(valB);
            } else {
                valA = valA.toString().toLowerCase();
                valB = valB.toString().toLowerCase();
            }

            if (valA < valB) return this.sortAsc ? -1 : 1;
            if (valA > valB) return this.sortAsc ? 1 : -1;
            return 0;
        });

        // 3. Render rows
        if (filtered.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="8" style="text-align: center; padding: 40px; color: var(--text-muted);">
                        لا توجد سجلات مطابقة / No reservation leads found.
                    </td>
                </tr>
            `;
            return;
        }

        tbody.innerHTML = '';
        filtered.forEach(lead => {
            const tr = document.createElement('tr');
            
            // Format dates
            const dateStr = new Date(lead.preferred_date).toLocaleString(this.currentLang === 'en' ? 'en' : 'ar', {
                year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
            });
            const submittedStr = new Date(lead.created_at).toLocaleString(this.currentLang === 'en' ? 'en' : 'ar', {
                month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
            });

            // Map status CSS
            let statusClass = 'status-new';
            if (lead.status === 'Contacted') statusClass = 'status-contacted';
            if (lead.status === 'Won') statusClass = 'status-booked';
            if (lead.status === 'Lost') statusClass = 'status-noshow';

            tr.innerHTML = `
                <td>
                    <strong>${this.escapeStr(lead.name)}</strong>
                    <div style="font-size: 0.75rem; color: var(--text-muted);">${this.escapeStr(lead.email)}</div>
                </td>
                <td dir="ltr" style="text-align: inherit;">${this.escapeStr(lead.phone)}</td>
                <td><span style="font-weight: 700;">${lead.interest || ''}</span></td>
                <td>${dateStr}</td>
                <td>${this.escapeStr(lead.city)}</td>
                <td>${this.escapeStr(lead.area || '-')}</td>
                <td>
                    <div class="admin-actions-cell">
                        <span class="status-pill ${statusClass}">${lead.status}</span>
                        <select class="admin-status-dropdown" data-id="${lead.id}">
                            <option value="New" ${lead.status === 'New' ? 'selected' : ''}>New</option>
                            <option value="Contacted" ${lead.status === 'Contacted' ? 'selected' : ''}>Contacted</option>
                            <option value="Won" ${lead.status === 'Won' ? 'selected' : ''}>Won</option>
                            <option value="Lost" ${lead.status === 'Lost' ? 'selected' : ''}>Lost</option>
                        </select>
                    </div>
                </td>
                <td style="font-size: 0.8rem; color: var(--text-muted);">${submittedStr}</td>
            `;

            // Bind inline status change event
            const select = tr.querySelector('select');
            select.addEventListener('change', async (e) => {
                const newStatus = e.target.value;
                const leadId = select.getAttribute('data-id');

                try {
                    const { error } = await window.App.db.updateStatus(leadId, newStatus);
                    if (error) throw error;

                    // Update local list array
                    const targetIndex = this.leads.findIndex(l => l.id === leadId);
                    if (targetIndex !== -1) {
                        this.leads[targetIndex].status = newStatus;
                    }
                    this.refreshDataGrid();
                } catch (err) {
                    alert(`Failed to update booking status: ${err.message}`);
                    this.loadLeadsData();
                }
            });

            tbody.appendChild(tr);
        });
    }

    triggerCSVExport() {
        if (this.leads.length === 0) {
            alert('No records available to export.');
            return;
        }

        // CSV headers
        let csv = "ID,Guest Name,Phone,Email,Interest,Booking Date,Restaurant Branch,City Area,Special Requests,Status,Submitted At\r\n";

        // Generate rows
        this.leads.forEach(lead => {
            const cleanName = (lead.name || '').replace(/"/g, '""');
            const cleanMessage = (lead.message || '').replace(/"/g, '""').replace(/\r?\n/g, ' ');
            const cleanCity = (lead.city || '').replace(/"/g, '""');
            const cleanArea = (lead.area || '').replace(/"/g, '""');

            const row = [
                lead.id,
                `"${cleanName}"`,
                `"${lead.phone || ''}"`,
                `"${lead.email || ''}"`,
                lead.interest || '',
                lead.preferred_date || '',
                `"${cleanCity}"`,
                `"${cleanArea}"`,
                `"${cleanMessage}"`,
                lead.status,
                lead.created_at
            ].join(',');
            csv += row + "\r\n";
        });

        // Create blob with BOM marker to enforce UTF-8 (supporting Arabic fonts in MS Excel)
        const blob = new Blob([new Uint8Array([0xEF, 0xBB, 0xBF]), csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.setAttribute("href", url);
        link.setAttribute("download", `steak_house_leads_${new Date().toISOString().split('T')[0]}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    handleLogout() {
        this.isAuthenticated = false;
        sessionStorage.removeItem('steakhouse_admin_auth');
        this.renderView();
    }

    escapeStr(str) {
        if (!str) return '';
        return str.replace(/[&<>'"]/g, 
            tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
        );
    }
}

// Instantiate Admin Portal on DOM load
document.addEventListener('DOMContentLoaded', () => {
    window.AdminPortal = new AdminPortal();
});
