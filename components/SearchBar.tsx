import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import { StyleSheet, TextInput, TouchableOpacity, View } from "react-native";

import { Colors } from "../constants/colors";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);

  const clearSearch = () => {
    setQuery("");
  };

  return (
    <View style={[styles.container, focused && styles.containerFocused]}>
      <View style={styles.iconContainer}>
        <Ionicons
          name="search-outline"
          size={21}
          color={focused ? Colors.accent : Colors.subText}
        />
      </View>

      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder="Search planets, galaxies..."
        placeholderTextColor={Colors.muted}
        style={styles.input}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        returnKeyType="search"
        autoCapitalize="none"
        autoCorrect={false}
        accessibilityLabel="Search space objects"
      />

      {query.length > 0 && (
        <TouchableOpacity
          onPress={clearSearch}
          style={styles.clearButton}
          activeOpacity={0.7}
          accessibilityRole="button"
          accessibilityLabel="Clear search"
        >
          <Ionicons name="close-circle" size={20} color={Colors.subText} />
        </TouchableOpacity>
      )}

      {query.length === 0 && (
        <View style={styles.shortcut}>
          <Ionicons name="sparkles-outline" size={14} color={Colors.accent} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: 58,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    borderRadius: 18,
    backgroundColor: Colors.glass,
    borderWidth: 1,
    borderColor: Colors.border,
  },

  containerFocused: {
    borderColor: Colors.accent,
    backgroundColor: Colors.backgroundElevated,
  },

  iconContainer: {
    width: 28,
    alignItems: "center",
    justifyContent: "center",
  },

  input: {
    flex: 1,
    minWidth: 0,
    marginLeft: 9,
    paddingVertical: 15,
    fontSize: 15,
    color: Colors.text,
    letterSpacing: 0.2,
  },

  shortcut: {
    width: 30,
    height: 30,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(34, 211, 238, 0.08)",
  },

  clearButton: {
    width: 34,
    height: 38,
    alignItems: "center",
    justifyContent: "center",
  },
});
