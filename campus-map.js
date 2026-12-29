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
    shortName: "Registration",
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
    shortName: "Art Zone",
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
    shortName: "Stage Show",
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
  cardCollapsed: true,
  walkStatus: "idle",
  walkDistance: null,
  walkMinutes: null,
  pendingWalk: false,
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

L.control.zoom({ position: "bottomleft" }).addTo(map);

const venueMarkers = {};
let userMarker = null;
let accuracyCircle = null;
let watchId = null;
let hasCenteredOnUser = false;
let routeLine = null;
let routeRequestId = 0;
let lastRouteOrigin = null;
let cardScrollTimer = null;
let ignoreCardScroll = false;

venues.forEach((venue, index) => {
  const [offsetX, offsetY] = venue.pinOffset || [0, 0];
  const icon = L.divIcon({
    className: "venue-marker",
    html: `<div class="venue-pin-wrap" style="transform: translate(${offsetX}px, ${offsetY}px)"><button class="venue-pin" style="background:${venue.color}" aria-label="${venue.name}">${index + 1}</button><span class="venue-label">${venue.shortName}</span></div>`,
    iconSize: [96, 54],
    iconAnchor: [48, 17],
  });
  const marker = L.marker([venue.lat, venue.lng], { icon }).addTo(map);
  marker.on("click", () => selectVenue(venue.id));
  venueMarkers[venue.id] = marker;
});

function overlayPadding() {
  const mapBox = document.getElementById("map").getBoundingClientRect();
  const topBox = document.querySelector(".overlay-top").getBoundingClientRect();
  const bottomBox = document
    .querySelector(".overlay-bottom")
    .getBoundingClientRect();
  return {
    paddingTopLeft: [
      24,
      Math.max(24, Math.round(topBox.bottom - mapBox.top + 12)),
    ],
    paddingBottomRight: [
      24,
      Math.max(24, Math.round(mapBox.bottom - bottomBox.top + 12)),
    ],
  };
}

function fitCampus() {
  map.fitBounds(
    L.latLngBounds(venues.map((venue) => [venue.lat, venue.lng])),
    overlayPadding(),
  );
}

function focusVenue(venue) {
  const zoom = Math.max(map.getZoom(), 18);
  const point = map.project([venue.lat, venue.lng], zoom);
  const padding = overlayPadding();
  point.x += (padding.paddingBottomRight[0] - padding.paddingTopLeft[0]) / 2;
  point.y += (padding.paddingBottomRight[1] - padding.paddingTopLeft[1]) / 2;
  map.flyTo(map.unproject(point, zoom), zoom, { duration: 0.6 });
}

fitCampus();

function visibleVenues() {
  if (state.filter === "all") return venues;
  return venues.filter((venue) => venue.category === state.filter);
}

function selectedVenue() {
  return venues.find((venue) => venue.id === state.selectedId) || venues[0];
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

function formatWalkTime(seconds) {
  const minutes = Math.max(1, Math.round(seconds / 60));
  return minutes === 1 ? "1 min walk" : `${minutes} min walk`;
}

function clearRoute() {
  if (routeLine) {
    map.removeLayer(routeLine);
    routeLine = null;
  }
  state.walkStatus = "idle";
  state.walkDistance = null;
  state.walkMinutes = null;
}

function drawRoute(points, options = {}) {
  if (routeLine) map.removeLayer(routeLine);
  routeLine = L.polyline(points, {
    color: "#2563EB",
    weight: 5,
    opacity: 0.9,
    dashArray: options.dashed ? "8 10" : null,
  }).addTo(map);
}

function fitRoute(points) {
  map.fitBounds(L.latLngBounds(points), {
    ...overlayPadding(),
    maxZoom: 18,
  });
}

async function fetchWalkingRoute(from, to) {
  const url = `https://router.project-osrm.org/route/v1/foot/${from.lng},${from.lat};${to.lng},${to.lat}?overview=full&geometries=geojson`;
  const response = await fetch(url);
  if (!response.ok) throw new Error("Route request failed");
  const data = await response.json();
  const route = data.routes && data.routes[0];
  if (!route) throw new Error("No walking route found");
  return {
    points: route.geometry.coordinates.map(([lng, lat]) => [lat, lng]),
    distance: route.distance,
    duration: route.duration,
  };
}

async function showWalkingPath(options = {}) {
  const venue = selectedVenue();
  const shouldFit = options.fit !== false;

  if (!state.userLocation) {
    state.pendingWalk = true;
    state.walkStatus = "need-location";
    renderWalkUi();
    locateUser();
    return;
  }

  const requestId = ++routeRequestId;
  if (shouldFit) {
    state.walkStatus = "loading";
    renderWalkUi();
  }

  const from = state.userLocation;
  const to = { lat: venue.lat, lng: venue.lng };
  lastRouteOrigin = { lat: from.lat, lng: from.lng };

  try {
    const route = await fetchWalkingRoute(from, to);
    if (requestId !== routeRequestId) return;
    drawRoute(route.points);
    if (shouldFit) fitRoute(route.points);
    state.walkStatus = "ready";
    state.walkDistance = route.distance;
    state.walkMinutes = route.duration;
  } catch (error) {
    if (requestId !== routeRequestId) return;
    const fallback = [
      [from.lat, from.lng],
      [to.lat, to.lng],
    ];
    drawRoute(fallback, { dashed: true });
    if (shouldFit) fitRoute(fallback);
    state.walkStatus = "fallback";
    state.walkDistance = distanceMeters(from, to);
    state.walkMinutes = (state.walkDistance / 80) * 60;
  }

  renderWalkUi();
  renderCards({ keepScroll: true });
}

function selectVenue(id, options = {}) {
  state.selectedId = id;
  const venue = selectedVenue();
  focusVenue(venue);
  if (state.walkStatus === "ready" || state.walkStatus === "fallback") {
    showWalkingPath();
  } else {
    render({ keepScroll: options.fromScroll });
  }
  if (!options.fromScroll) scrollSelectedCardIntoView();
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

function walkLabelFor(venue) {
  if (venue.id !== state.selectedId) return "Show walking path";
  if (state.walkStatus === "loading") return "Finding walking path...";
  if (state.walkStatus === "ready" || state.walkStatus === "fallback") {
    return "Update walking path";
  }
  return "Show walking path";
}

function renderCards(options = {}) {
  const scroller = document.getElementById("venueCards");
  const previousScroll = scroller.scrollLeft;

  scroller.innerHTML = visibleVenues()
    .map((venue) => {
      const selected = venue.id === state.selectedId;
      const distance = state.userLocation
        ? formatDistance(distanceMeters(state.userLocation, venue))
        : null;
      const away =
        state.userLocation &&
        distanceMeters(state.userLocation, CAMPUS_CENTER) > 1500;

      return `
        <article class="venue-card ${selected ? "is-selected" : ""} ${state.cardCollapsed ? "is-collapsed" : ""}" data-venue="${venue.id}">
          <div class="card-head">
            <div>
              <p class="venue-kicker">${venue.floor || CATEGORY_LABELS[venue.category]}</p>
              <h2>${venue.name}</h2>
            </div>
            <button class="card-toggle" type="button" data-toggle-card>
              ${state.cardCollapsed ? "Details" : "Hide"}
            </button>
          </div>
          ${
            selected && state.walkDistance
              ? `<p class="walk-meta">${formatDistance(state.walkDistance)} · ${formatWalkTime(state.walkMinutes)}</p>`
              : ""
          }
          <div class="card-body">
            ${venue.timing ? `<p class="venue-timing">${venue.timing}</p>` : ""}
            <p class="venue-summary">${venue.summary}</p>
            ${
              distance
                ? `<p class="distance">About ${distance} from you${away ? " · you are still away from campus" : ""}</p>`
                : ""
            }
            <ul>${venue.details.map((detail) => `<li>${detail}</li>`).join("")}</ul>
          </div>
          <button class="walk-link" type="button" data-walk>${walkLabelFor(venue)}</button>
        </article>
      `;
    })
    .join("");

  if (options.keepScroll) {
    scroller.scrollLeft = previousScroll;
  } else {
    scrollSelectedCardIntoView();
  }
}

function scrollSelectedCardIntoView() {
  const scroller = document.getElementById("venueCards");
  const card = scroller.querySelector(
    `.venue-card[data-venue="${state.selectedId}"]`,
  );
  if (!card) return;
  ignoreCardScroll = true;
  scroller.scrollTo({ left: card.offsetLeft - 2, behavior: "smooth" });
  window.setTimeout(() => {
    ignoreCardScroll = false;
  }, 400);
}

function selectCardFromScroll() {
  const scroller = document.getElementById("venueCards");
  const cards = [...scroller.querySelectorAll(".venue-card")];
  if (!cards.length) return;

  const closest = cards.reduce((best, card) => {
    const bestDistance = Math.abs(best.offsetLeft - scroller.scrollLeft);
    const cardDistance = Math.abs(card.offsetLeft - scroller.scrollLeft);
    return cardDistance < bestDistance ? card : best;
  });

  if (closest.dataset.venue !== state.selectedId) {
    selectVenue(closest.dataset.venue, { fromScroll: true });
  }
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
      "Location permission is off. Turn it on in the browser to see the You are here pin and walking path.";
  } else if (state.locationStatus === "unavailable") {
    note.hidden = false;
    note.textContent =
      "This phone could not share location right now. You can still tap any venue pin.";
  } else {
    note.hidden = true;
  }
}

function renderWalkUi() {
  const note = document.getElementById("walkNote");
  if (state.walkStatus === "need-location") {
    note.hidden = false;
    note.textContent =
      "Allow location so the walking path can be drawn on this map.";
  } else if (state.walkStatus === "loading") {
    note.hidden = false;
    note.textContent = "Drawing the walking path on the map...";
  } else if (state.walkStatus === "ready") {
    note.hidden = false;
    note.textContent = "Follow the blue walking path on this map.";
  } else if (state.walkStatus === "fallback") {
    note.hidden = false;
    note.textContent =
      "A direct walking line is shown because the path service is unavailable.";
  } else {
    note.hidden = true;
  }
}

function render(options = {}) {
  const visible = visibleVenues();
  if (!visible.some((venue) => venue.id === state.selectedId) && visible[0]) {
    state.selectedId = visible[0].id;
  }
  renderFilters();
  renderCards(options);
  renderMarkers();
  renderLocationUi();
  renderWalkUi();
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
      renderCards({ keepScroll: true });
      renderLocationUi();
      if (state.pendingWalk) {
        state.pendingWalk = false;
        showWalkingPath();
        return;
      }
      const pathIsShowing =
        state.walkStatus === "ready" || state.walkStatus === "fallback";
      const movedEnough =
        lastRouteOrigin &&
        distanceMeters(lastRouteOrigin, state.userLocation) > 8;
      if (pathIsShowing && movedEnough) {
        showWalkingPath({ fit: false });
        return;
      }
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
      state.pendingWalk = false;
      renderLocationUi();
      renderWalkUi();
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

document.getElementById("venueCards").addEventListener("click", (event) => {
  const card = event.target.closest(".venue-card");
  if (!card) return;

  if (event.target.closest("[data-toggle-card]")) {
    state.cardCollapsed = !state.cardCollapsed;
    renderCards({ keepScroll: true });
    return;
  }

  if (event.target.closest("[data-walk]")) {
    if (card.dataset.venue !== state.selectedId) {
      state.selectedId = card.dataset.venue;
      focusVenue(selectedVenue());
      renderMarkers();
    }
    showWalkingPath();
    return;
  }

  if (card.dataset.venue !== state.selectedId) {
    selectVenue(card.dataset.venue);
  }
});

document.getElementById("venueCards").addEventListener("scroll", () => {
  if (ignoreCardScroll) return;
  window.clearTimeout(cardScrollTimer);
  cardScrollTimer = window.setTimeout(selectCardFromScroll, 90);
});

document.getElementById("mobileMenuBtn").addEventListener("click", () => {
  document.getElementById("mobileMenu").classList.toggle("active");
});

window.addEventListener("resize", () => {
  map.invalidateSize();
  renderCards({ keepScroll: true });
  fitCampus();
});

render();
requestAnimationFrame(() => {
  map.invalidateSize();
  fitCampus();
});
