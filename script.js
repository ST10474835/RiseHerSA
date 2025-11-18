// ---------- Interactive Map ----------
if(document.getElementById("map")){
    var map = L.map('map').setView([-26.2041, 28.0473], 10); // Example: Johannesburg
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    const locations = [
        {name: "Tembisa", coords: [-26.011, 28.234]},
        {name: "Soweto", coords: [-26.267, 27.858]},
        {name: "Diepsloot", coords: [-25.919, 28.053]},
        {name: "Alexandra", coords: [-26.158, 28.112]}
    ];

    locations.forEach(loc => {
        L.marker(loc.coords).addTo(map).bindPopup(loc.name);
    });
}

// ---------- Service Search ----------
function filterServices() {
    const input = document.getElementById('service-search');
    const filter = input.value.toLowerCase();
    const services = document.querySelectorAll('.service-card');
    services.forEach(card => {
        const title = card.dataset.title.toLowerCase();
        if(title.includes(filter)) card.style.display = '';
        else card.style.display = 'none';
    });
}

// ---------- Form Validation ----------
function validateContactForm() {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const type = document.getElementById('type').value;
    const message = document.getElementById('message').value.trim();

    if(name === '' || email === '' || type === '' || message === '') {
        alert("Please fill in all fields correctly.");
        return false;
    }
    return true;
}

function validateEnquiryForm() {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const topic = document.getElementById('topic').value;
    const message = document.getElementById('message').value.trim();

    if(name === '' || email === '' || topic === '' || message === '') {
        alert("Please complete all fields.");
        return false;
    }
    return true;
}

function validateSponsorForm() {
    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const email = document.getElementById('email').value.trim();

    if(name === '' || phone === '' || email === '') {
        alert("Please fill in all required fields.");
        return false;
    }
    if(!/^\d{10}$/.test(phone)) {
        alert("Please enter a valid 10-digit phone number.");
        return false;
    }
    return true;
}
