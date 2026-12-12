import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Head from "expo-router/head";

import {
  AppState,
  Linking,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from "react-native";

import CosmicLove from "../../components/CosmicLove";

import HeroCard from "../../components/HeroCard";

import NasaDailyDiscovery from "../../components/NasaDailyDiscovery";

import PlanetCard from "../../components/PlanetCard";

import SolarSystemSimulation from "../../components/SolarSystemSimulation";

import { Colors } from "../../constants/colors";

import { planets } from "../../constants/planets";

function getTimeGreeting(date: Date) {
  const hour = date.getHours();

  if (hour >= 5 && hour < 12) return "Good Morning";
  if (hour >= 12 && hour < 17) return "Good Afternoon";
  if (hour >= 17 && hour < 21) return "Good Evening";
  return "Good Night";
}

export default function Home() {
  const { width } = useWindowDimensions();

  const isDesktop = width >= 1100;

  const scrollRef = useRef<ScrollView>(null);

  const planetY = useRef(0);

  const solarY = useRef(0);

  const nasaY = useRef(0);

  const [sidebarVisible, setSidebarVisible] = useState(true);
  const [userName, setUserName] = useState("");
  const [nameLoaded, setNameLoaded] = useState(false);
  const [currentTime, setCurrentTime] = useState(() => new Date());

  // Use the device's local time zone. Refresh every minute and on app resume.
  useEffect(() => {
    const refreshTime = () => setCurrentTime(new Date());
    const timer = setInterval(refreshTime, 60_000);
    const appStateSubscription = AppState.addEventListener(
      "change",
      (state) => {
        if (state === "active") refreshTime();
      },
    );

    return () => {
      clearInterval(timer);
      appStateSubscription.remove();
    };
  }, []);

  // Load the saved name once when the screen mounts.
  useEffect(() => {
    let isMounted = true;

    const loadSavedName = async () => {
      try {
        const savedName = await AsyncStorage.getItem(
          "horizonExplorer.userName",
        );
        if (isMounted && savedName !== null) {
          setUserName(savedName);
        }
      } catch (error) {
        console.warn("Could not load the saved name.", error);
      } finally {
        if (isMounted) setNameLoaded(true);
      }
    };

    loadSavedName();

    return () => {
      isMounted = false;
    };
  }, []);

  // Save changes only after the initial stored name has finished loading.
  useEffect(() => {
    if (!nameLoaded) return;

    const saveName = async () => {
      try {
        const cleanedName = userName.trim();
        if (cleanedName) {
          await AsyncStorage.setItem("horizonExplorer.userName", cleanedName);
        } else {
          await AsyncStorage.removeItem("horizonExplorer.userName");
        }
      } catch (error) {
        console.warn("Could not save the name on this device.", error);
      }
    };

    saveName();
  }, [userName, nameLoaded]);

  const [searchQuery, setSearchQuery] = useState("");

  const [favorites, setFavorites] = useState<string[]>([]);

  const [showFavorites, setShowFavorites] = useState(false);

  const filteredPlanets = useMemo(
    () =>
      planets.filter((planet) => {
        const matchesName = planet.name

          .toLowerCase()

          .includes(searchQuery.trim().toLowerCase());

        return (
          matchesName && (!showFavorites || favorites.includes(planet.name))
        );
      }),

    [searchQuery, showFavorites, favorites],
  );

  const toggleFavorite = (name: string) => {
    setFavorites((current) =>
      current.includes(name)
        ? current.filter((item) => item !== name)
        : [...current, name],
    );
  };

  const goTo = (position: number) => {
    scrollRef.current?.scrollTo({
      y: Math.max(0, position - 12),

      animated: true,
    });
  };

  const toggleSidebar = () => {
    setSidebarVisible((visible) => !visible);
  };

  const sidebar = (
    <View style={[styles.sidebar, isDesktop && styles.desktopSidebar]}>
      <View style={styles.brandRow}>
        <View style={styles.statusDot} />

        <Text style={styles.brand}>HORIZON</Text>

        <Text style={styles.brandSecondary}>EXPLORER</Text>
      </View>

      <View style={styles.sidebarHero}>
        <View style={styles.orbitDecoration}>
          <View style={styles.orbitRing} />

          <View style={styles.orbitRingInner} />

          <View style={styles.orbitPlanet} />

          <View style={styles.orbitMoon} />
        </View>

        <Text style={styles.sidebarEyebrow}>MISSION CONTROL</Text>

        <Text style={styles.sidebarTitle}>Explore the Cosmos</Text>

        <Text style={styles.sidebarDescription}>
          Your personal gateway to the universe.
        </Text>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{planets.length}</Text>

          <Text style={styles.statLabel}>PLANETS</Text>
        </View>

        <View style={styles.statDivider} />

        <View style={styles.stat}>
          <Text style={styles.statValue}>{favorites.length}</Text>

          <Text style={styles.statLabel}>FAVORITES</Text>
        </View>
      </View>

      <Text style={styles.navHeading}>NAVIGATION</Text>

      <Pressable
        style={styles.navItem}
        onPress={() => {
          setShowFavorites(false);

          setSearchQuery("");

          goTo(planetY.current);
        }}
      >
        <View style={styles.navIcon}>
          <Ionicons name="planet-outline" size={20} color={Colors.accent} />
        </View>

        <View style={styles.navTextGroup}>
          <Text style={styles.navTitle}>Explore Planets</Text>

          <Text style={styles.navSubtitle}>Eight unique worlds</Text>
        </View>

        <Ionicons name="chevron-forward" size={17} color={Colors.muted} />
      </Pressable>

      <Pressable style={styles.navItem} onPress={() => goTo(solarY.current)}>
        <View style={styles.navIcon}>
          <Ionicons
            name="sync-outline"
            size={20}
            color={Colors.accentSecondary}
          />
        </View>

        <View style={styles.navTextGroup}>
          <Text style={styles.navTitle}>Solar System</Text>

          <Text style={styles.navSubtitle}>Explore in motion</Text>
        </View>

        <Ionicons name="chevron-forward" size={17} color={Colors.muted} />
      </Pressable>

      <Pressable
        style={styles.navItem}
        onPress={() => {
          setShowFavorites(true);

          setSearchQuery("");

          goTo(planetY.current);
        }}
      >
        <View style={styles.navIcon}>
          <Ionicons
            name="heart-outline"
            size={20}
            color={Colors.accentSecondary}
          />
        </View>

        <View style={styles.navTextGroup}>
          <Text style={styles.navTitle}>My Favorites</Text>

          <Text style={styles.navSubtitle}>
            {favorites.length} saved worlds
          </Text>
        </View>

        <Ionicons name="chevron-forward" size={17} color={Colors.muted} />
      </Pressable>

      <Pressable style={styles.navItem} onPress={() => goTo(nasaY.current)}>
        <View style={styles.navIcon}>
          <Ionicons name="telescope-outline" size={20} color={Colors.primary} />
        </View>

        <View style={styles.navTextGroup}>
          <Text style={styles.navTitle}>NASA Discovery</Text>

          <Text style={styles.navSubtitle}>Space picture of the day</Text>
        </View>

        <Ionicons name="chevron-forward" size={17} color={Colors.muted} />
      </Pressable>

      <View style={styles.sidebarFooter}>
        <View style={styles.connectionRow}>
          <View style={styles.connectionDot} />

          <Text style={styles.connectionText}>READY FOR EXPLORATION</Text>
        </View>

        <Text style={styles.sidebarFooterText}>
          Somewhere between stardust and infinity ✦
        </Text>
      </View>
    </View>
  );

  const sidebarToggle = (
    <View style={styles.toolbar}>
      <Pressable
        onPress={toggleSidebar}
        style={styles.sidebarToggle}
        accessibilityRole="button"
        accessibilityLabel={sidebarVisible ? "Hide sidebar" : "Show sidebar"}
      >
        <Ionicons
          name={sidebarVisible ? "menu-outline" : "menu"}
          size={22}
          color={Colors.accent}
        />
      </Pressable>

      <View style={styles.toolbarBrand}>
        <Text style={styles.toolbarTitle}>HORIZON EXPLORER</Text>

        <Text style={styles.toolbarSubtitle}>BEYOND THE EVENT HORIZON</Text>
      </View>

      <View style={styles.toolbarStatus}>
        <View style={styles.connectionDot} />

        <Text style={styles.toolbarStatusText}>ONLINE</Text>
      </View>
    </View>
  );

  const mainContent = (
    <>
      <View style={styles.welcomeHeader}>
        <Text style={styles.welcomeEyebrow}>YOUR UNIVERSE AWAITS</Text>

        <Text style={styles.hello}>
          {getTimeGreeting(currentTime)}
          {userName.trim() ? `, ${userName.trim()}` : ""} 👋
        </Text>

        <TextInput
          style={styles.name}
          value={userName}
          onChangeText={setUserName}
          placeholder="What's your name?"
          placeholderTextColor={Colors.muted}
          autoCapitalize="words"
          autoCorrect={false}
          returnKeyType="done"
          maxLength={32}
          accessibilityLabel="Enter your name for a personalized greeting"
        />

        <Text style={styles.description}>
          Your journey through the universe starts here.
        </Text>

        <View style={styles.headerAccent} />
      </View>

      {/* Planet search */}

      <View style={styles.searchSection}>
        <View style={styles.searchHeader}>
          <Text style={styles.eyebrow}>YOUR NEXT DESTINATION</Text>

          {showFavorites && (
            <Pressable onPress={() => setShowFavorites(false)}>
              <Text style={styles.clearFilter}>SHOW ALL</Text>
            </Pressable>
          )}
        </View>

        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={20} color={Colors.accent} />

          <TextInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder={
              showFavorites
                ? "Search your favorite planets..."
                : "Search Mercury, Earth, Neptune..."
            }
            placeholderTextColor={Colors.muted}
            style={styles.searchInput}
            returnKeyType="search"
            autoCapitalize="none"
            autoCorrect={false}
            accessibilityLabel="Search planets"
          />

          {searchQuery.length > 0 && (
            <Pressable
              onPress={() => setSearchQuery("")}
              accessibilityLabel="Clear search"
            >
              <Ionicons name="close-circle" size={20} color={Colors.subText} />
            </Pressable>
          )}
        </View>
      </View>

      {/* Existing cinematic HeroCard */}

      <View style={styles.heroSection}>
        <HeroCard />
      </View>

      {/* Existing planet cards and favorites */}

      <View
        onLayout={(event) => {
          planetY.current = event.nativeEvent.layout.y;
        }}
      >
        <View style={styles.sectionHeader}>
          <View style={styles.sectionHeadingGroup}>
            <Text style={styles.eyebrow}>
              {showFavorites ? "YOUR COLLECTION" : "DISCOVER THE COSMOS"}
            </Text>

            <Text style={styles.sectionTitle}>
              {showFavorites ? "Favorite Planets" : "Featured Planets"}
            </Text>
          </View>

          <View style={styles.countBadge}>
            <Text style={styles.countText}>
              {filteredPlanets.length} WORLDS
            </Text>
          </View>
        </View>

        {filteredPlanets.length > 0 ? (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.planetContainer}
          >
            {filteredPlanets.map((planet) => (
              <View key={planet.name} style={styles.planetWrapper}>
                <PlanetCard
                  name={planet.name}
                  image={planet.image}
                  distance={planet.distance}
                />

                <Pressable
                  style={styles.favoriteButton}
                  onPress={() => toggleFavorite(planet.name)}
                  accessibilityRole="button"
                  accessibilityLabel={
                    favorites.includes(planet.name)
                      ? `Remove ${planet.name} from favorites`
                      : `Add ${planet.name} to favorites`
                  }
                >
                  <Ionicons
                    name={
                      favorites.includes(planet.name)
                        ? "heart"
                        : "heart-outline"
                    }
                    size={19}
                    color={
                      favorites.includes(planet.name)
                        ? Colors.error
                        : Colors.text
                    }
                  />
                </Pressable>
              </View>
            ))}
          </ScrollView>
        ) : (
          <View style={styles.emptyState}>
            <Ionicons name="planet-outline" size={32} color={Colors.accent} />

            <Text style={styles.emptyTitle}>
              {showFavorites ? "No favorites yet" : "No planets found"}
            </Text>

            <Text style={styles.emptySubtitle}>
              {showFavorites
                ? "Tap a planet's heart to save it here."
                : "Try searching for another planet."}
            </Text>

            {showFavorites && (
              <Pressable
                style={styles.resetButton}
                onPress={() => setShowFavorites(false)}
              >
                <Text style={styles.resetButtonText}>Explore planets</Text>
              </Pressable>
            )}
          </View>
        )}
      </View>

      {/* Existing Solar System Simulation */}

      <View
        style={styles.simulationSection}
        onLayout={(event) => {
          solarY.current = event.nativeEvent.layout.y;
        }}
      >
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.eyebrow}>EXPLORE IN MOTION</Text>

            <Text style={styles.sectionTitle}>Our Solar System</Text>
          </View>
        </View>

        <SolarSystemSimulation />

        <CosmicLove />
      </View>

      {/* Existing NASA Daily Discovery */}

      <View
        onLayout={(event) => {
          nasaY.current = event.nativeEvent.layout.y;
        }}
      >
        <NasaDailyDiscovery />
      </View>

      {/* Cosmic Creator Card */}
      <View style={styles.creatorCard}>
        <View style={styles.creatorTop}>
          <View style={styles.creatorAvatar}>
            <Ionicons name="planet-outline" size={32} color={Colors.accent} />
            <View style={styles.creatorAvatarDot} />
          </View>

          <View style={styles.creatorIdentity}>
            <Text style={styles.creatorEyebrow}>
              THE MIND BEHIND THE MISSION
            </Text>
            <Text style={styles.creatorName}>Mohamed Kamil</Text>
            <Text style={styles.creatorRole}>Creator of Horizon Explorer</Text>
          </View>
        </View>

        <Text style={styles.creatorBio}>
          A journey beyond the stars, built from curiosity, code, and a passion
          for exploring the unknown.
        </Text>

        <View style={styles.creatorTechRow}>
          <View style={styles.creatorTechChip}>
            <Text style={styles.creatorTechText}>React Native</Text>
          </View>
          <View style={styles.creatorTechChip}>
            <Text style={styles.creatorTechText}>Expo</Text>
          </View>
          <View style={styles.creatorTechChip}>
            <Text style={styles.creatorTechText}>TypeScript</Text>
          </View>
          <View style={styles.creatorTechChip}>
            <Text style={styles.creatorTechText}>NASA Data</Text>
          </View>
        </View>

        <View style={styles.creatorSocialRow}>
          <Pressable
            style={styles.creatorSocialButton}
            onPress={() => Linking.openURL("https://github.com/Mohamedkamil06")}
            accessibilityRole="link"
            accessibilityLabel="Open Mohamed Kamil's GitHub profile"
          >
            <Ionicons name="logo-github" size={19} color={Colors.text} />
            <Text style={styles.creatorSocialText}>GitHub</Text>
            <Ionicons name="open-outline" size={14} color={Colors.subText} />
          </Pressable>

          <Pressable
            style={styles.creatorSocialButton}
            onPress={() =>
              Linking.openURL("https://www.linkedin.com/in/mohamedkamil666")
            }
            accessibilityRole="link"
            accessibilityLabel="Open Mohamed Kamil's LinkedIn profile"
          >
            <Ionicons name="logo-linkedin" size={19} color="#60A5FA" />
            <Text style={styles.creatorSocialText}>LinkedIn</Text>
            <Ionicons name="open-outline" size={14} color={Colors.subText} />
          </Pressable>
        </View>

        <View style={styles.creatorDivider} />
        <Text style={styles.creatorCopyright}>
          DESIGNED & DEVELOPED WITH CURIOSITY ✦
        </Text>
        <Text style={styles.creatorCopyrightSub}>
          Horizon Explorer · Version 1.0.0
        </Text>
      </View>

      <View style={styles.mainFooter}>
        <View style={styles.footerLine} />

        <Text style={styles.footerTitle}>BEYOND THE EVENT HORIZON</Text>

        <Text style={styles.footerSubtitle}>Made for space explorers ✦</Text>
      </View>
    </>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Head>
        <title>Amina Studio | Mohamed Kamil – Technology & Projects</title>
        <meta
          name="description"
          content="Explore Amina Studio, the digital home of Mohamed Kamil. Discover technology projects, engineering innovation, web development and Horizon Explorer."
        />
        <link rel="canonical" href="https://www.aminastudio.space/" />
        <meta property="og:title" content="Amina Studio | Mohamed Kamil – Technology & Projects" />
        <meta
          property="og:description"
          content="Explore technology projects, engineering innovation, web development and Horizon Explorer by Mohamed Kamil."
        />
        <meta property="og:url" content="https://www.aminastudio.space/" />
        <meta name="twitter:title" content="Amina Studio | Mohamed Kamil" />
        <meta
          name="twitter:description"
          content="Technology projects, engineering innovation, web development and Horizon Explorer."
        />
      </Head>
      {isDesktop ? (
        <View style={styles.desktopLayout}>
          {sidebarVisible && sidebar}

          <ScrollView
            ref={scrollRef}
            style={styles.mainScroll}
            contentContainerStyle={styles.mainContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {sidebarToggle}

            {mainContent}
          </ScrollView>
        </View>
      ) : (
        <ScrollView
          ref={scrollRef}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.mobileContent}
        >
          {sidebarToggle}

          {sidebarVisible && sidebar}

          {mainContent}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,

    backgroundColor: Colors.background,
  },

  desktopLayout: {
    flex: 1,

    flexDirection: "row",

    backgroundColor: Colors.background,
  },

  desktopSidebar: {
    width: 320,

    flexShrink: 0,

    height: "100%",

    overflow: "auto",

    borderRightWidth: 1,

    borderRightColor: Colors.border,
  },

  sidebar: {
    backgroundColor: Colors.backgroundSecondary,

    paddingHorizontal: 20,

    paddingTop: 24,

    paddingBottom: 20,

    borderBottomWidth: 1,

    borderBottomColor: Colors.border,
  },

  toolbar: {
    minHeight: 58,

    flexDirection: "row",

    alignItems: "center",

    gap: 13,

    paddingBottom: 17,

    marginBottom: 20,

    borderBottomWidth: 1,

    borderBottomColor: Colors.border,
  },

  sidebarToggle: {
    width: 43,

    height: 43,

    alignItems: "center",

    justifyContent: "center",

    backgroundColor: Colors.card,

    borderWidth: 1,

    borderColor: Colors.border,

    borderRadius: 13,
  },

  toolbarBrand: {
    flex: 1,

    gap: 4,
  },

  toolbarTitle: {
    color: Colors.text,

    fontSize: 11,

    fontWeight: "900",

    letterSpacing: 1.6,
  },

  toolbarSubtitle: {
    color: Colors.muted,

    fontSize: 8,

    fontWeight: "700",

    letterSpacing: 1.1,
  },

  toolbarStatus: {
    flexDirection: "row",

    alignItems: "center",

    gap: 6,

    paddingHorizontal: 10,

    paddingVertical: 8,

    borderRadius: 20,

    backgroundColor: Colors.card,
  },

  toolbarStatusText: {
    color: Colors.subText,

    fontSize: 8,

    fontWeight: "800",

    letterSpacing: 0.8,
  },

  brandRow: {
    flexDirection: "row",

    alignItems: "center",

    marginBottom: 27,
  },

  statusDot: {
    width: 7,

    height: 7,

    borderRadius: 4,

    backgroundColor: Colors.accent,

    marginRight: 9,
  },

  brand: {
    color: Colors.text,

    fontSize: 13,

    fontWeight: "900",

    letterSpacing: 2,
  },

  brandSecondary: {
    color: Colors.accent,

    fontSize: 10,

    fontWeight: "800",

    letterSpacing: 1,

    marginLeft: 5,
  },

  sidebarHero: {
    backgroundColor: Colors.backgroundElevated,

    borderRadius: 17,

    borderWidth: 1,

    borderColor: Colors.border,

    padding: 16,

    marginBottom: 15,

    overflow: "hidden",
  },

  orbitDecoration: {
    height: 78,

    alignItems: "center",

    justifyContent: "center",

    marginBottom: 8,
  },

  orbitRing: {
    position: "absolute",

    width: 76,

    height: 42,

    borderRadius: 40,

    borderWidth: 1,

    borderColor: Colors.accent,

    transform: [{ rotate: "-25deg" }],
  },

  orbitRingInner: {
    position: "absolute",

    width: 48,

    height: 65,

    borderRadius: 30,

    borderWidth: 1,

    borderColor: Colors.secondary,

    transform: [{ rotate: "45deg" }],
  },

  orbitPlanet: {
    width: 25,

    height: 25,

    borderRadius: 13,

    backgroundColor: Colors.primary,

    borderWidth: 2,

    borderColor: Colors.accent,
  },

  orbitMoon: {
    position: "absolute",

    width: 8,

    height: 8,

    borderRadius: 4,

    backgroundColor: Colors.accentSecondary,

    top: 15,

    right: "32%",
  },

  sidebarEyebrow: {
    color: Colors.accent,

    fontSize: 9,

    fontWeight: "800",

    letterSpacing: 2,

    marginBottom: 7,
  },

  sidebarTitle: {
    color: Colors.text,

    fontSize: 22,

    fontWeight: "900",

    letterSpacing: -0.5,
  },

  sidebarDescription: {
    color: Colors.subText,

    fontSize: 12,

    lineHeight: 19,

    marginTop: 7,
  },

  statsRow: {
    flexDirection: "row",

    alignItems: "center",

    backgroundColor: Colors.card,

    borderWidth: 1,

    borderColor: Colors.border,

    borderRadius: 14,

    paddingVertical: 15,

    marginBottom: 25,
  },

  stat: {
    flex: 1,

    alignItems: "center",

    gap: 5,
  },

  statValue: {
    color: Colors.text,

    fontSize: 23,

    fontWeight: "900",
  },

  statLabel: {
    color: Colors.subText,

    fontSize: 8,

    fontWeight: "800",

    letterSpacing: 1,
  },

  statDivider: {
    width: 1,

    height: 30,

    backgroundColor: Colors.border,
  },

  navHeading: {
    color: Colors.muted,

    fontSize: 9,

    fontWeight: "800",

    letterSpacing: 2,

    marginBottom: 11,
  },

  navItem: {
    minHeight: 67,

    flexDirection: "row",

    alignItems: "center",

    gap: 11,

    paddingHorizontal: 10,

    paddingVertical: 10,

    backgroundColor: Colors.card,

    borderWidth: 1,

    borderColor: Colors.border,

    borderRadius: 13,

    marginBottom: 9,
  },

  navIcon: {
    width: 39,

    height: 39,

    borderRadius: 12,

    backgroundColor: Colors.backgroundElevated,

    alignItems: "center",

    justifyContent: "center",
  },

  navTextGroup: {
    flex: 1,

    gap: 4,
  },

  navTitle: {
    color: Colors.text,

    fontSize: 12,

    fontWeight: "800",
  },

  navSubtitle: {
    color: Colors.subText,

    fontSize: 10,

    lineHeight: 14,
  },

  sidebarFooter: {
    marginTop: 20,

    paddingTop: 17,

    borderTopWidth: 1,

    borderTopColor: Colors.border,
  },

  connectionRow: {
    flexDirection: "row",

    alignItems: "center",

    gap: 8,
  },

  connectionDot: {
    width: 7,

    height: 7,

    borderRadius: 4,

    backgroundColor: Colors.success,
  },

  connectionText: {
    color: Colors.accent,

    fontSize: 8,

    fontWeight: "800",

    letterSpacing: 1,
  },

  sidebarFooterText: {
    color: Colors.muted,

    fontSize: 10,

    lineHeight: 17,

    marginTop: 9,
  },

  mainScroll: {
    flex: 1,

    minWidth: 0,
  },

  mainContent: {
    paddingHorizontal: 28,

    paddingTop: 18,

    paddingBottom: 48,

    maxWidth: 1600,

    width: "100%",

    alignSelf: "center",
  },

  mobileContent: {
    paddingHorizontal: 20,

    paddingTop: 18,

    paddingBottom: 48,
  },

  welcomeHeader: {
    marginBottom: 23,
  },

  welcomeEyebrow: {
    color: Colors.accent,

    fontSize: 9,

    fontWeight: "800",

    letterSpacing: 2,

    marginBottom: 14,
  },

  hello: {
    color: Colors.subText,

    fontSize: 15,

    fontWeight: "500",

    marginBottom: 5,
  },

  name: {
    color: Colors.text,
    fontSize: 32,
    fontWeight: "900",
    letterSpacing: -1,
    paddingVertical: 0,
    paddingHorizontal: 0,
    marginTop: 1,
    marginBottom: 1,
  },

  description: {
    color: Colors.subText,

    fontSize: 13,

    lineHeight: 21,

    marginTop: 9,
  },

  headerAccent: {
    width: 45,

    height: 3,

    borderRadius: 2,

    backgroundColor: Colors.accent,

    marginTop: 16,
  },

  searchSection: {
    marginBottom: 22,
  },

  searchHeader: {
    flexDirection: "row",

    alignItems: "center",

    justifyContent: "space-between",
  },

  eyebrow: {
    color: Colors.accent,

    fontSize: 9,

    fontWeight: "800",

    letterSpacing: 2,

    marginBottom: 7,
  },

  clearFilter: {
    color: Colors.accent,

    fontSize: 9,

    fontWeight: "800",

    letterSpacing: 1,
  },

  searchBox: {
    minHeight: 52,

    flexDirection: "row",

    alignItems: "center",

    gap: 11,

    backgroundColor: Colors.card,

    borderWidth: 1,

    borderColor: Colors.border,

    borderRadius: 14,

    paddingHorizontal: 14,

    marginTop: 9,
  },

  searchInput: {
    flex: 1,

    color: Colors.text,

    fontSize: 13,

    paddingVertical: 13,
  },

  heroSection: {
    marginBottom: 15,
  },

  sectionHeader: {
    flexDirection: "row",

    alignItems: "center",

    justifyContent: "space-between",

    gap: 10,

    marginTop: 28,

    marginBottom: 17,
  },

  sectionHeadingGroup: {
    flex: 1,
  },

  sectionTitle: {
    color: Colors.text,

    fontSize: 24,

    fontWeight: "900",

    letterSpacing: -0.5,
  },

  countBadge: {
    backgroundColor: Colors.card,

    borderWidth: 1,

    borderColor: Colors.border,

    paddingHorizontal: 10,

    paddingVertical: 8,

    borderRadius: 8,
  },

  countText: {
    color: Colors.accent,

    fontSize: 9,

    fontWeight: "800",

    letterSpacing: 0.7,
  },

  planetContainer: {
    paddingRight: 20,

    paddingBottom: 5,
  },

  planetWrapper: {
    position: "relative",
  },

  favoriteButton: {
    position: "absolute",

    top: 10,

    right: 10,

    width: 36,

    height: 36,

    alignItems: "center",

    justifyContent: "center",

    borderRadius: 12,

    backgroundColor: "rgba(5,8,22,0.9)",

    borderWidth: 1,

    borderColor: Colors.border,

    zIndex: 5,

    elevation: 5,
  },

  emptyState: {
    alignItems: "center",

    padding: 25,

    backgroundColor: Colors.card,

    borderWidth: 1,

    borderColor: Colors.border,

    borderRadius: 17,

    gap: 10,
  },

  emptyTitle: {
    color: Colors.text,

    fontSize: 16,

    fontWeight: "800",

    textAlign: "center",
  },

  emptySubtitle: {
    color: Colors.subText,

    fontSize: 12,

    lineHeight: 19,

    textAlign: "center",
  },

  resetButton: {
    backgroundColor: Colors.primary,

    paddingHorizontal: 15,

    paddingVertical: 10,

    borderRadius: 10,

    marginTop: 3,
  },

  resetButtonText: {
    color: Colors.text,

    fontSize: 12,

    fontWeight: "800",
  },

  simulationSection: {
    marginTop: 8,
  },

  mainFooter: {
    alignItems: "center",

    marginTop: 38,

    paddingTop: 24,
  },

  footerLine: {
    width: 55,

    height: 2,

    borderRadius: 2,

    backgroundColor: Colors.secondary,

    marginBottom: 18,
  },

  footerTitle: {
    color: Colors.subText,

    fontSize: 10,

    fontWeight: "800",

    letterSpacing: 2,

    textAlign: "center",
  },

  footerSubtitle: {
    color: Colors.muted,

    fontSize: 11,

    marginTop: 9,

    textAlign: "center",
  },

  // Cosmic Creator Card
  creatorCard: {
    marginTop: 34,
    marginBottom: 6,
    padding: 22,
    backgroundColor: Colors.backgroundSecondary,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 22,
    overflow: "hidden",
  },
  creatorTop: { flexDirection: "row", alignItems: "center", gap: 15 },
  creatorAvatar: {
    width: 68,
    height: 68,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.backgroundElevated,
    borderWidth: 1,
    borderColor: Colors.borderGlow,
    position: "relative",
  },
  creatorAvatarDot: {
    position: "absolute",
    right: 10,
    top: 10,
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: Colors.accentSecondary,
  },
  creatorIdentity: { flex: 1, gap: 4 },
  creatorEyebrow: {
    color: Colors.accent,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.5,
    lineHeight: 15,
  },
  creatorName: {
    color: Colors.text,
    fontSize: 23,
    fontWeight: "900",
    letterSpacing: -0.5,
  },
  creatorRole: { color: Colors.subText, fontSize: 12 },
  creatorBio: { color: "#CBD5E1", fontSize: 13, lineHeight: 22, marginTop: 19 },
  creatorTechRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 17,
  },
  creatorTechChip: {
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 9,
  },
  creatorTechText: { color: Colors.subText, fontSize: 10, fontWeight: "700" },
  creatorSocialRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginTop: 19,
  },
  creatorSocialButton: {
    flexGrow: 1,
    flexBasis: 130,
    minHeight: 46,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    paddingHorizontal: 13,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
  },
  creatorSocialText: { color: Colors.text, fontSize: 12, fontWeight: "800" },
  creatorDivider: {
    height: 1,
    backgroundColor: Colors.border,
    marginTop: 21,
    marginBottom: 14,
  },
  creatorCopyright: {
    color: Colors.subText,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.4,
    textAlign: "center",
  },
  creatorCopyrightSub: {
    color: Colors.muted,
    fontSize: 10,
    marginTop: 7,
    textAlign: "center",
  },
});
