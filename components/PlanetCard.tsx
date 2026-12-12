import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { Colors } from "../constants/colors";

type PlanetCardProps = {
  name: string;
  image: any;
  distance: string;
};

const planetNumbers: Record<string, string> = {
  Mercury: "01",
  Venus: "02",
  Earth: "03",
  Mars: "04",
  Jupiter: "05",
  Saturn: "06",
  Uranus: "07",
  Neptune: "08",
};

const planetColors: Record<string, string> = {
  Mercury: "#B6B4B0",
  Venus: "#E7B873",
  Earth: "#38BDF8",
  Mars: "#FB8057",
  Jupiter: "#D6A77A",
  Saturn: "#F2D28B",
  Uranus: "#67E8F9",
  Neptune: "#818CF8",
};

export default function PlanetCard({ name, image, distance }: PlanetCardProps) {
  const navigateToPlanet = () => {
    router.push({
      pathname: "/planet/[id]",
      params: { id: name },
    });
  };

  const accent = planetColors[name] ?? Colors.accent;
  const number = planetNumbers[name] ?? "✦";

  return (
    <TouchableOpacity
      activeOpacity={0.88}
      style={[styles.card, { borderColor: Colors.border }]}
      onPress={navigateToPlanet}
      accessibilityRole="button"
      accessibilityLabel={`Explore ${name}`}
    >
      {/* Atmospheric glow */}
      <View
        pointerEvents="none"
        style={[styles.glow, { backgroundColor: accent }]}
      />

      <View style={styles.topRow}>
        <View style={styles.numberBadge}>
          <Text style={styles.numberText}>{number}</Text>
        </View>

        <View style={[styles.statusDot, { backgroundColor: accent }]} />
      </View>

      {/* Planet image */}
      <View style={styles.imageContainer}>
        <View
          pointerEvents="none"
          style={[styles.imageGlow, { backgroundColor: accent }]}
        />

        <Image source={image} style={styles.image} resizeMode="contain" />
      </View>

      {/* Planet information */}
      <View style={styles.info}>
        <Text style={styles.eyebrow}>CELESTIAL BODY</Text>

        <Text style={styles.title} numberOfLines={1}>
          {name}
        </Text>

        <View style={styles.divider} />

        <Text style={styles.distanceLabel}>DISTANCE FROM SUN</Text>

        <Text style={styles.distance} numberOfLines={2}>
          {distance}
        </Text>
      </View>

      {/* Explore action */}
      <View style={styles.button}>
        <Text style={styles.buttonText}>Explore</Text>

        <Ionicons name="arrow-forward" size={16} color={Colors.accent} />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 190,
    minHeight: 320,
    backgroundColor: Colors.card,
    borderRadius: 24,
    padding: 16,
    marginRight: 14,
    overflow: "hidden",
    borderWidth: 1,
  },

  glow: {
    position: "absolute",
    width: 145,
    height: 145,
    borderRadius: 100,
    top: -75,
    right: -55,
    opacity: 0.13,
  },

  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  numberBadge: {
    backgroundColor: Colors.backgroundElevated,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 9,
    paddingHorizontal: 9,
    paddingVertical: 5,
  },

  numberText: {
    color: Colors.subText,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1,
  },

  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },

  imageContainer: {
    height: 130,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 4,
    marginBottom: 8,
  },

  imageGlow: {
    position: "absolute",
    width: 82,
    height: 82,
    borderRadius: 50,
    opacity: 0.12,
  },

  image: {
    width: 112,
    height: 112,
  },

  info: {
    flex: 1,
  },

  eyebrow: {
    color: Colors.accent,
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 1.4,
  },

  title: {
    color: Colors.text,
    fontSize: 23,
    fontWeight: "800",
    marginTop: 5,
    letterSpacing: -0.4,
  },

  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginTop: 11,
    marginBottom: 10,
  },

  distanceLabel: {
    color: Colors.muted,
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 1,
  },

  distance: {
    color: Colors.subText,
    fontSize: 12,
    fontWeight: "600",
    marginTop: 5,
    marginBottom: 12,
  },

  button: {
    minHeight: 42,
    backgroundColor: Colors.backgroundElevated,
    borderWidth: 1,
    borderColor: Colors.borderGlow,
    paddingHorizontal: 12,
    borderRadius: 13,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  buttonText: {
    color: Colors.text,
    fontSize: 12,
    fontWeight: "700",
  },
});
