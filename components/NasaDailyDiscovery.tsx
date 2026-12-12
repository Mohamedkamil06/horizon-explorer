import { Ionicons } from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  Linking,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Colors } from "../constants/colors";

type ApodItem = {
  date: string;
  title: string;
  explanation: string;
  url: string;
  hdurl?: string;
  media_type: string;
  copyright?: string;
  credit?: string;
  alt?: string;
  permalink?: string;
};

const NASA_API_KEY = process.env.EXPO_PUBLIC_NASA_API_KEY || "DEMO_KEY";

const APOD_URL = `https://science.nasa.gov/wp-json/wp/v2/apod-basic/?api_key=${encodeURIComponent(NASA_API_KEY)}`;

export default function NasaDailyDiscovery() {
  const [item, setItem] = useState<ApodItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [error, setError] = useState("");
  const [imageError, setImageError] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);

  const loadApod = async (refresh = false) => {
    if (refresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    setError("");
    setImageError(false);
    setImageLoading(true);

    try {
      const response = await fetch(APOD_URL);

      if (!response.ok) {
        throw new Error(`NASA returned HTTP ${response.status}`);
      }

      const data = await response.json();
      const result = Array.isArray(data) ? data[0] : data;

      if (!result?.title || !result?.explanation || !result?.url) {
        throw new Error("NASA returned an unexpected response.");
      }

      setItem(result);
      setExpanded(false);
    } catch (e) {
      console.error("NASA APOD loading failed:", e);
      setError(
        "We couldn't load today's space discovery. Check your connection and try again.",
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadApod();
  }, []);

  const imageUrl = item?.hdurl || item?.url;

  const openOriginal = async () => {
    if (!item) return;

    try {
      await Linking.openURL(item.permalink || item.url);
    } catch (e) {
      console.error("Could not open NASA page:", e);
    }
  };

  const openMedia = async () => {
    if (!item) return;

    try {
      await Linking.openURL(item.url);
    } catch (e) {
      console.error("Could not open NASA media:", e);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerText}>
          <Text style={styles.eyebrow}>NASA • DAILY DISCOVERY</Text>
          <Text style={styles.heading}>The Universe Today</Text>
          <Text style={styles.subtitle}>
            One new window into the cosmos, every day.
          </Text>
        </View>

        <View style={styles.headerIcon}>
          <Ionicons name="planet-outline" size={25} color={Colors.accent} />
        </View>
      </View>

      {loading ? (
        <View style={styles.stateCard}>
          <ActivityIndicator size="large" color={Colors.accent} />
          <Text style={styles.stateText}>
            Receiving transmission from NASA...
          </Text>
        </View>
      ) : error ? (
        <View style={styles.stateCard}>
          <Ionicons
            name="cloud-offline-outline"
            size={36}
            color={Colors.error}
          />

          <Text style={styles.stateText}>{error}</Text>

          <Pressable style={styles.primaryButton} onPress={() => loadApod()}>
            <Text style={styles.buttonText}>Try again</Text>
          </Pressable>
        </View>
      ) : item ? (
        <View style={styles.card}>
          {item.media_type === "image" && imageUrl ? (
            <View style={styles.imageContainer}>
              {imageLoading && !imageError && (
                <View style={styles.imageLoading}>
                  <ActivityIndicator size="large" color={Colors.accent} />
                  <Text style={styles.stateText}>Loading cosmic image...</Text>
                </View>
              )}

              {imageError ? (
                <View style={styles.imageFallback}>
                  <Ionicons
                    name="image-outline"
                    size={48}
                    color={Colors.accent}
                  />
                  <Text style={styles.stateText}>
                    This image couldn't be displayed.
                  </Text>
                  <Pressable
                    style={styles.primaryButton}
                    onPress={openOriginal}
                  >
                    <Text style={styles.buttonText}>View on NASA</Text>
                  </Pressable>
                </View>
              ) : (
                <Image
                  source={{ uri: imageUrl }}
                  style={styles.image}
                  resizeMode="cover"
                  accessibilityLabel={item.alt || item.title}
                  onLoad={() => setImageLoading(false)}
                  onError={(event) => {
                    console.error(
                      "NASA image failed to load:",
                      event.nativeEvent.error,
                    );
                    setImageLoading(false);
                    setImageError(true);
                  }}
                />
              )}
            </View>
          ) : (
            <Pressable style={styles.videoCard} onPress={openMedia}>
              <Ionicons name="play-circle" size={56} color={Colors.accent} />
              <Text style={styles.buttonText}>Open today's space media</Text>
              <Text style={styles.videoHint}>
                View the original NASA video or media page
              </Text>
            </Pressable>
          )}

          <View style={styles.content}>
            <View style={styles.metaRow}>
              <View style={styles.liveBadge}>
                <View style={styles.dot} />
                <Text style={styles.badgeText}>NASA APOD</Text>
              </View>

              <Text style={styles.date}>{item.date}</Text>
            </View>

            <Text style={styles.title}>{item.title}</Text>

            <Text
              style={styles.explanation}
              numberOfLines={expanded ? undefined : 5}
            >
              {item.explanation
                .replace(/<br\s*\/?>/gi, "\n")
                .replace(/<\/p>/gi, "\n\n")
                .replace(/<[^>]*>/g, "")
                .replace(/&nbsp;|&#160;/gi, " ")
                .replace(/&amp;/gi, "&")
                .replace(/&quot;|&#34;/gi, '"')
                .replace(/&#39;|&apos;/gi, "'")
                .replace(/&lt;/gi, "<")
                .replace(/&gt;/gi, ">")
                .trim()}
            </Text>

            <Pressable
              onPress={() => setExpanded((previous) => !previous)}
              style={styles.readMore}
            >
              <Text style={styles.readMoreText}>
                {expanded ? "Show less" : "Read full explanation"}
              </Text>

              <Ionicons
                name={expanded ? "chevron-up" : "chevron-down"}
                size={16}
                color={Colors.accent}
              />
            </Pressable>

            {(item.copyright || item.credit) && (
              <Text style={styles.credit}>
                Image credit:{" "}
                {(item.credit || item.copyright || "")
                  .replace(/<[^>]*>/g, "")
                  .replace(/&nbsp;/gi, " ")
                  .replace(/&amp;/gi, "&")
                  .replace(/&quot;/gi, '"')
                  .replace(/&#39;|&apos;/gi, "'")
                  .trim()}
              </Text>
            )}

            <View style={styles.actions}>
              <Pressable style={styles.primaryButton} onPress={openOriginal}>
                <Ionicons name="open-outline" size={17} color={Colors.text} />
                <Text style={styles.buttonText}>Explore original</Text>
              </Pressable>

              <Pressable
                style={styles.refreshButton}
                disabled={refreshing}
                onPress={() => loadApod(true)}
                accessibilityLabel="Refresh NASA discovery"
              >
                {refreshing ? (
                  <ActivityIndicator color={Colors.accent} />
                ) : (
                  <Ionicons
                    name="refresh-outline"
                    size={21}
                    color={Colors.accent}
                  />
                )}
              </Pressable>
            </View>
          </View>
        </View>
      ) : null}

      <Text style={styles.footer}>
        Exploring the universe, one discovery at a time.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginTop: 28,
    marginBottom: 24,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 18,
    gap: 12,
  },
  headerText: {
    flex: 1,
  },
  eyebrow: {
    color: Colors.accent,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 2,
    marginBottom: 7,
  },
  heading: {
    color: Colors.text,
    fontSize: 25,
    fontWeight: "900",
  },
  subtitle: {
    color: Colors.subText,
    fontSize: 12,
    marginTop: 6,
  },
  headerIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: Colors.backgroundElevated,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  card: {
    backgroundColor: Colors.card,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: "hidden",
  },
  imageContainer: {
    width: "100%",
    height: 260,
    backgroundColor: Colors.backgroundElevated,
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    width: "100%",
    height: 260,
    backgroundColor: Colors.backgroundElevated,
  },
  imageLoading: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    backgroundColor: Colors.backgroundElevated,
  },
  imageFallback: {
    width: "100%",
    height: 260,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    padding: 20,
    backgroundColor: Colors.backgroundElevated,
  },
  content: {
    padding: 18,
  },
  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 8,
  },
  liveBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    backgroundColor: Colors.backgroundElevated,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 20,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: Colors.success,
  },
  badgeText: {
    color: Colors.accent,
    fontSize: 10,
    fontWeight: "800",
  },
  date: {
    color: Colors.muted,
    fontSize: 11,
  },
  title: {
    color: Colors.text,
    fontSize: 23,
    fontWeight: "900",
    lineHeight: 30,
    marginTop: 16,
    marginBottom: 12,
  },
  explanation: {
    color: "#CBD5E1",
    fontSize: 14,
    lineHeight: 23,
  },
  readMore: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    alignSelf: "flex-start",
    paddingVertical: 12,
  },
  readMoreText: {
    color: Colors.accent,
    fontWeight: "700",
    fontSize: 12,
  },
  credit: {
    color: Colors.muted,
    fontSize: 11,
    marginTop: 5,
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 18,
  },
  primaryButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: Colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
  },
  buttonText: {
    color: Colors.text,
    fontSize: 12,
    fontWeight: "800",
  },
  refreshButton: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.backgroundElevated,
  },
  stateCard: {
    minHeight: 190,
    padding: 24,
    gap: 16,
    borderRadius: 22,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  stateText: {
    color: Colors.subText,
    fontSize: 13,
    lineHeight: 21,
    textAlign: "center",
  },
  videoCard: {
    minHeight: 220,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    padding: 20,
    backgroundColor: Colors.backgroundElevated,
  },
  videoHint: {
    color: Colors.subText,
    fontSize: 11,
    textAlign: "center",
  },
  footer: {
    color: Colors.muted,
    fontSize: 10,
    textAlign: "center",
    marginTop: 14,
  },
});
