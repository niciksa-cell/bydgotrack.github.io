// Locations Data - Expanded List
const locations = [
    {
        name: "Rzeźba Łuczniczki",
        lat: 53.1280,
        lng: 18.0070,
        desc: "Jeden z symboli Bydgoszczy, w Parku im. Jana Kochanowskiego."
    },
    {
        name: "Mistrz Twardowski",
        lat: 53.1221,
        lng: 18.0012,
        desc: "Ukazuje się w oknie kamienicy przy Starym Rynku (13:13 i 21:13)."
    },
    {
        name: "Wioślarz 'Na mecie'",
        lat: 53.1233,
        lng: 17.9989,
        desc: "Rzeźba na Brdzie przy wejściu na Wyspę Młyńską."
    },
    {
        name: "Oko",
        lat: 53.1245,
        lng: 17.9960,
        desc: "Współczesna rzeźba na Skwerze prof. Józefa Kałużnego."
    },
    {
        name: "Wikliniarka",
        lat: 53.1225,
        lng: 18.0018,
        desc: "Rzeźba balansująca zawieszona nad ulicą Jatki."
    },
    {
        name: "Zegar z czasem bydgoskim",
        lat: 53.1218,
        lng: 18.0005,
        desc: "Unikatowy zegar na Starym Rynku."
    },
    {
        name: "Przechodzący przez Rzekę",
        lat: 53.1232,
        lng: 18.0016,
        desc: "Balansująca rzeźba zawieszona nad rzeką Brdą."
    },
    {
        name: "Fontanna Potop",
        lat: 53.1265,
        lng: 18.0030,
        desc: "Imponująca fontanna w Parku Kazimierza Wielkiego."
    },
    {
        name: "Pomnik Kopernika",
        lat: 53.1240,
        lng: 18.0060,
        desc: "Pomnik wielkiego astronoma przy ulicy Kopernika."
    },
    {
        name: "Ławeczka Mariana Rejewskiego",
        lat: 53.1270,
        lng: 18.0050,
        desc: "Upamiętnienie pogromcy Enigmy u zbiegu Gdańskiej i Śniadeckich."
    },
    {
        name: "Pomnik św. Jana Nepomucena",
        lat: 53.1220,
        lng: 17.9990,
        desc: "Barokowa figura przy Katedrze."
    },
    {
        name: "Rzeźba Flisaka",
        lat: 53.1230,
        lng: 18.0015,
        desc: "Symbol tradycji spławu drewna, przy moście Sulimy-Kamińskiego."
    },
    {
        name: "Pomnik Andrzeja Szwalbego",
        lat: 53.1285,
        lng: 18.0080,
        desc: "Przed Filharmonią Pomorską."
    },
    {
        name: "Pomnik Leona Barciszewskiego",
        lat: 53.1215,
        lng: 17.9970,
        desc: "Pomnik przedwojennego prezydenta miasta na Wełnianym Rynku."
    },
    {
        name: "Pomnik Marii Konopnickiej",
        lat: 53.1190,
        lng: 17.9960,
        desc: "Przy ulicy nazwanej jej imieniem."
    },
    {
        name: "Tańczące Fontanny",
        lat: 53.1285,
        lng: 18.0085,
        desc: "Muzyczna fontanna przed Filharmonią (Dzielnica Muzyczna)."
    },
    {
        name: "Cztery Pory Roku",
        lat: 53.1290,
        lng: 18.0150,
        desc: "Rzeźby w Parku Witosa (aleja Powstańców)."
    },
    {
        name: "Wielkie Krzesła",
        lat: 53.1225,
        lng: 17.9980,
        desc: "Instalacja artystyczna na Wyspie Młyńskiej."
    },
    {
        name: "Kazimierz Wielki",
        lat: 53.1210,
        lng: 17.9990,
        desc: "Pomnik króla - założyciela miasta."
    },
    {
        name: "Brama z luster",
        lat: 53.1280,
        lng: 18.0030,
        desc: "Instalacja przy ul. Mazowieckiej."
    },
    {
        name: "Bydgoskie Autografy",
        lat: 53.1215,
        lng: 18.0010,
        desc: "Podpisy sławnych bydgoszczan na ulicy Długiej."
    }
];

// Initialize Map
// Bydgoszcz coordinates
const map = L.map('map').setView([53.123480, 18.008438], 14);

// Light Map Tiles (CartoDB Positron) - Matches the Bright Theme
L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
    subdomains: 'abcd',
    maxZoom: 20
}).addTo(map);

// Custom PIN (Vibrant Red/Pink to pop on dark map)
const pinIcon = L.icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

// Add Markers and Sidebar Items
const listContainer = document.getElementById('location-list');

locations.forEach((loc, index) => {
    // 1. Add Marker to Map
    const marker = L.marker([loc.lat, loc.lng], { icon: pinIcon }).addTo(map);

    const popupContent = `
        <div class="popup-custom">
            <h3>${loc.name}</h3>
            <p>${loc.desc}</p>
        </div>
    `;

    marker.bindPopup(popupContent);

    // 2. Add Item to Sidebar
    const card = document.createElement('div');
    card.className = 'location-card';
    card.innerHTML = `
        <h3>${loc.name}</h3>
        <p>${loc.desc}</p>
    `;

    card.addEventListener('click', () => {
        // Highlight logic
        document.querySelectorAll('.location-card').forEach(c => c.classList.remove('active'));
        card.classList.add('active');

        // Map interaction
        map.flyTo([loc.lat, loc.lng], 16, {
            animate: true,
            duration: 1.5
        });
        marker.openPopup();
    });

    // Link marker click to sidebar highlight
    marker.on('click', () => {
        document.querySelectorAll('.location-card').forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    listContainer.appendChild(card);
});
