// ====================================================================
// GLOBAL BOOK SUPPLY CHAIN DASHBOARD — APPLICATION LOGIC
// ====================================================================

// ----------------------------------------------------------------
// STATE
// ----------------------------------------------------------------
let currentPage = 1;
let pageSize = 25;
let totalPages = 1;
let filteredData = [];
let sortCol = -1;
let sortDir = 'asc';
let map = null;

// Layer groups for toggle
let layerGroups = {
    ports: null,
    warehouses: null,
    r1r2: null,
    r2r3: null,
    polygons: null,
};

let activeRegionHighlight = 'all';

// ----------------------------------------------------------------
// INITIALIZATION
// ----------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    initDataTable();
    initFilters();
    bindFilterEvents();
    
    // Update badge
    document.getElementById('dataCountBadge').textContent = `${SUPPLY_CHAIN_DATA.masterTable.length} records`;
});

// ----------------------------------------------------------------
// PAGE SWITCHING
// ----------------------------------------------------------------
function switchPage(page) {
    // Remove active from all
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
    
    if (page === 'data') {
        document.getElementById('page-data').classList.add('active');
        document.getElementById('tab-data').classList.add('active');
    } else {
        document.getElementById('page-map').classList.add('active');
        document.getElementById('tab-map').classList.add('active');
        
        // Initialize map lazily
        if (!map) {
            setTimeout(() => initMap(), 100);
        } else {
            setTimeout(() => map.invalidateSize(), 100);
        }
    }
}

// ================================================================
//  PAGE 1 — DATA TABLE
// ================================================================

function initDataTable() {
    filteredData = [...SUPPLY_CHAIN_DATA.masterTable];
    renderTable();
}

function initFilters() {
    const regions = new Set();
    const countries = new Set();
    const jenisData = new Set();
    
    SUPPLY_CHAIN_DATA.masterTable.forEach(row => {
        if (row[0]) regions.add(row[0]);
        if (row[1]) countries.add(row[1]);
        if (row[4]) jenisData.add(row[4]);
    });
    
    populateSelect('filterRegion', [...regions].sort());
    populateSelect('filterNegara', [...countries].sort());
    populateSelect('filterJenisData', [...jenisData].sort());
}

function populateSelect(id, options) {
    const select = document.getElementById(id);
    const firstOption = select.querySelector('option');
    select.innerHTML = '';
    select.appendChild(firstOption);
    options.forEach(opt => {
        const el = document.createElement('option');
        el.value = opt;
        el.textContent = opt;
        select.appendChild(el);
    });
}

function bindFilterEvents() {
    document.getElementById('searchInput').addEventListener('input', debounce(applyFilters, 250));
    document.getElementById('filterRegion').addEventListener('change', applyFilters);
    document.getElementById('filterNegara').addEventListener('change', applyFilters);
    document.getElementById('filterJenisData').addEventListener('change', applyFilters);
}

function applyFilters() {
    const search = document.getElementById('searchInput').value.toLowerCase().trim();
    const region = document.getElementById('filterRegion').value;
    const negara = document.getElementById('filterNegara').value;
    const jenisData = document.getElementById('filterJenisData').value;
    
    filteredData = SUPPLY_CHAIN_DATA.masterTable.filter(row => {
        if (region && row[0] !== region) return false;
        if (negara && row[1] !== negara) return false;
        if (jenisData && row[4] !== jenisData) return false;
        if (search) {
            const rowText = row.join(' ').toLowerCase();
            if (!rowText.includes(search)) return false;
        }
        return true;
    });
    
    // Reset sort visual
    sortCol = -1;
    document.querySelectorAll('.data-table th').forEach(th => {
        th.classList.remove('sorted-asc', 'sorted-desc');
    });
    
    currentPage = 1;
    renderTable();
}

function clearFilters() {
    document.getElementById('searchInput').value = '';
    document.getElementById('filterRegion').value = '';
    document.getElementById('filterNegara').value = '';
    document.getElementById('filterJenisData').value = '';
    filteredData = [...SUPPLY_CHAIN_DATA.masterTable];
    sortCol = -1;
    currentPage = 1;
    document.querySelectorAll('.data-table th').forEach(th => {
        th.classList.remove('sorted-asc', 'sorted-desc');
    });
    renderTable();
}

function sortTable(colIndex) {
    if (sortCol === colIndex) {
        sortDir = sortDir === 'asc' ? 'desc' : 'asc';
    } else {
        sortCol = colIndex;
        sortDir = 'asc';
    }
    
    filteredData.sort((a, b) => {
        const va = (a[colIndex] || '').toLowerCase();
        const vb = (b[colIndex] || '').toLowerCase();
        if (va < vb) return sortDir === 'asc' ? -1 : 1;
        if (va > vb) return sortDir === 'asc' ? 1 : -1;
        return 0;
    });
    
    // Update th classes
    document.querySelectorAll('.data-table th').forEach(th => {
        th.classList.remove('sorted-asc', 'sorted-desc');
    });
    const th = document.querySelector(`.data-table th[data-col="${colIndex}"]`);
    if (th) {
        th.classList.add(sortDir === 'asc' ? 'sorted-asc' : 'sorted-desc');
        th.querySelector('.sort-icon').textContent = sortDir === 'asc' ? '↑' : '↓';
    }
    
    currentPage = 1;
    renderTable();
}

function renderTable() {
    const tbody = document.getElementById('tableBody');
    
    totalPages = Math.max(1, Math.ceil(filteredData.length / pageSize));
    if (currentPage > totalPages) currentPage = totalPages;
    
    const start = (currentPage - 1) * pageSize;
    const end = Math.min(start + pageSize, filteredData.length);
    const pageData = filteredData.slice(start, end);
    
    if (pageData.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="8">
                    <div class="empty-state">
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                            <circle cx="11" cy="11" r="8"/>
                            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
                        </svg>
                        <h3>No records found</h3>
                        <p>Try adjusting your search or filter criteria</p>
                    </div>
                </td>
            </tr>
        `;
    } else {
        tbody.innerHTML = pageData.map(row => {
            const regionClass = getRegionClass(row[0]);
            const link = row[7] || '';
            const linkDisplay = link ? getDomainFromURL(link) : '-';
            
            return `<tr>
                <td><span class="region-badge ${regionClass}">${escapeHtml(row[0])}</span></td>
                <td>${escapeHtml(row[1])}</td>
                <td>${escapeHtml(row[2])}</td>
                <td>${escapeHtml(row[3])}</td>
                <td>${escapeHtml(row[4])}</td>
                <td>${escapeHtml(row[5])}</td>
                <td><span style="font-family: var(--font-mono); font-size: 0.82rem;">${escapeHtml(row[6])}</span></td>
                <td>${link ? `<a href="${escapeHtml(link)}" target="_blank" rel="noopener noreferrer" class="source-link" title="${escapeHtml(link)}">🔗 ${escapeHtml(linkDisplay)}</a>` : '-'}</td>
            </tr>`;
        }).join('');
    }
    
    // Update pagination
    document.getElementById('showingFrom').textContent = filteredData.length > 0 ? start + 1 : 0;
    document.getElementById('showingTo').textContent = end;
    document.getElementById('totalRecords').textContent = filteredData.length;
    
    renderPagination();
}

function renderPagination() {
    const container = document.getElementById('pageNumbers');
    container.innerHTML = '';
    
    document.getElementById('btnFirst').disabled = currentPage <= 1;
    document.getElementById('btnPrev').disabled = currentPage <= 1;
    document.getElementById('btnNext').disabled = currentPage >= totalPages;
    document.getElementById('btnLast').disabled = currentPage >= totalPages;
    
    // Determine page range to show
    let startP = Math.max(1, currentPage - 2);
    let endP = Math.min(totalPages, currentPage + 2);
    
    if (endP - startP < 4) {
        if (startP === 1) endP = Math.min(totalPages, startP + 4);
        else startP = Math.max(1, endP - 4);
    }
    
    for (let i = startP; i <= endP; i++) {
        const btn = document.createElement('button');
        btn.className = `page-btn ${i === currentPage ? 'active' : ''}`;
        btn.textContent = i;
        btn.onclick = () => goToPage(i);
        container.appendChild(btn);
    }
}

function goToPage(page) {
    if (page < 1 || page > totalPages) return;
    currentPage = page;
    renderTable();
    // Scroll to top of table
    document.querySelector('.table-container').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function changePageSize(size) {
    pageSize = parseInt(size);
    currentPage = 1;
    renderTable();
}

// ================================================================
//  PAGE 2 — MAP VISUALIZATION
// ================================================================

function initMap() {
    map = L.map('map', {
        center: [20, 60],
        zoom: 3,
        minZoom: 2,
        maxZoom: 12,
        zoomControl: true,
        attributionControl: true,
    });
    
    // Dark tile layer
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 19,
    }).addTo(map);
    
    // Init layer groups
    layerGroups.ports = L.layerGroup().addTo(map);
    layerGroups.warehouses = L.layerGroup().addTo(map);
    layerGroups.r1r2 = L.layerGroup().addTo(map);
    layerGroups.r2r3 = L.layerGroup().addTo(map);
    layerGroups.polygons = L.layerGroup().addTo(map);
    
    // Load GeoJSON for country polygons, then add markers and routes
    loadCountryPolygons().then(() => {
        addPortMarkers();
        addWarehouseMarkers();
        addShippingRoutes();
    });
}

async function loadCountryPolygons() {
    try {
        const response = await fetch('https://raw.githubusercontent.com/datasets/geo-countries/master/data/countries.geojson');
        const geojson = await response.json();
        
        const countriesInDataset = Object.keys(SUPPLY_CHAIN_DATA.countryRegionMap);
        
        const filteredFeatures = geojson.features.filter(f => {
            const name = f.properties.ADMIN || f.properties.name;
            return countriesInDataset.includes(name);
        });
        
        L.geoJSON({ type: 'FeatureCollection', features: filteredFeatures }, {
            style: (feature) => {
                const name = feature.properties.ADMIN || feature.properties.name;
                const regionNum = SUPPLY_CHAIN_DATA.countryRegionMap[name];
                return getPolygonStyle(regionNum);
            },
            onEachFeature: (feature, layer) => {
                const name = feature.properties.ADMIN || feature.properties.name;
                const regionNum = SUPPLY_CHAIN_DATA.countryRegionMap[name];
                layer.bindTooltip(`<strong>${name}</strong><br>Region ${regionNum}`, {
                    sticky: true,
                    className: 'leaflet-tooltip',
                });
                
                layer.on('mouseover', function(e) {
                    this.setStyle({ fillOpacity: 0.45, weight: 2 });
                });
                layer.on('mouseout', function(e) {
                    this.setStyle(getPolygonStyle(regionNum));
                });
            }
        }).addTo(layerGroups.polygons);
    } catch (err) {
        console.warn('Could not load GeoJSON polygons:', err);
    }
}

function getPolygonStyle(regionNum) {
    const colors = {
        1: { color: '#EF4444', fillColor: 'rgba(239, 68, 68, 0.2)' },
        2: { color: '#3B82F6', fillColor: 'rgba(59, 130, 246, 0.2)' },
        3: { color: '#22C55E', fillColor: 'rgba(34, 197, 94, 0.2)' },
    };
    const c = colors[regionNum] || colors[1];
    return {
        color: c.color,
        weight: 1.5,
        fillColor: c.fillColor,
        fillOpacity: 0.25,
        opacity: 0.7,
    };
}

function addPortMarkers() {
    SUPPLY_CHAIN_DATA.ports.forEach(port => {
        if (!port.lat || !port.lng) return;
        
        const regionClass = `r${port.regionNum}`;
        const icon = L.divIcon({
            className: 'custom-marker-wrapper',
            html: `<div class="custom-port-marker ${regionClass}">⚓</div>`,
            iconSize: [32, 32],
            iconAnchor: [16, 16],
        });
        
        const marker = L.marker([port.lat, port.lng], { icon })
            .addTo(layerGroups.ports);
        
        // Tooltip on hover
        marker.bindTooltip(`<strong>⚓ ${port.name}</strong><br>${port.country}`, {
            direction: 'top',
            offset: [0, -16],
        });
        
        // Popup on click
        marker.bindPopup(`
            <div class="popup-title">⚓ ${port.name}</div>
            <div class="popup-row"><span class="popup-label">Region:</span><span class="popup-value">${port.region}</span></div>
            <div class="popup-row"><span class="popup-label">Country:</span><span class="popup-value">${port.country}</span></div>
            <div class="popup-row"><span class="popup-label">City:</span><span class="popup-value">${port.city}</span></div>
            <div class="popup-row"><span class="popup-label">Coords:</span><span class="popup-value" style="font-family:var(--font-mono)">${port.lat}, ${port.lng}</span></div>
            <div style="margin-top:8px"><a href="${port.source}" target="_blank" rel="noopener" style="color:#60A5FA; font-size:0.82rem;">🔗 Source</a></div>
        `);
        
        marker._regionNum = port.regionNum;
    });
}

function addWarehouseMarkers() {
    SUPPLY_CHAIN_DATA.warehouses.forEach(wh => {
        if (!wh.lat || !wh.lng) return;
        
        const regionClass = `r${wh.regionNum}`;
        const icon = L.divIcon({
            className: 'custom-marker-wrapper',
            html: `<div class="custom-wh-marker ${regionClass}">🏭</div>`,
            iconSize: [26, 26],
            iconAnchor: [13, 13],
        });
        
        const marker = L.marker([wh.lat, wh.lng], { icon })
            .addTo(layerGroups.warehouses);
        
        // Tooltip on hover
        marker.bindTooltip(`<strong>🏭 ${wh.name}</strong><br>${wh.services}`, {
            direction: 'top',
            offset: [0, -13],
        });
        
        // Popup on click
        marker.bindPopup(`
            <div class="popup-title">🏭 ${wh.name}</div>
            <div class="popup-row"><span class="popup-label">Region:</span><span class="popup-value">${wh.region}</span></div>
            <div class="popup-row"><span class="popup-label">Country:</span><span class="popup-value">${wh.country}</span></div>
            <div class="popup-row"><span class="popup-label">Location:</span><span class="popup-value">${wh.city}</span></div>
            <div class="popup-row"><span class="popup-label">Services:</span><span class="popup-value">${wh.services}</span></div>
            <div style="margin-top:8px"><a href="${wh.source}" target="_blank" rel="noopener" style="color:#60A5FA; font-size:0.82rem;">🔗 Source</a></div>
        `);
        
        marker._regionNum = wh.regionNum;
    });
}

function addShippingRoutes() {
    // R1 → R2 routes (amber/gold)
    SUPPLY_CHAIN_DATA.routesR1R2.forEach(route => {
        renderMaritimeRoute(route, '#F59E0B', '#FBBF24', 'R1 → R2', layerGroups.r1r2);
    });
    // R2 → R3 routes (emerald/green)
    SUPPLY_CHAIN_DATA.routesR2R3.forEach(route => {
        renderMaritimeRoute(route, '#10B981', '#34D399', 'R2 → R3', layerGroups.r2r3);
    });
}

function renderMaritimeRoute(route, color, glowColor, label, layerGroup) {
    const key = getRouteKey(route.from, route.to);
    const segments = key ? MARITIME_WAYPOINTS[key] : null;

    if (!segments) {
        // Fallback: straight line if no waypoints defined
        const pts = [[route.fromLat, route.fromLng],[route.toLat, route.toLng]];
        const line = L.polyline(pts, { color, weight: 2.5, opacity: 0.6 }).addTo(layerGroup);
        line.bindTooltip(routeTooltip(label, route), { sticky: true });
        return;
    }

    segments.forEach(rawPts => {
        const smooth = smoothSpline(rawPts, 20);

        // 1) Glow layer (wider, transparent)
        L.polyline(smooth, {
            color: glowColor, weight: 6, opacity: 0.12,
            lineCap: 'round', lineJoin: 'round',
        }).addTo(layerGroup);

        // 2) Base solid line
        const baseLine = L.polyline(smooth, {
            color, weight: 2.8, opacity: 0.75,
            lineCap: 'round', lineJoin: 'round',
        }).addTo(layerGroup);
        baseLine.bindTooltip(routeTooltip(label, route), { sticky: true });

        // 3) Animated flow overlay (dashed, moving)
        const flow = L.polyline(smooth, {
            color: '#ffffff', weight: 1.5, opacity: 0.35,
            dashArray: '6, 14', lineCap: 'round',
            className: 'route-flow-animated',
        }).addTo(layerGroup);

        // 4) Direction arrows along the path
        addRouteArrows(smooth, color, layerGroup);
    });
}

function routeTooltip(label, route) {
    return `<strong>${label}</strong><br>` +
           `${route.from} → ${route.to}<br>` +
           `<span style="color:#9CA3AF">Transit: ${route.transit} | Dist: ${route.distance}</span>`;
}

function addRouteArrows(splinePoints, color, layerGroup) {
    // Place arrows at 25%, 50%, 75% of the path
    const fractions = [0.25, 0.5, 0.75];
    fractions.forEach(frac => {
        const idx = Math.min(Math.floor(frac * splinePoints.length), splinePoints.length - 2);
        const p = splinePoints[idx];
        const pNext = splinePoints[Math.min(idx + 3, splinePoints.length - 1)];
        const dy = pNext[0] - p[0];
        const dx = pNext[1] - p[1];
        const angle = Math.atan2(dy, dx) * (180 / Math.PI);

        const icon = L.divIcon({
            className: 'arrow-marker',
            html: `<div style="
                width:0;height:0;
                border-left:5px solid transparent;
                border-right:5px solid transparent;
                border-bottom:9px solid ${color};
                transform:rotate(${-angle+90}deg);
                filter:drop-shadow(0 0 3px rgba(0,0,0,0.6));
                opacity:0.9;
            "></div>`,
            iconSize: [10, 9],
            iconAnchor: [5, 4],
        });
        L.marker(p, { icon, interactive: false }).addTo(layerGroup);
    });
}

// ----------------------------------------------------------------
// MAP CONTROLS
// ----------------------------------------------------------------
function toggleLayer(layerName) {
    const checkbox = document.getElementById({
        ports: 'togglePorts',
        warehouses: 'toggleWarehouses',
        r1r2: 'toggleR1R2',
        r2r3: 'toggleR2R3',
    }[layerName]);
    
    if (checkbox.checked) {
        map.addLayer(layerGroups[layerName]);
    } else {
        map.removeLayer(layerGroups[layerName]);
    }
}

function highlightRegion(region) {
    activeRegionHighlight = region;
    
    // Update button states
    document.querySelectorAll('.region-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelector(`.region-btn[data-region="${region}"]`).classList.add('active');
    
    // Adjust port markers opacity
    if (layerGroups.ports) {
        layerGroups.ports.eachLayer(marker => {
            const el = marker.getElement();
            if (!el) return;
            if (region === 'all' || marker._regionNum === parseInt(region)) {
                el.style.opacity = '1';
                el.style.transform = el.style.transform.replace(/scale\([^)]*\)/, '') + ' scale(1)';
            } else {
                el.style.opacity = '0.25';
            }
        });
    }
    
    // Adjust warehouse markers opacity
    if (layerGroups.warehouses) {
        layerGroups.warehouses.eachLayer(marker => {
            const el = marker.getElement();
            if (!el) return;
            if (region === 'all' || marker._regionNum === parseInt(region)) {
                el.style.opacity = '1';
            } else {
                el.style.opacity = '0.25';
            }
        });
    }
    
    // Adjust route opacity
    if (layerGroups.r1r2) {
        layerGroups.r1r2.eachLayer(layer => {
            if (layer.setStyle) {
                layer.setStyle({ opacity: (region === 'all' || region === '1' || region === '2') ? 0.7 : 0.1 });
            }
        });
    }
    if (layerGroups.r2r3) {
        layerGroups.r2r3.eachLayer(layer => {
            if (layer.setStyle) {
                layer.setStyle({ opacity: (region === 'all' || region === '2' || region === '3') ? 0.7 : 0.1 });
            }
        });
    }
}

// ================================================================
//  UTILITY FUNCTIONS
// ================================================================

function getRegionClass(regionStr) {
    if (!regionStr) return '';
    if (regionStr.includes('1→2') || regionStr.includes('1→2')) return 'r1r2';
    if (regionStr.includes('2→3') || regionStr.includes('2→3')) return 'r2r3';
    if (regionStr.includes('Region 1')) return 'r1';
    if (regionStr.includes('Region 2')) return 'r2';
    if (regionStr.includes('Region 3')) return 'r3';
    return '';
}

function getDomainFromURL(url) {
    try {
        const u = new URL(url);
        return u.hostname.replace('www.', '');
    } catch {
        return url.substring(0, 30) + '...';
    }
}

function escapeHtml(str) {
    if (!str) return '';
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

function debounce(fn, delay) {
    let timer;
    return function(...args) {
        clearTimeout(timer);
        timer = setTimeout(() => fn.apply(this, args), delay);
    };
}
