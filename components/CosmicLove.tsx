import { Ionicons } from "@expo/vector-icons";
import React, { useMemo, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { Colors } from "../constants/colors";

const PLANETS = [
  { name: "Mercury", emoji: "☿", distance: "57.9 million km" },
  { name: "Venus", emoji: "♀", distance: "108.2 million km" },
  { name: "Earth", emoji: "🌍", distance: "149.6 million km" },
  { name: "Mars", emoji: "♂", distance: "227.9 million km" },
  { name: "Jupiter", emoji: "♃", distance: "778 million km" },
  { name: "Saturn", emoji: "♄", distance: "1.4 billion km" },
  { name: "Uranus", emoji: "♅", distance: "2.87 billion km" },
  { name: "Neptune", emoji: "♆", distance: "4.5 billion km" },
];

type Mode = "science" | "story";
type DurationUnit = "hours" | "days" | "years";

function numeric(value: string, fallback = 0) {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : fallback;
}

function formatYears(years: number) {
  if (!Number.isFinite(years)) return "—";
  if (years < 1 / (365.25 * 24))
    return `${(years * 365.25 * 24 * 60).toFixed(1)} minutes`;
  if (years < 1 / 365.25) return `${(years * 365.25 * 24).toFixed(2)} hours`;
  if (years < 1) return `${(years * 365.25).toFixed(2)} days`;
  return `${years.toFixed(4)} years`;
}

function Field({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType = "numeric",
}: {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  placeholder: string;
  keyboardType?: "numeric" | "default" | "decimal-pad";
}) {
  return (
    <View style={styles.fieldWrap}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={Colors.muted}
        keyboardType={keyboardType}
        style={styles.input}
        accessibilityLabel={label}
      />
    </View>
  );
}

function ChoicePills<T extends string>({
  value,
  options,
  onChange,
}: {
  value: T;
  options: { label: string; value: T }[];
  onChange: (value: T) => void;
}) {
  return (
    <View style={styles.pills}>
      {options.map((option) => {
        const active = value === option.value;
        return (
          <Pressable
            key={option.value}
            onPress={() => onChange(option.value)}
            style={[styles.pill, active && styles.pillActive]}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
          >
            <Text style={[styles.pillText, active && styles.pillTextActive]}>
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export default function CosmicLove() {
  const [mode, setMode] = useState<Mode>("science");
  const [earthAge, setEarthAge] = useState("25");
  const [travellerAge, setTravellerAge] = useState("25");
  const [destination, setDestination] = useState("Mars");
  const [duration, setDuration] = useState("5");
  const [durationUnit, setDurationUnit] = useState<DurationUnit>("years");
  const [speedPercent, setSpeedPercent] = useState("90");
  const [speedTrackWidth, setSpeedTrackWidth] = useState(1);
  const [storySpeed, setStorySpeed] = useState("5");

  const results = useMemo(() => {
    const earthStart = numeric(earthAge, 25);
    const travellerStart = numeric(travellerAge, 25);
    const amount = numeric(duration, 5);
    const speed = Math.min(99.999999, numeric(speedPercent, 90)) / 100;
    const earthElapsed =
      durationUnit === "hours"
        ? amount / (24 * 365.25)
        : durationUnit === "days"
          ? amount / 365.25
          : amount;
    const gamma = 1 / Math.sqrt(1 - speed * speed);
    const travellerElapsed = earthElapsed / gamma;
    return {
      earthStart,
      travellerStart,
      earthElapsed,
      travellerElapsed,
      earthEnd: earthStart + earthElapsed,
      travellerEnd: travellerStart + travellerElapsed,
      difference: Math.max(0, earthElapsed - travellerElapsed),
      gamma,
    };
  }, [earthAge, travellerAge, duration, durationUnit, speedPercent]);

  const story = useMemo(() => {
    const amount = numeric(duration, 5);
    const years =
      durationUnit === "hours"
        ? amount / (24 * 365.25)
        : durationUnit === "days"
          ? amount / 365.25
          : amount;
    const travellerYears = years / Math.max(1, numeric(storySpeed, 5));
    const earthEnd = numeric(earthAge, 25) + years;
    const travellerEnd = numeric(travellerAge, 25) + travellerYears;
    return {
      years,
      travellerYears,
      earthEnd,
      travellerEnd,
      gap: Math.abs(earthEnd - travellerEnd),
    };
  }, [duration, durationUnit, earthAge, travellerAge, storySpeed]);

  return (
    <View style={styles.shell}>
      <View style={styles.hero}>
        <View style={styles.heartBadge}>
          <Ionicons name="heart" size={24} color="#F472B6" />
        </View>
        <Text style={styles.eyebrow}>A HUMAN STORY, WRITTEN IN THE STARS</Text>
        <Text style={styles.title}>Cosmic Love</Text>
        <Text style={styles.subtitle}>
          Two hearts. Two worlds. One journey through time.
        </Text>
      </View>

      <View style={styles.modePills}>
        <ChoicePills
          value={mode}
          onChange={setMode}
          options={[
            { label: "🔬 Science mode", value: "science" },
            { label: "✨ Story mode", value: "story" },
          ]}
        />
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionEyebrow}>YOUR CREW</Text>
        <Text style={styles.sectionTitle}>Who is going on this journey?</Text>
        <View style={styles.twoColumns}>
          <View style={styles.personCard}>
            <Ionicons name="earth" size={22} color={Colors.accent} />
            <Text style={styles.personTitle}>Earth partner</Text>
            <Field
              label="Current age (years)"
              value={earthAge}
              onChangeText={setEarthAge}
              placeholder="25"
            />
            <Text style={styles.smallNote}>Stays on Earth</Text>
          </View>
          <View style={styles.personCard}>
            <Ionicons name="rocket" size={22} color={Colors.secondary} />
            <Text style={styles.personTitle}>Space traveller</Text>
            <Field
              label="Current age (years)"
              value={travellerAge}
              onChangeText={setTravellerAge}
              placeholder="25"
            />
            <Text style={styles.smallNote}>Travels from Earth</Text>
          </View>
        </View>
        <Text style={styles.fieldLabel}>Destination</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.destinationRow}
        >
          {PLANETS.filter((planet) => planet.name !== "Earth").map((planet) => {
            const active = destination === planet.name;
            return (
              <Pressable
                key={planet.name}
                onPress={() => setDestination(planet.name)}
                style={[styles.destination, active && styles.destinationActive]}
              >
                <Text style={styles.destinationEmoji}>{planet.emoji}</Text>
                <Text
                  style={[
                    styles.destinationText,
                    active && styles.destinationTextActive,
                  ]}
                >
                  {planet.name}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
        <Text style={styles.smallNote}>
          Destination: {destination} ·{" "}
          {PLANETS.find((p) => p.name === destination)?.distance} from the Sun
        </Text>
        <View style={styles.twoColumns}>
          <View style={styles.flexField}>
            <Field
              label="Journey duration"
              value={duration}
              onChangeText={setDuration}
              placeholder="5"
            />
          </View>
          <View style={styles.flexField}>
            <Text style={styles.fieldLabel}>Duration unit</Text>
            <ChoicePills
              value={durationUnit}
              onChange={setDurationUnit}
              options={[
                { label: "Hours", value: "hours" },
                { label: "Days", value: "days" },
                { label: "Years", value: "years" },
              ]}
            />
          </View>
        </View>
      </View>

      {mode === "science" ? (
        <>
          <View style={styles.card}>
            <Text style={styles.sectionEyebrow}>RELATIVITY LAB</Text>
            <Text style={styles.sectionTitle}>How fast is the spacecraft?</Text>
            <Text style={styles.body}>
              Enter speed as a percentage of light speed. The calculation
              assumes constant speed, inertial travel, and no gravitational time
              dilation.
            </Text>
            <Field
              label="Speed (% of light speed)"
              value={speedPercent}
              onChangeText={(value) => {
                const cleaned = value.replace(/[^0-9.]/g, "");
                if (cleaned === "") {
                  setSpeedPercent("");
                  return;
                }
                const parsed = Number(cleaned);
                setSpeedPercent(String(Math.min(99.9, Math.max(0, parsed))));
              }}
              placeholder="90"
            />
            <View style={styles.speedPanel}>
              <View style={styles.speedPanelHeader}>
                <Text style={styles.speedPanelTitle}>LIGHT-SPEED CONTROL</Text>
                <Text style={styles.speedReadout}>
                  {Math.min(
                    99.9,
                    Math.max(0, numeric(speedPercent, 0)),
                  ).toFixed(1)}
                  % c
                </Text>
              </View>
              <View
                style={styles.speedTrack}
                onLayout={(event) =>
                  setSpeedTrackWidth(
                    Math.max(1, event.nativeEvent.layout.width),
                  )
                }
                onStartShouldSetResponder={() => true}
                onMoveShouldSetResponder={() => true}
                onResponderGrant={(event) => {
                  const next = Math.min(
                    99.9,
                    Math.max(
                      0,
                      (event.nativeEvent.locationX / speedTrackWidth) * 99.9,
                    ),
                  );
                  setSpeedPercent(next.toFixed(1));
                }}
                onResponderMove={(event) => {
                  const next = Math.min(
                    99.9,
                    Math.max(
                      0,
                      (event.nativeEvent.locationX / speedTrackWidth) * 99.9,
                    ),
                  );
                  setSpeedPercent(next.toFixed(1));
                }}
                accessibilityRole="adjustable"
                accessibilityLabel="Spacecraft speed as percentage of light speed"
              >
                <View
                  style={[
                    styles.speedTrackFill,
                    {
                      width: `${Math.min(99.9, Math.max(0, numeric(speedPercent, 0)))}%`,
                    },
                  ]}
                />
                <View
                  style={[
                    styles.speedThumb,
                    {
                      left: `${Math.min(99.9, Math.max(0, numeric(speedPercent, 0)))}%`,
                    },
                  ]}
                />
              </View>
              <View style={styles.speedPresets}>
                {[0, 50, 75, 90, 95, 99, 99.9].map((speed) => {
                  const active =
                    Math.abs(numeric(speedPercent, 0) - speed) < 0.05;
                  return (
                    <Pressable
                      key={speed}
                      onPress={() => setSpeedPercent(String(speed))}
                      style={[
                        styles.speedPreset,
                        active && styles.speedPresetActive,
                      ]}
                      accessibilityRole="button"
                      accessibilityState={{ selected: active }}
                    >
                      <Text
                        style={[
                          styles.speedPresetText,
                          active && styles.speedPresetTextActive,
                        ]}
                      >
                        {speed}%
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
              <Text style={styles.smallNote}>
                Choose a preset or enter a custom speed above. The graph and
                reunion forecast update automatically.
              </Text>
            </View>
            <View style={styles.formulaCard}>
              <Text style={styles.formulaTitle}>Special relativity</Text>
              <Text style={styles.formula}>
                Traveller time = Earth time × √(1 − v²/c²)
              </Text>
              <Text style={styles.smallNote}>
                This is a hypothetical high-speed journey. Current spacecraft
                cannot reach these speeds.
              </Text>
            </View>
            <View style={styles.graphCard}>
              <View style={styles.speedPanelHeader}>
                <Text style={styles.speedPanelTitle}>
                  ELAPSED-TIME COMPARISON
                </Text>
                <Ionicons
                  name="analytics-outline"
                  size={18}
                  color={Colors.accent}
                />
              </View>
              <Text style={styles.smallNote}>
                Relative time experienced over the selected Earth-time journey.
              </Text>
              <View style={styles.graphRow}>
                <View style={styles.graphLabelRow}>
                  <Text style={styles.graphLabel}>Earth</Text>
                  <Text style={styles.graphValue}>
                    {formatYears(results.earthElapsed)}
                  </Text>
                </View>
                <View style={styles.graphTrack}>
                  <View
                    style={[
                      styles.graphEarth,
                      { width: `${results.earthElapsed > 0 ? 100 : 0}%` },
                    ]}
                  />
                </View>
              </View>
              <View style={styles.graphRow}>
                <View style={styles.graphLabelRow}>
                  <Text style={styles.graphLabel}>Traveller</Text>
                  <Text style={styles.graphValue}>
                    {formatYears(results.travellerElapsed)}
                  </Text>
                </View>
                <View style={styles.graphTrack}>
                  <View
                    style={[
                      styles.graphTraveller,
                      {
                        width: `${results.earthElapsed > 0 ? Math.min(100, (results.travellerElapsed / results.earthElapsed) * 100) : 0}%`,
                      },
                    ]}
                  />
                </View>
              </View>
              <View style={styles.graphLegend}>
                <View style={styles.legendItem}>
                  <View
                    style={[
                      styles.legendDot,
                      { backgroundColor: Colors.accent },
                    ]}
                  />
                  <Text style={styles.smallNote}>Earth time</Text>
                </View>
                <View style={styles.legendItem}>
                  <View
                    style={[
                      styles.legendDot,
                      { backgroundColor: Colors.secondary },
                    ]}
                  />
                  <Text style={styles.smallNote}>Traveller time</Text>
                </View>
              </View>
            </View>
          </View>

          <View style={styles.resultsCard}>
            <Text style={styles.sectionEyebrow}>
              REUNION FORECAST · SCIENCE MODE
            </Text>
            <Text style={styles.sectionTitle}>When you meet again</Text>
            <View style={styles.resultRow}>
              <View style={styles.resultIdentity}>
                <View
                  style={[styles.dot, { backgroundColor: Colors.accent }]}
                />
                <View>
                  <Text style={styles.resultLabel}>Earth partner</Text>
                  <Text style={styles.resultSub}>
                    {formatYears(results.earthElapsed)} elapsed
                  </Text>
                </View>
              </View>
              <Text style={styles.resultAge}>
                {results.earthEnd.toFixed(2)} yrs
              </Text>
            </View>
            <View style={styles.barTrack}>
              <View
                style={[
                  styles.barEarth,
                  {
                    width: `${Math.min(100, (results.earthElapsed / Math.max(results.earthElapsed, 0.000001)) * 100)}%`,
                  },
                ]}
              />
            </View>
            <View style={styles.resultRow}>
              <View style={styles.resultIdentity}>
                <View
                  style={[styles.dot, { backgroundColor: Colors.secondary }]}
                />
                <View>
                  <Text style={styles.resultLabel}>Space traveller</Text>
                  <Text style={styles.resultSub}>
                    {formatYears(results.travellerElapsed)} elapsed
                  </Text>
                </View>
              </View>
              <Text style={styles.resultAge}>
                {results.travellerEnd.toFixed(2)} yrs
              </Text>
            </View>
            <View style={styles.barTrack}>
              <View
                style={[
                  styles.barTraveller,
                  {
                    width: `${results.earthElapsed > 0 ? Math.max(0, Math.min(100, (results.travellerElapsed / results.earthElapsed) * 100)) : 0}%`,
                  },
                ]}
              />
            </View>
            <View style={styles.differenceBox}>
              <Ionicons name="time-outline" size={22} color="#F472B6" />
              <View style={styles.differenceText}>
                <Text style={styles.resultLabel}>Time difference</Text>
                <Text style={styles.differenceValue}>
                  {formatYears(results.difference)}
                </Text>
                <Text style={styles.smallNote}>
                  The traveller experiences less elapsed time in this model.
                </Text>
              </View>
            </View>
            <View style={styles.table}>
              <View style={[styles.tableRow, styles.tableHeader]}>
                <Text style={[styles.tableCell, styles.tableHeadText]}>
                  Measurement
                </Text>
                <Text style={[styles.tableCell, styles.tableHeadText]}>
                  Earth
                </Text>
                <Text style={[styles.tableCell, styles.tableHeadText]}>
                  Traveller
                </Text>
              </View>
              <View style={styles.tableRow}>
                <Text style={styles.tableCell}>Elapsed time</Text>
                <Text style={styles.tableCell}>
                  {formatYears(results.earthElapsed)}
                </Text>
                <Text style={styles.tableCell}>
                  {formatYears(results.travellerElapsed)}
                </Text>
              </View>
              <View style={styles.tableRow}>
                <Text style={styles.tableCell}>Age at reunion</Text>
                <Text style={styles.tableCell}>
                  {results.earthEnd.toFixed(2)}
                </Text>
                <Text style={styles.tableCell}>
                  {results.travellerEnd.toFixed(2)}
                </Text>
              </View>
            </View>
            <Text style={styles.emotionalLine}>
              “The stars may change around you, but the journey home is still
              measured by the people waiting for you.”
            </Text>
          </View>
        </>
      ) : (
        <>
          <View style={styles.card}>
            <Text style={styles.sectionEyebrow}>FICTIONAL STORY ENGINE</Text>
            <Text style={styles.sectionTitle}>
              Choose your cinematic time twist
            </Text>
            <Text style={styles.body}>
              Story Mode is imaginative fiction, not a scientific prediction.
              Choose how many fictional years pass for the traveller per Earth
              year.
            </Text>
            <Field
              label="Fictional time ratio (Earth years per traveller year)"
              value={storySpeed}
              onChangeText={setStorySpeed}
              placeholder="5"
            />
            <Text style={styles.smallNote}>
              Example: 5 means each traveller year represents 5 Earth years in
              this fictional story.
            </Text>
          </View>
          <View style={styles.storyCard}>
            <Ionicons name="sparkles" size={25} color="#F0ABFC" />
            <Text style={styles.storyEyebrow}>A MESSAGE ACROSS THE COSMOS</Text>
            <Text style={styles.storyTitle}>
              While you were among the stars…
            </Text>
            <Text style={styles.storyText}>
              You left for {destination} with a universe full of questions. In
              this fictional journey, {formatYears(story.years)} pass on Earth
              while your spacecraft's clock tells a different story.
            </Text>
            <View style={styles.storyAgeGrid}>
              <View style={styles.storyAgeTile}>
                <Text style={styles.storyAgeLabel}>Earth partner</Text>
                <Text style={styles.storyAgeValue}>
                  {story.earthEnd.toFixed(2)}
                </Text>
                <Text style={styles.smallNote}>years old at reunion</Text>
              </View>
              <View style={styles.storyAgeTile}>
                <Text style={styles.storyAgeLabel}>Space traveller</Text>
                <Text style={styles.storyAgeValue}>
                  {story.travellerEnd.toFixed(2)}
                </Text>
                <Text style={styles.smallNote}>years old at reunion</Text>
              </View>
            </View>
            <Text style={styles.storyText}>
              The message waiting at home says: “I counted the nights by the
              stars you sent me. You counted the stars by the nights you
              crossed. Somehow, we both kept looking toward each other.”
            </Text>
            <Text style={styles.fictionBadge}>
              FICTIONAL TIME-DIFFERENCE SCENARIO
            </Text>
          </View>
        </>
      )}
      <Text style={styles.footer}>
        Horizon Explorer · Cosmic Love. Planet destination is for storytelling;
        the science calculation depends on speed and elapsed time, not the
        planet name alone.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  shell: {
    width: "100%",
    maxWidth: 1240,
    alignSelf: "center",
    paddingHorizontal: 18,
    paddingTop: 34,
    paddingBottom: 36,
    gap: 18,
  },
  hero: { alignItems: "center", paddingVertical: 16, gap: 8 },
  heartBadge: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#25132C",
    borderWidth: 1,
    borderColor: "#66345C",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 5,
  },
  eyebrow: {
    color: Colors.accent,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 2,
    textAlign: "center",
  },
  title: {
    color: Colors.text,
    fontSize: 32,
    fontWeight: "900",
    letterSpacing: -0.7,
  },
  subtitle: {
    color: Colors.subText,
    fontSize: 14,
    textAlign: "center",
    lineHeight: 22,
  },
  modePills: { alignSelf: "center", width: "100%", maxWidth: 460 },
  pills: { flexDirection: "row", flexWrap: "wrap", gap: 7 },
  pill: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.backgroundElevated,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  pillActive: { borderColor: Colors.accent, backgroundColor: "#103047" },
  pillText: { color: Colors.subText, fontSize: 12, fontWeight: "700" },
  pillTextActive: { color: Colors.text },
  card: {
    backgroundColor: Colors.card,
    borderColor: Colors.border,
    borderWidth: 1,
    borderRadius: 22,
    padding: 18,
    gap: 12,
  },
  sectionEyebrow: {
    color: Colors.accent,
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1.6,
  },
  sectionTitle: {
    color: Colors.text,
    fontSize: 21,
    fontWeight: "900",
    letterSpacing: -0.4,
  },
  body: { color: "#C3CDDF", fontSize: 13, lineHeight: 21 },
  twoColumns: { flexDirection: "row", flexWrap: "wrap", gap: 12 },
  personCard: {
    flexGrow: 1,
    flexBasis: 220,
    backgroundColor: Colors.backgroundElevated,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 16,
    padding: 14,
    gap: 8,
  },
  personTitle: { color: Colors.text, fontSize: 15, fontWeight: "800" },
  fieldWrap: { gap: 6, flex: 1 },
  flexField: { flex: 1, minWidth: 200, gap: 6 },
  fieldLabel: {
    color: Colors.subText,
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 0.5,
    marginTop: 3,
  },
  input: {
    minHeight: 44,
    borderRadius: 11,
    paddingHorizontal: 12,
    color: Colors.text,
    backgroundColor: "#070D1D",
    borderWidth: 1,
    borderColor: "#2A3A59",
    fontSize: 15,
  },
  smallNote: { color: Colors.muted, fontSize: 11, lineHeight: 17 },
  destinationRow: { gap: 8, paddingVertical: 4 },
  destination: {
    minWidth: 78,
    alignItems: "center",
    gap: 5,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.backgroundElevated,
  },
  destinationActive: {
    borderColor: Colors.secondary,
    backgroundColor: "#21183D",
  },
  destinationEmoji: { fontSize: 19, color: Colors.text },
  destinationText: { color: Colors.subText, fontSize: 11, fontWeight: "700" },
  destinationTextActive: { color: "#E9D5FF" },
  speedPanel: {
    padding: 14,
    gap: 12,
    borderRadius: 16,
    backgroundColor: "#091326",
    borderColor: Colors.border,
    borderWidth: 1,
  },
  speedPanelHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
  },
  speedPanelTitle: {
    color: Colors.subText,
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1.1,
  },
  speedReadout: { color: Colors.accent, fontSize: 16, fontWeight: "900" },
  speedTrack: {
    height: 8,
    borderRadius: 99,
    backgroundColor: "#26334D",
    justifyContent: "center",
    marginVertical: 5,
  },
  speedTrackFill: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    borderRadius: 99,
    backgroundColor: Colors.accent,
  },
  speedThumb: {
    position: "absolute",
    width: 16,
    height: 16,
    borderRadius: 8,
    marginLeft: -8,
    backgroundColor: Colors.text,
    borderWidth: 3,
    borderColor: Colors.accent,
  },
  speedPresets: { flexDirection: "row", flexWrap: "wrap", gap: 7 },
  speedPreset: {
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.backgroundElevated,
    borderRadius: 9,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  speedPresetActive: { borderColor: Colors.accent, backgroundColor: "#103047" },
  speedPresetText: { color: Colors.subText, fontSize: 11, fontWeight: "800" },
  speedPresetTextActive: { color: Colors.text },
  graphCard: {
    padding: 14,
    gap: 13,
    borderRadius: 16,
    backgroundColor: "#091326",
    borderWidth: 1,
    borderColor: Colors.border,
  },
  graphRow: { gap: 7 },
  graphLabelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  graphLabel: { color: Colors.text, fontSize: 12, fontWeight: "800" },
  graphValue: { color: Colors.subText, fontSize: 11, fontWeight: "700" },
  graphTrack: {
    height: 10,
    borderRadius: 99,
    overflow: "hidden",
    backgroundColor: "#26334D",
  },
  graphEarth: { height: 10, borderRadius: 99, backgroundColor: Colors.accent },
  graphTraveller: {
    height: 10,
    borderRadius: 99,
    backgroundColor: Colors.secondary,
  },
  graphLegend: { flexDirection: "row", gap: 16, flexWrap: "wrap" },
  legendItem: { flexDirection: "row", alignItems: "center", gap: 6 },
  legendDot: { width: 7, height: 7, borderRadius: 4 },
  formulaCard: {
    padding: 14,
    gap: 8,
    borderRadius: 15,
    backgroundColor: "#0B1B2B",
    borderColor: "#1D526B",
    borderWidth: 1,
  },
  formulaTitle: { color: Colors.accent, fontSize: 12, fontWeight: "900" },
  formula: {
    color: Colors.text,
    fontSize: 15,
    fontWeight: "700",
    lineHeight: 24,
  },
  resultsCard: {
    backgroundColor: "#0D172B",
    borderColor: "#245B83",
    borderWidth: 1,
    borderRadius: 22,
    padding: 18,
    gap: 14,
  },
  resultRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 10,
  },
  resultIdentity: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    flex: 1,
  },
  dot: { width: 9, height: 9, borderRadius: 5 },
  resultLabel: { color: Colors.text, fontSize: 13, fontWeight: "800" },
  resultSub: { color: Colors.subText, fontSize: 11, marginTop: 3 },
  resultAge: { color: Colors.text, fontSize: 18, fontWeight: "900" },
  barTrack: {
    height: 8,
    borderRadius: 99,
    overflow: "hidden",
    backgroundColor: "#25314A",
  },
  barEarth: { height: 8, borderRadius: 99, backgroundColor: Colors.accent },
  barTraveller: {
    height: 8,
    borderRadius: 99,
    backgroundColor: Colors.secondary,
  },
  differenceBox: {
    flexDirection: "row",
    gap: 12,
    padding: 14,
    borderRadius: 16,
    backgroundColor: "#21132B",
    borderWidth: 1,
    borderColor: "#5D315B",
    alignItems: "flex-start",
  },
  differenceText: { flex: 1, gap: 4 },
  differenceValue: { color: "#F5D0FE", fontSize: 20, fontWeight: "900" },
  table: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    overflow: "hidden",
  },
  tableRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    paddingVertical: 11,
    paddingHorizontal: 9,
    gap: 5,
  },
  tableHeader: { backgroundColor: "#16213B" },
  tableCell: { flex: 1, color: "#CBD5E1", fontSize: 10, lineHeight: 16 },
  tableHeadText: { color: Colors.text, fontWeight: "900" },
  emotionalLine: {
    color: "#C4B5FD",
    fontSize: 13,
    fontStyle: "italic",
    textAlign: "center",
    lineHeight: 22,
    paddingTop: 4,
  },
  storyCard: {
    backgroundColor: "#17102A",
    borderWidth: 1,
    borderColor: "#7543A8",
    borderRadius: 22,
    padding: 20,
    gap: 13,
  },
  storyEyebrow: {
    color: "#D8B4FE",
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1.5,
  },
  storyTitle: { color: "#F5D0FE", fontSize: 23, fontWeight: "900" },
  storyText: { color: "#E9D5FF", fontSize: 14, lineHeight: 24 },
  storyAgeGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  storyAgeTile: {
    flexGrow: 1,
    flexBasis: 130,
    backgroundColor: "#21183D",
    borderWidth: 1,
    borderColor: "#543576",
    borderRadius: 15,
    padding: 13,
    gap: 5,
  },
  storyAgeLabel: { color: "#D8B4FE", fontSize: 11, fontWeight: "800" },
  storyAgeValue: { color: Colors.text, fontSize: 28, fontWeight: "900" },
  fictionBadge: {
    alignSelf: "flex-start",
    overflow: "hidden",
    color: "#F0ABFC",
    backgroundColor: "#3A1E49",
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 0.7,
    paddingVertical: 7,
    paddingHorizontal: 10,
    borderRadius: 7,
  },
  footer: {
    color: Colors.muted,
    fontSize: 10,
    lineHeight: 17,
    textAlign: "center",
    paddingHorizontal: 10,
  },
});
