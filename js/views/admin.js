window.AdminView = {
    render: function () {
        const reports = Store.getReports() || [];
        const totalReports = reports.length;
        const activeMissing = reports.filter(r => r.status === 'Missing').length;
        const foundResolved = reports.filter(r => r.status === 'Found' || r.status === 'Closed').length;
        const pendingVerification = reports.filter(r => r.status === 'Pending').length;

        const div = document.createElement('div');
        div.className = 'container animate-fade-in pb-4';
        div.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 30px; flex-wrap: wrap; gap: 15px;">
                <div>
                    <h1 style="margin: 0; font-size: 2rem;" data-i18n="admin_dashboard">Admin Dashboard</h1>
                    <p style="color: var(--text-secondary); margin: 0;" data-i18n="admin_subtitle">Moderation Panel for Rabta Reports</p>
                </div>
                <div style="display: flex; gap: 10px; align-items: center;">
                    <span id="btn-super-admin" class="badge" style="background: var(--bg-secondary); color: var(--text-primary); padding: 8px 16px; border: 1px solid var(--border-color); cursor: pointer; transition: all 0.2s;" onmouseover="this.style.borderColor='var(--primary-green)';" onmouseout="this.style.borderColor='var(--border-color)';">
                        <i class="fa-solid fa-user-shield" style="margin-right: 5px; color: var(--primary-green);"></i> <span data-i18n="super_admin">Super Admin</span>
                    </span>
                    <button id="btn-export-data" class="btn btn-outline" style="padding: 8px 16px;"><i class="fa-solid fa-download"></i> <span data-i18n="export_data">Export Data</span></button>
                </div>
            </div>
            
            <!-- Quick Stats -->
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 20px; margin-bottom: 40px;">
                <div class="stat-card stat-filter" data-filter="All" style="border-top: 4px solid var(--border-color); cursor: pointer; transition: transform 0.2s;" onmouseover="this.style.transform='translateY(-3px)'" onmouseout="this.style.transform='translateY(0)'">
                    <i class="fa-solid fa-file-contract" style="color: var(--text-secondary);"></i>
                    <h4 data-i18n="total_reports">Total Reports</h4>
                    <div class="value" id="stat-total-reports">${totalReports}</div>
                </div>
                <div class="stat-card stat-filter" data-filter="Missing" style="border-top: 4px solid var(--danger); cursor: pointer; transition: transform 0.2s;" onmouseover="this.style.transform='translateY(-3px)'" onmouseout="this.style.transform='translateY(0)'">
                    <i class="fa-solid fa-triangle-exclamation" style="color: var(--danger);"></i>
                    <h4 data-i18n="active_missing">Active Missing</h4>
                    <div class="value" style="color: var(--danger);" id="stat-active-missing">${activeMissing}</div>
                </div>
                <div class="stat-card stat-filter" data-filter="FoundClosed" style="border-top: 4px solid var(--primary-green); cursor: pointer; transition: transform 0.2s;" onmouseover="this.style.transform='translateY(-3px)'" onmouseout="this.style.transform='translateY(0)'">
                    <i class="fa-solid fa-check-circle" style="color: var(--primary-green);"></i>
                    <h4 data-i18n="found_resolved">Found / Resolved</h4>
                    <div class="value" style="color: var(--primary-green);" id="stat-found-resolved">${foundResolved}</div>
                </div>
                <div class="stat-card stat-filter" data-filter="Pending" style="border-top: 4px solid var(--primary-orange); cursor: pointer; transition: transform 0.2s;" onmouseover="this.style.transform='translateY(-3px)'" onmouseout="this.style.transform='translateY(0)'">
                    <i class="fa-solid fa-clock-rotate-left" style="color: var(--primary-orange);"></i>
                    <h4 data-i18n="status_pending">Pending Verification</h4>
                    <div class="value" style="color: var(--primary-orange);" id="stat-pending-verification">${pendingVerification}</div>
                </div>
            </div>

            <!-- Moderation Tools Area (Charts placeholder) -->
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(400px, 1fr)); gap: 20px; margin-bottom: 40px;">
                <div class="card" style="padding: 24px; min-height: 250px; display: flex; flex-direction: column; background: var(--card-bg); border-radius: 12px; box-shadow: var(--shadow-sm); border: 1px solid var(--border-color);">
                    <h3 style="margin-bottom: 20px; font-size: 1.2rem;" data-i18n="reports_by_province">Reports by Province</h3>
                    <div style="flex: 1; position: relative;">
                        <canvas id="provinceChart"></canvas>
                    </div>
                </div>
                <div class="card" style="padding: 24px;">
                    <h3 style="margin-bottom: 15px; font-size: 1.2rem;" data-i18n="quick_actions">Quick Actions</h3>
                    <div style="display: flex; flex-direction: column; gap: 10px;">
                        <button class="btn btn-outline" id="btn-verify-users" style="justify-content: flex-start;"><i class="fa-solid fa-user-check" style="width: 25px;"></i> <span data-i18n="verify_users">Verify Pending Users</span></button>
                        <button class="btn btn-outline" id="btn-broadcast-alert" style="justify-content: flex-start;"><i class="fa-solid fa-tower-broadcast" style="width: 25px;"></i> <span data-i18n="broadcast_alert">Broadcast Alert to NGOs</span></button>
                        <button class="btn btn-outline" id="btn-run-detection" style="justify-content: flex-start;"><i class="fa-solid fa-magnifying-glass-location" style="width: 25px;"></i> <span data-i18n="run_detection">Run Duplicate Image Detection</span></button>
                    </div>
                </div>
            </div>

            <!-- Report Management Table -->
            <div class="card" style="padding: 24px;">
                <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 20px;">
                    <h3 style="margin: 0;" data-i18n="report_verification">Report Verification & Moderation</h3>
                    
                    <div style="position: relative; width: 350px;">
                        <div style="display: flex; gap: 8px;">
                            <input type="text" id="admin-search-input" class="form-control" placeholder="Search ID or Name..." style="flex: 1; padding: 10px 15px; border-radius: 8px;">
                            <button id="btn-toggle-filters" class="btn btn-outline" style="padding: 10px 15px; border-radius: 8px;"><i class="fa-solid fa-sliders"></i></button>
                        </div>
                        
                        <div id="admin-filters-dropdown" style="display: none; position: absolute; right: 0; top: 110%; width: 100%; min-width: 300px; background: var(--card-bg); border: 1px solid var(--border-color); border-radius: 12px; padding: 20px; box-shadow: var(--shadow-lg); z-index: 100;">
                            <h4 style="margin-top: 0; margin-bottom: 15px; font-size: 0.95rem; border-bottom: 1px solid var(--border-color); padding-bottom: 10px;">Advanced Filters</h4>
                            <div style="display: flex; flex-direction: column; gap: 12px;">
                                <div>
                                    <label style="font-size: 0.8rem; font-weight: 600; color: var(--text-secondary); display: block; margin-bottom: 4px;">Subject</label>
                                    <input type="text" id="filter-subject" class="form-control" placeholder="E.g. Wallet, Phone..." style="width: 100%; padding: 8px; font-size: 0.9rem;">
                                </div>
                                <div>
                                    <label style="font-size: 0.8rem; font-weight: 600; color: var(--text-secondary); display: block; margin-bottom: 4px;">Location</label>
                                    <input type="text" id="filter-location" class="form-control" placeholder="E.g. Lahore..." style="width: 100%; padding: 8px; font-size: 0.9rem;">
                                </div>
                                <div>
                                    <label style="font-size: 0.8rem; font-weight: 600; color: var(--text-secondary); display: block; margin-bottom: 4px;">Date Reported</label>
                                    <input type="date" id="filter-date" class="form-control" style="width: 100%; padding: 8px; font-size: 0.9rem;">
                                </div>
                                <div>
                                    <label style="font-size: 0.8rem; font-weight: 600; color: var(--text-secondary); display: block; margin-bottom: 4px;">Status</label>
                                    <select id="filter-status" class="form-control" style="width: 100%; padding: 8px; font-size: 0.9rem;">
                                        <option value="">Any Status</option>
                                        <option value="Missing">Missing</option>
                                        <option value="Found">Found</option>
                                        <option value="Closed">Closed</option>
                                        <option value="Pending">Pending</option>
                                    </select>
                                </div>
                                <div style="margin-top: 5px;">
                                    <button id="btn-clear-filters" class="btn btn-outline" style="width: 100%; padding: 8px; font-size: 0.9rem;"><i class="fa-solid fa-eraser"></i> Clear Filters</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div style="overflow-x: auto;">
                    <table style="width: 100%; border-collapse: collapse; text-align: left; min-width: 800px;">
                        <thead>
                            <tr style="border-bottom: 2px solid var(--border-color); background: var(--bg-secondary);">
                                <th style="padding: 12px 16px; font-weight: 600; color: var(--text-secondary); border-radius: 8px 0 0 0;" data-i18n="th_id_date">ID / Date</th>
                                <th style="padding: 12px 16px; font-weight: 600; color: var(--text-secondary);" data-i18n="th_subject">Subject</th>
                                <th style="padding: 12px 16px; font-weight: 600; color: var(--text-secondary);" data-i18n="th_location">Location</th>
                                <th style="padding: 12px 16px; font-weight: 600; color: var(--text-secondary);" data-i18n="th_status">Status</th>
                                <th style="padding: 12px 16px; font-weight: 600; color: var(--text-secondary); border-radius: 0 8px 0 0; text-align: right;" data-i18n="th_actions">Actions</th>
                            </tr>
                        </thead>
                        <tbody id="admin-table-body">
                            <!-- Injected rows -->
                        </tbody>
                    </table>
                </div>
            </div>
        `;

        // Populate Table
        const tbody = div.querySelector('#admin-table-body');

        reports.forEach(report => {
            const isPerson = report.type === 'person';
            const title = isPerson ? report.name : report.itemName;
            const badgeClass = report.status === 'Missing' ? 'badge-missing' : (report.status === 'Found' ? 'badge-found' : 'badge-closed');
            const icon = isPerson ? 'fa-user' : 'fa-box';

            tbody.innerHTML += `
                <tr style="border-bottom: 1px solid var(--border-color); transition: var(--transition);" class="table-row-hover">
                    <td style="padding: 16px;">
                        <div style="font-family: monospace; font-weight: 600; color: var(--text-primary);">${report.id}</div>
                        <div style="font-size: 0.8rem; color: var(--text-secondary);">${report.dateReported}</div>
                    </td>
                    <td style="padding: 16px;">
                        <div style="display: flex; align-items: center; gap: 10px;">
                            <img src="${report.imageUrl}" style="width: 40px; height: 40px; border-radius: 4px; object-fit: cover;">
                            <div>
                                <div style="font-weight: 600; color: var(--text-primary);">${title}</div>
                                <div style="font-size: 0.8rem; color: var(--text-secondary);"><i class="fa-solid ${icon}"></i> ${window.t('type_' + report.type)}</div>
                            </div>
                        </div>
                    </td>
                    <td style="padding: 16px; font-size: 0.95rem; color: var(--text-secondary);">
                        <i class="fa-solid fa-location-dot"></i> ${report.location.city}, ${window.t('prov_' + report.location.province.toLowerCase().replace(' ', '_')) || report.location.province}
                    </td>
                    <td style="padding: 16px;">
                        <select class="form-control status-select" data-id="${report.id}" style="padding: 6px; font-size: 0.85rem; width: auto; font-weight: 600;">
                            <option value="Missing" ${report.status === 'Missing' ? 'selected' : ''}>${window.t('status_missing')}</option>
                            <option value="Found" ${report.status === 'Found' ? 'selected' : ''}>${window.t('status_found')}</option>
                            <option value="Closed" ${report.status === 'Closed' ? 'selected' : ''}>${window.t('status_closed')}</option>
                            <option value="Pending" ${report.status === 'Pending' ? 'selected' : ''}>${window.t('status_pending')}</option>
                        </select>
                    </td>
                    <td style="padding: 16px; text-align: right;">
                        <button class="btn btn-outline btn-view-report" data-id="${report.id}" style="padding: 6px 10px; font-size: 0.85rem; margin-right: 5px;" title="View Details"><i class="fa-solid fa-eye"></i></button>
                        <button class="btn btn-primary btn-delete-report" data-id="${report.id}" style="padding: 6px 10px; font-size: 0.85rem; background: var(--danger); border: none;" title="Delete"><i class="fa-solid fa-trash"></i></button>
                    </td>
                </tr>
            `;
        });

        // Add event listeners for status change mock
        const selects = div.querySelectorAll('.status-select');
        selects.forEach(select => {
            select.addEventListener('change', (e) => {
                const newStatus = e.target.value;
                const id = e.target.getAttribute('data-id');
                // Mock update store
                const allReports = Store.getReports();
                const reportIndex = allReports.findIndex(r => r.id === id);
                if (reportIndex !== -1) {
                    allReports[reportIndex].status = newStatus;
                    Store.setReports(allReports);

                    // Update live stats
                    const updatedTotal = allReports.length;
                    const updatedActive = allReports.filter(r => r.status === 'Missing').length;
                    const updatedFound = allReports.filter(r => r.status === 'Found' || r.status === 'Closed').length;
                    const updatedPending = allReports.filter(r => r.status === 'Pending').length;

                    const statTotal = div.querySelector('#stat-total-reports');
                    const statActive = div.querySelector('#stat-active-missing');
                    const statFound = div.querySelector('#stat-found-resolved');
                    const statPending = div.querySelector('#stat-pending-verification');

                    if (statTotal) statTotal.textContent = updatedTotal;
                    if (statActive) statActive.textContent = updatedActive;
                    if (statFound) statFound.textContent = updatedFound;
                    if (statPending) statPending.textContent = updatedPending;
                }

                // Add a subtle flash effect to row to confirm save
                const row = e.target.closest('tr');
                row.style.backgroundColor = 'rgba(0, 100, 0, 0.1)';
                setTimeout(() => row.style.backgroundColor = '', 500);
            });
        });

        // Action Buttons Logic
        const viewBtns = div.querySelectorAll('.btn-view-report');
        viewBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.currentTarget.getAttribute('data-id');
                const btnIcon = e.currentTarget.querySelector('i');
                const originalClass = btnIcon.className;

                // Toggle eye-slash
                if (originalClass.includes('fa-eye-slash')) {
                    btnIcon.className = 'fa-solid fa-eye';
                } else {
                    btnIcon.className = 'fa-solid fa-eye-slash';
                    alert(`Viewing details for Report ID: ${id}`);
                }
            });
        });

        const deleteBtns = div.querySelectorAll('.btn-delete-report');
        deleteBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.currentTarget.getAttribute('data-id');
                if (confirm(`Are you sure you want to delete report ID: ${id}?\nThis action cannot be undone.`)) {
                    // Update store
                    const allReports = Store.getReports();
                    const updatedReports = allReports.filter(r => r.id !== id);
                    Store.setReports(updatedReports);

                    // Update live stats
                    const updatedTotal = updatedReports.length;
                    const updatedActive = updatedReports.filter(r => r.status === 'Missing').length;
                    const updatedFound = updatedReports.filter(r => r.status === 'Found' || r.status === 'Closed').length;
                    const updatedPending = updatedReports.filter(r => r.status === 'Pending').length;

                    const statTotal = div.querySelector('#stat-total-reports');
                    const statActive = div.querySelector('#stat-active-missing');
                    const statFound = div.querySelector('#stat-found-resolved');
                    const statPending = div.querySelector('#stat-pending-verification');

                    if (statTotal) statTotal.textContent = updatedTotal;
                    if (statActive) statActive.textContent = updatedActive;
                    if (statFound) statFound.textContent = updatedFound;
                    if (statPending) statPending.textContent = updatedPending;

                    // Remove row from DOM with animation
                    const row = e.currentTarget.closest('tr');
                    row.style.opacity = '0';
                    setTimeout(() => row.remove(), 300);
                }
            });
        });

        // Quick Actions Logic
        const btnVerify = div.querySelector('#btn-verify-users');
        const btnBroadcast = div.querySelector('#btn-broadcast-alert');
        const btnDetection = div.querySelector('#btn-run-detection');

        function showMockAlert(button, originalText, successText, iconClass) {
            button.innerHTML = `<i class="${iconClass} fa-spin" style="width: 25px;"></i> Processing...`;
            button.style.pointerEvents = 'none';
            button.style.opacity = '0.7';

            setTimeout(() => {
                button.innerHTML = `<i class="fa-solid fa-check" style="width: 25px; color: var(--primary-green);"></i> ${successText}`;
                button.style.borderColor = 'var(--primary-green)';
                button.style.background = 'rgba(0, 100, 0, 0.05)';
                button.style.opacity = '1';

                setTimeout(() => {
                    button.innerHTML = `<i class="${iconClass}" style="width: 25px;"></i> ${originalText}`;
                    button.style.borderColor = '';
                    button.style.background = '';
                    button.style.pointerEvents = 'all';
                }, 3000);
            }, 1000);
        }

        if (btnVerify) btnVerify.addEventListener('click', () => showMockAlert(btnVerify, 'Verify Pending Users', '15 Users Verified', 'fa-solid fa-user-check'));
        if (btnBroadcast) btnBroadcast.addEventListener('click', () => showMockAlert(btnBroadcast, 'Broadcast Alert to NGOs', 'Alert Sent to 12 NGOs', 'fa-solid fa-tower-broadcast'));
        if (btnDetection) btnDetection.addEventListener('click', () => showMockAlert(btnDetection, 'Run Duplicate Image Detection', 'No Duplicates Found', 'fa-solid fa-magnifying-glass-location'));

        // Advanced Search Logic
        const searchInput = div.querySelector('#admin-search-input');
        const filterSubject = div.querySelector('#filter-subject');
        const filterDate = div.querySelector('#filter-date');
        const filterLocation = div.querySelector('#filter-location');
        const filterStatus = div.querySelector('#filter-status');
        const btnClearFilters = div.querySelector('#btn-clear-filters');

        // Toggle Dropdown Layout
        const btnToggleFilters = div.querySelector('#btn-toggle-filters');
        const filterDropdown = div.querySelector('#admin-filters-dropdown');
        if (btnToggleFilters && filterDropdown) {
            btnToggleFilters.addEventListener('click', () => {
                const isVisible = filterDropdown.style.display === 'block';
                filterDropdown.style.display = isVisible ? 'none' : 'block';
                btnToggleFilters.style.background = isVisible ? '' : 'var(--primary-green)';
                btnToggleFilters.style.color = isVisible ? '' : 'white';
            });

            // Close if clicked outside
            document.addEventListener('click', (e) => {
                if (!btnToggleFilters.contains(e.target) && !filterDropdown.contains(e.target)) {
                    filterDropdown.style.display = 'none';
                    btnToggleFilters.style.background = '';
                    btnToggleFilters.style.color = '';
                }
            });
            // Stop dropdwn close on inside click
            filterDropdown.addEventListener('click', e => e.stopPropagation());
        }

        function applyFilters() {
            const vGlobal = searchInput ? searchInput.value.toLowerCase().trim() : '';
            const vSubject = filterSubject ? filterSubject.value.toLowerCase().trim() : '';
            const vDate = filterDate ? filterDate.value : ''; // YYYY-MM-DD
            const vLoc = filterLocation ? filterLocation.value.toLowerCase().trim() : '';
            const vStatus = filterStatus ? filterStatus.value : '';

            const rows = tbody.querySelectorAll('tr');

            rows.forEach(row => {
                const tds = row.querySelectorAll('td');
                if (tds.length < 4) return;

                // Extract precise column text
                const rowId = tds[0].querySelector('div:first-child').innerText.toLowerCase();
                const rowDate = tds[0].querySelector('div:last-child').innerText;
                const rowSubject = tds[1].querySelector('div > div > div:first-child').innerText.toLowerCase();
                const rowLoc = tds[2].innerText.toLowerCase();

                const statusSelect = row.querySelector('.status-select');
                const rowStatus = statusSelect ? statusSelect.value : '';

                // Match flags
                const matchGlobal = !vGlobal || rowId.includes(vGlobal) || rowSubject.includes(vGlobal);
                const matchSubject = !vSubject || rowSubject.includes(vSubject);
                const matchDate = !vDate || rowDate === vDate;
                const matchLoc = !vLoc || rowLoc.includes(vLoc);
                const matchStatus = !vStatus || rowStatus === vStatus;

                if (matchGlobal && matchSubject && matchDate && matchLoc && matchStatus) {
                    row.style.display = '';
                } else {
                    row.style.display = 'none';
                }
            });
        }

        [searchInput, filterSubject, filterDate, filterLocation, filterStatus].forEach(input => {
            if (input) input.addEventListener('input', applyFilters);
        });

        if (btnClearFilters) {
            btnClearFilters.addEventListener('click', () => {
                if (searchInput) searchInput.value = '';
                if (filterSubject) filterSubject.value = '';
                if (filterDate) filterDate.value = '';
                if (filterLocation) filterLocation.value = '';
                if (filterStatus) filterStatus.value = '';
                applyFilters();
            });
        }

        // Stat Card Filtering Logic
        const filterCards = div.querySelectorAll('.stat-filter');
        filterCards.forEach(card => {
            card.addEventListener('click', (e) => {
                const filterType = e.currentTarget.getAttribute('data-filter');
                const rows = tbody.querySelectorAll('tr');

                // Visual feedback for selected standard
                filterCards.forEach(c => c.style.opacity = '0.6');
                e.currentTarget.style.opacity = '1';

                rows.forEach(row => {
                    const statusSelect = row.querySelector('.status-select');
                    if (!statusSelect) return;

                    const currentStatus = statusSelect.value;
                    let show = false;

                    switch (filterType) {
                        case 'All':
                            show = true;
                            break;
                        case 'Missing':
                            if (currentStatus === 'Missing') show = true;
                            break;
                        case 'FoundClosed':
                            if (currentStatus === 'Found' || currentStatus === 'Closed') show = true;
                            break;
                        case 'Pending':
                            if (currentStatus === 'Pending') show = true;
                            break;
                    }

                    if (show) {
                        row.style.display = '';
                        // Re-apply latest search value if exists
                        const term = searchInput ? searchInput.value.toLowerCase().trim() : '';
                        if (term && !row.innerText.toLowerCase().includes(term)) {
                            row.style.display = 'none';
                        }
                    } else {
                        row.style.display = 'none';
                    }
                });
            });
        });

        // Export Data Logic (Excel .xlsx)
        const btnExport = div.querySelector('#btn-export-data');
        if (btnExport) {
            btnExport.addEventListener('click', () => {
                const allReports = Store.getReports() || [];
                if (allReports.length === 0) return alert("No records to export.");

                // Format data for Excel
                const excelData = allReports.map(r => ({
                    'Report ID': r.id,
                    'Type': r.type === 'person' ? 'Missing Person' : 'Lost Item',
                    'Name / Item': r.type === 'person' ? r.name : r.itemName,
                    'Status': r.status,
                    'Date Reported': r.dateReported,
                    'City': r.location.city,
                    'Province': r.location.province
                }));

                try {
                    // Create worksheet and workbook using SheetJS
                    const worksheet = XLSX.utils.json_to_sheet(excelData);

                    // Auto-filter and column widths for better UX
                    worksheet['!autofilter'] = { ref: XLSX.utils.encode_range(XLSX.utils.decode_range(worksheet['!ref'])) };
                    worksheet['!cols'] = [
                        { wch: 15 }, // ID
                        { wch: 15 }, // Type
                        { wch: 25 }, // Name
                        { wch: 12 }, // Status
                        { wch: 15 }, // Date
                        { wch: 20 }, // City
                        { wch: 20 }  // Province
                    ];

                    const workbook = XLSX.utils.book_new();
                    XLSX.utils.book_append_sheet(workbook, worksheet, "Rabta Reports");

                    // Generate and download file
                    const fileName = `Rabta_Reports_Export_${new Date().toISOString().split('T')[0]}.xlsx`;
                    XLSX.writeFile(workbook, fileName);

                    showMockAlert(btnExport, 'Export Data', 'Excel Exported', 'fa-solid fa-download');
                } catch (error) {
                    console.error("Excel generation failed:", error);
                    alert("Failed to export Excel file. Ensure SheetJS is loaded.");
                }
            });
        }

        // Super Admin Badge Logic
        const btnSuperAdmin = div.querySelector('#btn-super-admin');
        if (btnSuperAdmin) {
            btnSuperAdmin.addEventListener('click', () => {
                const icon = btnSuperAdmin.querySelector('i');
                const originalColor = icon.style.color;
                icon.style.color = 'var(--primary-orange)';
                icon.className = 'fa-solid fa-unlock-keyhole';
                setTimeout(() => {
                    icon.style.color = originalColor;
                    icon.className = 'fa-solid fa-user-shield';
                }, 2000);
            });
        }

        return div;
    },
    postRender: function () {
        const ctx = document.getElementById('provinceChart');
        if (ctx && typeof Chart !== 'undefined') {
            // Check for existing chart instance to destroy (prevent drawing multiple charts)
            let chartStatus = Chart.getChart("provinceChart"); // <canvas> id
            if (chartStatus != undefined) {
                chartStatus.destroy();
            }

            const isDark = document.body.classList.contains('dark-mode');
            const textColor = isDark ? '#cbd5e1' : '#1e293b'; // Darker color for light mode

            const reports = Store.getReports() || [];
            const provinceCounts = {
                'Punjab': 0,
                'Sindh': 0,
                'Khyber Pakhtunkhwa': 0,
                'Balochistan': 0,
                'Islamabad': 0,
                'Azad Kashmir': 0,
                'Gilgit Baltistan': 0
            };
            reports.forEach(r => {
                if (r.location && r.location.province) {
                    if (provinceCounts[r.location.province] !== undefined) {
                        provinceCounts[r.location.province]++;
                    }
                }
            });
            const dataValues = [
                provinceCounts['Punjab'],
                provinceCounts['Sindh'],
                provinceCounts['Khyber Pakhtunkhwa'],
                provinceCounts['Balochistan'],
                provinceCounts['Islamabad'],
                provinceCounts['Azad Kashmir'],
                provinceCounts['Gilgit Baltistan']
            ];

            // Register plugin if available
            const chartPlugins = typeof ChartDataLabels !== 'undefined' ? [ChartDataLabels] : [];

            new Chart(ctx, {
                type: 'doughnut',
                plugins: chartPlugins,
                data: {
                    labels: [
                        '(' + dataValues[0] + ') ' + (window.t('prov_punjab') || 'Punjab'),
                        '(' + dataValues[1] + ') ' + (window.t('prov_sindh') || 'Sindh'),
                        '(' + dataValues[2] + ') ' + (window.t('prov_kp') || 'Khyber Pakhtunkhwa'),
                        '(' + dataValues[3] + ') ' + (window.t('prov_balochistan') || 'Balochistan'),
                        '(' + dataValues[4] + ') ' + (window.t('prov_islamabad') || 'Islamabad'),
                        '(' + dataValues[5] + ') ' + (window.t('prov_azad') || 'Azad Kashmir'),
                        '(' + dataValues[6] + ') ' + (window.t('prov_gb') || 'Gilgit Baltistan')
                    ],
                    datasets: [{
                        data: dataValues,
                        backgroundColor: [
                            '#3b82f6', // blue
                            '#10b981', // green
                            '#f59e0b', // amber
                            '#ef4444', // red
                            '#ec4899', // pink
                            '#8b5cf6', // purple
                            '#06b6d4'  // cyan
                        ],
                        borderWidth: isDark ? 2 : 0,
                        borderColor: isDark ? '#1e293b' : '#ffffff' // matches card-bg
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'right',
                            labels: {
                                color: textColor,
                                font: {
                                    family: "'Poppins', sans-serif"
                                }
                            }
                        },
                        tooltip: {
                            callbacks: {
                                label: function (context) {
                                    let sum = context.dataset.data.reduce((a, b) => a + b, 0);
                                    let percentage = sum > 0 ? ((context.parsed * 100) / sum).toFixed(1) + '%' : '0%';
                                    return context.label + ' - ' + percentage;
                                }
                            }
                        },
                        datalabels: {
                            color: '#ffffff',
                            font: {
                                weight: 'bold',
                                family: "'Poppins', sans-serif",
                                size: 11
                            },
                            formatter: (value, ctx) => {
                                if (value === 0) return null; // hide 0 values
                                let sum = ctx.chart.data.datasets[0].data.reduce((a, b) => a + b, 0);
                                let percentage = sum > 0 ? ((value * 100) / sum).toFixed(0) + '%' : '0%';
                                return percentage;
                            },
                            textAlign: 'center',
                            display: function (context) {
                                return context.dataset.data[context.dataIndex] > 0;
                            }
                        }
                    },
                    cutout: '65%' // makes it a thin doughnut
                }
            });
        }
    }
};
