const CAMPUS_CENTER = { lat: 18.76445, lng: 73.44185 };

const CATEGORY_LABELS = {
  all: "All",
  registration: "Help desks",
  competition: "Competitions",
  show: "Shows",
  activity: "Activities",
  transport: "Transport",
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
    lat: 18.764513,
    lng: 73.442175,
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
    lat: 18.764393,
    lng: 73.442277,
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
  {
    id: "laptop-locker",
    name: "Laptop Locker Room",
    shortName: "Locker",
    category: "registration",
    lat: 18.764459,
    lng: 73.441451,
    summary: "For Hackathon and Digital Poster Making. Collect a locker token and keep it safe.",
    details: [
      "This locker room is for Hackathon and Digital Poster Making, both. It is not for all visitors.",
      "Take a locker token when you leave your laptop or bag.",
      "Save that token and keep it with you. You will need it to collect your items.",
      "Ask a volunteer here if you need help.",
    ],
    color: "#0F766E",
  },
  {
    id: "bus-ferry",
    name: "Bus Ferry Pickup",
    shortName: "Bus Ferry",
    category: "transport",
    lat: 18.751445,
    lng: 73.407344,
    offCampus: true,
    timing: "31st Dec 2026 · Bus Stand & Railway Station → Manashakti",
    summary: "Board the Manashakti bus ferry from the station pickup point.",
    details: [
      "Regular bus: 9:30 AM and 10:30 AM.",
      "Fest Yuva Nirman bus: 12:00 PM to 2:00 PM.",
      "From railway station: Exit from the Platform 1 side. You will find Manashakti boarding and directions to the bus there.",
    ],
    phone: "9762227104",
    phoneDisplay: "97622 27104",
    color: "#800020",
  },
];

const CAMPUS_WALK_SPINE = [
  { lat: 18.76412, lng: 73.44218 },
  { lat: 18.764238, lng: 73.442134 },
  { lat: 18.76435, lng: 73.442075 },
  { lat: 18.7644615, lng: 73.442016 },
  { lat: 18.764543, lng: 73.441871 },
  { lat: 18.7646241, lng: 73.441726 },
  { lat: 18.764619, lng: 73.441584 },
  { lat: 18.7646139, lng: 73.441442 },
];

const CAMPUS_WALK_SPURS = [
  [
    { lat: 18.7646241, lng: 73.441726 },
    { lat: 18.76474, lng: 73.44169 },
    { lat: 18.764873, lng: 73.441658 },
  ],
  [
    { lat: 18.76435, lng: 73.442075 },
    { lat: 18.764393, lng: 73.442277 },
  ],
  [
    { lat: 18.7644615, lng: 73.442016 },
    { lat: 18.764513, lng: 73.442175 },
  ],
  [
    { lat: 18.7646139, lng: 73.441442 },
    { lat: 18.764459, lng: 73.441451 },
  ],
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
  gpsSamples: [],
  locationNoteDismissed: false,
  walkNoteDismissed: false,
  lastLocationNote: "",
  lastWalkNote: "",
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
let routeCasing = null;
let routeRequestId = 0;
let lastRouteOrigin = null;
let cardScrollTimer = null;
let ignoreCardScroll = false;
let gpsSettleTimer = null;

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

function campusVenues() {
  return venues.filter((venue) => !venue.offCampus);
}

function fitCampus() {
  map.fitBounds(
    L.latLngBounds(campusVenues().map((venue) => [venue.lat, venue.lng])),
    overlayPadding(),
  );
}

function directionsUrl(venue) {
  return `https://www.google.com/maps/dir/?api=1&destination=${venue.lat},${venue.lng}`;
}

function focusVenue(venue) {
  const zoom = Math.max(map.getZoom(), 18);
  const point = map.project([venue.lat, venue.lng], zoom);
  const padding = overlayPadding();
  point.x += (padding.paddingBottomRight[0] - padding.paddingTopLeft[0]) / 2;
  point.y += (padding.paddingBottomRight[1] - padding.paddingTopLeft[1]) / 2;
  const target = map.unproject(point, zoom);
  if (venue.offCampus) {
    map.setView(target, zoom);
    return;
  }
  map.flyTo(target, zoom, { duration: 0.6 });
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
  if (routeCasing) {
    map.removeLayer(routeCasing);
    routeCasing = null;
  }
  state.walkStatus = "idle";
  state.walkDistance = null;
  state.walkMinutes = null;
}

function drawRoute(points, options = {}) {
  if (routeLine) map.removeLayer(routeLine);
  if (routeCasing) map.removeLayer(routeCasing);
  routeCasing = L.polyline(points, {
    color: "#ffffff",
    weight: 9,
    opacity: 0.95,
    lineCap: "round",
    lineJoin: "round",
  }).addTo(map);
  routeLine = L.polyline(points, {
    color: "#1A73E8",
    weight: 5,
    opacity: 0.95,
    lineCap: "round",
    lineJoin: "round",
    dashArray: options.dashed ? "8 10" : null,
  }).addTo(map);
}

function toXY(point) {
  const latScale = 111320;
  const lngScale = 111320 * Math.cos((point.lat * Math.PI) / 180);
  return { x: point.lng * lngScale, y: point.lat * latScale };
}

function fromXY(point) {
  const latScale = 111320;
  const lat = point.y / latScale;
  const lngScale = 111320 * Math.cos((lat * Math.PI) / 180);
  return { lat, lng: point.x / lngScale };
}

function nearestPointOnSegment(point, start, end) {
  const p = toXY(point);
  const a = toXY(start);
  const b = toXY(end);
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const lengthSq = dx * dx + dy * dy || 1;
  const t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / lengthSq));
  return fromXY({ x: a.x + dx * t, y: a.y + dy * t });
}

function campusWalkways() {
  return [CAMPUS_WALK_SPINE, ...CAMPUS_WALK_SPURS];
}

function snapToCampusPath(point) {
  let best = null;
  campusWalkways().forEach((line) => {
    for (let i = 0; i < line.length - 1; i += 1) {
      const snapped = nearestPointOnSegment(point, line[i], line[i + 1]);
      const distance = distanceMeters(point, snapped);
      if (!best || distance < best.distance) {
        best = { point: snapped, distance, line, index: i };
      }
    }
  });
  return best;
}

function pathLength(points) {
  return points.slice(1).reduce((sum, point, index) => {
    return sum + distanceMeters(points[index], point);
  }, 0);
}

function nodeKey(point) {
  return `${point.lat.toFixed(6)},${point.lng.toFixed(6)}`;
}

function addGraphEdge(graph, from, to) {
  const fromKey = nodeKey(from);
  const toKey = nodeKey(to);
  if (!graph[fromKey]) graph[fromKey] = { point: from, edges: [] };
  if (!graph[toKey]) graph[toKey] = { point: to, edges: [] };
  const distance = distanceMeters(from, to);
  graph[fromKey].edges.push({ key: toKey, distance });
  graph[toKey].edges.push({ key: fromKey, distance });
}

function campusRoute(from, to) {
  const start = snapToCampusPath(from);
  const end = snapToCampusPath(to);
  if (!start || !end) return null;

  const graph = {};
  campusWalkways().forEach((line) => {
    for (let i = 0; i < line.length - 1; i += 1) {
      addGraphEdge(graph, line[i], line[i + 1]);
    }
  });

  addGraphEdge(graph, start.point, start.line[start.index]);
  addGraphEdge(graph, start.point, start.line[start.index + 1]);
  addGraphEdge(graph, end.point, end.line[end.index]);
  addGraphEdge(graph, end.point, end.line[end.index + 1]);
  addGraphEdge(graph, from, start.point);
  addGraphEdge(graph, to, end.point);

  const startKey = nodeKey(from);
  const endKey = nodeKey(to);
  const distances = { [startKey]: 0 };
  const previous = {};
  const open = new Set([startKey]);

  while (open.size) {
    let current = null;
    open.forEach((key) => {
      if (current === null || distances[key] < distances[current]) current = key;
    });
    open.delete(current);
    if (current === endKey) break;

    (graph[current]?.edges || []).forEach((edge) => {
      const nextDistance = distances[current] + edge.distance;
      if (distances[edge.key] === undefined || nextDistance < distances[edge.key]) {
        distances[edge.key] = nextDistance;
        previous[edge.key] = current;
        open.add(edge.key);
      }
    });
  }

  if (distances[endKey] === undefined) return null;

  const points = [];
  let cursor = endKey;
  while (cursor) {
    points.push(graph[cursor].point);
    cursor = previous[cursor];
  }
  points.reverse();

  return {
    points: points.map((point) => [point.lat, point.lng]),
    distance: distances[endKey],
  };
}

function smoothLocation(sample) {
  state.gpsSamples.push(sample);
  state.gpsSamples = state.gpsSamples
    .filter((item) => Date.now() - item.time < 12000)
    .slice(-8);

  const usable = state.gpsSamples.filter(
    (item) => item.accuracy <= Math.max(sample.accuracy * 1.6, 25),
  );
  const pool = usable.length ? usable : state.gpsSamples;
  const bestAccuracy = Math.min(...pool.map((item) => item.accuracy));
  const tight = pool.filter((item) => item.accuracy <= bestAccuracy + 8);

  let weightSum = 0;
  let lat = 0;
  let lng = 0;
  tight.forEach((item) => {
    const weight = 1 / Math.max(item.accuracy, 4) ** 2;
    weightSum += weight;
    lat += item.lat * weight;
    lng += item.lng * weight;
  });

  return {
    lat: lat / weightSum,
    lng: lng / weightSum,
    accuracy: bestAccuracy,
    heading: sample.heading,
  };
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
  if (venue.offCampus) {
    clearRoute();
    renderWalkUi();
    renderCards({ keepScroll: true });
    return;
  }
  if (shouldFit) state.walkNoteDismissed = false;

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
  const onCampus = distanceMeters(from, CAMPUS_CENTER) < 450;

  try {
    const route = onCampus
      ? campusRoute(from, to)
      : await fetchWalkingRoute(from, to);
    if (requestId !== routeRequestId) return;
    if (!route) throw new Error("No walking route found");
    const points = route.points;
    drawRoute(points);
    if (shouldFit) fitRoute(points);
    state.walkStatus = "ready";
    state.walkDistance = route.distance;
    state.walkMinutes = route.duration || (route.distance / 1.25);
  } catch (error) {
    if (requestId !== routeRequestId) return;
    const fallback = campusRoute(from, to);
    if (fallback) {
      drawRoute(fallback.points);
      if (shouldFit) fitRoute(fallback.points);
      state.walkStatus = "ready";
      state.walkDistance = fallback.distance;
      state.walkMinutes = fallback.distance / 1.25;
    } else {
      const straight = [
        [from.lat, from.lng],
        [to.lat, to.lng],
      ];
      drawRoute(straight, { dashed: true });
      if (shouldFit) fitRoute(straight);
      state.walkStatus = "fallback";
      state.walkDistance = distanceMeters(from, to);
      state.walkMinutes = state.walkDistance / 1.25;
    }
  }

  renderWalkUi();
  renderCards({ keepScroll: true });
}

function selectVenue(id, options = {}) {
  state.selectedId = id;
  const venue = selectedVenue();
  focusVenue(venue);
  if (venue.offCampus) {
    clearRoute();
    state.pendingWalk = false;
    render({ keepScroll: options.fromScroll });
  } else if (state.walkStatus === "ready" || state.walkStatus === "fallback") {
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
            ${
              venue.phone
                ? `<p class="venue-phone">For bus status, call <a href="tel:${venue.phone}">${venue.phoneDisplay}</a></p>`
                : ""
            }
          </div>
          ${
            venue.offCampus
              ? `<a class="walk-link" href="${directionsUrl(venue)}" target="_blank" rel="noreferrer">Directions to pickup</a>`
              : `<button class="walk-link" type="button" data-walk>${walkLabelFor(venue)}</button>`
          }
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
  scroller.scrollTo({ left: card.offsetLeft - 2, behavior: "auto" });
  window.clearTimeout(cardScrollTimer);
  window.setTimeout(() => {
    ignoreCardScroll = false;
  }, 120);
}

function selectCardFromScroll() {
  const scroller = document.getElementById("venueCards");
  const cards = [...scroller.querySelectorAll(".venue-card")];
  if (!cards.length) return;

  const atEnd =
    scroller.scrollLeft + scroller.clientWidth >= scroller.scrollWidth - 8;
  const closest = atEnd
    ? cards[cards.length - 1]
    : cards.reduce((best, card) => {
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

function setNote(note, message, dismissed) {
  const text = note.querySelector(".note-text");
  if (!message || dismissed) {
    note.hidden = true;
    return;
  }
  text.textContent = message;
  note.hidden = false;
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

  let message = "";
  if (state.locationStatus === "denied") {
    message =
      "Location permission is off. Turn it on in the browser to see the You are here pin and walking path.";
  } else if (state.locationStatus === "unavailable") {
    message =
      "This phone could not share location right now. You can still tap any venue pin.";
  }
  if (message !== state.lastLocationNote) {
    state.locationNoteDismissed = false;
    state.lastLocationNote = message;
  }
  setNote(note, message, state.locationNoteDismissed);
}

function renderWalkUi() {
  const note = document.getElementById("walkNote");
  let message = "";
  if (state.walkStatus === "need-location") {
    message =
      "Allow location and hold still for a moment so the walking path can lock on.";
  } else if (state.walkStatus === "loading") {
    message = "Drawing the walking path on the map...";
  } else if (state.walkStatus === "ready") {
    const accuracy = state.userLocation
      ? ` GPS accuracy about ${Math.round(state.userLocation.accuracy)} m.`
      : "";
    message = `Follow the blue walking path on this map.${accuracy}`;
  } else if (state.walkStatus === "fallback") {
    message =
      "A direct walking line is shown because the path service is unavailable.";
  }
  if (message !== state.lastWalkNote) {
    state.walkNoteDismissed = false;
    state.lastWalkNote = message;
  }
  setNote(note, message, state.walkNoteDismissed);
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
  state.locationNoteDismissed = false;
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
      const sample = {
        lat: position.coords.latitude,
        lng: position.coords.longitude,
        accuracy: position.coords.accuracy || 25,
        heading: position.coords.heading,
        time: Date.now(),
      };

      if (
        state.userLocation &&
        sample.accuracy > 45 &&
        sample.accuracy > state.userLocation.accuracy * 1.8
      ) {
        return;
      }

      state.userLocation = smoothLocation(sample);
      state.locationStatus = "ready";
      drawUser();
      renderCards({ keepScroll: true });
      renderLocationUi();

      const gpsReady = state.userLocation.accuracy <= 28 || state.gpsSamples.length >= 4;
      if (state.pendingWalk) {
        if (!gpsReady) {
          state.walkStatus = "need-location";
          renderWalkUi();
          window.clearTimeout(gpsSettleTimer);
          gpsSettleTimer = window.setTimeout(() => {
            if (state.pendingWalk && state.userLocation) {
              state.pendingWalk = false;
              showWalkingPath();
            }
          }, 3500);
          return;
        }
        state.pendingWalk = false;
        showWalkingPath();
        return;
      }
      const pathIsShowing =
        state.walkStatus === "ready" || state.walkStatus === "fallback";
      const movedEnough =
        lastRouteOrigin &&
        distanceMeters(lastRouteOrigin, state.userLocation) > 4;
      if (pathIsShowing && movedEnough) {
        showWalkingPath({ fit: false });
        return;
      }
      if (!hasCenteredOnUser) {
        hasCenteredOnUser = true;
        map.flyTo([state.userLocation.lat, state.userLocation.lng], 19, {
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
    { enableHighAccuracy: true, maximumAge: 0, timeout: 20000 },
  );
}

document.getElementById("locateBtn").addEventListener("click", locateUser);

document.getElementById("busFerryBtn").addEventListener("click", () => {
  selectVenue("bus-ferry");
});

document.getElementById("showCampusBtn").addEventListener("click", () => {
  fitCampus();
});

document.querySelector(".overlay-top").addEventListener("click", (event) => {
  const button = event.target.closest("[data-close-note]");
  if (!button) return;
  if (button.dataset.closeNote === "location") {
    state.locationNoteDismissed = true;
    renderLocationUi();
  }
  if (button.dataset.closeNote === "walk") {
    state.walkNoteDismissed = true;
    renderWalkUi();
  }
});

document.getElementById("filters").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-filter]");
  if (!button) return;
  state.filter = button.dataset.filter;
  render();
  const venue = selectedVenue();
  if (venue.offCampus) {
    focusVenue(venue);
  } else {
    fitCampus();
  }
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
  if (honorDeepLink && requestedVenue()) {
    focusVenue(requestedVenue());
    return;
  }
  if (selectedVenue().offCampus) {
    focusVenue(selectedVenue());
    return;
  }
  fitCampus();
});

let honorDeepLink = true;

function requestedVenue() {
  const requestedId =
    new URLSearchParams(window.location.search).get("venue") ||
    window.location.hash.replace("#", "");
  return venues.find((venue) => venue.id === requestedId) || null;
}

function bootMap() {
  map.invalidateSize();
  if (honorDeepLink) {
    const requested = requestedVenue();
    if (requested) {
      if (state.selectedId !== requested.id) {
        selectVenue(requested.id);
      } else {
        focusVenue(requested);
      }
      return;
    }
  }
  if (honorDeepLink) {
    fitCampus();
  }
}

render();
bootMap();
window.addEventListener("load", bootMap);
[120, 400, 900].forEach((delay) => {
  window.setTimeout(bootMap, delay);
});
window.setTimeout(() => {
  honorDeepLink = false;
}, 1100);
document.addEventListener(
  "click",
  () => {
    honorDeepLink = false;
  },
  { once: true },
);
