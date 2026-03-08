window.HomeView = {
    render: function () {
        const div = document.createElement('div');
        div.className = 'animate-fade-in';
        div.innerHTML = `
            <!-- Redesigned Hero Universe -->
            <div class="hero-universe">
                <!-- Layer 1: The Deep (Mesh Gradients & Noise) -->
                <div class="hero-bg-deep">
                    <div class="mesh-gradient"></div>
                    <div class="hero-noise"></div>
                </div>

                <!-- Layer 2: The Float (Bokeh & Particles) -->
                <div class="hero-bg-float">
                    <div class="bokeh bokeh-1"></div>
                    <div class="bokeh bokeh-2"></div>
                    <div class="bokeh bokeh-3"></div>
                    <div class="bokeh bokeh-4"></div>
                    
                    <div class="floating-particles">
                        <div class="particle" style="top: 20%; left: 10%; animation-delay: 0s;"></div>
                        <div class="particle" style="top: 30%; left: 80%; animation-delay: 1s;"></div>
                        <div class="particle" style="top: 70%; left: 20%; animation-delay: 2s;"></div>
                        <div class="particle" style="top: 60%; left: 90%; animation-delay: 3s;"></div>
                        <div class="particle" style="top: 10%; left: 50%; animation-delay: 1.5s;"></div>
                    </div>
                </div>

                <!-- Layer 3: The Interaction (Content) -->
                <div class="hero-content">
                    <div class="hero-badge-container">
                        <span class="hero-badge" data-i18n="hero_badge">Serving Pakistan's Communities</span>
                    </div>
                    
                    <h1 class="home-header-title">
                        <span class="reveal-text" data-i18n="hero_title_1">Connect.</span> 
                        <span class="reveal-text" data-i18n="hero_title_2" style="animation-delay: 0.2s;">Locate.</span> 
                        <span class="shimmer-text" data-i18n="hero_title_3" style="animation-delay: 0.4s;">Reunite.</span>
                    </h1>
                    
                    <p class="home-subtitle" data-i18n="hero_subtitle">Pakistan's most trusted community network for recovering lost items and reuniting missing persons.</p>
                    
                    <div class="hero-glass-controls">
                        <div class="hero-search-box">
                            <div class="search-input-wrapper">
                                <i class="fa-solid fa-magnifying-glass search-icon"></i>
                                <input type="text" id="hero-quick-search" placeholder="Search missing persons, items, or locations..." data-i18n="hero_search_placeholder">
                            </div>
                            <button class="btn btn-primary hero-search-btn" onclick="window.location.hash='#explore'">
                                <span data-i18n="search">Search</span>
                            </button>
                        </div>
                    </div>

                    <div class="hero-stats-glass">
                        <div class="hero-stat-item">
                            <span class="stat-number">5k+</span>
                            <span class="stat-label">Reunited</span>
                        </div>
                        <div class="stat-divider"></div>
                        <div class="hero-stat-item">
                            <span class="stat-number">24/7</span>
                            <span class="stat-label">Network</span>
                        </div>
                        <div class="stat-divider"></div>
                        <div class="hero-stat-item">
                            <span class="stat-number">PK-Wide</span>
                            <span class="stat-label">Coverage</span>
                        </div>
                    </div>
                </div>
                
                <div class="hero-bottom-curve">
                    <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0 120L1440 120L1440 0C1440 0 1140 120 720 120C300 120 0 0 0 0L0 120Z" fill="white" class="curve-fill"/>
                    </svg>
                </div>
            </div>
            
            <div class="container" style="padding-top: 20px;">
                <div class="action-cards-grid">
                <a href="#report" class="action-card bg-orange-gradient">
                    <i class="fa-solid fa-user-large"></i>
                    <div class="action-card-text" data-i18n="btn_report_missing">Report Missing Person</div>
                </a>
                <a href="#report" class="action-card bg-teal-gradient">
                    <i class="fa-solid fa-wallet"></i>
                    <div class="action-card-text" data-i18n="btn_report_lost">Report Lost Item</div>
                </a>
                <a href="#explore" class="action-card bg-green-gradient">
                    <i class="fa-solid fa-map-location-dot"></i>
                    <div class="action-card-text" data-i18n="btn_view_nearby">View Reports Near Me</div>
                </a>
            </div>

            <div class="map-thumbnail" id="home-mini-map" style="margin-bottom: 20px; border-radius: 8px; border: 2px dashed rgba(66, 153, 225, 0.4); height: 250px; position: relative; z-index: 1;">
            </div>

            <div class="dual-columns">
                <!-- Missing Persons Column -->
                <div>
                    <div class="list-section-title" data-i18n="home_missing_list">Missing Persons</div>
                    <div class="list-section-content" id="home-missing-list">
                        <!-- Filled by JS -->
                    </div>
                </div>
                <!-- Lost Items Column -->
                <div>
                    <div class="list-section-title" data-i18n="home_items_list">Lost & Found Items</div>
                    <div class="list-section-content" id="home-items-list">
                        <!-- Filled by JS -->
                    </div>
                </div>
            </div>

            <div style="text-align: center; margin-top: 25px; margin-bottom: 35px;">
                <a href="#explore" class="btn btn-secondary" style="padding: 12px 35px; border-radius: 30px; font-weight: 600; text-decoration: none; display: inline-flex; align-items: center; gap: 10px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1); transition: transform 0.2s;" onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">
                    <span data-i18n="view_all_requests">View All Active Requests</span>
                    <i class="fa-solid fa-arrow-right"></i>
                </a>
            </div>

            <div class="emergency-contacts-block">
                <div class="emergency-contacts-block">
                    <h3 style="font-size: 1.1rem; color: var(--text-primary); text-align: center; margin-bottom: 25px;" data-i18n="emergency_contacts">Emergency Contacts</h3>
                    <div class="emergency-buttons">
                        <a href="tel:115" class="btn btn-edhi pulse-animation"><i class="fa-solid fa-phone"></i> <span data-i18n="call_edhi">Call Edhi</span></a>
                        <a href="tel:1020" class="btn btn-chhipa pulse-animation"><i class="fa-solid fa-phone"></i> <span data-i18n="call_chhipa">Call Chhipa</span></a>
                        <a href="tel:15" class="btn btn-police pulse-animation"><i class="fa-solid fa-phone"></i> <span data-i18n="call_police">Call Police 15</span></a>
                    </div>
                </div>
            </div> <!-- Close container -->
        `;

        const reports = Store.getReports() || [];

        // Populate Missing
        const missingList = div.querySelector('#home-missing-list');
        const missingPersons = reports.filter(r => r.type === 'person' && r.status === 'Missing').slice(0, 5);

        if (missingPersons.length > 0) {
            missingList.innerHTML = missingPersons.map(p => `
                <div class="report-mini-card">
                    <img src="${p.imageUrl}" class="report-mini-img" alt="${p.name}">
                    <div class="report-mini-details">
                        <h4 style="color: var(--text-primary); font-weight: 600;">${p.name}</h4>
                        <p><span data-i18n="age_label">Age: </span>${p.age}, ${window.t('prov_' + p.location.province.toLowerCase().replace(' ', '_')) || p.location.city}</p>
                        <p style="font-weight: 500;" data-i18n="status_${p.status.toLowerCase()}">${p.status}</p>
                    </div>
                </div>
            `).join('');
        } else {
            missingList.innerHTML = `<p style="color: var(--text-secondary); text-align: center; margin-top: 20px;" data-i18n="home_no_records">No records</p>`;
        }

        // Populate Items
        const itemsList = div.querySelector('#home-items-list');
        const items = reports.filter(r => r.type === 'item' && r.status === 'Missing').slice(0, 5);

        if (items.length > 0) {
            itemsList.innerHTML = items.map(i => `
                <div class="report-mini-card">
                    <img src="${i.imageUrl}" class="report-mini-img" alt="${i.itemName}">
                    <div class="report-mini-details">
                        <h4 style="color: var(--text-primary); font-weight: 600;">${i.itemName}</h4>
                        <p>${window.t('prov_' + i.location.province.toLowerCase().replace(' ', '_')) || i.location.city}</p>
                        <p style="font-weight: 500;" data-i18n="status_${i.status.toLowerCase()}">${i.status}</p>
                    </div>
                </div>
            `).join('');
        } else {
            itemsList.innerHTML = `<p style="color: var(--text-secondary); text-align: center; margin-top: 20px;" data-i18n="home_no_records">No records</p>`;
        }

        return div;
    },
    postRender: function () {
        const mapEl = document.getElementById('home-mini-map');
        if (mapEl && !mapEl._leaflet_id && typeof L !== 'undefined') {
            const map = L.map('home-mini-map', { zoomControl: true }).setView([30.3753, 69.3451], 5); // Pakistan coordinates
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; OpenStreetMap contributors'
            }).addTo(map);

            const reports = Store.getReports() || [];
            reports.forEach(r => {
                if (r.location && r.location.lat) {
                    L.marker([r.location.lat, r.location.lng]).addTo(map)
                        .bindPopup(`<b>${r.name || r.itemName}</b><br>${r.location.city}`);
                }
            });
            setTimeout(() => map.invalidateSize(), 350); // Timeout allows the CSS transition of Simulator to finish
        }
    }
};
