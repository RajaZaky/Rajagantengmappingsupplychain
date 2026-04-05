// ====================================================================
// GLOBAL BOOK SUPPLY CHAIN — DATA MODULE
// All data extracted directly from the spreadsheet without modification
// ====================================================================

const SUPPLY_CHAIN_DATA = {

    // ----------------------------------------------------------------
    // MASTER TABLE — for Page 1 (Data Table)
    // Format: Region | Negara | Pelabuhan Asal | Pelabuhan Tujuan | Jenis Data | Nama Entitas | Nilai Data | Link Sumber
    // ----------------------------------------------------------------
    masterTable: [
        ["Region 1", "Amerika Serikat", "Port of Los Angeles", "-", "Koordinat Port", "Port of Los Angeles", "Lat: 33.7395 | Long: -118.2659", "https://www.portoflosangeles.org/about/facts-and-figures"],
        ["Region 1", "Amerika Serikat", "Port of NY & New Jersey", "-", "Koordinat Port", "Port of NY & New Jersey", "Lat: 40.6840 | Long: -74.1730", "https://www.portofnewyorknewjersey.com/"],
        ["Region 1", "Inggris", "Port of Felixstowe", "-", "Koordinat Port", "Port of Felixstowe", "Lat: 51.9600 | Long: 1.3520", "https://www.portoffelixstowe.co.uk/"],
        ["Region 2", "Singapura", "Port of Singapore", "-", "Koordinat Port", "PSA Singapore", "Lat: 1.2638 | Long: 103.8228", "https://www.mpa.gov.sg/port-marine/port-statistics"],
        ["Region 2", "Australia", "Port of Sydney (Port Botany)", "-", "Koordinat Port", "Port Botany", "Lat: -33.9718 | Long: 151.1952", "https://www.portauthoritynsw.com.au/"],
        ["Region 2", "Mesir", "Port of Alexandria", "-", "Koordinat Port", "Alexandria Port Authority", "Lat: 31.1990 | Long: 29.8850", "https://www.aapcos.com.eg/"],
        ["Region 2", "Turki", "Port of Ambarli", "-", "Koordinat Port", "Mardas – Marmara Port", "Lat: 40.9820 | Long: 28.6400", "https://www.mardas.com.tr/"],
        ["Region 2", "China", "Port of Shanghai", "-", "Koordinat Port", "Shanghai International Port Group", "Lat: 30.6290 | Long: 122.0770", "https://www.portshanghai.com.cn/en/"],
        ["Region 3", "Indonesia", "Port of Tanjung Priok", "-", "Koordinat Port", "Indonesia Port Corporation", "Lat: -6.1037 | Long: 106.8752", "https://www.indonesiaport.co.id/"],
        ["Region 3", "Malaysia", "Port Klang (Westport)", "-", "Koordinat Port", "Westports Malaysia", "Lat: 3.0003 | Long: 101.3665", "https://www.westports.com.my/"],
        ["Region 3", "Thailand", "Port of Laem Chabang", "-", "Koordinat Port", "Laem Chabang Port", "Lat: 13.0800 | Long: 100.8800", "https://www.laemchabanginternational.com/"],
        ["Region 3", "Vietnam", "Port of Cat Lai (HCMC)", "-", "Koordinat Port", "VICT / Saigon Port", "Lat: 10.7826 | Long: 106.7645", "https://www.vict.com.vn/"],
        ["Region 3", "Filipina", "Port of Manila (MICT)", "-", "Koordinat Port", "ICTSI Manila", "Lat: 14.5925 | Long: 120.9600", "https://www.ictsi.com/"],
        ["Region 3", "Selandia Baru", "Port of Auckland", "-", "Koordinat Port", "Ports of Auckland", "Lat: -36.8412 | Long: 174.7810", "https://www.poal.co.nz/"],
        ["Region 3", "Libya", "Port of Tripoli", "-", "Koordinat Port", "Libyan Transport and Aviation Authority", "Lat: 32.9025 | Long: 13.1787", "https://www.ltaa.ly/"],
        ["Region 3", "Arab Saudi", "Port of Jeddah Islamic Port", "-", "Koordinat Port", "Saudi Ports Authority (Mawani)", "Lat: 21.4858 | Long: 39.1551", "https://www.mawani.gov.sa/"],
        ["Region 3", "Lebanon", "Port of Beirut", "-", "Koordinat Port", "Port of Beirut Authority", "Lat: 33.9020 | Long: 35.5180", "https://www.portdebeyrouth.com/"],
        ["Region 3", "Georgia", "Port of Batumi", "-", "Koordinat Port", "Batumi International Container Terminal", "Lat: 41.6390 | Long: 41.6420", "https://www.batumiport.com/"],
        ["Region 3", "Korea Selatan", "Port of Busan", "-", "Koordinat Port", "Busan Port Authority", "Lat: 35.0960 | Long: 129.0400", "https://www.busanpa.com/eng/"],
        ["Region 3", "Jepang", "Port of Yokohama", "-", "Koordinat Port", "Port of Yokohama", "Lat: 35.4437 | Long: 139.6380", "https://www.city.yokohama.lg.jp/business/port/"],
        ["Region 3", "Taiwan", "Port of Kaohsiung", "-", "Koordinat Port", "Taiwan International Ports Corp.", "Lat: 22.6174 | Long: 120.2737", "https://www.twport.com.tw/english/"],
        // Shipping R1→R2
        ["Region 1→2", "USA→Singapore", "Port of Los Angeles", "Port of Singapore", "FCL Rate 40ft (USD)", "Maersk / MSC / CMA CGM", "Estimasi USD 2,800–4,200", "https://www.gocomet.com/blog/shipping-costs-from-the-us-to-southeast-asia/"],
        ["Region 1→2", "USA→Singapore", "Port of Los Angeles", "Port of Singapore", "LCL Rate (USD/CBM)", "Maersk / MSC / CMA CGM", "Estimasi USD 120–200/CBM", "https://www.gocomet.com/blog/shipping-costs-from-the-us-to-southeast-asia/"],
        ["Region 1→2", "USA→Singapore", "Port of Los Angeles", "Port of Singapore", "Transit Time", "Maersk / MSC / CMA CGM", "18–22 hari", "https://www.gocomet.com/blog/shipping-costs-from-the-us-to-southeast-asia/"],
        ["Region 1→2", "USA→Singapore", "Port of Los Angeles", "Port of Singapore", "Jarak (km)", "Port of Los Angeles → PSA Singapore", "~15,000 km", "https://www.searates.com/distance-time/"],
        ["Region 1→2", "USA→Australia", "Port of Los Angeles", "Port of Sydney (Port Botany)", "FCL Rate 40ft (USD)", "Maersk / MSC / Hapag-Lloyd", "Estimasi USD 2,500–3,800", "https://moverdb.com/container-shipping/"],
        ["Region 1→2", "USA→Australia", "Port of Los Angeles", "Port of Sydney (Port Botany)", "Transit Time", "Maersk / MSC", "20–25 hari", "https://moverdb.com/container-shipping/"],
        ["Region 1→2", "USA→Egypt", "Port of Los Angeles", "Port of Alexandria", "FCL Rate 40ft (USD)", "MSC / CMA CGM / Hapag-Lloyd", "Estimasi USD 3,650 (20ft: USD 2,950)", "https://www.freight-calculator.net/shipping-sea-container-from-los-angeles"],
        ["Region 1→2", "USA→Turkey", "Port of NY & NJ", "Port of Ambarli", "FCL Rate 40ft (USD)", "Maersk / MSC / CMA CGM", "Estimasi USD 4,000–7,000", "https://www.freightamigo.com/en/blog/logistics/navigating-us-to-turkey-container-shipping-rates-options-and-best-practices/"],
        ["Region 1→2", "USA→Turkey", "Port of NY & NJ", "Port of Ambarli", "Transit Time", "Maersk / MSC", "18–28 hari", "https://www.freightamigo.com/en/blog/logistics/navigating-us-to-turkey-container-shipping-rates-options-and-best-practices/"],
        ["Region 1→2", "USA→China", "Port of Los Angeles", "Port of Shanghai", "FCL Rate 40ft (USD)", "COSCO / Maersk / Evergreen", "Estimasi USD 1,800–3,000", "https://www.freightos.com/freight-resources/container-shipping-cost-calculator-free-tool/"],
        ["Region 1→2", "UK→Turkey", "Port of Felixstowe", "Port of Ambarli", "FCL Rate 40ft (USD)", "Maersk / MSC", "Estimasi USD 1,000–1,800", "https://www.icontainers.com/trade-lane/us-to-turkey/"],
        ["Region 1→2", "UK→Turkey", "Port of Felixstowe", "Port of Ambarli", "Transit Time", "Maersk / MSC", "10–15 hari", "https://www.icontainers.com/trade-lane/us-to-turkey/"],
        ["Region 1→2", "UK→Egypt", "Port of Felixstowe", "Port of Alexandria", "FCL Rate 40ft (USD)", "MSC / CMA CGM", "Estimasi USD 1,200–2,200", "https://www.brlogistics.net/us/ship-a-container/to-egypt/"],
        // Shipping R2→R3
        ["Region 2→3", "Singapore→Indonesia", "Port of Singapore", "Port of Tanjung Priok", "FCL Rate 40ft (USD)", "Maersk / MSC / Samudera", "Estimasi USD 350–700", "https://www.icontainers.com/ship-container/indonesia/"],
        ["Region 2→3", "Singapore→Indonesia", "Port of Singapore", "Port of Tanjung Priok", "LCL Rate (USD/CBM)", "Maersk / MSC / Samudera", "Estimasi USD 40–80/CBM", "https://www.icontainers.com/ship-container/indonesia/"],
        ["Region 2→3", "Singapore→Indonesia", "Port of Singapore", "Port of Tanjung Priok", "Transit Time", "Intra-Asia Feeder", "3–5 hari", "https://www.icontainers.com/ship-container/indonesia/"],
        ["Region 2→3", "Singapore→Malaysia", "Port of Singapore", "Port Klang (Westport)", "FCL Rate 40ft (USD)", "Maersk / PIL / CMA CGM", "Estimasi USD 180–400", "https://www.gocomet.com/freight-shipping-rates-index-calculator"],
        ["Region 2→3", "Singapore→Thailand", "Port of Singapore", "Port of Laem Chabang", "FCL Rate 40ft (USD)", "Evergreen / Wan Hai / PIL", "Estimasi USD 350–750", "https://www.gocomet.com/freight-shipping-rates-index-calculator"],
        ["Region 2→3", "Singapore→Vietnam", "Port of Singapore", "Port of Cat Lai (HCMC)", "FCL Rate 40ft (USD)", "Maersk / MSC / CMA CGM", "Estimasi USD 250–550", "https://www.icontainers.com/ship-container/indonesia/"],
        ["Region 2→3", "Singapore→Philippines", "Port of Singapore", "Port of Manila (MICT)", "FCL Rate 40ft (USD)", "Maersk / ICTSI / Wan Hai", "Estimasi USD 500–900", "https://www.icontainers.com/ship-container/indonesia/"],
        ["Region 2→3", "Australia→NZ", "Port of Sydney (Port Botany)", "Port of Auckland", "FCL Rate 40ft (USD)", "Maersk / ONE / ANL", "Estimasi USD 800–1,400", "https://moverdb.com/container-shipping/"],
        ["Region 2→3", "Egypt→Libya", "Port of Alexandria", "Port of Tripoli", "FCL Rate 40ft (USD)", "MSC / CMA CGM / Messina", "Estimasi USD 650–1,100", "https://www.searates.com/"],
        ["Region 2→3", "Egypt→Saudi Arabia", "Port of Alexandria", "Port of Jeddah Islamic Port", "FCL Rate 40ft (USD)", "MSC / Maersk / CMA CGM", "Estimasi USD 600–1,000", "https://www.searates.com/"],
        ["Region 2→3", "Turkey→Lebanon", "Port of Ambarli", "Port of Beirut", "FCL Rate 40ft (USD)", "CMA CGM / MEDK / MSC", "Estimasi USD 500–900", "https://www.fluentcargo.com/routes/istanbul-tr/beirut-lb"],
        ["Region 2→3", "Turkey→Lebanon", "Port of Ambarli", "Port of Beirut", "Transit Time", "CMA CGM / MEDK", "5–8 hari", "https://www.fluentcargo.com/routes/istanbul-tr/beirut-lb"],
        ["Region 2→3", "Turkey→Georgia", "Port of Ambarli", "Port of Batumi", "FCL Rate 40ft (USD)", "ARKAS / MSC", "Estimasi USD 400–800", "https://www.searates.com/"],
        ["Region 2→3", "China→South Korea", "Port of Shanghai", "Port of Busan", "FCL Rate 40ft (USD)", "COSCO / HMM / Maersk", "Estimasi USD 250–550", "https://www.gocomet.com/freight-shipping-rates-index-calculator"],
        ["Region 2→3", "China→Japan", "Port of Shanghai", "Port of Yokohama", "FCL Rate 40ft (USD)", "NYK / ONE / MOL", "Estimasi USD 300–600", "https://www.gocomet.com/freight-shipping-rates-index-calculator"],
        ["Region 2→3", "China→Taiwan", "Port of Shanghai", "Port of Kaohsiung", "FCL Rate 40ft (USD)", "Evergreen / Yang Ming / COSCO", "Estimasi USD 180–400", "https://www.gocomet.com/freight-shipping-rates-index-calculator"],
        // Warehouse data
        ["Region 2", "Singapura", "Port of Singapore", "-", "Harga Warehouse / pallet / bulan", "DHL Supply Chain Singapore", "Estimasi USD 15–25/pallet/bulan", "https://www.dhl.com/sg-en/home/our-divisions/supply-chain/solutions/warehousing-solutions.html"],
        ["Region 2", "Mesir", "Port of Alexandria", "-", "Harga Warehouse / pallet / bulan", "DHL Supply Chain Egypt", "Estimasi USD 8–15/pallet/bulan", "https://www.dhl.com/eg-en/home/our-divisions/supply-chain.html"],
        ["Region 2", "Turki", "Port of Ambarli", "-", "Harga Warehouse / pallet / bulan", "DHL Supply Chain Turkey", "Estimasi USD 10–20/pallet/bulan", "https://www.dhl.com/tr-en/home/our-divisions/supply-chain.html"],
        ["Region 2", "China", "Port of Shanghai", "-", "Harga Warehouse / pallet / bulan", "DB Schenker Shanghai", "Estimasi USD 8–16/pallet/bulan", "https://www.dbschenker.com/global/countries/china"],
        ["Region 3", "Indonesia", "Port of Tanjung Priok", "-", "Harga Warehouse / pallet / bulan", "DHL Supply Chain Indonesia", "Estimasi USD 6–12/pallet/bulan (Rp ~101.000/m²/bulan)", "https://www.statista.com/statistics/1042221/indonesia-average-net-rent-in-greater-jakarta/"],
        ["Region 3", "Jepang", "Port of Yokohama", "-", "Harga Warehouse / pallet / bulan", "DHL Supply Chain Japan", "Estimasi USD 20–35/pallet/bulan", "https://www.dhl.com/jp-en/home/our-divisions/supply-chain.html"],
        ["Region 3", "Arab Saudi", "Port of Jeddah Islamic Port", "-", "Harga Warehouse / pallet / bulan", "DHL Supply Chain Saudi Arabia", "Estimasi USD 12–22/pallet/bulan", "https://www.dhl.com/sa-en/home/our-divisions/supply-chain.html"],
    ],

    // ----------------------------------------------------------------
    // PORT DIRECTORY — for Map markers
    // ----------------------------------------------------------------
    ports: [
        { region: "Region 1", regionNum: 1, country: "Amerika Serikat", name: "Port of Los Angeles", city: "Los Angeles, CA", lat: 33.7395, lng: -118.2659, source: "https://www.portoflosangeles.org/about/facts-and-figures" },
        { region: "Region 1", regionNum: 1, country: "Amerika Serikat", name: "Port of New York & New Jersey", city: "Newark, NJ", lat: 40.684, lng: -74.173, source: "https://www.portofnewyorknewjersey.com/" },
        { region: "Region 1", regionNum: 1, country: "Inggris", name: "Port of Felixstowe", city: "Felixstowe, Suffolk", lat: 51.96, lng: 1.352, source: "https://www.portoffelixstowe.co.uk/" },
        { region: "Region 2", regionNum: 2, country: "Singapura", name: "Port of Singapore (PSA)", city: "Singapore", lat: 1.2638, lng: 103.8228, source: "https://www.mpa.gov.sg/port-marine/port-statistics" },
        { region: "Region 2", regionNum: 2, country: "Australia", name: "Port of Sydney (Port Botany)", city: "Sydney, NSW", lat: -33.9718, lng: 151.1952, source: "https://www.portauthoritynsw.com.au/" },
        { region: "Region 2", regionNum: 2, country: "Mesir", name: "Port of Alexandria", city: "Alexandria", lat: 31.199, lng: 29.885, source: "https://www.aapcos.com.eg/" },
        { region: "Region 2", regionNum: 2, country: "Turki", name: "Port of Ambarli", city: "Istanbul", lat: 40.982, lng: 28.64, source: "https://www.mardas.com.tr/" },
        { region: "Region 2", regionNum: 2, country: "China", name: "Port of Shanghai (Yangshan)", city: "Shanghai", lat: 30.629, lng: 122.077, source: "https://www.portshanghai.com.cn/en/" },
        { region: "Region 3", regionNum: 3, country: "Indonesia", name: "Port of Tanjung Priok", city: "Jakarta", lat: -6.1037, lng: 106.8752, source: "https://www.indonesiaport.co.id/" },
        { region: "Region 3", regionNum: 3, country: "Malaysia", name: "Port Klang (Westport)", city: "Klang, Selangor", lat: 3.0003, lng: 101.3665, source: "https://www.westports.com.my/" },
        { region: "Region 3", regionNum: 3, country: "Thailand", name: "Port of Laem Chabang", city: "Chon Buri", lat: 13.08, lng: 100.88, source: "https://www.laemchabanginternational.com/" },
        { region: "Region 3", regionNum: 3, country: "Vietnam", name: "Port of Ho Chi Minh City (Cat Lai)", city: "Ho Chi Minh City", lat: 10.7826, lng: 106.7645, source: "https://www.vict.com.vn/" },
        { region: "Region 3", regionNum: 3, country: "Filipina", name: "Port of Manila (MICT)", city: "Manila", lat: 14.5925, lng: 120.96, source: "https://www.ictsi.com/" },
        { region: "Region 3", regionNum: 3, country: "Selandia Baru", name: "Port of Auckland", city: "Auckland", lat: -36.8412, lng: 174.781, source: "https://www.poal.co.nz/" },
        { region: "Region 3", regionNum: 3, country: "Libya", name: "Port of Tripoli", city: "Tripoli", lat: 32.9025, lng: 13.1787, source: "https://www.ltaa.ly/" },
        { region: "Region 3", regionNum: 3, country: "Arab Saudi", name: "Port of Jeddah Islamic Port", city: "Jeddah", lat: 21.4858, lng: 39.1551, source: "https://www.mawani.gov.sa/" },
        { region: "Region 3", regionNum: 3, country: "Lebanon", name: "Port of Beirut", city: "Beirut", lat: 33.902, lng: 35.518, source: "https://www.portdebeyrouth.com/" },
        { region: "Region 3", regionNum: 3, country: "Georgia", name: "Port of Batumi", city: "Batumi", lat: 41.639, lng: 41.642, source: "https://www.batumiport.com/" },
        { region: "Region 3", regionNum: 3, country: "Korea Selatan", name: "Port of Busan", city: "Busan", lat: 35.096, lng: 129.04, source: "https://www.busanpa.com/eng/" },
        { region: "Region 3", regionNum: 3, country: "Jepang", name: "Port of Yokohama", city: "Yokohama", lat: 35.4437, lng: 139.638, source: "https://www.city.yokohama.lg.jp/business/port/" },
        { region: "Region 3", regionNum: 3, country: "Taiwan", name: "Port of Kaohsiung", city: "Kaohsiung", lat: 22.6174, lng: 120.2737, source: "https://www.twport.com.tw/english/" },
    ],

    // ----------------------------------------------------------------
    // WAREHOUSE DIRECTORY — for Map markers
    // ----------------------------------------------------------------
    warehouses: [
        { region: "Region 2", regionNum: 2, country: "Singapura", name: "DHL Supply Chain Singapore", city: "Penjuru / Jurong, Singapore", lat: 1.3118, lng: 103.7, services: "Storage, Fulfillment, Distribution", source: "https://www.dhl.com/sg-en/home/our-divisions/supply-chain/solutions/warehousing-solutions.html" },
        { region: "Region 2", regionNum: 2, country: "Singapura", name: "Kuehne+Nagel Singapore (Tuas Hub)", city: "Tuas, Singapore", lat: 1.2971, lng: 103.638, services: "Storage, Fulfillment, Distribution", source: "https://home.kuehne-nagel.com/en/locations/asia-pacific/singapore" },
        { region: "Region 2", regionNum: 2, country: "Singapura", name: "DB Schenker Singapore", city: "Pioneer Road, Singapore", lat: 1.328, lng: 103.701, services: "Storage, Distribution, Customs", source: "https://www.dbschenker.com/global/countries/singapore" },
        { region: "Region 2", regionNum: 2, country: "Australia", name: "DHL Supply Chain (Port Botany)", city: "Botany / Banksmeadow, NSW", lat: -33.952, lng: 151.203, services: "Storage, Fulfillment, Distribution", source: "https://www.dhl.com/au-en/home/our-divisions/supply-chain.html" },
        { region: "Region 2", regionNum: 2, country: "Australia", name: "DB Schenker Australia (Sydney)", city: "Mascot / Port Botany, NSW", lat: -33.937, lng: 151.194, services: "Storage, Distribution", source: "https://www.dbschenker.com/global/countries/australia" },
        { region: "Region 2", regionNum: 2, country: "Mesir", name: "DHL Supply Chain Egypt (Alexandria)", city: "El Amriya, Alexandria", lat: 31.17, lng: 29.92, services: "Storage, Customs Bonded, Distribution", source: "https://www.dhl.com/eg-en/home/our-divisions/supply-chain.html" },
        { region: "Region 2", regionNum: 2, country: "Mesir", name: "Kuehne+Nagel Egypt (Alexandria)", city: "Alexandria Industrial Zone", lat: 31.19, lng: 29.91, services: "Storage, Fulfillment, Distribution", source: "https://home.kuehne-nagel.com/en/locations/middle-east-africa/egypt" },
        { region: "Region 2", regionNum: 2, country: "Turki", name: "DHL Supply Chain Turkey (Ambarli)", city: "Beylikdüzü / Ambarli, Istanbul", lat: 40.984, lng: 28.645, services: "Storage, Fulfillment, Distribution", source: "https://www.dhl.com/tr-en/home/our-divisions/supply-chain.html" },
        { region: "Region 2", regionNum: 2, country: "Turki", name: "Kuehne+Nagel Turkey (Istanbul)", city: "Ambarli Logistics Zone, Istanbul", lat: 40.98, lng: 28.65, services: "Storage, Distribution, Bonded", source: "https://home.kuehne-nagel.com/en/locations/europe/turkey" },
        { region: "Region 2", regionNum: 2, country: "China", name: "DB Schenker Shanghai (Yangshan)", city: "Lingang New Area, Pudong, Shanghai", lat: 30.86, lng: 121.93, services: "Storage, Fulfillment, Distribution", source: "https://www.dbschenker.com/global/countries/china" },
        { region: "Region 2", regionNum: 2, country: "China", name: "DHL Supply Chain Shanghai", city: "Waigaoqiao Free Trade Zone, Shanghai", lat: 31.35, lng: 121.59, services: "Storage, Customs Bonded, Fulfillment", source: "https://www.dhl.com/cn-en/home/our-divisions/supply-chain.html" },
        { region: "Region 3", regionNum: 3, country: "Indonesia", name: "DHL Supply Chain Indonesia (Jakarta)", city: "Cakung / Marunda, Jakarta Utara", lat: -6.15, lng: 106.95, services: "Storage, Fulfillment, Distribution", source: "https://www.statista.com/statistics/1042221/indonesia-average-net-rent-in-greater-jakarta/" },
        { region: "Region 3", regionNum: 3, country: "Indonesia", name: "Kuehne+Nagel Indonesia (Jakarta)", city: "Sunter / Tanjung Priok, Jakarta", lat: -6.11, lng: 106.89, services: "Storage, Distribution, Customs", source: "https://home.kuehne-nagel.com/en/locations/asia-pacific/indonesia" },
        { region: "Region 3", regionNum: 3, country: "Malaysia", name: "DHL Supply Chain Malaysia (Port Klang)", city: "Shah Alam / Klang, Selangor", lat: 3.08, lng: 101.52, services: "Storage, Fulfillment, Distribution", source: "https://www.dhl.com/my-en/home/our-divisions/supply-chain.html" },
        { region: "Region 3", regionNum: 3, country: "Thailand", name: "DB Schenker Thailand (Laem Chabang)", city: "Chon Buri / Laem Chabang", lat: 13.06, lng: 100.9, services: "Storage, Distribution", source: "https://www.dbschenker.com/global/countries/thailand" },
        { region: "Region 3", regionNum: 3, country: "Vietnam", name: "DHL Supply Chain Vietnam (HCMC)", city: "Binh Duong / Cat Lai, Ho Chi Minh City", lat: 10.82, lng: 106.79, services: "Storage, Fulfillment, Distribution", source: "https://www.dhl.com/vn-en/home/our-divisions/supply-chain.html" },
        { region: "Region 3", regionNum: 3, country: "Filipina", name: "DHL Supply Chain Philippines (Manila)", city: "Batangas / Manila North Harbour", lat: 14.596, lng: 120.97, services: "Storage, Fulfillment", source: "https://www.dhl.com/ph-en/home/our-divisions/supply-chain.html" },
        { region: "Region 3", regionNum: 3, country: "Selandia Baru", name: "DB Schenker NZ (Auckland)", city: "Mount Wellington, Auckland", lat: -36.89, lng: 174.84, services: "Storage, Distribution", source: "https://www.dbschenker.com/global/countries/new-zealand" },
        { region: "Region 3", regionNum: 3, country: "Arab Saudi", name: "DHL Supply Chain Saudi (Jeddah)", city: "Jeddah Islamic Port Area", lat: 21.505, lng: 39.19, services: "Storage, Bonded, Distribution", source: "https://www.dhl.com/sa-en/home/our-divisions/supply-chain.html" },
        { region: "Region 3", regionNum: 3, country: "Lebanon", name: "Kuehne+Nagel Lebanon (Beirut)", city: "Karantina / Beirut Port Area", lat: 33.91, lng: 35.53, services: "Storage, Distribution", source: "https://home.kuehne-nagel.com/en/locations/middle-east-africa/lebanon" },
        { region: "Region 3", regionNum: 3, country: "Korea Selatan", name: "DHL Supply Chain Korea (Busan)", city: "Gamcheon / Busan New Port", lat: 35.07, lng: 128.76, services: "Storage, Fulfillment, Distribution", source: "https://www.dhl.com/kr-en/home/our-divisions/supply-chain.html" },
        { region: "Region 3", regionNum: 3, country: "Jepang", name: "DHL Supply Chain Japan (Yokohama)", city: "Kanagawa / Yokohama Port Area", lat: 35.45, lng: 139.65, services: "Storage, Fulfillment, Distribution", source: "https://www.dhl.com/jp-en/home/our-divisions/supply-chain.html" },
        { region: "Region 3", regionNum: 3, country: "Taiwan", name: "DB Schenker Taiwan (Kaohsiung)", city: "Qianzhen Dist. / Kaohsiung Port", lat: 22.62, lng: 120.28, services: "Storage, Distribution", source: "https://www.dbschenker.com/global/countries/taiwan" },
    ],

    // ----------------------------------------------------------------
    // SHIPPING ROUTES R1→R2 — for Map flow lines
    // ----------------------------------------------------------------
    routesR1R2: [
        { from: "Port of Los Angeles", fromLat: 33.7395, fromLng: -118.2659, to: "Port of Singapore (PSA)", toLat: 1.2638, toLng: 103.8228, company: "Maersk / MSC / CMA CGM", transit: "18–22 days", distance: "15,000 km" },
        { from: "Port of Los Angeles", fromLat: 33.7395, fromLng: -118.2659, to: "Port of Sydney (Port Botany)", toLat: -33.9718, toLng: 151.1952, company: "Maersk / MSC / Hapag-Lloyd", transit: "20–25 days", distance: "12,800 km" },
        { from: "Port of Los Angeles", fromLat: 33.7395, fromLng: -118.2659, to: "Port of Alexandria", toLat: 31.199, toLng: 29.885, company: "MSC / CMA CGM / Hapag-Lloyd", transit: "28–35 days", distance: "20,500 km" },
        { from: "Port of Los Angeles", fromLat: 33.7395, fromLng: -118.2659, to: "Port of Ambarli", toLat: 40.982, toLng: 28.64, company: "Maersk / MSC / CMA CGM", transit: "28–38 days", distance: "21,600 km" },
        { from: "Port of Los Angeles", fromLat: 33.7395, fromLng: -118.2659, to: "Port of Shanghai (Yangshan)", toLat: 30.629, toLng: 122.077, company: "Maersk / COSCO / Evergreen", transit: "15–20 days", distance: "10,100 km" },
        { from: "Port of New York & New Jersey", fromLat: 40.684, fromLng: -74.173, to: "Port of Singapore (PSA)", toLat: 1.2638, toLng: 103.8228, company: "Maersk / MSC / CMA CGM", transit: "24–32 days", distance: "21,400 km" },
        { from: "Port of New York & New Jersey", fromLat: 40.684, fromLng: -74.173, to: "Port of Sydney (Port Botany)", toLat: -33.9718, toLng: 151.1952, company: "Maersk / Hapag-Lloyd", transit: "28–35 days", distance: "19,200 km" },
        { from: "Port of New York & New Jersey", fromLat: 40.684, fromLng: -74.173, to: "Port of Alexandria", toLat: 31.199, toLng: 29.885, company: "MSC / CMA CGM", transit: "18–28 days", distance: "9,400 km" },
        { from: "Port of New York & New Jersey", fromLat: 40.684, fromLng: -74.173, to: "Port of Ambarli", toLat: 40.982, toLng: 28.64, company: "Maersk / MSC / CMA CGM", transit: "18–28 days", distance: "9,800 km" },
        { from: "Port of New York & New Jersey", fromLat: 40.684, fromLng: -74.173, to: "Port of Shanghai (Yangshan)", toLat: 30.629, toLng: 122.077, company: "COSCO / Maersk / Evergreen", transit: "25–35 days", distance: "20,600 km" },
        { from: "Port of Felixstowe", fromLat: 51.96, fromLng: 1.352, to: "Port of Singapore (PSA)", toLat: 1.2638, toLng: 103.8228, company: "Maersk / MSC / CMA CGM", transit: "22–28 days", distance: "17,000 km" },
        { from: "Port of Felixstowe", fromLat: 51.96, fromLng: 1.352, to: "Port of Sydney (Port Botany)", toLat: -33.9718, toLng: 151.1952, company: "Maersk / Hapag-Lloyd / MSC", transit: "30–40 days", distance: "22,500 km" },
        { from: "Port of Felixstowe", fromLat: 51.96, fromLng: 1.352, to: "Port of Alexandria", toLat: 31.199, toLng: 29.885, company: "MSC / CMA CGM", transit: "12–18 days", distance: "5,200 km" },
        { from: "Port of Felixstowe", fromLat: 51.96, fromLng: 1.352, to: "Port of Ambarli", toLat: 40.982, toLng: 28.64, company: "Maersk / MSC", transit: "10–15 days", distance: "3,600 km" },
        { from: "Port of Felixstowe", fromLat: 51.96, fromLng: 1.352, to: "Port of Shanghai (Yangshan)", toLat: 30.629, toLng: 122.077, company: "Maersk / MSC / CMA CGM", transit: "25–32 days", distance: "19,800 km" },
    ],

    // ----------------------------------------------------------------
    // SHIPPING ROUTES R2→R3 — for Map flow lines
    // ----------------------------------------------------------------
    routesR2R3: [
        { from: "Port of Singapore (PSA)", fromLat: 1.2638, fromLng: 103.8228, to: "Port of Tanjung Priok", toLat: -6.1037, toLng: 106.8752, company: "Maersk / MSC / Samudera", transit: "3–5 days", distance: "1,100 km" },
        { from: "Port of Singapore (PSA)", fromLat: 1.2638, fromLng: 103.8228, to: "Port Klang (Westport)", toLat: 3.0003, toLng: 101.3665, company: "Maersk / PIL / CMA CGM", transit: "1–2 days", distance: "330 km" },
        { from: "Port of Singapore (PSA)", fromLat: 1.2638, fromLng: 103.8228, to: "Port of Laem Chabang", toLat: 13.08, toLng: 100.88, company: "Evergreen / Wan Hai / PIL", transit: "3–5 days", distance: "1,500 km" },
        { from: "Port of Singapore (PSA)", fromLat: 1.2638, fromLng: 103.8228, to: "Port of Ho Chi Minh City (Cat Lai)", toLat: 10.7826, toLng: 106.7645, company: "Maersk / MSC / CMA CGM", transit: "2–4 days", distance: "1,200 km" },
        { from: "Port of Singapore (PSA)", fromLat: 1.2638, fromLng: 103.8228, to: "Port of Manila (MICT)", toLat: 14.5925, toLng: 120.96, company: "Maersk / ICTSI / Wan Hai", transit: "4–7 days", distance: "2,400 km" },
        { from: "Port of Sydney (Port Botany)", fromLat: -33.9718, fromLng: 151.1952, to: "Port of Auckland", toLat: -36.8412, toLng: 174.781, company: "Maersk / ONE / ANL", transit: "3–5 days", distance: "2,200 km" },
        { from: "Port of Alexandria", fromLat: 31.199, fromLng: 29.885, to: "Port of Tripoli", toLat: 32.9025, toLng: 13.1787, company: "MSC / CMA CGM / Messina", transit: "3–5 days", distance: "1,500 km" },
        { from: "Port of Alexandria", fromLat: 31.199, fromLng: 29.885, to: "Port of Jeddah Islamic Port", toLat: 21.4858, toLng: 39.1551, company: "MSC / Maersk / CMA CGM", transit: "5–8 days", distance: "1,800 km" },
        { from: "Port of Ambarli", fromLat: 40.982, fromLng: 28.64, to: "Port of Beirut", toLat: 33.902, toLng: 35.518, company: "CMA CGM / MEDK / MSC", transit: "5–8 days", distance: "1,400 km" },
        { from: "Port of Ambarli", fromLat: 40.982, fromLng: 28.64, to: "Port of Batumi", toLat: 41.639, toLng: 41.642, company: "ARKAS / MSC / Ro-Ro feeder", transit: "3–5 days", distance: "1,000 km" },
        { from: "Port of Shanghai (Yangshan)", fromLat: 30.629, fromLng: 122.077, to: "Port of Busan", toLat: 35.096, toLng: 129.04, company: "COSCO / HMM / Maersk", transit: "2–3 days", distance: "980 km" },
        { from: "Port of Shanghai (Yangshan)", fromLat: 30.629, fromLng: 122.077, to: "Port of Yokohama", toLat: 35.4437, toLng: 139.638, company: "NYK / ONE / MOL / Maersk", transit: "2–3 days", distance: "1,780 km" },
        { from: "Port of Shanghai (Yangshan)", fromLat: 30.629, fromLng: 122.077, to: "Port of Kaohsiung", toLat: 22.6174, toLng: 120.2737, company: "Evergreen / Yang Ming / COSCO", transit: "1–2 days", distance: "930 km" },
    ],

    // ----------------------------------------------------------------
    // COUNTRY → REGION MAPPING for GeoJSON polygon coloring
    // ----------------------------------------------------------------
    countryRegionMap: {
        // Region 1
        "United States of America": 1, "United Kingdom": 1,
        // Region 2
        "Singapore": 2, "Australia": 2, "Egypt": 2, "Turkey": 2, "China": 2,
        // Region 3
        "Indonesia": 3, "Malaysia": 3, "Thailand": 3, "Vietnam": 3, "Philippines": 3,
        "New Zealand": 3, "Libya": 3, "Saudi Arabia": 3, "Lebanon": 3, "Georgia": 3,
        "South Korea": 3, "Japan": 3, "Taiwan": 3,
    }
};
