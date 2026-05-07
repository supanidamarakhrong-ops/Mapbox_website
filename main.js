mapboxgl.accessToken = "pk.eyJ1IjoidGF0YXJzdXBhbmlkYSIsImEiOiJjbW92OXZvMDUwMzNzMnJzZWtjamdkeTRxIn0.pjJA_3v5pMTSwFKOA9AI1Q"

//1. craete map
const map = new mapboxgl.Map({
    container: 'map',
    style: 'mapbox://styles/mapbox/dark-v11',
    center: [100.5, 13.7],
    zoom: 5,
    projection: 'mercator'
});

// =====================================

// 2) Add map controls

// =====================================

map.addControl(new mapboxgl.NavigationControl(), 'top-right');

map.addControl(new mapboxgl.ScaleControl(), 'bottom-left');



// =====================================

// 3) Load vector tileset and add layer

// =====================================

map.on('load', () => {

    console.log('Map loaded');



    map.addSource('roads-source', {

        type: 'vector',

        url: 'mapbox://tatarsupanida.49itx0lmlyzj'

    });



    console.log('Source added');



    map.addLayer({

        id: 'roads-layer',

        type: 'line',

        source: 'roads-source',

        'source-layer': '00fec604d68abf7733a7',

        minzoom: 0,

        maxzoom: 15,

        paint: {

            'line-color': '#96F3FA',

            'line-width': 2,

            'line-opacity': 0.9

        }

    });



    console.log('Layer added');

});
map.on('load', () => {
    map.addSource('country-boundaries', {
        type: 'vector',
        url: 'mapbox://mapbox.country-boundaries-v1'
    });

    // กรองเฉพาะประเทศไทย (ISO code: THA)
    map.addLayer({
        id: 'thailand-fill',
        type: 'fill',
        source: 'country-boundaries',
        'source-layer': 'country_boundaries',
        filter: ['==', ['get', 'iso_3166_1_alpha_3'], 'THA'],
        paint: {
            'fill-color': '#088',
            'fill-opacity': 0.2
        }
    });

    map.addLayer({
        id: 'thailand-outline',
        type: 'line',
        source: 'country-boundaries',
        'source-layer': 'country_boundaries',
        filter: ['==', ['get', 'iso_3166_1_alpha_3'], 'THA'],
        paint: {
            'line-color': '#ff6600',
            'line-width': 2.5,
            'line-dasharray': [2, 1]
        }
    });
});


// =====================================

// 4) Popup on click

// =====================================

map.on('click', 'roads-layer', (e) => {

    const feature = e.features[0];

    const props = feature.properties || {};



    const popupHTML = `

        <div style="font-size: 13px; line-height: 1.5;">

            <b>Road feature</b><br>

            <pre style="margin: 6px 0 0; white-space: pre-wrap;">${JSON.stringify(props, null, 2)}</pre>

        </div>

    `;



    new mapboxgl.Popup()

        .setLngLat(e.lngLat)

        .setHTML(popupHTML)

        .addTo(map);

});



// =====================================

// 5) Change cursor on hover

// =====================================

map.on('mouseenter', 'roads-layer', () => {

    map.getCanvas().style.cursor = 'pointer';

});



map.on('mouseleave', 'roads-layer', () => {

    map.getCanvas().style.cursor = '';

});



