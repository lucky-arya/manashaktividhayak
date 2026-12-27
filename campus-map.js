const CAMPUS_CENTER = { lat: 18.76445, lng: 73.44185 };

const CATEGORY_LABELS = {
  all: "All",
  registration: "Help desks",
  competition: "Competitions",
  show: "Shows",
  activity: "Activities",
};

const HACKATHON_COLOR = "#2563EB";

const venues = [
  {
    id: "event-registration",
    name: "Event Registration Table",
    shortName: "Check-in",
    category: "registration",
    lat: 18.764289,
    lng: 73.441902,
    timing: "2:00 PM onwards",
    summary: "Start here for fest check-in, ID, and event entry.",
    details: [
      "On-spot event entry and check-in from 2:00 PM onwards on 31 December.",
      "Wear your ID badge visibly after registration.",
      "Ask volunteers here if you are unsure where to go next.",
    ],
    color: "#F97316",
  },
  {
    id: "express-in-art",
    name: "Express in Art",
    shortName: "Art",
    category: "competition",
    lat: 18.764145,
    lng: 73.44202,
    floor: "Ground floor stilt",
    timing: "2:00 PM – 6:00 PM · Dinner here from 8:30 PM",
    summary: "Book Cover Making, Digital Poster Making, and Collage Making.",
    details: [
      "Competitions run from 2:00 PM to 6:00 PM.",
      "Dinner will be served at this Express in Art venue from 8:30 PM.",
      "Book Cover Making: design a cover from a given book summary. A4 cartridge paper is provided. Bring your own drawing and colouring materials.",
      "Digital Poster Making: create a digital poster on the competition-day topic using your own phone or laptop. Canva or other tools are allowed.",
      "Collage Making: participate individually or in a group of five. Topic is announced on competition day. Materials are provided.",
    ],
    color: "#DB2777",
    pinOffset: [16, 10],
  },
  {
    id: "influencer-for-good",
    name: "Influencer for Good",
    shortName: "Influencer",
    category: "registration",
    lat: 18.764454,
    lng: 73.44198,
    timing: "2:00 PM onwards · Submission by 7:30 PM",
    summary: "Registration and submission for Reel, Vlog, and Photography.",
    details: [
      "Influencer for Good continues from 2:00 PM onwards.",
      "Submission timing is 7:30 PM.",
      "Reel Making Competition (Pre-Event). Theme: One Act for Change.",
      "Vlog Making Competition. Theme announced on event day.",
      "Photography Competition. Theme announced on event day.",
      "Use this desk for Influencer for Good registration and submissions.",
    ],
    color: "#7C3AED",
  },
  {
    id: "software-hackathon",
    name: "Software Hackathon Presentation",
    shortName: "Software",
    category: "competition",
    lat: 18.764137,
    lng: 73.441947,
    floor: "First floor",
    timing: "2:00 PM – 6:00 PM",
    summary:
      "Final presentation and evaluation for the 48-hour hybrid software hackathon.",
    details: [
      "Hackathon presentations run from 2:00 PM to 6:00 PM.",
      "Theme: Change Starts With Me — Emotional Health.",
      "Hackathon dates: 27–29 December 2026. Team size: 1–5 members.",
      "Teams must attend the festival for the final presentation and evaluation.",
      "Registration and final deliverables are submitted through Unstop.",
    ],
    color: HACKATHON_COLOR,
    pinOffset: [-16, -8],
  },
  {
    id: "hardware-steam",
    name: "Hardware & STEAM Product Display",
    shortName: "Hardware",
    category: "competition",
    lat: 18.764393,
    lng: 73.442277,
    timing: "2:00 PM – 6:00 PM",
    summary: "Robotics Challenge showcase and STEAM product display.",
    details: [
      "Hardware and STEAM presentations run from 2:00 PM to 6:00 PM.",
      "Hardware: Robotics Challenge & Showcase. Problem statement is shared in the pre-event session after registration.",
      "STEAM Product Display: bring a functional prototype that blends technical problem-solving with science, technology, engineering, arts, or mathematics.",
    ],
    color: HACKATHON_COLOR,
  },
  {
    id: "game-zone",
    name: "Game Zone & Engagement Activities",
    shortName: "Game Zone",
    category: "activity",
    lat: 18.764513,
    lng: 73.442175,
    summary: "Open campus activities for participants and visitors.",
    details: [
      "Drop in for games and engagement activities during the fest.",
      "Campus activities also include Stone Painting, Sculpture, and Open Mic around the Navaras experience.",
      "Visitors are welcome to explore the campus even without competition registration.",
    ],
    color: "#16A34A",
  },
  {
    id: "talk-show",
    name: "Talk Show",
    shortName: "Talk Show",
    category: "show",
    lat: 18.764617,
    lng: 73.441229,
    timing: "7:00 PM – 8:00 PM",
    summary: "BE THE CHANGE — talks by young achievers and Manashakti guidance.",
    details: [
      "Talk Show runs from 7:00 PM to 8:00 PM.",
      "An inspiring talk show featuring young achievers and speakers who have made meaningful contributions to society.",
      "Includes special guidance from Manashakti Research Centre.",
    ],
    color: "#CA8A04",
  },
  {
    id: "navras-stage",
    name: "Navaras Stage Show",
    shortName: "Navaras",
    category: "show",
    lat: 18.764873,
    lng: 73.441658,
    summary: "Dance, music, drama, comedy, and the award show.",
    details: [
      "Experience the nine shades of human emotions through dance, music, drama, and comedy.",
      "Includes exciting campus activities and the Award Show.",
    ],
    color: "#DC2626",
  },
];

const state = {
  selectedId: venues[0].id,
  filter: "all",
  userLocation: null,
  locationStatus: "idle",
};

const map = L.map("map", { zoomControl: false }).setView(
  [CAMPUS_CENTER.lat, CAMPUS_CENTER.lng],
  18,
);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
}).addTo(map);

L.control.zoom({ position: "bottomright" }).addTo(map);

const venueMarkers = {};
let userMarker = null;
let accuracyCircle = null;
let watchId = null;
let hasCenteredOnUser = false;

venues.forEach((venue, index) => {
  const [offsetX, offsetY] = venue.pinOffset || [0, 0];
  const icon = L.divIcon({
    className: "venue-marker",
    html: `<div class="venue-pin-wrap" style="transform: translate(${offsetX}px, ${offsetY}px)"><button class="venue-pin" style="background:${venue.color}" aria-label="${venue.name}">${index + 1}</button><span class="venue-label">${venue.shortName}</span></div>`,
    iconSize: [88, 54],
    iconAnchor: [44, 17],
  });
  const marker = L.marker([venue.lat, venue.lng], { icon }).addTo(map);
  marker.on("click", () => selectVenue(venue.id));
  venueMarkers[venue.id] = marker;
});

map.fitBounds(
  L.latLngBounds(venues.map((venue) => [venue.lat, venue.lng])).pad(0.28),
);

function visibleVenues() {
  if (state.filter === "all") return venues;
  return venues.filter((venue) => venue.category === state.filter);
}

function selectedVenue() {
  return venues.find((venue) => venue.id === state.selectedId) || venues[0];
}

function walkingUrl(venue) {
  const destination = `${venue.lat},${venue.lng}`;
  if (!state.userLocation) {
    return `https://www.google.com/maps/dir/?api=1&destination=${destination}&travelmode=walking`;
  }
  return `https://www.google.com/maps/dir/?api=1&origin=${state.userLocation.lat},${state.userLocation.lng}&destination=${destination}&travelmode=walking`;
}

function distanceMeters(from, to) {
  const earth = 6371000;
  const dLat = ((to.lat - from.lat) * Math.PI) / 180;
  const dLng = ((to.lng - from.lng) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((from.lat * Math.PI) / 180) *
      Math.cos((to.lat * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  return 2 * earth * Math.asin(Math.sqrt(a));
}

function formatDistance(meters) {
  if (meters < 1000) return `${Math.round(meters)} m`;
  return `${(meters / 1000).toFixed(1)} km`;
}

function selectVenue(id) {
  state.selectedId = id;
  const venue = selectedVenue();
  map.flyTo([venue.lat, venue.lng], Math.max(map.getZoom(), 18), {
    duration: 0.6,
  });
  render();
}

function renderFilters() {
  const filters = document.getElementById("filters");
  filters.innerHTML = Object.entries(CATEGORY_LABELS)
    .map(
      ([key, label]) =>
        `<button type="button" data-filter="${key}" class="${state.filter === key ? "is-active" : ""}">${label}</button>`,
    )
    .join("");
}

function renderCard() {
  const venue = selectedVenue();
  const distance = state.userLocation
    ? formatDistance(distanceMeters(state.userLocation, venue))
    : null;
  const away =
    state.userLocation &&
    distanceMeters(state.userLocation, CAMPUS_CENTER) > 1500;

  document.getElementById("venueCard").innerHTML = `
    <p class="venue-kicker">${venue.floor || CATEGORY_LABELS[venue.category]}</p>
    <h2>${venue.name}</h2>
    ${venue.timing ? `<p class="venue-timing">${venue.timing}</p>` : ""}
    <p class="venue-summary">${venue.summary}</p>
    ${
      distance
        ? `<p class="distance">About ${distance} from you${away ? " · you are still away from campus" : ""}</p>`
        : ""
    }
    <ul>${venue.details.map((detail) => `<li>${detail}</li>`).join("")}</ul>
    <a class="walk-link" href="${walkingUrl(venue)}" target="_blank" rel="noreferrer">Walk to this venue</a>
  `;
}

function renderList() {
  document.getElementById("venueList").innerHTML = visibleVenues()
    .map((venue) => {
      const index = venues.findIndex((item) => item.id === venue.id) + 1;
      return `
        <button type="button" class="venue-item ${state.selectedId === venue.id ? "is-selected" : ""}" data-venue="${venue.id}">
          <span class="venue-number" style="background:${venue.color}">${index}</span>
          <span>
            <strong>${venue.name}</strong>
            <span class="venue-meta">${venue.timing ? `${venue.timing} · ` : ""}${venue.floor ? `${venue.floor} · ` : ""}${venue.summary}</span>
          </span>
        </button>
      `;
    })
    .join("");
}

function renderMarkers() {
  Object.entries(venueMarkers).forEach(([id, marker]) => {
    const element = marker.getElement();
    if (!element) return;
    element.classList.toggle("is-selected", id === state.selectedId);
    const venue = venues.find((item) => item.id === id);
    const visible = state.filter === "all" || venue.category === state.filter;
    element.style.display = visible ? "block" : "none";
  });
}

function renderLocationUi() {
  const button = document.getElementById("locateBtn");
  const note = document.getElementById("locationNote");
  button.textContent =
    state.locationStatus === "locating"
      ? "Finding you..."
      : state.locationStatus === "ready"
        ? "You are here"
        : "Show my location";

  if (state.locationStatus === "denied") {
    note.hidden = false;
    note.textContent =
      "Location permission is off. Turn it on in the browser to see the You are here pin.";
  } else if (state.locationStatus === "unavailable") {
    note.hidden = false;
    note.textContent =
      "This phone could not share location right now. You can still tap any venue pin.";
  } else {
    note.hidden = true;
  }
}

function render() {
  const visible = visibleVenues();
  if (!visible.some((venue) => venue.id === state.selectedId) && visible[0]) {
    state.selectedId = visible[0].id;
  }
  renderFilters();
  renderCard();
  renderList();
  renderMarkers();
  renderLocationUi();
}

function drawUser() {
  if (!state.userLocation) return;
  const { lat, lng, accuracy } = state.userLocation;

  if (!userMarker) {
    const icon = L.divIcon({
      className: "you-marker",
      html: `<div class="you-are-here" aria-label="You are here"><span></span></div>`,
      iconSize: [22, 22],
      iconAnchor: [11, 11],
    });
    userMarker = L.marker([lat, lng], { icon, zIndexOffset: 1000 }).addTo(map);
  } else {
    userMarker.setLatLng([lat, lng]);
  }

  if (!accuracyCircle) {
    accuracyCircle = L.circle([lat, lng], {
      radius: accuracy,
      color: "#2563EB",
      weight: 1,
      fillColor: "#60A5FA",
      fillOpacity: 0.18,
    }).addTo(map);
  } else {
    accuracyCircle.setLatLng([lat, lng]);
    accuracyCircle.setRadius(accuracy);
  }
}

function locateUser() {
  if (!navigator.geolocation) {
    state.locationStatus = "unavailable";
    renderLocationUi();
    return;
  }

  state.locationStatus = "locating";
  hasCenteredOnUser = false;
  renderLocationUi();

  if (watchId !== null) navigator.geolocation.clearWatch(watchId);

  watchId = navigator.geolocation.watchPosition(
    (position) => {
      state.userLocation = {
        lat: position.coords.latitude,
        lng: position.coords.longitude,
        accuracy: position.coords.accuracy,
      };
      state.locationStatus = "ready";
      drawUser();
      renderCard();
      renderLocationUi();
      if (!hasCenteredOnUser) {
        hasCenteredOnUser = true;
        map.flyTo([state.userLocation.lat, state.userLocation.lng], 18, {
          duration: 0.6,
        });
      }
    },
    (error) => {
      state.locationStatus =
        error.code === error.PERMISSION_DENIED ? "denied" : "unavailable";
      renderLocationUi();
    },
    { enableHighAccuracy: true, maximumAge: 4000, timeout: 12000 },
  );
}

document.getElementById("locateBtn").addEventListener("click", locateUser);

document.getElementById("filters").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-filter]");
  if (!button) return;
  state.filter = button.dataset.filter;
  render();
});

document.getElementById("venueList").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-venue]");
  if (!button) return;
  selectVenue(button.dataset.venue);
});

document.getElementById("mobileMenuBtn").addEventListener("click", () => {
  document.getElementById("mobileMenu").classList.toggle("active");
});

window.addEventListener("resize", () => map.invalidateSize());
render();
requestAnimationFrame(() => map.invalidateSize());
