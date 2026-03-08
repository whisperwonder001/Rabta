window.ExploreView = {
    render: function () {
        const div = document.createElement('div');
        div.className = 'animate-fade-in';
        div.style.height = 'calc(100vh - var(--nav-height))'; // Full height minus navbar
        div.style.display = 'flex';
        div.style.flexDirection = 'column';

        div.innerHTML = `
            <div style="padding: 15px 20px; background-color: var(--card-bg); border-bottom: 1px solid var(--border-color); display: flex; gap: 15px; flex-wrap: wrap; align-items: center; z-index: 2; position: relative; box-shadow: var(--shadow-sm);">
                <div style="flex: 1; min-width: 250px; position: relative;">
                    <i class="fa-solid fa-magnifying-glass" style="position: absolute; left: 15px; top: 50%; transform: translateY(-50%); color: var(--text-secondary);"></i>
                    <input type="text" class="form-control" placeholder="Search by City, Province, Name..." style="padding-left: 40px;" data-i18n="dummy_search" id="search-input">
                </div>
                <select class="form-control" style="width: auto; min-width: 150px;" id="filter-type">
                    <option value="all" data-i18n="filter_all_types">All Types</option>
                    <option value="person" data-i18n="filter_missing_persons">Missing Persons</option>
                    <option value="item" data-i18n="filter_lost_items">Lost Items</option>
                </select>
                <select class="form-control" style="width: auto; min-width: 150px;" id="filter-province">
                    <option value="all" data-i18n="filter_all_pakistan">All Pakistan</option>
                    <option value="Punjab" data-i18n="prov_punjab">Punjab</option>
                    <option value="Sindh" data-i18n="prov_sindh">Sindh</option>
                    <option value="Khyber Pakhtunkhwa" data-i18n="prov_kp">Khyber Pakhtunkhwa</option>
                    <option value="Balochistan" data-i18n="prov_balochistan">Balochistan</option>
                    <option value="Azad Kashmir" data-i18n="prov_azad">Azad Kashmir</option>
                    <option value="Gilgit Baltistan" data-i18n="prov_gb">Gilgit Baltistan</option>
                </select>
                <button class="btn btn-primary" id="filter-btn"><i class="fa-solid fa-filter"></i> <span data-i18n="filter_btn_apply">Apply</span></button>
            </div>
            
            <div id="map-container" style="flex: 1; width: 100%; z-index: 1;">
                <!-- Leaflet map will be rendered here -->
            </div>
        `;

        // Filtering logic is handled in postRender where the map instance exists

        return div;
    },
    postRender: function () {
        // Initialize Leaflet Map
        const mapContainer = document.getElementById('map-container');
        if (!mapContainer) return;

        // Default center to Pakistan roughly
        const map = L.map('map-container').setView([30.3753, 69.3451], 6);

        // Determine map style based on theme
        const isDark = document.body.classList.contains('dark-mode');
        const tileUrl = isDark ?
            'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png' :
            'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';

        const attribution = isDark ?
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>' :
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

        L.tileLayer(tileUrl, { attribution: attribution }).addTo(map);

        let markerGroup = L.featureGroup().addTo(map);

        function renderMarkers(filteredReports) {
            markerGroup.clearLayers();

            filteredReports.forEach(report => {
                if (report.location && report.location.lat && report.location.lng) {
                    // Color mapping: Green for person, Orange for Item, Red for Medical/Child
                    let colorClass = '#2E8B57'; // primary green
                    if (report.type === 'item') colorClass = '#ff8c00'; // primary orange
                    if (report.urgency === 'Child' || report.urgency === 'Medical') colorClass = '#dc3545'; // danger red

                    if (report.status === 'Found' || report.status === 'Closed') {
                        colorClass = '#6c757d'; // grey for resolved
                    }

                    const isPerson = report.type === 'person';

                    L.circleMarker([report.location.lat, report.location.lng], {
                        color: colorClass,
                        fillColor: colorClass,
                        fillOpacity: 0.8,
                        radius: 12,
                        weight: 2
                    }).addTo(markerGroup)
                        .bindPopup(`
                        <div style="min-width: 250px; font-family: var(--font-primary);">
                            <img src="${report.imageUrl}" alt="" style="width: 100%; height: 120px; object-fit: cover; border-radius: 4px; margin-bottom: 10px;">
                            <h4 style="margin: 0 0 5px 0; font-size: 1.1rem; color: #333;">${isPerson ? report.name : report.itemName}</h4>
                            <div style="display: flex; gap: 5px; margin-bottom: 8px;">
                                <span style="font-size: 0.75rem; background: #eee; padding: 2px 6px; border-radius: 4px; color: #333;">${window.t('type_' + report.type)}</span>
                                <span style="font-size: 0.75rem; background: ${colorClass}; color: white; padding: 2px 6px; border-radius: 4px;">${window.t('status_' + report.status.toLowerCase())}</span>
                            </div>
                            <p style="margin: 0 0 10px 0; font-size: 0.85rem; color: #666;">
                                <i class="fa-solid fa-location-dot"></i> ${report.location.city}, ${window.t('prov_' + report.location.province.toLowerCase().replace(' ', '_')) || report.location.province}
                            </p>
                            <a href="tel:${report.contactPhone}" style="display: block; width: 100%; text-align: center; background: #2E8B57; color: white; padding: 8px; border-radius: 4px; text-decoration: none; font-size: 0.9rem;">
                                <i class="fa-solid fa-phone"></i> ${window.t('map_popup_contact')}
                            </a>
                        </div>
                    `);
                }
            });

            // Auto-fit map to markers if there are any
            if (markerGroup.getLayers().length > 0) {
                map.fitBounds(markerGroup.getBounds(), { padding: [50, 50], maxZoom: 14 });
            }
        }

        // Initial render
        const allReports = Store.getReports() || [];
        renderMarkers(allReports);

        // Map Filtering Logic
        const filterBtn = document.getElementById('filter-btn');
        const searchInput = document.getElementById('search-input');
        const typeSelect = document.getElementById('filter-type');
        const provinceSelect = document.getElementById('filter-province');

        if (filterBtn) {
            filterBtn.addEventListener('click', () => {
                const searchTerm = searchInput.value.toLowerCase().trim();
                const typeVal = typeSelect.value;
                const provVal = provinceSelect.value;

                const filtered = allReports.filter(report => {
                    const isPerson = report.type === 'person';
                    const nameMatch = isPerson ? report.name.toLowerCase() : report.itemName.toLowerCase();
                    const cityMatch = report.location.city.toLowerCase();
                    const provMatch = report.location.province.toLowerCase();

                    // Search text matches name, city, or province
                    const matchesSearch = searchTerm === '' ||
                        nameMatch.includes(searchTerm) ||
                        cityMatch.includes(searchTerm) ||
                        provMatch.includes(searchTerm);

                    // Type matches
                    const matchesType = typeVal === 'all' || report.type === typeVal;

                    // Province matches
                    const matchesProv = provVal === 'all' || report.location.province === provVal;

                    return matchesSearch && matchesType && matchesProv;
                });

                renderMarkers(filtered);
            });
        }

        // Re-render map on window resize or when layout stabilizes
        setTimeout(() => map.invalidateSize(), 200);
    }
};
