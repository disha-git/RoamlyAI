export const DEMO_PRESETS = [
  {
    id: "tokyo-midrange",
    chipLabel: "5 Days in Tokyo · Mid-range",
    destination: "Tokyo, Japan",
    duration: "5 Days",
    budgetStyle: "Mid-range ($2,100)",
    prompt:
      "Plan a 5-day mid-range trip to Tokyo with non-stop flights, boutique Shibuya stay, local ramen spots, and cultural walks under $2,100.",
    currency: "$",
    budgetLimit: 2100,
    center: [35.6762, 139.6993],
    budgetBreakdown: {
      flights: 740,
      stay: 680,
      dining: 310,
      activities: 210,
    },
    agentActivity: {
      supervisor_reasoning:
        "Routed across Flight, Stay, Weather, Budget, and Itinerary specialists to balance non-stop arrival with walkable Shibuya & Asakusa pacing.",
      selected_agents: [
        "flight_agent",
        "hotel_agent",
        "weather_agent",
        "budget_agent",
        "itinerary_agent",
      ],
      guardrail_allowed: true,
      flight_results:
        "ANA NH802 / JAL JL036 · Non-stop Economy · $740 RT · Arrives Haneda 14:15 JST.",
      hotel_results:
        "All Day Place Shibuya · 4 nights · $170/night · 4 min from Shibuya Station.",
      weather_results:
        "5-day outlook: Clear skies 19°C–22°C, light breeze Day 4 afternoon.",
      budget_results:
        "Total estimated $1,940 against $2,100 target ($160 under budget).",
    },
    days: [
      {
        day: 1,
        title: "Touchdown & Shibuya Dusk",
        weather: "Clear · 21°C",
        stops: [
          {
            id: "tk-1-1",
            time: "14:30",
            name: "Haneda Airport → Shibuya Express",
            description:
              "Touchdown at HND and take the Tokyo Monorail + Yamanote Line straight into Shibuya.",
            category: "Transit",
            cost: 12,
            lat: 35.658,
            lng: 139.7016,
          },
          {
            id: "tk-1-2",
            time: "16:00",
            name: "All Day Place Shibuya",
            description:
              "Check in to your minimalist boutique room steps from Miyashita Park.",
            category: "Stay",
            cost: 170,
            lat: 35.6624,
            lng: 139.7019,
          },
          {
            id: "tk-1-3",
            time: "18:00",
            name: "Shibuya Sky Sunset Deck",
            description:
              "Golden-hour 360° skyline views above Shibuya Scramble Crossing.",
            category: "Activity",
            cost: 18,
            lat: 35.6585,
            lng: 139.7022,
          },
          {
            id: "tk-1-4",
            time: "20:00",
            name: "Omoide Yokocho & Yakitori Alley",
            description:
              "Charcoal-grilled skewers and yuzu highballs in historic lantern lanes.",
            category: "Food",
            cost: 38,
            lat: 35.6929,
            lng: 139.6995,
          },
        ],
      },
      {
        day: 2,
        title: "Asakusa Heritage & Yanaka",
        weather: "Sunny · 22°C",
        stops: [
          {
            id: "tk-2-1",
            time: "08:30",
            name: "Senso-ji Temple & Nakamise-dori",
            description:
              "Walk the Kaminarimon Gate early before crowds arrive and sample warm ningyo-yaki.",
            category: "Activity",
            cost: 8,
            lat: 35.7148,
            lng: 139.7967,
          },
          {
            id: "tk-2-2",
            time: "12:00",
            name: "Asakusa Unagi & Matcha Lunch",
            description:
              "Classic grilled eel rice bowl followed by ceremonial-grade matcha gelato.",
            category: "Food",
            cost: 29,
            lat: 35.7119,
            lng: 139.795,
          },
          {
            id: "tk-2-3",
            time: "14:45",
            name: "Yanaka Ginza Old Town Stroll",
            description:
              "Showa-era shopping street with artisan ceramics and neighborhood kissaten coffee.",
            category: "Activity",
            cost: 14,
            lat: 35.7276,
            lng: 139.7657,
          },
          {
            id: "tk-2-4",
            time: "18:30",
            name: "Tokyo Skytree & Sumida Riverfront",
            description:
              "Riverside evening promenade with illuminated tower reflections.",
            category: "Activity",
            cost: 22,
            lat: 35.7101,
            lng: 139.8107,
          },
        ],
      },
      {
        day: 3,
        title: "Meiji Forest & Daikanyama",
        weather: "Partly Cloudy · 20°C",
        stops: [
          {
            id: "tk-3-1",
            time: "09:00",
            name: "Meiji Jingu Forest Shrine",
            description:
              "Quiet cedar-lined pathways leading to Tokyo's serene Shinto sanctuary.",
            category: "Activity",
            cost: 0,
            lat: 35.6764,
            lng: 139.6993,
          },
          {
            id: "tk-3-2",
            time: "11:45",
            name: "Aoyama Omotesando Roastery",
            description:
              "Single-origin pour-over and seasonal Japanese pastries along Omotesando.",
            category: "Food",
            cost: 19,
            lat: 35.6652,
            lng: 139.7123,
          },
          {
            id: "tk-3-3",
            time: "14:00",
            name: "Nezu Museum & Bamboo Garden",
            description:
              "Kengo Kuma architectural pavilion with moss-lined koi ponds and teahouse.",
            category: "Activity",
            cost: 15,
            lat: 35.6622,
            lng: 139.717,
          },
          {
            id: "tk-3-4",
            time: "17:30",
            name: "Daikanyama T-Site & Izakaya",
            description:
              "Browse design books at Tsutaya T-Site before an intimate seasonal dinner.",
            category: "Food",
            cost: 52,
            lat: 35.649,
            lng: 139.6997,
          },
        ],
      },
      {
        day: 4,
        title: "Tsukiji Market & Ginza Design",
        weather: "Clear · 21°C",
        stops: [
          {
            id: "tk-4-1",
            time: "08:00",
            name: "Tsukiji Outer Market",
            description:
              "Fresh tamagoyaki, toro nigiri, and roasted hojicha tea from market stalls.",
            category: "Food",
            cost: 34,
            lat: 35.6655,
            lng: 139.7707,
          },
          {
            id: "tk-4-2",
            time: "10:45",
            name: "Hamarikyu Gardens",
            description:
              "Edo-period tidal pond garden framed by Shiodome skyscrapers.",
            category: "Activity",
            cost: 4,
            lat: 35.6599,
            lng: 139.7634,
          },
          {
            id: "tk-4-3",
            time: "14:00",
            name: "teamLab Planets Toyosu",
            description:
              "Immersive water-and-light digital art chambers.",
            category: "Activity",
            cost: 32,
            lat: 35.6491,
            lng: 139.7897,
          },
          {
            id: "tk-4-4",
            time: "19:00",
            name: "Ginza Ramen & Rooftop Walk",
            description:
              "Michelin Bib Gourmand truffle chicken ramen in Ginza Six.",
            category: "Food",
            cost: 28,
            lat: 35.6696,
            lng: 139.764,
          },
        ],
      },
      {
        day: 5,
        title: "Kiyosumi Coffee & Departure",
        weather: "Sunny · 22°C",
        stops: [
          {
            id: "tk-5-1",
            time: "09:30",
            name: "Kiyosumi-Shirakawa Coffee Trail",
            description:
              "Morning walk through Tokyo's roastery neighborhood and Kiyosumi Garden.",
            category: "Food",
            cost: 16,
            lat: 35.6805,
            lng: 139.798,
          },
          {
            id: "tk-5-2",
            time: "12:30",
            name: "Tokyo Station Character & Ekiben",
            description:
              "Pick up curated bento boxes and wagashi gifts before airport transit.",
            category: "Transit",
            cost: 24,
            lat: 35.6812,
            lng: 139.7671,
          },
        ],
      },
    ],
    alternatives: [
      {
        name: "Shimokitazawa Vintage & Jazz Cafe",
        description: "Indie vinyl bars, curated vintage boutiques, and curry houses.",
        category: "Activity",
        cost: 22,
        lat: 35.6616,
        lng: 139.6682,
      },
      {
        name: "Roppongi Mori Art Museum",
        description: "Contemporary exhibitions paired with 52nd-floor city panoramas.",
        category: "Activity",
        cost: 20,
        lat: 35.6605,
        lng: 139.7292,
      },
      {
        name: "Ebisu Yokocho & Craft Ramen",
        description: "Lively neighborhood food hall with Kyushu-style tonkotsu.",
        category: "Food",
        cost: 26,
        lat: 35.6467,
        lng: 139.7101,
      },
    ],
  },
  {
    id: "paris-luxury",
    chipLabel: "3 Days in Paris · Luxury",
    destination: "Paris, France",
    duration: "3 Days",
    budgetStyle: "Luxury ($4,200)",
    prompt:
      "Plan a 3-day luxury Paris getaway with boutique 5-star stay near Place Vendôme, private Louvre tour, and Michelin bistro dining.",
    currency: "$",
    budgetLimit: 4200,
    center: [48.864, 2.331],
    budgetBreakdown: {
      flights: 1450,
      stay: 1580,
      dining: 560,
      activities: 390,
    },
    agentActivity: {
      supervisor_reasoning:
        "Prioritized central 1st arrondissement stays, timed museum entries, and riverside Michelin dining within the $4,200 luxury envelope.",
      selected_agents: [
        "flight_agent",
        "hotel_agent",
        "weather_agent",
        "budget_agent",
        "itinerary_agent",
      ],
      guardrail_allowed: true,
      flight_results:
        "Air France AF257 · Premium / Business Saver · $1,450 RT into CDG.",
      hotel_results:
        "Hôtel de Nell / Place Vendôme Boutique · 2 nights · $790/night.",
      weather_results:
        "Crisp Parisian spring · 16°C–19°C, sunny afternoon skies.",
      budget_results:
        "Estimated $3,980 total · $220 cushion for private chauffeur or wine pairing.",
    },
    days: [
      {
        day: 1,
        title: "Place Vendôme & Seine Twilight",
        weather: "Sunny · 18°C",
        stops: [
          {
            id: "pr-1-1",
            time: "11:00",
            name: "CDG Private Transfer → 1st Arr.",
            description:
              "Smooth chauffeur arrival to Place Vendôme with espresso on the terrace.",
            category: "Transit",
            cost: 85,
            lat: 48.8675,
            lng: 2.3294,
          },
          {
            id: "pr-1-2",
            time: "13:30",
            name: "Jardin des Tuileries & Café Kitsuné",
            description:
              "Stroll beneath sculpted chestnut trees to Palais-Royal's colonnades.",
            category: "Activity",
            cost: 24,
            lat: 48.8635,
            lng: 2.337,
          },
          {
            id: "pr-1-3",
            time: "19:30",
            name: "Private Seine River Cruise & Eiffel Sparkle",
            description:
              "Champagne boat charter gliding past Notre-Dame and the illuminated Eiffel Tower.",
            category: "Activity",
            cost: 185,
            lat: 48.8606,
            lng: 2.3125,
          },
        ],
      },
      {
        day: 2,
        title: "Private Louvre & Saint-Germain",
        weather: "Clear · 19°C",
        stops: [
          {
            id: "pr-2-1",
            time: "09:00",
            name: "Louvre Priority Art Historian Tour",
            description:
              "Skip-the-line guided walkthrough of the Denon Wing and Cour Marly sculptures.",
            category: "Activity",
            cost: 140,
            lat: 48.8606,
            lng: 2.3376,
          },
          {
            id: "pr-2-2",
            time: "13:00",
            name: "Saint-Germain-des-Prés Tasting Lunch",
            description:
              "Artisan pastries at Pierre Hermé and seasonal French plates on Rue Jacob.",
            category: "Food",
            cost: 115,
            lat: 48.854,
            lng: 2.3327,
          },
          {
            id: "pr-2-3",
            time: "16:30",
            name: "Musée d'Orsay Impressionist Gallery",
            description:
              "Late-afternoon light streaming through the Beaux-Arts station clock.",
            category: "Activity",
            cost: 22,
            lat: 48.86,
            lng: 2.3266,
          },
          {
            id: "pr-2-4",
            time: "20:00",
            name: "Le Jules Verne / Michelin Tasting",
            description:
              "Multi-course French haute cuisine overlooking Parisian rooftops.",
            category: "Food",
            cost: 260,
            lat: 48.8584,
            lng: 2.2945,
          },
        ],
      },
      {
        day: 3,
        title: "Le Marais & Montmartre Morning",
        weather: "Mild · 17°C",
        stops: [
          {
            id: "pr-3-1",
            time: "09:30",
            name: "Place des Vosges & Le Marais",
            description:
              "Morning croissants under red-brick arcades and independent fragrance ateliers.",
            category: "Food",
            cost: 45,
            lat: 48.8556,
            lng: 2.3655,
          },
          {
            id: "pr-3-2",
            time: "13:00",
            name: "Sacré-Cœur & Montmartre Lanes",
            description:
              "Panoramic city views and quiet cobblestone vineyards before departure.",
            category: "Activity",
            cost: 25,
            lat: 48.8867,
            lng: 2.3431,
          },
        ],
      },
    ],
    alternatives: [
      {
        name: "Musée de l'Orangerie Water Lilies",
        description: "Serene oval galleries showcasing Monet's monumental canvases.",
        category: "Activity",
        cost: 18,
        lat: 48.8638,
        lng: 2.3226,
      },
      {
        name: "Bourse de Commerce Pinault Collection",
        description: "Tadao Ando concrete rotunda housing contemporary masterpieces.",
        category: "Activity",
        cost: 22,
        lat: 48.8628,
        lng: 2.3428,
      },
    ],
  },
  {
    id: "bali-solo",
    chipLabel: "Weekend in Bali · Solo",
    destination: "Bali, Indonesia",
    duration: "3 Days",
    budgetStyle: "Solo ($890)",
    prompt:
      "Plan a relaxing solo weekend in Bali combining Ubud rice terraces, surf cafés in Canggu, and cliffside sunsets under $900.",
    currency: "$",
    budgetLimit: 900,
    center: [-8.58, 115.2],
    budgetBreakdown: {
      flights: 340,
      stay: 250,
      dining: 130,
      activities: 95,
    },
    agentActivity: {
      supervisor_reasoning:
        "Combined scenic Ubud wellness mornings with coastal Canggu & Uluwatu sunset loops optimized for solo travel.",
      selected_agents: [
        "flight_agent",
        "hotel_agent",
        "weather_agent",
        "budget_agent",
        "itinerary_agent",
      ],
      guardrail_allowed: true,
      flight_results:
        "Garuda / AirAsia Direct · $340 RT into DPS Ngurah Rai.",
      hotel_results:
        "Ubud Jungle Eco-Villa & Canggu Boutique Loft · 2 nights · $125/night.",
      weather_results:
        "Warm tropical sun · 28°C–30°C with calm morning seas.",
      budget_results:
        "Estimated $815 total against $900 budget ($85 under budget).",
    },
    days: [
      {
        day: 1,
        title: "Ubud Canopy & Terraces",
        weather: "Tropical Sun · 29°C",
        stops: [
          {
            id: "bl-1-1",
            time: "10:00",
            name: "DPS Airport → Ubud Sanctuary",
            description:
              "Private scooter/driver transfer north into lush Ubud bamboo hills.",
            category: "Transit",
            cost: 24,
            lat: -8.5069,
            lng: 115.2625,
          },
          {
            id: "bl-1-2",
            time: "14:00",
            name: "Campuhan Ridge Walk",
            description:
              "Breezy palm-lined ridge trail overlooking emerald river valleys.",
            category: "Activity",
            cost: 0,
            lat: -8.5042,
            lng: 115.2546,
          },
          {
            id: "bl-1-3",
            time: "18:30",
            name: "Ubud Organic Farm-to-Table Dinner",
            description:
              "Candlelit Balinese spiced jackfruit and herbal ginger tonic.",
            category: "Food",
            cost: 28,
            lat: -8.5112,
            lng: 115.261,
          },
        ],
      },
      {
        day: 2,
        title: "Tegalalang Sunrise & Canggu Coast",
        weather: "Clear · 30°C",
        stops: [
          {
            id: "bl-2-1",
            time: "07:00",
            name: "Tegalalang Rice Terraces",
            description:
              "Early morning golden mist across terraced emerald paddies.",
            category: "Activity",
            cost: 8,
            lat: -8.4312,
            lng: 115.2793,
          },
          {
            id: "bl-2-2",
            time: "12:30",
            name: "Canggu Surf Bowl & Matcha Bar",
            description:
              "Acai bowls and coworking-friendly ocean breeze café in Berawa.",
            category: "Food",
            cost: 22,
            lat: -8.659,
            lng: 115.1385,
          },
          {
            id: "bl-2-3",
            time: "17:00",
            name: "Echo Beach Sunset & Acoustic Lounge",
            description:
              "Unwind barefoot on volcanic black sand as surfers catch dusk waves.",
            category: "Activity",
            cost: 18,
            lat: -8.6548,
            lng: 115.128,
          },
        ],
      },
      {
        day: 3,
        title: "Uluwatu Cliffs & Smooth Return",
        weather: "Sunny · 29°C",
        stops: [
          {
            id: "bl-3-1",
            time: "09:30",
            name: "Padang Padang & Cliffside Espresso",
            description:
              "Turquoise limestone cove morning swim and cliff café brunch.",
            category: "Food",
            cost: 26,
            lat: -8.8114,
            lng: 115.1038,
          },
          {
            id: "bl-3-2",
            time: "13:00",
            name: "Uluwatu Temple Coastal Walk",
            description:
              "Dramatic 70-meter ocean cliffs before heading back to Ngurah Rai.",
            category: "Activity",
            cost: 12,
            lat: -8.8291,
            lng: 115.0849,
          },
        ],
      },
    ],
    alternatives: [
      {
        name: "Tirta Empul Water Purification",
        description: "Sacred Balinese mountain spring temple north of Ubud.",
        category: "Activity",
        cost: 10,
        lat: -8.4157,
        lng: 115.3153,
      },
      {
        name: "Seminyak Beachfront Gelato & Walk",
        description: "Relaxed coastal stroll past boutique craft studios.",
        category: "Food",
        cost: 14,
        lat: -8.6913,
        lng: 115.1682,
      },
    ],
  },
];

const CITY_COORDINATE_HINTS = [
  { keywords: ["tokyo", "japan", "shibuya", "kyoto", "osaka"], center: [35.6762, 139.6993] },
  { keywords: ["paris", "france", "louvre", "eiffel"], center: [48.8566, 2.3522] },
  { keywords: ["bali", "ubud", "canggu", "indonesia"], center: [-8.55, 115.22] },
  { keywords: ["dubai", "uae", "burj"], center: [25.2048, 55.2708] },
  { keywords: ["london", "uk", "britain"], center: [51.5074, -0.1278] },
  { keywords: ["new york", "nyc", "manhattan"], center: [40.7128, -74.006] },
  { keywords: ["singapore"], center: [1.3521, 103.8198] },
  { keywords: ["bangkok", "thailand", "phuket"], center: [13.7563, 100.5018] },
  { keywords: ["rome", "italy", "milan", "venice"], center: [41.9028, 12.4964] },
  { keywords: ["zurich", "swiss", "switzerland", "geneva"], center: [47.3769, 8.5417] },
];

function guessCenterFromText(text) {
  const lower = (text || "").toLowerCase();
  const match = CITY_COORDINATE_HINTS.find((item) =>
    item.keywords.some((kw) => lower.includes(kw))
  );
  return match ? match.center : [35.6762, 139.6993];
}

function inferCategory(text) {
  const lower = (text || "").toLowerCase();
  if (/flight|airport|train|metro|rail|transfer|bus|subway|station|taxi/.test(lower)) {
    return "Transit";
  }
  if (/hotel|check-in|check in|stay|resort|villa|hostel|lodge|room/.test(lower)) {
    return "Stay";
  }
  if (/breakfast|lunch|dinner|cafe|coffee|ramen|restaurant|food|eat|market|bar|bistro/.test(lower)) {
    return "Food";
  }
  return "Activity";
}

function extractMoneyValue(text) {
  if (!text) return null;
  const match = text.match(/(?:\$|USD|EUR|€|£|₹|INR)\s*([\d,]+(?:\.\d+)?)/i);
  if (!match) return null;
  const parsed = Number(match[1].replace(/,/g, ""));
  return Number.isFinite(parsed) ? parsed : null;
}

/**
 * Convert a live FastAPI /api/travel or /api/travel/approve response into
 * the structured split-screen workspace model (days, stops, coordinates, budget).
 */
export function buildWorkspaceFromBackend(data, queryText = "") {
  const markdown = data.itinerary || data.answer || "";
  const constraints = data.trip_constraints || {};
  const destination =
    constraints.destination ||
    queryText ||
    "Your AI Curated Trip";

  const center = guessCenterFromText(`${destination} ${markdown}`);
  const lines = markdown.split(/\r?\n/);

  const days = [];
  let currentDay = null;

  const pushDay = (dayNum, title) => {
    currentDay = {
      day: dayNum,
      title: title || `Day ${dayNum} Exploration`,
      weather: extractWeatherSnippet(data.weather_results) || "Live Sync",
      stops: [],
    };
    days.push(currentDay);
  };

  lines.forEach((rawLine) => {
    const line = rawLine.trim();
    if (!line) return;

    // Detect "Day 1", "### Day 2: ...", "**Day 3 - ...**"
    const dayMatch = line.match(
      /^(?:#{1,4}\s*)?(?:\*{1,2})?Day\s*(\d+)\s*(?:[:\-–—]\s*(.+?))?(?:\*{1,2})?$/i
    );
    if (dayMatch) {
      const cleanTitle = (dayMatch[2] || "").replace(/\*{1,2}/g, "").trim();
      pushDay(Number(dayMatch[1]), cleanTitle);
      return;
    }

    // Bullet points or time entries inside a day
    if (currentDay && (/^[-*•]\s+/.test(line) || /^\d+\.\s+/.test(line))) {
      const cleaned = line
        .replace(/^[-*•]\s+/, "")
        .replace(/^\d+\.\s+/, "")
        .replace(/\*{1,2}/g, "")
        .trim();

      if (cleaned.length < 6) return;

      const timeMatch = cleaned.match(/^(\d{1,2}:\d{2}(?:\s?[AP]M)?|Morning|Afternoon|Evening|Night)\s*[:\-–—]?\s*(.+)$/i);
      const timeSlot = timeMatch ? timeMatch[1] : `${9 + currentDay.stops.length * 3}:00`;
      const body = timeMatch ? timeMatch[2] : cleaned;

      const parts = body.split(/[:\-–—]\s+/);
      const stopName = parts[0].slice(0, 68);
      const stopDesc = parts.slice(1).join(" — ") || body;

      const idx = currentDay.stops.length;
      const offsetLat = ((idx % 3) - 1) * 0.012 + (currentDay.day % 2) * 0.006;
      const offsetLng = (Math.floor(idx / 2) - 0.5) * 0.015 + idx * 0.004;

      currentDay.stops.push({
        id: `live-${currentDay.day}-${idx}`,
        time: timeSlot,
        name: stopName,
        description: stopDesc,
        category: inferCategory(body),
        cost: extractMoneyValue(body) ?? 25 + idx * 12,
        lat: Number((center[0] + offsetLat).toFixed(4)),
        lng: Number((center[1] + offsetLng).toFixed(4)),
      });
    }
  });

  // Graceful fallback if the LLM formatted prose without Day headings
  if (days.length === 0) {
    const paragraphs = markdown
      .split(/\n{2,}/)
      .map((p) => p.replace(/[#*]/g, "").trim())
      .filter(Boolean)
      .slice(0, 4);

    days.push({
      day: 1,
      title: "Orchestrated Travel Plan",
      weather: extractWeatherSnippet(data.weather_results) || "Weather Checked",
      stops: (paragraphs.length ? paragraphs : ["Full itinerary generated by RoamlyAI."]).map(
        (p, idx) => ({
          id: `live-fallback-${idx}`,
          time: `${9 + idx * 3}:00`,
          name: p.split(/[.:]/)[0].slice(0, 60) || `Highlight ${idx + 1}`,
          description: p.slice(0, 220),
          category: inferCategory(p),
          cost: extractMoneyValue(p) ?? 40,
          lat: Number((center[0] + idx * 0.009).toFixed(4)),
          lng: Number((center[1] + idx * 0.011).toFixed(4)),
        })
      ),
    });
  } else {
    // Ensure every parsed day has at least 1 stop
    days.forEach((d) => {
      if (d.stops.length === 0) {
        d.stops.push({
          id: `live-${d.day}-0`,
          time: "09:30",
          name: d.title,
          description: "Flexible exploration day curated by Itinerary Agent.",
          category: "Activity",
          cost: 35,
          lat: center[0],
          lng: center[1],
        });
      }
    });
  }

  const parsedBudgetCap =
    extractMoneyValue(String(constraints.budget || "")) ||
    extractMoneyValue(queryText) ||
    2000;

  const flightCost = extractMoneyValue(data.flight_results) || Math.round(parsedBudgetCap * 0.34);
  const stayCost = extractMoneyValue(data.hotel_results) || Math.round(parsedBudgetCap * 0.34);
  const diningCost = Math.round(parsedBudgetCap * 0.14);
  const actCost = Math.round(parsedBudgetCap * 0.1);

  return {
    id: data.thread_id || "live-trip",
    destination,
    duration: constraints.duration || `${days.length} Days`,
    budgetStyle: constraints.budget || "Live AI Plan",
    currency: /₹|inr|lakh/i.test(`${queryText} ${data.budget_results}`) ? "₹" : "$",
    budgetLimit: parsedBudgetCap,
    center,
    budgetBreakdown: {
      flights: flightCost,
      stay: stayCost,
      dining: diningCost,
      activities: actCost,
    },
    agentActivity: {
      supervisor_reasoning: data.supervisor_reasoning,
      selected_agents: data.selected_agents || [],
      guardrail_allowed: data.guardrail_allowed,
      guardrail_reason: data.guardrail_reason,
      flight_results: data.flight_results,
      hotel_results: data.hotel_results,
      weather_results: data.weather_results,
      budget_results: data.budget_results,
      itinerary: data.itinerary || data.answer,
      llm_calls: data.llm_calls,
    },
    rawMarkdown: markdown,
    days,
    alternatives: [
      {
        name: "Curated Local Café & Neighborhood Walk",
        description: "Swapped stop featuring walkable artisan cafés and local architecture.",
        category: "Food",
        cost: 24,
        lat: Number((center[0] + 0.011).toFixed(4)),
        lng: Number((center[1] - 0.008).toFixed(4)),
      },
      {
        name: "Sunset Viewpoint & Cultural Promenade",
        description: "Relaxed late-afternoon viewpoint matched to clear weather conditions.",
        category: "Activity",
        cost: 18,
        lat: Number((center[0] - 0.009).toFixed(4)),
        lng: Number((center[1] + 0.013).toFixed(4)),
      },
    ],
  };
}

function extractWeatherSnippet(weatherText) {
  if (!weatherText) return "";
  const tempMatch = weatherText.match(/(-?\d+(?:\.\d+)?\s?°[CF])/i);
  const condMatch = weatherText.match(/(clear|sunny|cloudy|rain|overcast|mild|warm|breeze)/i);
  if (tempMatch && condMatch) {
    return `${condMatch[1]} · ${tempMatch[1]}`;
  }
  if (tempMatch) return `Forecast · ${tempMatch[1]}`;
  return "";
}
