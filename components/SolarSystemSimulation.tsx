import React, { useEffect, useRef, useState } from "react";

import { Dimensions, Pressable, StyleSheet, Text, View } from "react-native";
import { router } from "expo-router";

const { width } = Dimensions.get("window");

const isDesktop = width >= 700;

const SCALE = isDesktop ? 1.25 : 1;

// Planet data

const planets = [

  {

    name: "Mercury",

    color: "#A8A29E",

    size: 10,

    orbit: 65,

    duration: 4000,

    spin: 2500,

  },

  {

    name: "Venus",

    color: "#E7B873",

    size: 14,

    orbit: 90,

    duration: 6000,

    spin: 3500,

  },

  {

    name: "Earth",

    color: "#38BDF8",

    size: 16,

    orbit: 115,

    duration: 8000,

    spin: 2200,

  },

  {

    name: "Mars",

    color: "#F97316",

    size: 14,

    orbit: 140,

    duration: 10000,

    spin: 2800,

  },

  {

    name: "Jupiter",

    color: "#D6A77A",

    size: 25,

    orbit: 170,

    duration: 14000,

    spin: 1800,

  },

  {

    name: "Saturn",

    color: "#E5C07B",

    size: 23,

    orbit: 205,

    duration: 17000,

    spin: 2100,

  },

  {

    name: "Uranus",

    color: "#67E8F9",

    size: 19,

    orbit: 240,

    duration: 20000,

    spin: 3200,

  },

  {

    name: "Neptune",

    color: "#60A5FA",

    size: 19,

    orbit: 275,

    duration: 23000,

    spin: 3000,

  },

];

// Background stars

const stars = [

  { x: "8%", y: "12%", size: 2 },

  { x: "18%", y: "28%", size: 3 },

  { x: "82%", y: "14%", size: 2 },

  { x: "92%", y: "32%", size: 2 },

  { x: "12%", y: "68%", size: 2 },

  { x: "88%", y: "72%", size: 3 },

  { x: "24%", y: "86%", size: 2 },

  { x: "74%", y: "90%", size: 2 },

  { x: "48%", y: "10%", size: 2 },

  { x: "65%", y: "24%", size: 2 },

  { x: "35%", y: "18%", size: 3 },

  { x: "6%", y: "46%", size: 2 },

  { x: "95%", y: "55%", size: 2 },

  { x: "30%", y: "78%", size: 2 },

  { x: "70%", y: "62%", size: 2 },

  { x: "55%", y: "94%", size: 3 },

];

export default function SolarSystemSimulation() {

  return (

    <View style={styles.container}>

      {/* Header */}

      <Text style={styles.title}>Solar System</Text>

      <Text style={styles.subtitle}>A Love Story of the Universe 🌌❤️</Text>

      {/* Simulation area */}

      <View style={styles.space}>

        {/* Background starfield */}

        {stars.map((star, index) => (

          <View

            key={`star-${index}`}

            pointerEvents="none"

            style={[

              styles.star,

              {

                left: star.x as `${number}%`,

                top: star.y as `${number}%`,

                width: star.size,

                height: star.size,

                borderRadius: star.size / 2,

              },

            ]}

          />

        ))}

        {/* Fixed orbital paths */}

        {planets.map((planet) => {

          const orbit = planet.orbit * SCALE;

          return (

            <View

              key={`orbit-${planet.name}`}

              pointerEvents="none"

              style={[

                styles.orbit,

                {

                  width: orbit * 2,

                  height: orbit * 2,

                  borderRadius: orbit,

                  marginLeft: -orbit,

                  marginTop: -orbit,

                },

              ]}

            />

          );

        })}

        {/* Layered Sun */}

        <View pointerEvents="none" style={styles.sunGlow}>

          <View style={styles.sunCorona}>

            <View style={styles.sun}>

              <View style={styles.sunCore} />

              <View style={styles.sunHighlight} />

              <View style={styles.sunSpotOne} />

              <View style={styles.sunSpotTwo} />

            </View>

          </View>

        </View>

        {/* Orbiting and spinning planets */}

        {planets.map((planet) => (

          <OrbitPlanet

            key={planet.name}

            name={planet.name}

            color={planet.color}

            size={planet.size * SCALE}

            orbit={planet.orbit * SCALE}

            duration={planet.duration}

            spin={planet.spin}

          />

        ))}

      </View>

    </View>

  );

}

type OrbitPlanetProps = {

  name: string;

  color: string;

  size: number;

  orbit: number;

  duration: number;

  spin: number;

};

function OrbitPlanet({

  name,

  color,

  size,

  orbit,

  duration,

  spin,

}: OrbitPlanetProps) {

  // Orbital position and rotation angles

  const [angle, setAngle] = useState(0);

  const [spinAngle, setSpinAngle] = useState(0);

  const orbitFrame = useRef<number | null>(null);

  const spinFrame = useRef<number | null>(null);

  const orbitStart = useRef<number | null>(null);

  const spinStart = useRef<number | null>(null);

  // Continuous orbital movement

  useEffect(() => {

    let active = true;

    const animateOrbit = (timestamp: number) => {

      if (!active) return;

      if (orbitStart.current === null) {

        orbitStart.current = timestamp;

      }

      const elapsed = timestamp - orbitStart.current;

      setAngle(((elapsed % duration) / duration) * Math.PI * 2);

      orbitFrame.current = requestAnimationFrame(animateOrbit);

    };

    orbitFrame.current = requestAnimationFrame(animateOrbit);

    return () => {

      active = false;

      if (orbitFrame.current !== null) {

        cancelAnimationFrame(orbitFrame.current);

      }

      orbitStart.current = null;

    };

  }, [duration]);

  // Independent rotation of each planet

  useEffect(() => {

    let active = true;

    const animateSpin = (timestamp: number) => {

      if (!active) return;

      if (spinStart.current === null) {

        spinStart.current = timestamp;

      }

      const elapsed = timestamp - spinStart.current;

      setSpinAngle(((elapsed % spin) / spin) * 360);

      spinFrame.current = requestAnimationFrame(animateSpin);

    };

    spinFrame.current = requestAnimationFrame(animateSpin);

    return () => {

      active = false;

      if (spinFrame.current !== null) {

        cancelAnimationFrame(spinFrame.current);

      }

      spinStart.current = null;

    };

  }, [spin]);

  // Circular orbital coordinates

  const x = Math.cos(angle) * orbit;

  const y = Math.sin(angle) * orbit;

  return (

    <Pressable
      onPress={() => {
        router.push({
          pathname: "/planet/[id]",
          params: { id: name },
        });
      }}
      accessibilityRole="button"
      accessibilityLabel={`Explore ${name}`}

      style={[

        styles.planetWrapper,

        {

          left: "50%",

          top: "50%",

          marginLeft: -size / 2 + x,

          marginTop: -size / 2 + y,

        },

      ]}

    >

      {/* Planet glow */}

      <View

        pointerEvents="none"

        style={[

          styles.planetGlow,

          {

            width: size * 2.5,

            height: size * 2.5,

            borderRadius: size * 1.25,

            backgroundColor: color,

            opacity: 0.09,

            marginLeft: -size * 0.75,

            marginTop: -size * 0.75,

          },

        ]}

      />

      {/* Spinning planet surface */}

      <View

        style={[

          styles.planet,

          {

            width: size,

            height: size,

            borderRadius: size / 2,

            backgroundColor: color,

            transform: [{ rotate: `${spinAngle}deg` }],

          },

        ]}

      >

        {/* Shaded side */}

        <View

          style={[

            styles.planetShade,

            {

              width: size * 0.65,

              height: size * 0.9,

              borderRadius: size,

            },

          ]}

        />

        {/* Surface detail */}

        <View

          style={[

            styles.planetSurfaceDetail,

            {

              width: size * 0.55,

              height: Math.max(2, size * 0.16),

              borderRadius: size,

              top: size * 0.3,

            },

          ]}

        />

      </View>

      {/* Upright planet label */}

      <Text style={[styles.planetName, { top: size + 7 }]}>{name}</Text>

    </Pressable>

  );

}

const styles = StyleSheet.create({

  container: {

    marginTop: 35,

    marginBottom: 35,

    backgroundColor: "#080B18",

    borderRadius: 30,

    paddingVertical: 30,

    overflow: "hidden",

  },

  title: {

    color: "#FFFFFF",

    fontSize: isDesktop ? 34 : 28,

    fontWeight: "bold",

    textAlign: "center",

  },

  subtitle: {

    color: "#94A3B8",

    fontSize: isDesktop ? 17 : 15,

    textAlign: "center",

    marginTop: 8,

  },

  // Simulation canvas

  space: {

    width: width - 40,

    height: isDesktop ? 720 : 540,

    marginTop: 35,

    position: "relative",

    alignItems: "center",

    justifyContent: "center",

  },

  // Background stars

  star: {

    position: "absolute",

    backgroundColor: "#FFFFFF",

    opacity: 0.65,

    shadowColor: "#93C5FD",

    shadowOpacity: 0.8,

    shadowRadius: 5,

    elevation: 2,

  },

  // Orbital paths

  orbit: {

    position: "absolute",

    left: "50%",

    top: "50%",

    borderWidth: 1,

    borderColor: "rgba(148,163,184,0.16)",

  },

  // Sun outer glow

  sunGlow: {

    position: "absolute",

    width: isDesktop ? 170 : 130,

    height: isDesktop ? 170 : 130,

    borderRadius: isDesktop ? 85 : 65,

    backgroundColor: "rgba(250,204,21,0.045)",

    alignItems: "center",

    justifyContent: "center",

    shadowColor: "#FACC15",

    shadowOpacity: 0.7,

    shadowRadius: 38,

    shadowOffset: { width: 0, height: 0 },

    elevation: 14,

  },

  // Sun corona

  sunCorona: {

    width: "78%",

    height: "78%",

    borderRadius: 100,

    alignItems: "center",

    justifyContent: "center",

    borderWidth: 2,

    borderColor: "rgba(251,191,36,0.2)",

    backgroundColor: "rgba(245,158,11,0.08)",

  },

  // Sun body

  sun: {

    width: "72%",

    height: "72%",

    borderRadius: 100,

    backgroundColor: "#FACC15",

    alignItems: "center",

    justifyContent: "center",

    overflow: "hidden",

    shadowColor: "#F59E0B",

    shadowOpacity: 0.8,

    shadowRadius: 22,

    shadowOffset: { width: 0, height: 0 },

    elevation: 12,

  },

  sunCore: {

    width: "72%",

    height: "72%",

    borderRadius: 100,

    backgroundColor: "#FDBA22",

    borderWidth: 2,

    borderColor: "rgba(255,245,157,0.8)",

  },

  sunHighlight: {

    position: "absolute",

    width: "35%",

    height: "16%",

    borderRadius: 100,

    top: "19%",

    left: "15%",

    backgroundColor: "rgba(255,255,210,0.45)",

    transform: [{ rotate: "-30deg" }],

  },

  sunSpotOne: {

    position: "absolute",

    width: "12%",

    height: "8%",

    borderRadius: 100,

    top: "57%",

    left: "18%",

    backgroundColor: "rgba(217,119,6,0.3)",

  },

  sunSpotTwo: {

    position: "absolute",

    width: "9%",

    height: "9%",

    borderRadius: 100,

    top: "30%",

    right: "17%",

    backgroundColor: "rgba(217,119,6,0.25)",

  },

  // Planet positioning

  planetWrapper: {

    position: "absolute",

    alignItems: "center",

    justifyContent: "center",

  },

  // Planet surface

  planet: {

    position: "absolute",

    overflow: "hidden",

    alignItems: "center",

    justifyContent: "center",

    shadowColor: "#FFFFFF",

    shadowOpacity: 0.35,

    shadowRadius: 8,

    shadowOffset: { width: 0, height: 0 },

    elevation: 5,

    zIndex: 2,

  },

  // Shaded planet surface

  planetShade: {

    position: "absolute",

    right: "-12%",

    top: "5%",

    backgroundColor: "rgba(0,0,0,0.2)",

  },

  // Surface highlight

  planetSurfaceDetail: {

    position: "absolute",

    left: "12%",

    backgroundColor: "rgba(255,255,255,0.16)",

  },

  // Planet glow

  planetGlow: {

    position: "absolute",

  },

  // Planet labels remain upright

  planetName: {

    position: "absolute",

    color: "#CBD5E1",

    fontSize: isDesktop ? 10 : 8,

    fontWeight: "500",

    zIndex: 4,

    ...({ whiteSpace: "nowrap" } as any),

  },

});
