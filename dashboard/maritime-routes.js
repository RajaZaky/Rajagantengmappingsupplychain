// ====================================================================
// MARITIME ROUTE WAYPOINTS — Realistic sea-lane routing
// Each route is an array of [lat, lng] waypoints following actual
// shipping lanes. Pacific-crossing routes use two segments to handle
// the antimeridian cleanly.
// ====================================================================

const MARITIME_WAYPOINTS = {

    // ================================================================
    // R1 → R2 ROUTES
    // ================================================================

    // --- LOS ANGELES routes ---

    // LA → Singapore (Pacific Ocean)
    "LA-SG": [
        [[33.74,-118.27],[30,-125],[25,-140],[18,-158],[12,-175],[8,-179.9]],
        [[8,179.9],[5,165],[3,145],[2,125],[1.5,112],[1.26,103.82]]
    ],
    // LA → Sydney (Pacific Ocean, south arc)
    "LA-SYD": [
        [[33.74,-118.27],[28,-128],[20,-142],[10,-158],[0,-172],[-5,-179.9]],
        [[-5,179.9],[-12,172],[-20,165],[-28,158],[-32,153],[-33.97,151.20]]
    ],
    // LA → Alexandria (Panama Canal → Atlantic → Med)
    "LA-ALEX": [
        [[33.74,-118.27],[27,-113],[18,-100],[12,-88],[9.1,-79.6],
         [9.4,-79.9],[12,-74],[20,-62],[30,-40],[35,-18],
         [36,-5.5],[36.5,3],[35.5,12],[34,22],[32,28],[31.20,29.89]]
    ],
    // LA → Ambarli (Panama Canal → Atlantic → Med → Aegean)
    "LA-AMB": [
        [[33.74,-118.27],[27,-113],[18,-100],[12,-88],[9.1,-79.6],
         [9.4,-79.9],[12,-74],[20,-62],[30,-40],[35,-18],
         [36,-5.5],[36.5,3],[36,12],[37,18],[38,24],[40.3,27],[40.98,28.64]]
    ],
    // LA → Shanghai (Pacific Ocean, northern arc)
    "LA-SHA": [
        [[33.74,-118.27],[35,-128],[38,-142],[40,-158],[39,-172],[37,-179.9]],
        [[37,179.9],[35,168],[33,155],[32,142],[31,132],[30.63,122.08]]
    ],

    // --- NEW YORK routes ---

    // NY → Singapore (Atlantic → Gibraltar → Suez → Indian Ocean)
    "NY-SG": [
        [[40.68,-74.17],[39,-65],[37,-45],[36,-20],[36,-5.5],
         [36.5,3],[35.5,12],[34,22],[32,29],[31.27,32.31],
         [29.9,32.58],[27,34.5],[22,37.5],[15,42],[12.5,43.5],
         [11,50],[8,62],[6,75],[4,88],[3,97],[1.26,103.82]]
    ],
    // NY → Sydney (Atlantic → Suez → Indian Ocean → south)
    "NY-SYD": [
        [[40.68,-74.17],[39,-65],[37,-45],[36,-20],[36,-5.5],
         [36.5,3],[35.5,12],[34,22],[32,29],[31.27,32.31],
         [29.9,32.58],[27,34.5],[22,37.5],[15,42],[12.5,43.5],
         [11,50],[5,65],[-2,78],[-12,90],[-22,110],[-28,128],
         [-32,142],[-33.97,151.20]]
    ],
    // NY → Alexandria (Atlantic → Gibraltar → Med)
    "NY-ALEX": [
        [[40.68,-74.17],[39,-62],[37,-42],[36,-20],[36,-5.5],
         [36.5,3],[35.5,12],[34,22],[32,28],[31.20,29.89]]
    ],
    // NY → Ambarli (Atlantic → Gibraltar → Med → Aegean)
    "NY-AMB": [
        [[40.68,-74.17],[39,-62],[37,-42],[36,-20],[36,-5.5],
         [36.5,3],[36,12],[37,18],[38,24],[40.3,27],[40.98,28.64]]
    ],
    // NY → Shanghai (Atlantic → Suez → Indian → Malacca → SCS)
    "NY-SHA": [
        [[40.68,-74.17],[39,-65],[37,-45],[36,-20],[36,-5.5],
         [36.5,3],[35.5,12],[34,22],[32,29],[31.27,32.31],
         [29.9,32.58],[27,34.5],[22,37.5],[15,42],[12.5,43.5],
         [11,50],[8,62],[6,75],[4,88],[3,97],[1.5,104],
         [4,110],[10,114],[18,117],[25,120],[30.63,122.08]]
    ],

    // --- FELIXSTOWE routes ---

    // Felix → Singapore (English Channel → Gibraltar → Suez → Indian)
    "FE-SG": [
        [[51.96,1.35],[50,-2],[46,-6],[42,-9],[38,-8],
         [36,-5.5],[36.5,3],[35.5,12],[34,22],[32,29],
         [31.27,32.31],[29.9,32.58],[27,34.5],[22,37.5],
         [15,42],[12.5,43.5],[11,50],[8,62],[6,75],
         [4,88],[3,97],[1.26,103.82]]
    ],
    // Felix → Sydney (Suez → Indian → south)
    "FE-SYD": [
        [[51.96,1.35],[50,-2],[46,-6],[42,-9],[38,-8],
         [36,-5.5],[36.5,3],[35.5,12],[34,22],[32,29],
         [31.27,32.31],[29.9,32.58],[27,34.5],[22,37.5],
         [15,42],[12.5,43.5],[11,50],[5,65],[-2,78],
         [-12,90],[-22,110],[-28,128],[-32,142],[-33.97,151.20]]
    ],
    // Felix → Alexandria (Channel → Gibraltar → Med)
    "FE-ALEX": [
        [[51.96,1.35],[50,-2],[46,-6],[42,-9],[38,-8],
         [36,-5.5],[36.5,3],[35.5,12],[34,22],[32,28],[31.20,29.89]]
    ],
    // Felix → Ambarli (Channel → Gibraltar → Med)
    "FE-AMB": [
        [[51.96,1.35],[50,-2],[46,-6],[42,-9],[38,-8],
         [36,-5.5],[36.5,3],[36,12],[37,18],[38,24],[40.3,27],[40.98,28.64]]
    ],
    // Felix → Shanghai (Suez → Indian → Malacca → SCS)
    "FE-SHA": [
        [[51.96,1.35],[50,-2],[46,-6],[42,-9],[38,-8],
         [36,-5.5],[36.5,3],[35.5,12],[34,22],[32,29],
         [31.27,32.31],[29.9,32.58],[27,34.5],[22,37.5],
         [15,42],[12.5,43.5],[11,50],[8,62],[6,75],
         [4,88],[3,97],[1.5,104],[4,110],[10,114],
         [18,117],[25,120],[30.63,122.08]]
    ],

    // ================================================================
    // R2 → R3 ROUTES
    // ================================================================

    // Singapore → Jakarta (Java Sea)
    "SG-JKT": [
        [[1.26,103.82],[0.5,104.5],[-1,105.2],[-3,105.8],[-5,106.5],[-6.10,106.88]]
    ],
    // Singapore → Port Klang (Strait of Malacca north)
    "SG-PKL": [
        [[1.26,103.82],[1.6,103.4],[2,102.8],[2.5,102],[3.00,101.37]]
    ],
    // Singapore → Laem Chabang (SCS → Gulf of Thailand)
    "SG-LCB": [
        [[1.26,103.82],[2,104],[4,104.5],[6,103.5],[8,102],
         [10,101],[12,100.8],[13.08,100.88]]
    ],
    // Singapore → HCMC Cat Lai (SCS)
    "SG-HCM": [
        [[1.26,103.82],[2,104.5],[4,105],[6,105.8],[8,106.2],[10,106.5],[10.78,106.76]]
    ],
    // Singapore → Manila (SCS north)
    "SG-MNL": [
        [[1.26,103.82],[3,106],[5,109],[7,112],[9,115],
         [11,117],[13,119],[14.59,120.96]]
    ],
    // Sydney → Auckland (Tasman Sea)
    "SYD-AKL": [
        [[-33.97,151.20],[-34,155],[-35,160],[-36,165],[-37,170],[-36.84,174.78]]
    ],
    // Alexandria → Tripoli (Med coast westward)
    "ALEX-TRI": [
        [[31.20,29.89],[31.5,27],[32,23],[32.3,18],[32.90,13.18]]
    ],
    // Alexandria → Jeddah (Suez → Red Sea)
    "ALEX-JED": [
        [[31.20,29.89],[31.27,32.31],[29.9,32.58],[27,34.5],[24,36.5],[21.49,39.16]]
    ],
    // Ambarli → Beirut (Aegean → East Med)
    "AMB-BEI": [
        [[40.98,28.64],[40,27.5],[38.5,26],[37,27],[35.5,29],
         [34.5,32],[33.90,35.52]]
    ],
    // Ambarli → Batumi (Bosphorus → Black Sea)
    "AMB-BAT": [
        [[40.98,28.64],[41.1,29.05],[41.3,29.1],[41.5,30],
         [42,33],[42.2,37],[41.64,41.64]]
    ],
    // Shanghai → Busan (East China Sea)
    "SHA-BUS": [
        [[30.63,122.08],[31.5,123.5],[33,126],[34,128],[35.10,129.04]]
    ],
    // Shanghai → Yokohama (East China Sea → Pacific)
    "SHA-YOK": [
        [[30.63,122.08],[31,124],[32,127],[33,131],[34,135],[35.44,139.64]]
    ],
    // Shanghai → Kaohsiung (Taiwan Strait)
    "SHA-KAO": [
        [[30.63,122.08],[28.5,121.5],[26,121],[24,120.5],[22.62,120.27]]
    ],
};

// Map route data → waypoint key lookup
function getRouteKey(fromName, toName) {
    const map = {
        "Port of Los Angeles|Port of Singapore (PSA)": "LA-SG",
        "Port of Los Angeles|Port of Sydney (Port Botany)": "LA-SYD",
        "Port of Los Angeles|Port of Alexandria": "LA-ALEX",
        "Port of Los Angeles|Port of Ambarli": "LA-AMB",
        "Port of Los Angeles|Port of Shanghai (Yangshan)": "LA-SHA",
        "Port of New York & New Jersey|Port of Singapore (PSA)": "NY-SG",
        "Port of New York & New Jersey|Port of Sydney (Port Botany)": "NY-SYD",
        "Port of New York & New Jersey|Port of Alexandria": "NY-ALEX",
        "Port of New York & New Jersey|Port of Ambarli": "NY-AMB",
        "Port of New York & New Jersey|Port of Shanghai (Yangshan)": "NY-SHA",
        "Port of Felixstowe|Port of Singapore (PSA)": "FE-SG",
        "Port of Felixstowe|Port of Sydney (Port Botany)": "FE-SYD",
        "Port of Felixstowe|Port of Alexandria": "FE-ALEX",
        "Port of Felixstowe|Port of Ambarli": "FE-AMB",
        "Port of Felixstowe|Port of Shanghai (Yangshan)": "FE-SHA",
        "Port of Singapore (PSA)|Port of Tanjung Priok": "SG-JKT",
        "Port of Singapore (PSA)|Port Klang (Westport)": "SG-PKL",
        "Port of Singapore (PSA)|Port of Laem Chabang": "SG-LCB",
        "Port of Singapore (PSA)|Port of Ho Chi Minh City (Cat Lai)": "SG-HCM",
        "Port of Singapore (PSA)|Port of Manila (MICT)": "SG-MNL",
        "Port of Sydney (Port Botany)|Port of Auckland": "SYD-AKL",
        "Port of Alexandria|Port of Tripoli": "ALEX-TRI",
        "Port of Alexandria|Port of Jeddah Islamic Port": "ALEX-JED",
        "Port of Ambarli|Port of Beirut": "AMB-BEI",
        "Port of Ambarli|Port of Batumi": "AMB-BAT",
        "Port of Shanghai (Yangshan)|Port of Busan": "SHA-BUS",
        "Port of Shanghai (Yangshan)|Port of Yokohama": "SHA-YOK",
        "Port of Shanghai (Yangshan)|Port of Kaohsiung": "SHA-KAO",
    };
    return map[`${fromName}|${toName}`] || null;
}

// ================================================================
// CATMULL-ROM SPLINE — smooth curve interpolation
// ================================================================
function catmullRomPoint(p0, p1, p2, p3, t) {
    const t2 = t * t, t3 = t2 * t;
    return [
        0.5 * ((2*p1[0]) + (-p0[0]+p2[0])*t + (2*p0[0]-5*p1[0]+4*p2[0]-p3[0])*t2 + (-p0[0]+3*p1[0]-3*p2[0]+p3[0])*t3),
        0.5 * ((2*p1[1]) + (-p0[1]+p2[1])*t + (2*p0[1]-5*p1[1]+4*p2[1]-p3[1])*t2 + (-p0[1]+3*p1[1]-3*p2[1]+p3[1])*t3),
    ];
}

function smoothSpline(points, resolution) {
    if (points.length < 2) return points;
    resolution = resolution || 16;
    // Pad first and last control points
    const pts = [points[0], ...points, points[points.length - 1]];
    const result = [];
    for (let i = 1; i < pts.length - 2; i++) {
        for (let t = 0; t < 1; t += 1 / resolution) {
            result.push(catmullRomPoint(pts[i-1], pts[i], pts[i+1], pts[i+2], t));
        }
    }
    result.push(pts[pts.length - 2]);
    return result;
}
