import { useVideoPlayer, VideoView } from "expo-video";
import React, { useEffect } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { Colors } from "../constants/colors";

export default function HeroCard() {
  const player = useVideoPlayer(
    require("../assets/videos/space.mp4"),
    (player) => {
      player.loop = true;
      player.muted = true;
    },
  );

  // Preserve the existing looping, muted video behavior.
  useEffect(() => {
    player.loop = true;
    player.muted = true;
    player.play();

    return () => {
      player.pause();
    };
  }, [player]);

  return (
    <View style={styles.container}>
      {/* Background video */}
      <VideoView
        player={player}
        style={styles.video}
        contentFit="cover"
        nativeControls={false}
      />

      {/* Cinematic overlays */}
      <View style={styles.baseOverlay} />
      <View style={styles.leftOverlay} />
      <View style={styles.bottomOverlay} />

      {/* Hero content */}
      <View style={styles.content}>
        <View style={styles.eyebrow}>
          <View style={styles.eyebrowDot} />
          <Text style={styles.eyebrowText}>YOUR UNIVERSE AWAITS</Text>
        </View>

        <Text style={styles.small}>🚀 HORIZON EXPLORER</Text>

        <Text style={styles.title}>
          Explore{"\n"}
          <Text style={styles.titleAccent}>The Universe.</Text>
        </Text>

        <Text style={styles.description}>
          Discover distant worlds, magnificent galaxies
          {"\n"}
          and the mysteries beyond the stars.
        </Text>

        {/* Existing button retained; no new navigation behavior */}
        <TouchableOpacity
          style={styles.button}
          activeOpacity={0.8}
          accessibilityRole="button"
          accessibilityLabel="Begin Mission"
        >
          <Text style={styles.buttonText}>Begin Mission</Text>

          <Text style={styles.buttonArrow}>↗</Text>
        </TouchableOpacity>

        <View style={styles.footer}>
          <View style={styles.footerLine} />
          <Text style={styles.footerText}>BEYOND THE ORDINARY</Text>
        </View>
      </View>

      {/* Decorative corner accents */}
      <View style={styles.topAccent} />
      <View style={styles.bottomAccent} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 360,
    borderRadius: 26,
    marginBottom: 25,
    overflow: "hidden",
    position: "relative",
    backgroundColor: Colors.backgroundSecondary,
    borderWidth: 1,
    borderColor: Colors.border,
  },

  video: {
    ...StyleSheet.absoluteFillObject,
    width: "100%",
    height: "100%",
  },

  baseOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(5, 8, 22, 0.30)",
  },

  leftOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(5, 8, 22, 0.42)",
  },

  bottomOverlay: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 110,
    backgroundColor: "rgba(5, 8, 22, 0.30)",
  },

  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 24,
    justifyContent: "center",
    zIndex: 2,
  },

  eyebrow: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(34, 211, 238, 0.35)",
    backgroundColor: "rgba(5, 8, 22, 0.55)",
    marginBottom: 17,
  },

  eyebrowDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.accent,
    marginRight: 8,
  },

  eyebrowText: {
    color: Colors.accent,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.6,
  },

  small: {
    color: "#E0E7FF",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 2,
    marginBottom: 9,
  },

  title: {
    fontSize: 35,
    lineHeight: 42,
    fontWeight: "900",
    color: "#FFFFFF",
    letterSpacing: -1,
  },

  titleAccent: {
    color: "#A5F3FC",
  },

  description: {
    color: "#E2E8F0",
    marginTop: 13,
    marginBottom: 20,
    fontSize: 13,
    lineHeight: 21,
  },

  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "flex-start",
    backgroundColor: "#FFFFFF",
    paddingVertical: 13,
    paddingHorizontal: 18,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#BAE6FD",
  },

  buttonText: {
    fontWeight: "800",
    color: "#172554",
    fontSize: 13,
  },

  buttonArrow: {
    color: "#2563EB",
    fontSize: 17,
    fontWeight: "800",
    marginLeft: 12,
  },

  footer: {
    position: "absolute",
    right: 0,
    bottom: 2,
    flexDirection: "row",
    alignItems: "center",
  },

  footerLine: {
    width: 22,
    height: 1,
    backgroundColor: Colors.accent,
    marginRight: 8,
  },

  footerText: {
    color: "rgba(226, 232, 240, 0.75)",
    fontSize: 8,
    fontWeight: "700",
    letterSpacing: 1.4,
  },

  topAccent: {
    position: "absolute",
    top: 0,
    left: 24,
    width: 46,
    height: 2,
    backgroundColor: Colors.accent,
  },

  bottomAccent: {
    position: "absolute",
    bottom: 0,
    right: 24,
    width: 46,
    height: 2,
    backgroundColor: Colors.secondary,
  },
});
