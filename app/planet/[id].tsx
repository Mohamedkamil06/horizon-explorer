import { Ionicons } from "@expo/vector-icons";

import { router, Stack, useLocalSearchParams, usePathname } from "expo-router";

import React, { useEffect, useRef, useState } from "react";

import {
  Animated,
  Easing,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";

import { Colors } from "../../constants/colors";
import { planets } from "../../constants/planets";

export function generateStaticParams() {
  return planets.map((planet) => ({
    id: planet.name.toLowerCase(),
  }));
}

const planetData: any = {
  Mercury: {
    image: require("../../assets/images/mercury.png"),

    radius: "2439 km",

    gravity: "3.70 m/s²",

    moons: "0",

    distance: "57.9 Million km",

    description:
      "Mercury is the smallest planet and the closest planet to the Sun. It has a heavily cratered surface and experiences extreme temperature changes.",

    facts: [
      "☀️ Closest planet to the Sun",

      "🌡️ Daytime temperatures can reach about 430°C",

      "🌑 Night temperatures can fall below -180°C",

      "⏱️ One Mercury year lasts only 88 Earth days",
    ],

    love: 'Mercury whispers, "I may be small, but my heart burns closest to the Sun."',

    love2:
      "I race around the one I love, completing my journey before you even know I'm gone. ❤️",
  },

  Venus: {
    image: require("../../assets/images/venus.png"),

    radius: "6052 km",

    gravity: "8.87 m/s²",

    moons: "0",

    distance: "108.2 Million km",

    description:
      "Venus is the second planet from the Sun and has a thick carbon dioxide atmosphere with extremely high surface temperatures.",

    facts: [
      "🔥 Hottest planet in the Solar System",

      "☁️ Covered by thick clouds of sulfuric acid",

      "🔄 Rotates in the opposite direction to most planets",

      "📅 One Venus day is longer than its year",
    ],

    love: 'Venus says, "Love can be intense, beautiful and dangerous all at once."',

    love2:
      "Even beneath my burning skies, I keep shining — because some feelings are impossible to hide. ❤️‍🔥",
  },

  Earth: {
    image: require("../../assets/images/earth.png"),

    radius: "6371 km",

    gravity: "9.81 m/s²",

    moons: "1",

    distance: "149.6 Million km",

    description:
      "Earth is the only known planet that supports life. It has abundant water, a protective atmosphere, and diverse ecosystems.",

    facts: [
      "🌊 About 71% of Earth's surface is covered by water",

      "🌙 Earth's Moon helps stabilize the planet's axial tilt",

      "🧲 Earth's magnetic field protects us from much of the solar wind",

      "🌱 The only known world confirmed to support life",
    ],

    love: 'Earth says, "Among billions of worlds, somehow we found each other."',

    love2:
      "I carry oceans, forests and every heartbeat — perhaps that's what makes love feel like home. 🌍❤️",
  },

  Mars: {
    image: require("../../assets/images/mars.png"),

    radius: "3389 km",

    gravity: "3.71 m/s²",

    moons: "2",

    distance: "227.9 Million km",

    description:
      "Mars is known as the Red Planet because of iron oxide on its surface. Scientists believe it once had flowing water.",

    facts: [
      "🔴 Its red color comes from iron oxide",

      "🏔️ Olympus Mons is the largest known volcano in the Solar System",

      "🏜️ Mars has enormous dust storms",

      "💧 Evidence suggests liquid water existed on ancient Mars",
    ],

    love: 'Mars says, "Distance doesn\'t matter when someone is worth reaching."',

    love2:
      "I wait across the darkness, hoping one day someone will cross the space between us. 🚀❤️",
  },

  Jupiter: {
    image: require("../../assets/images/jupiter.png"),

    radius: "69911 km",

    gravity: "24.79 m/s²",

    moons: "95",

    distance: "778 Million km",

    description:
      "Jupiter is the largest planet in our solar system and is famous for its Great Red Spot.",

    facts: [
      "🪐 Largest planet in the Solar System",

      "🌪️ The Great Red Spot is a gigantic long-lived storm",

      "🧲 Jupiter has an extremely powerful magnetic field",

      "🌕 Its moons include Io, Europa, Ganymede and Callisto",
    ],

    love: 'Jupiter says, "I don\'t need words to protect the ones around me."',

    love2:
      "With my enormous gravity, I hold my family close — because love sometimes means keeping someone safe. 💙",
  },

  Saturn: {
    image: require("../../assets/images/saturn.png"),

    radius: "58232 km",

    gravity: "10.44 m/s²",

    moons: "146",

    distance: "1.4 Billion km",

    description:
      "Saturn is famous for its spectacular ring system made of ice and rock particles.",

    facts: [
      "💍 Famous for its spectacular ring system",

      "🧊 Its rings are mostly made of ice particles and rocky material",

      "🌕 Titan is Saturn's largest moon and has a thick atmosphere",

      "💨 Saturn has some of the fastest winds in the Solar System",
    ],

    love: 'Saturn says, "I wear my rings because some love deserves to be visible."',

    love2:
      "Every ring around me is a reminder that beauty can come from pieces held together by gravity. 💍❤️",
  },

  Neptune: {
    image: require("../../assets/images/neptune.png"),

    radius: "24622 km",

    gravity: "11.15 m/s²",

    moons: "16",

    distance: "4.5 Billion km",

    description:
      "Neptune is the eighth and farthest known planet from the Sun. It is a cold ice giant with powerful winds and a deep blue appearance.",

    facts: [
      "🔵 Farthest known planet from the Sun",

      "💨 Has the fastest planetary winds in the Solar System",

      "❄️ Classified as an ice giant",

      "🌑 Triton is its largest moon and has a retrograde orbit",
    ],

    love: 'Neptune says, "Even at the edge of the Solar System, I still have someone to orbit."',

    love2:
      "The universe may be cold out here, but love can travel billions of kilometers. 💙🌌",
  },

  Uranus: {
    image: require("../../assets/images/uranus.png"),

    radius: "25,362 km",

    gravity: "8.69 m/s²",

    moons: "28",

    distance: "2.87 Billion km",

    description:
      "Uranus is an ice giant with a blue-green appearance caused by methane in its atmosphere. It rotates on its side, making it one of the most unusual planets in the Solar System.",

    facts: [
      "🩵 Its blue-green color comes mainly from methane",

      "↔️ Uranus rotates almost completely on its side",

      "💍 It has a faint system of rings",

      "❄️ It is an ice giant with an extremely cold atmosphere",
    ],

    love: 'Uranus says, "I may be different from everyone else, but that\'s what makes my love unique."',

    love2:
      "I roll through the darkness on my side, reminding the universe that love doesn't have to follow the usual direction. 🩵🪐",
  },
};

// Educational reference values for the atmosphere and orbital profile.

// Values are approximate and intended for an in-app overview.

const planetaryTelemetry: Record<
  string,
  {
    atmosphere: string;

    orbitalPeriod: string;

    dayLength: string;

    temperature: string;

    orbitNote: string;

    atmosphereNote: string;

    climateNote: string;
  }
> = {
  Mercury: {
    atmosphere: "Exosphere",

    orbitalPeriod: "88 Earth days",

    dayLength: "58.6 Earth days",

    temperature: "167°C average",

    orbitNote: "Completes one orbit in about 88 Earth days.",

    atmosphereNote:
      "A very thin exosphere, mainly oxygen, sodium, hydrogen, helium and potassium.",

    climateNote: "Extreme temperature swings between sunlit and dark regions.",
  },

  Venus: {
    atmosphere: "Carbon dioxide",

    orbitalPeriod: "225 Earth days",

    dayLength: "243 Earth days",

    temperature: "464°C average",

    orbitNote: "Its year is shorter than its rotation period.",

    atmosphereNote:
      "A dense carbon-dioxide atmosphere with sulfuric-acid cloud layers.",

    climateNote: "A powerful greenhouse effect makes Venus the hottest planet.",
  },

  Earth: {
    atmosphere: "Nitrogen + oxygen",

    orbitalPeriod: "365.25 days",

    dayLength: "24 hours",

    temperature: "15°C average",

    orbitNote: "One revolution around the Sun defines an Earth year.",

    atmosphereNote:
      "Mostly nitrogen and oxygen, with trace gases and variable water vapour.",

    climateNote: "Liquid water and a protective atmosphere support known life.",
  },

  Mars: {
    atmosphere: "Carbon dioxide",

    orbitalPeriod: "687 Earth days",

    dayLength: "24 h 37 min",

    temperature: "−65°C average",

    orbitNote: "A Martian year lasts about 1.88 Earth years.",

    atmosphereNote: "A thin atmosphere composed mostly of carbon dioxide.",

    climateNote:
      "Cold, dry conditions with seasons and occasional planet-wide dust storms.",
  },

  Jupiter: {
    atmosphere: "Hydrogen + helium",

    orbitalPeriod: "11.86 Earth years",

    dayLength: "9 h 56 min",

    temperature: "−110°C cloud tops",

    orbitNote: "Takes almost 12 Earth years to complete one solar orbit.",

    atmosphereNote:
      "Mostly hydrogen and helium, with clouds of ammonia and water compounds.",

    climateNote:
      "Giant storms, including the Great Red Spot, shape its cloud bands.",
  },

  Saturn: {
    atmosphere: "Hydrogen + helium",

    orbitalPeriod: "29.45 Earth years",

    dayLength: "About 10.7 hours",

    temperature: "−140°C cloud tops",

    orbitNote: "One Saturn year lasts nearly three decades on Earth.",

    atmosphereNote:
      "Mostly hydrogen and helium with trace methane and ammonia.",

    climateNote:
      "Cold upper clouds, strong winds and a spectacular ring system.",
  },

  Uranus: {
    atmosphere: "Hydrogen + helium + methane",

    orbitalPeriod: "84 Earth years",

    dayLength: "About 17 h 14 min",

    temperature: "−195°C average",

    orbitNote:
      "Its axial tilt is extreme, producing unusual seasonal patterns.",

    atmosphereNote:
      "Hydrogen and helium with methane that contributes to its blue-green colour.",

    climateNote: "An ice giant with a very cold atmosphere and faint rings.",
  },

  Neptune: {
    atmosphere: "Hydrogen + helium + methane",

    orbitalPeriod: "164.8 Earth years",

    dayLength: "About 16 hours",

    temperature: "−200°C average",

    orbitNote: "It takes about 165 Earth years to circle the Sun.",

    atmosphereNote: "Hydrogen and helium with methane in the outer atmosphere.",

    climateNote:
      "Very cold with some of the fastest winds measured on a planet.",
  },
};

const orbitMarkers = [
  { id: "atmosphere", label: "ATMOSPHERE", icon: "cloud-outline" as const },

  { id: "orbit", label: "ORBIT", icon: "sync-outline" as const },

  { id: "rotation", label: "ROTATION", icon: "refresh-outline" as const },

  { id: "climate", label: "CLIMATE", icon: "thermometer-outline" as const },
] as const;

function metricValue(value: string): number {
  const number = Number.parseFloat(value.replace(/,/g, ""));

  if (!Number.isFinite(number)) return 0;

  if (value.includes("Billion")) return number * 1_000_000_000;

  if (value.includes("Million")) return number * 1_000_000;

  return number;
}

export default function PlanetDetails() {
  const params = useLocalSearchParams<{
    id?: string | string[];

    planet?: string | string[];
  }>();

  const pathname = usePathname();

  // Prefer the route parameter, then try the alternate parameter name.

  const paramId = Array.isArray(params.id)
    ? params.id[0]
    : (params.id ??
      (Array.isArray(params.planet) ? params.planet[0] : params.planet));

  // Some web/deep-link navigation paths may not populate params as expected.

  // In that case, recover the planet name from /planet/<planet-name>.

  const pathId = pathname

    .split("/")

    .filter(Boolean)

    .slice(-1)[0];

  const candidateId = String(paramId ?? pathId ?? "").trim();

  let requestedName = candidateId;

  try {
    requestedName = decodeURIComponent(candidateId).trim();
  } catch {
    requestedName = candidateId;
  }

  const id =
    Object.keys(planetData).find(
      (name) => name.toLowerCase() === requestedName.toLowerCase(),
    ) ?? "";

  const planet = id ? planetData[id] : undefined;

  const { width } = useWindowDimensions();

  const wide = width >= 800;

  const [aboutOpen, setAboutOpen] = useState(true);

  const [activeFact, setActiveFact] = useState<number | null>(null);

  const [storyOpen, setStoryOpen] = useState(false);

  const [selectedOrbitMarker, setSelectedOrbitMarker] =
    useState<string>("orbit");

  const planetNames = Object.keys(planetData) as string[];

  const [compareA, setCompareA] = useState<string>(
    id && planetData[id] ? id : "Earth",
  );

  const [compareB, setCompareB] = useState<string>(
    id === "Earth" ? "Mars" : "Earth",
  );

  const floatAnim = useRef(new Animated.Value(0)).current;

  const revealAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: -14,

          duration: 2400,

          easing: Easing.inOut(Easing.sin),

          useNativeDriver: true,
        }),

        Animated.timing(floatAnim, {
          toValue: 0,

          duration: 2400,

          easing: Easing.inOut(Easing.sin),

          useNativeDriver: true,
        }),
      ]),
    );

    animation.start();

    return () => animation.stop();
  }, [floatAnim]);

  useEffect(() => {
    Animated.timing(revealAnim, {
      toValue: storyOpen ? 1 : 0,

      duration: 350,

      useNativeDriver: true,
    }).start();
  }, [storyOpen, revealAnim]);

  if (!planet) {
    return (
      <View style={styles.screen}>
        <Stack.Screen options={{ headerShown: false }} />

        <Pressable onPress={() => router.back()} style={styles.back}>
          <Ionicons name="arrow-back" color="white" size={22} />
        </Pressable>

        <Text style={styles.heading}>Planet not found.</Text>
      </View>
    );
  }

  const telemetry =
    planetaryTelemetry[id ?? "Earth"] ?? planetaryTelemetry.Earth;

  const stats = [
    {
      label: "RADIUS",

      value: planet.radius,

      caption: "Planet size",

      icon: "globe-outline",

      color: "#22D3EE",
    },

    {
      label: "GRAVITY",

      value: planet.gravity,

      caption: "Surface gravity",

      icon: "speedometer-outline",

      color: "#A78BFA",
    },

    {
      label: "MOONS",

      value: planet.moons,

      caption: "Known moons",

      icon: "moon-outline",

      color: "#FBBF24",
    },

    {
      label: "SUN DISTANCE",

      value: planet.distance,

      caption: "Average distance",

      icon: "navigate-outline",

      color: "#60A5FA",
    },
  ] as const;

  return (
    <View style={styles.screen}>
      <Stack.Screen options={{ headerShown: false }} />

      <ScrollView
        contentContainerStyle={[styles.content, wide && styles.contentWide]}
        showsVerticalScrollIndicator={false}
      >
        <Pressable onPress={() => router.back()} style={styles.back}>
          <Ionicons name="arrow-back" color="white" size={22} />
        </Pressable>

        <View style={styles.hero}>
          <View style={styles.orbitStage}>
            <View style={styles.orbitGlow} />

            <View style={styles.orbitRingOuter} />

            <View style={styles.orbitRingMiddle} />

            <View style={styles.orbitRingInner} />

            <View style={styles.orbitAxis} />

            {orbitMarkers.map((marker, index) => (
              <Pressable
                key={marker.id}
                onPress={() => setSelectedOrbitMarker(marker.id)}
                style={[
                  styles.orbitMarker,

                  index === 0 && styles.markerTop,

                  index === 1 && styles.markerRight,

                  index === 2 && styles.markerBottom,

                  index === 3 && styles.markerLeft,

                  selectedOrbitMarker === marker.id && styles.orbitMarkerActive,
                ]}
                accessibilityRole="button"
                accessibilityLabel={`Show ${marker.label.toLowerCase()} information`}
              >
                <View
                  style={[
                    styles.markerCore,

                    selectedOrbitMarker === marker.id &&
                      styles.markerCoreActive,
                  ]}
                />
              </Pressable>
            ))}

            <Animated.View
              style={[
                styles.planetImageWrap,

                { transform: [{ translateY: floatAnim }] },
              ]}
            >
              <Image
                source={planet.image}
                style={[styles.planetImage, wide && styles.planetImageWide]}
                resizeMode="contain"
              />
            </Animated.View>
          </View>

          <Text style={styles.eyebrow}>CELESTIAL EXPLORATION</Text>

          <Text style={styles.planetName}>{id}</Text>

          <Text style={styles.subheading}>A WORLD BEYOND YOUR IMAGINATION</Text>

          <View style={styles.accentLine} />

          <Text style={styles.orbitHint}>
            TAP A GLOWING MARKER TO EXPLORE PLANET DATA
          </Text>
        </View>

        <View style={styles.panel}>
          <View style={styles.panelHeading}>
            <View>
              <Text style={styles.eyebrow}>PLANETARY TELEMETRY</Text>

              <Text style={styles.heading}>Planet Overview</Text>
            </View>

            <Ionicons
              name="analytics-outline"
              size={24}
              color={Colors.accent}
            />
          </View>

          <View style={styles.grid}>
            {stats.map((stat) => (
              <View
                key={stat.label}
                style={[styles.statTile, { width: wide ? "49%" : "48.5%" }]}
              >
                <View style={styles.statLabelRow}>
                  <Ionicons name={stat.icon} size={18} color={stat.color} />

                  <Text style={styles.statLabel}>{stat.label}</Text>
                </View>

                <Text style={styles.statValue} numberOfLines={2}>
                  {stat.value}
                </Text>

                <Text style={styles.caption}>{stat.caption}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Interactive orbital markers and atmospheric profile */}

        <View style={styles.orbitPanel}>
          <View style={styles.panelHeading}>
            <View style={{ flex: 1 }}>
              <Text style={styles.eyebrow}>LIVE PLANET PROFILE</Text>

              <Text style={styles.heading}>Atmosphere & Orbit</Text>
            </View>

            <Ionicons name="radio-outline" size={24} color={Colors.accent} />
          </View>

          <View style={styles.markerSelectorRow}>
            {orbitMarkers.map((marker) => (
              <Pressable
                key={marker.id}
                onPress={() => setSelectedOrbitMarker(marker.id)}
                style={[
                  styles.markerChip,

                  selectedOrbitMarker === marker.id && styles.markerChipActive,
                ]}
              >
                <Ionicons
                  name={marker.icon}
                  size={15}
                  color={
                    selectedOrbitMarker === marker.id
                      ? Colors.accent
                      : Colors.muted
                  }
                />

                <Text
                  style={[
                    styles.markerChipText,

                    selectedOrbitMarker === marker.id &&
                      styles.markerChipTextActive,
                  ]}
                >
                  {marker.label}
                </Text>
              </Pressable>
            ))}
          </View>

          <View style={styles.selectedTelemetry}>
            <View style={styles.selectedTelemetryIcon}>
              <Ionicons
                name={
                  orbitMarkers.find(
                    (marker) => marker.id === selectedOrbitMarker,
                  )?.icon ?? "sync-outline"
                }
                size={23}
                color={Colors.accent}
              />
            </View>

            <View style={styles.selectedTelemetryCopy}>
              <Text style={styles.selectedTelemetryLabel}>
                {selectedOrbitMarker === "atmosphere"
                  ? "ATMOSPHERIC COMPOSITION"
                  : selectedOrbitMarker === "orbit"
                    ? "ORBITAL PERIOD"
                    : selectedOrbitMarker === "rotation"
                      ? "ROTATION PERIOD"
                      : "CLIMATE & TEMPERATURE"}
              </Text>

              <Text style={styles.selectedTelemetryValue}>
                {selectedOrbitMarker === "atmosphere"
                  ? telemetry.atmosphere
                  : selectedOrbitMarker === "orbit"
                    ? telemetry.orbitalPeriod
                    : selectedOrbitMarker === "rotation"
                      ? telemetry.dayLength
                      : telemetry.temperature}
              </Text>

              <Text style={styles.selectedTelemetryDescription}>
                {selectedOrbitMarker === "atmosphere"
                  ? telemetry.atmosphereNote
                  : selectedOrbitMarker === "orbit"
                    ? telemetry.orbitNote
                    : selectedOrbitMarker === "rotation"
                      ? `A typical rotation period is ${telemetry.dayLength}.`
                      : telemetry.climateNote}
              </Text>
            </View>

            <View style={styles.liveDot} />
          </View>

          <View style={styles.profileTiles}>
            <View style={styles.profileTile}>
              <Ionicons name="sync-outline" size={18} color="#22D3EE" />

              <Text style={styles.profileLabel}>ORBITAL PERIOD</Text>

              <Text style={styles.profileValue}>{telemetry.orbitalPeriod}</Text>
            </View>

            <View style={styles.profileTile}>
              <Ionicons name="refresh-outline" size={18} color="#A78BFA" />

              <Text style={styles.profileLabel}>DAY LENGTH</Text>

              <Text style={styles.profileValue}>{telemetry.dayLength}</Text>
            </View>

            <View style={styles.profileTile}>
              <Ionicons name="cloud-outline" size={18} color="#60A5FA" />

              <Text style={styles.profileLabel}>ATMOSPHERE</Text>

              <Text style={styles.profileValue}>{telemetry.atmosphere}</Text>
            </View>

            <View style={styles.profileTile}>
              <Ionicons name="thermometer-outline" size={18} color="#FBBF24" />

              <Text style={styles.profileLabel}>AVG. TEMPERATURE</Text>

              <Text style={styles.profileValue}>{telemetry.temperature}</Text>
            </View>
          </View>

          <Text style={styles.dataFootnote}>
            Reference values are approximate and may vary by source and
            measurement method.
          </Text>
        </View>

        {/* Planet Comparison Lab */}

        <View style={styles.comparePanel}>
          <View style={styles.panelHeading}>
            <View style={{ flex: 1 }}>
              <Text style={styles.eyebrow}>INTERPLANETARY ANALYSIS</Text>

              <Text style={styles.heading}>Planet Comparison Lab</Text>
            </View>

            <Ionicons
              name="git-compare-outline"
              size={24}
              color={Colors.accent}
            />
          </View>

          <Text style={styles.compareIntro}>
            Choose two worlds to compare their planetary measurements.
          </Text>

          <Text style={styles.selectorLabel}>PLANET A</Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.planetChoices}
          >
            {planetNames.map((name) => (
              <Pressable
                key={`a-${name}`}
                onPress={() => setCompareA(name)}
                style={[
                  styles.planetChip,

                  compareA === name && styles.planetChipActive,
                ]}
              >
                <Text
                  style={[
                    styles.planetChipText,

                    compareA === name && styles.planetChipTextActive,
                  ]}
                >
                  {name}
                </Text>
              </Pressable>
            ))}
          </ScrollView>

          <Text style={styles.selectorLabel}>PLANET B</Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.planetChoices}
          >
            {planetNames.map((name) => (
              <Pressable
                key={`b-${name}`}
                onPress={() => setCompareB(name)}
                style={[
                  styles.planetChip,

                  compareB === name && styles.planetChipActive,
                ]}
              >
                <Text
                  style={[
                    styles.planetChipText,

                    compareB === name && styles.planetChipTextActive,
                  ]}
                >
                  {name}
                </Text>
              </Pressable>
            ))}
          </ScrollView>

          {compareA === compareB ? (
            <View style={styles.compareNotice}>
              <Ionicons
                name="information-circle-outline"
                size={20}
                color={Colors.accent}
              />

              <Text style={styles.compareNoticeText}>
                Choose two different planets to compare their measurements.
              </Text>
            </View>
          ) : (
            <View>
              <View style={styles.compareNames}>
                <View
                  style={[styles.compareNameBox, { borderColor: "#22D3EE" }]}
                >
                  <Text
                    style={[styles.comparePlanetName, { color: "#22D3EE" }]}
                  >
                    {compareA}
                  </Text>
                </View>

                <View style={styles.vsBadge}>
                  <Text style={styles.vsText}>VS</Text>
                </View>

                <View
                  style={[styles.compareNameBox, { borderColor: "#A78BFA" }]}
                >
                  <Text
                    style={[styles.comparePlanetName, { color: "#C4B5FD" }]}
                  >
                    {compareB}
                  </Text>
                </View>
              </View>

              {(
                [
                  {
                    label: "Radius",

                    icon: "globe-outline",

                    a: planetData[compareA].radius,

                    b: planetData[compareB].radius,

                    note: "Planet size",
                  },

                  {
                    label: "Surface gravity",

                    icon: "speedometer-outline",

                    a: planetData[compareA].gravity,

                    b: planetData[compareB].gravity,

                    note: "Gravity at the surface",
                  },

                  {
                    label: "Known moons",

                    icon: "moon-outline",

                    a: planetData[compareA].moons,

                    b: planetData[compareB].moons,

                    note: "Number of moons",
                  },

                  {
                    label: "Distance from Sun",

                    icon: "navigate-outline",

                    a: planetData[compareA].distance,

                    b: planetData[compareB].distance,

                    note: "Average distance",
                  },
                ] as const
              ).map((metric) => (
                <View key={metric.label} style={styles.compareMetric}>
                  <View style={styles.compareMetricHeading}>
                    <Ionicons
                      name={metric.icon}
                      size={17}
                      color={Colors.accent}
                    />

                    <Text style={styles.compareMetricLabel}>
                      {metric.label}
                    </Text>
                  </View>

                  <View style={styles.compareValues}>
                    <View style={styles.compareValueSide}>
                      <Text style={styles.compareValueA}>{metric.a}</Text>

                      <View style={styles.compareTrack}>
                        <View
                          style={[
                            styles.compareBar,

                            {
                              width: `${Math.max(8, Math.min(100, (metricValue(metric.a) / Math.max(metricValue(metric.a), metricValue(metric.b), 1)) * 100))}%`,

                              backgroundColor: "#22D3EE",
                            },
                          ]}
                        />
                      </View>
                    </View>

                    <View style={styles.compareValueSide}>
                      <Text style={styles.compareValueB}>{metric.b}</Text>

                      <View style={styles.compareTrack}>
                        <View
                          style={[
                            styles.compareBar,

                            {
                              width: `${Math.max(8, Math.min(100, (metricValue(metric.b) / Math.max(metricValue(metric.a), metricValue(metric.b), 1)) * 100))}%`,

                              backgroundColor: "#A78BFA",
                            },
                          ]}
                        />
                      </View>
                    </View>
                  </View>
                </View>
              ))}

              <View style={styles.compareLegend}>
                <View style={styles.legendItem}>
                  <View style={styles.legendDotA} />

                  <Text style={styles.caption}>{compareA}</Text>
                </View>

                <View style={styles.legendItem}>
                  <View style={styles.legendDotB} />

                  <Text style={styles.caption}>{compareB}</Text>
                </View>
              </View>
            </View>
          )}
        </View>

        <View style={[styles.lowerGrid, wide && styles.lowerGridWide]}>
          <View style={[styles.lowerColumn, wide && { flex: 1.05 }]}>
            <Pressable
              style={styles.panel}
              onPress={() => setAboutOpen((v) => !v)}
              accessibilityRole="button"
              accessibilityLabel="Toggle about planet"
            >
              <View style={styles.panelHeading}>
                <View>
                  <Text style={styles.eyebrow}>DISCOVER THE WORLD</Text>

                  <Text style={styles.heading}>About {id}</Text>
                </View>

                <Ionicons
                  name={aboutOpen ? "chevron-up" : "chevron-down"}
                  color={Colors.accent}
                  size={23}
                />
              </View>

              {aboutOpen ? (
                <Text style={styles.description}>{planet.description}</Text>
              ) : (
                <Text style={styles.caption}>
                  Tap to expand the planetary profile
                </Text>
              )}
            </Pressable>

            <View style={styles.panel}>
              <View style={styles.panelHeading}>
                <View>
                  <Text style={styles.eyebrow}>MISSION BRIEFING</Text>

                  <Text style={styles.heading}>Interesting Facts</Text>
                </View>

                <Ionicons
                  name="sparkles-outline"
                  size={23}
                  color={Colors.accent}
                />
              </View>

              {planet.facts.map((fact: string, index: number) => (
                <Pressable
                  key={index}
                  onPress={() =>
                    setActiveFact(activeFact === index ? null : index)
                  }
                  style={[
                    styles.factRow,

                    activeFact === index && styles.factRowActive,
                  ]}
                  accessibilityRole="button"
                >
                  <View style={styles.factNumber}>
                    <Text style={styles.factNumberText}>
                      {String(index + 1).padStart(2, "0")}
                    </Text>
                  </View>

                  <Text style={styles.factText}>{fact}</Text>

                  <Ionicons
                    name={
                      activeFact === index
                        ? "checkmark-circle"
                        : "add-circle-outline"
                    }
                    size={20}
                    color={activeFact === index ? Colors.accent : Colors.muted}
                  />
                </Pressable>
              ))}

              <Text style={styles.hint}>Tap any fact to highlight it</Text>
            </View>
          </View>

          <View style={[styles.lowerColumn, wide && { flex: 0.95 }]}>
            <View style={styles.loveCard}>
              <View style={styles.panelHeading}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.loveEyebrow}>
                    TRANSMISSION FROM SPACE
                  </Text>

                  <Text style={styles.loveHeading}>A Love Story from {id}</Text>
                </View>

                <Ionicons name="heart-outline" color="#F0ABFC" size={26} />
              </View>

              <Text style={styles.loveIntro}>
                Every world has a story to tell.
              </Text>

              <Pressable
                onPress={() => setStoryOpen((v) => !v)}
                style={styles.revealButton}
              >
                <Ionicons
                  name={storyOpen ? "eye-off-outline" : "heart-outline"}
                  size={17}
                  color="#F5D0FE"
                />

                <Text style={styles.revealText}>
                  {storyOpen ? "Hide cosmic message" : "Reveal cosmic message"}
                </Text>

                <Ionicons
                  name={storyOpen ? "chevron-up" : "chevron-down"}
                  size={17}
                  color="#F5D0FE"
                />
              </Pressable>

              {storyOpen && (
                <Animated.View
                  style={{
                    opacity: revealAnim,

                    transform: [
                      {
                        translateY: revealAnim.interpolate({
                          inputRange: [0, 1],

                          outputRange: [10, 0],
                        }),
                      },
                    ],
                  }}
                >
                  <Text style={styles.loveText}>{planet.love}</Text>

                  <Text style={styles.loveText}>{planet.love2}</Text>
                </Animated.View>
              )}
            </View>

            <View style={styles.quoteCard}>
              <Ionicons name="sparkles" size={22} color={Colors.accent} />

              <Text style={styles.quote}>
                “Somewhere between gravity and infinity, the universe wrote a
                love story.” 🌌❤️
              </Text>

              <Text style={styles.quoteTag}>HORIZON EXPLORER</Text>
            </View>
          </View>
        </View>

        <Text style={styles.footer}>
          END OF PLANETARY TRANSMISSION • {String(id).toUpperCase()}
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.background },

  content: { padding: 18, paddingBottom: 56 },

  contentWide: { paddingHorizontal: 26, paddingTop: 20 },

  back: {
    width: 44,

    height: 44,

    borderRadius: 14,

    backgroundColor: Colors.card,

    borderWidth: 1,

    borderColor: Colors.border,

    alignItems: "center",

    justifyContent: "center",
  },

  hero: { alignItems: "center", marginTop: 4, marginBottom: 26 },

  orbitStage: {
    width: 320,

    maxWidth: "100%",

    height: 270,

    alignItems: "center",

    justifyContent: "center",

    marginBottom: 10,

    overflow: "hidden",
  },

  orbitGlow: {
    position: "absolute",

    width: 220,

    height: 220,

    borderRadius: 120,

    backgroundColor: "rgba(34,211,238,0.045)",
  },

  orbitRingOuter: {
    position: "absolute",

    width: 300,

    height: 142,

    borderRadius: 160,

    borderWidth: 1,

    borderColor: "rgba(34,211,238,0.48)",

    transform: [{ rotate: "-23deg" }],
  },

  orbitRingMiddle: {
    position: "absolute",

    width: 250,

    height: 180,

    borderRadius: 150,

    borderWidth: 1,

    borderColor: "rgba(139,92,246,0.62)",

    transform: [{ rotate: "35deg" }],
  },

  orbitRingInner: {
    position: "absolute",

    width: 185,

    height: 220,

    borderRadius: 120,

    borderWidth: 1,

    borderColor: "rgba(96,165,250,0.38)",

    transform: [{ rotate: "58deg" }],
  },

  orbitAxis: {
    position: "absolute",

    width: 1,

    height: 220,

    backgroundColor: "rgba(148,163,184,0.12)",

    transform: [{ rotate: "40deg" }],
  },

  planetImageWrap: {
    width: 180,

    height: 180,

    alignItems: "center",

    justifyContent: "center",

    zIndex: 2,
  },

  planetImage: { width: 165, height: 165 },

  planetImageWide: { width: 190, height: 190 },

  orbitMarker: {
    position: "absolute",

    width: 24,

    height: 24,

    borderRadius: 12,

    alignItems: "center",

    justifyContent: "center",

    borderWidth: 1,

    borderColor: "rgba(34,211,238,0.6)",

    backgroundColor: "rgba(5,8,22,0.95)",

    zIndex: 4,

    elevation: 5,
  },

  orbitMarkerActive: {
    borderColor: "#22D3EE",

    backgroundColor: "#103047",

    shadowColor: "#22D3EE",

    shadowOpacity: 0.9,

    shadowRadius: 10,

    shadowOffset: { width: 0, height: 0 },

    elevation: 10,
  },

  markerCore: {
    width: 6,

    height: 6,

    borderRadius: 4,

    backgroundColor: "#64748B",
  },

  markerCoreActive: {
    width: 9,

    height: 9,

    borderRadius: 5,

    backgroundColor: "#67E8F9",
  },

  markerTop: { top: 18, left: "48%" },

  markerRight: { right: 9, top: "47%" },

  markerBottom: { bottom: 17, left: "48%" },

  markerLeft: { left: 8, top: "47%" },

  orbitHint: {
    color: Colors.muted,

    fontSize: 8,

    fontWeight: "800",

    letterSpacing: 1.2,

    textAlign: "center",

    marginTop: 12,
  },

  eyebrow: {
    color: Colors.accent,

    fontSize: 10,

    fontWeight: "800",

    letterSpacing: 2,
  },

  planetName: {
    color: Colors.text,

    fontSize: 42,

    fontWeight: "900",

    marginTop: 12,
  },

  subheading: {
    color: Colors.subText,

    fontSize: 10,

    fontWeight: "700",

    letterSpacing: 1.4,

    marginTop: 10,

    textAlign: "center",
  },

  accentLine: {
    backgroundColor: Colors.accent,

    width: 48,

    height: 3,

    borderRadius: 4,

    marginTop: 17,
  },

  panel: {
    backgroundColor: Colors.card,

    borderRadius: 22,

    borderWidth: 1,

    borderColor: Colors.border,

    padding: 18,

    marginBottom: 18,
  },

  orbitPanel: {
    backgroundColor: Colors.card,

    borderRadius: 22,

    borderWidth: 1,

    borderColor: Colors.borderGlow,

    padding: 18,

    marginBottom: 22,
  },

  markerSelectorRow: {
    flexDirection: "row",

    flexWrap: "wrap",

    gap: 8,

    marginBottom: 14,
  },

  markerChip: {
    flexDirection: "row",

    alignItems: "center",

    gap: 6,

    paddingHorizontal: 10,

    paddingVertical: 9,

    borderRadius: 11,

    borderWidth: 1,

    borderColor: Colors.border,

    backgroundColor: Colors.backgroundElevated,
  },

  markerChipActive: { borderColor: Colors.accent, backgroundColor: "#103047" },

  markerChipText: {
    color: Colors.muted,

    fontSize: 8,

    fontWeight: "800",

    letterSpacing: 0.7,
  },

  markerChipTextActive: { color: Colors.accent },

  selectedTelemetry: {
    flexDirection: "row",

    alignItems: "flex-start",

    gap: 12,

    backgroundColor: Colors.backgroundElevated,

    borderWidth: 1,

    borderColor: Colors.border,

    borderRadius: 16,

    padding: 15,
  },

  selectedTelemetryIcon: {
    width: 42,

    height: 42,

    borderRadius: 13,

    backgroundColor: "#103047",

    alignItems: "center",

    justifyContent: "center",
  },

  selectedTelemetryCopy: { flex: 1, minWidth: 0 },

  selectedTelemetryLabel: {
    color: Colors.accent,

    fontSize: 9,

    fontWeight: "800",

    letterSpacing: 1.1,
  },

  selectedTelemetryValue: {
    color: Colors.text,

    fontSize: 17,

    fontWeight: "800",

    marginTop: 7,
  },

  selectedTelemetryDescription: {
    color: Colors.subText,

    fontSize: 12,

    lineHeight: 19,

    marginTop: 6,
  },

  liveDot: {
    width: 7,

    height: 7,

    borderRadius: 4,

    backgroundColor: Colors.success,

    marginTop: 4,
  },

  profileTiles: {
    flexDirection: "row",

    flexWrap: "wrap",

    justifyContent: "space-between",

    gap: 9,

    marginTop: 12,
  },

  profileTile: {
    width: "48.5%",

    minHeight: 112,

    padding: 12,

    borderRadius: 14,

    backgroundColor: Colors.backgroundElevated,

    borderWidth: 1,

    borderColor: Colors.border,

    gap: 7,
  },

  profileLabel: {
    color: Colors.subText,

    fontSize: 8,

    fontWeight: "800",

    letterSpacing: 0.7,
  },

  profileValue: {
    color: Colors.text,

    fontSize: 12,

    fontWeight: "800",

    lineHeight: 17,
  },

  dataFootnote: {
    color: Colors.muted,

    fontSize: 10,

    lineHeight: 16,

    marginTop: 13,
  },

  panelHeading: {
    flexDirection: "row",

    alignItems: "center",

    justifyContent: "space-between",

    gap: 12,

    marginBottom: 18,
  },

  heading: {
    color: Colors.text,

    fontSize: 22,

    fontWeight: "800",

    marginTop: 5,
  },

  grid: {
    flexDirection: "row",

    flexWrap: "wrap",

    justifyContent: "space-between",

    rowGap: 10,
  },

  statTile: {
    minHeight: 115,

    borderRadius: 16,

    borderWidth: 1,

    borderColor: Colors.border,

    backgroundColor: Colors.backgroundElevated,

    padding: 14,

    justifyContent: "center",
  },

  statLabelRow: {
    flexDirection: "row",

    alignItems: "center",

    gap: 7,

    marginBottom: 13,
  },

  statLabel: {
    fontSize: 10,

    fontWeight: "800",

    color: Colors.subText,

    letterSpacing: 0.7,

    flexShrink: 1,
  },

  statValue: { color: Colors.text, fontSize: 18, fontWeight: "800" },

  caption: { color: Colors.muted, fontSize: 11, marginTop: 5 },

  comparePanel: {
    backgroundColor: Colors.card,

    borderRadius: 22,

    borderWidth: 1,

    borderColor: Colors.borderGlow,

    padding: 18,

    marginBottom: 22,
  },

  compareIntro: {
    color: Colors.subText,

    fontSize: 14,

    lineHeight: 22,

    marginTop: -5,

    marginBottom: 18,
  },

  selectorLabel: {
    color: Colors.subText,

    fontSize: 10,

    fontWeight: "800",

    letterSpacing: 1.5,

    marginTop: 8,

    marginBottom: 9,
  },

  planetChoices: { flexDirection: "row", gap: 8, paddingBottom: 8 },

  planetChip: {
    paddingVertical: 9,

    paddingHorizontal: 13,

    borderRadius: 12,

    borderWidth: 1,

    borderColor: Colors.border,

    backgroundColor: Colors.backgroundElevated,
  },

  planetChipActive: { borderColor: Colors.accent, backgroundColor: "#103047" },

  planetChipText: { color: Colors.subText, fontSize: 12, fontWeight: "700" },

  planetChipTextActive: { color: Colors.accent },

  compareNotice: {
    flexDirection: "row",

    alignItems: "center",

    gap: 9,

    padding: 14,

    borderRadius: 13,

    backgroundColor: Colors.backgroundElevated,

    marginTop: 10,
  },

  compareNoticeText: {
    color: Colors.subText,

    fontSize: 13,

    flex: 1,

    lineHeight: 20,
  },

  compareNames: {
    flexDirection: "row",

    alignItems: "center",

    gap: 8,

    marginTop: 12,

    marginBottom: 10,
  },

  compareNameBox: {
    flex: 1,

    minWidth: 0,

    padding: 12,

    borderRadius: 13,

    borderWidth: 1,

    backgroundColor: Colors.backgroundElevated,

    alignItems: "center",
  },

  comparePlanetName: { fontSize: 15, fontWeight: "800" },

  vsBadge: {
    backgroundColor: "#202B45",

    borderRadius: 20,

    paddingHorizontal: 9,

    paddingVertical: 6,
  },

  vsText: { color: Colors.text, fontSize: 10, fontWeight: "900" },

  compareMetric: {
    paddingVertical: 14,

    borderBottomWidth: 1,

    borderBottomColor: Colors.border,
  },

  compareMetricHeading: {
    flexDirection: "row",

    alignItems: "center",

    gap: 8,

    marginBottom: 11,
  },

  compareMetricLabel: { color: Colors.text, fontSize: 13, fontWeight: "800" },

  compareValues: { flexDirection: "row", gap: 14 },

  compareValueSide: { flex: 1, minWidth: 0 },

  compareValueA: {
    color: "#67E8F9",

    fontSize: 13,

    fontWeight: "800",

    marginBottom: 7,
  },

  compareValueB: {
    color: "#C4B5FD",

    fontSize: 13,

    fontWeight: "800",

    marginBottom: 7,
  },

  compareTrack: {
    height: 5,

    borderRadius: 8,

    backgroundColor: "#202B45",

    overflow: "hidden",
  },

  compareBar: { height: "100%", borderRadius: 8 },

  compareLegend: {
    flexDirection: "row",

    justifyContent: "center",

    gap: 22,

    marginTop: 16,
  },

  legendItem: { flexDirection: "row", alignItems: "center", gap: 7 },

  legendDotA: {
    width: 8,

    height: 8,

    borderRadius: 5,

    backgroundColor: "#22D3EE",
  },

  legendDotB: {
    width: 8,

    height: 8,

    borderRadius: 5,

    backgroundColor: "#A78BFA",
  },

  lowerGrid: { gap: 0 },

  lowerGridWide: { flexDirection: "row", gap: 18, alignItems: "flex-start" },

  lowerColumn: { minWidth: 0 },

  description: { color: "#CBD5E1", fontSize: 15, lineHeight: 26 },

  factRow: {
    flexDirection: "row",

    alignItems: "center",

    gap: 12,

    backgroundColor: Colors.backgroundElevated,

    padding: 13,

    borderRadius: 14,

    borderWidth: 1,

    borderColor: Colors.border,

    marginBottom: 10,
  },

  factRowActive: { borderColor: Colors.accent, backgroundColor: "#10243A" },

  factNumber: {
    backgroundColor: "#123149",

    borderRadius: 10,

    paddingVertical: 8,

    paddingHorizontal: 9,
  },

  factNumberText: { color: Colors.accent, fontSize: 11, fontWeight: "800" },

  factText: { color: Colors.text, fontSize: 14, lineHeight: 21, flex: 1 },

  hint: { color: Colors.muted, fontSize: 11, marginTop: 3 },

  loveCard: {
    backgroundColor: "#17102A",

    borderRadius: 22,

    padding: 20,

    borderWidth: 1,

    borderColor: Colors.secondary,

    marginBottom: 18,
  },

  loveEyebrow: {
    color: "#C4B5FD",

    fontSize: 10,

    fontWeight: "800",

    letterSpacing: 1.6,
  },

  loveHeading: {
    color: "#F5D0FE",

    fontSize: 22,

    fontWeight: "800",

    marginTop: 8,
  },

  loveIntro: { color: "#C4B5FD", fontSize: 14, marginBottom: 18 },

  revealButton: {
    flexDirection: "row",

    gap: 10,

    alignItems: "center",

    justifyContent: "center",

    borderRadius: 13,

    padding: 14,

    backgroundColor: "#33214C",

    borderWidth: 1,

    borderColor: "#7047A1",

    marginBottom: 8,
  },

  revealText: {
    color: "#F5D0FE",

    fontSize: 14,

    fontWeight: "700",

    flexShrink: 1,
  },

  loveText: { color: "#E9D5FF", fontSize: 15, lineHeight: 26, marginTop: 15 },

  quoteCard: {
    backgroundColor: Colors.backgroundElevated,

    borderRadius: 22,

    padding: 24,

    borderWidth: 1,

    borderColor: Colors.border,

    alignItems: "center",

    gap: 14,
  },

  quote: {
    color: Colors.subText,

    fontSize: 15,

    lineHeight: 25,

    textAlign: "center",

    fontStyle: "italic",
  },

  quoteTag: {
    color: Colors.accent,

    fontSize: 10,

    fontWeight: "800",

    letterSpacing: 2,
  },

  footer: {
    color: Colors.muted,

    fontSize: 10,

    textAlign: "center",

    letterSpacing: 1.5,

    marginTop: 14,
  },
});
