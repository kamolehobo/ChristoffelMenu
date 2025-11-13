import { Picker } from "@react-native-picker/picker"; // mobile only
import React, { useState } from "react";
import { Platform, SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import MenuItemCard from "../components/MenuItemCard";
import { MenuItem, useMenu } from "../context/MenuContext";
import { COLORS, FONTS, SPACING } from "../theme";

export default function FilterMenu() {
  const { menuItems } = useMenu();
  const [selectedCourse, setSelectedCourse] = useState("All");

  // Filter menu items based on selected course
  const filteredItems: MenuItem[] =
    selectedCourse === "All"
      ? menuItems
      : menuItems.filter((item) => item.course === selectedCourse);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Filter Menu</Text>

      <View style={styles.pickerContainer}>
        {Platform.OS === "web" ? (
          <select
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
            style={styles.webPicker}
          >
            <option value="All">All</option>
            <option value="Starter">Starter</option>
            <option value="Main">Main</option>
            <option value="Dessert">Dessert</option>
          </select>
        ) : (
          <Picker selectedValue={selectedCourse} onValueChange={setSelectedCourse}>
            <Picker.Item label="All" value="All" />
            <Picker.Item label="Starter" value="Starter" />
            <Picker.Item label="Main" value="Main" />
            <Picker.Item label="Dessert" value="Dessert" />
          </Picker>
        )}
      </View>

      <ScrollView contentContainerStyle={styles.list}>
        {filteredItems.length === 0 ? (
          <Text style={styles.emptyText}>No dishes found for this course.</Text>
        ) : (
          filteredItems.map((item, index) => <MenuItemCard key={index} item={item} />)
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, padding: SPACING.l },
  header: { fontSize: 24, fontFamily: FONTS.heading, marginBottom: SPACING.m, color: COLORS.primary },
  pickerContainer: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    marginBottom: SPACING.m,
    backgroundColor: "#fff",
  },
  webPicker: {
    width: "100%",
    height: 40,
    fontSize: 16,
    borderRadius: 10,
    paddingHorizontal: 10,
    backgroundColor: "#fff",
  },
  list: { paddingBottom: SPACING.l },
  emptyText: { textAlign: "center", color: COLORS.textSecondary, marginTop: 40, fontFamily: FONTS.body },
});
