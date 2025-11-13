import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React from "react";
import { FlatList, SafeAreaView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import MenuItemCard from "../components/MenuItemCard";
import { useMenu } from "../context/MenuContext";
import { COLORS, FONTS, SPACING } from "../theme";

export default function HomeScreen() {
  const { menuItems } = useMenu();
  const router = useRouter();

  // Calculate average price
  const averagePriceByCourse: { [key: string]: number } = {};
  ["Starter", "Main", "Dessert"].forEach((course) => {
    const items = menuItems.filter((i) => i.course === course);
    averagePriceByCourse[course] =
      items.length === 0 ? 0 : items.reduce((sum, i) => sum + i.price, 0) / items.length;
  });

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <LinearGradient colors={[COLORS.primary, "#1C2541"]} style={styles.headerContainer}>
        <Text style={styles.title}>Christoffel’s Menu</Text>
        <Text style={styles.subtitle}>Total Dishes: {menuItems.length}</Text>
        {["Starter", "Main", "Dessert"].map((course) => (
          <Text key={course} style={styles.subtitle}>
            {course} Avg: R{averagePriceByCourse[course].toFixed(2)}
          </Text>
        ))}
      </LinearGradient>

      <View style={styles.listContainer}>
        <FlatList
          data={menuItems}
          keyExtractor={(_, i) => i.toString()}
          renderItem={({ item }) => <MenuItemCard item={item} />}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No dishes yet. Add your first in Manage Menu!</Text>
          }
        />
      </View>

      {/* Navigation Buttons */}
      <View style={styles.buttonsContainer}>
        <TouchableOpacity style={styles.navButton} onPress={() => router.push("/manage-menu")}>
          <Text style={styles.navButtonText}>Manage Menu</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navButton} onPress={() => router.push("/filter-menu")}>
          <Text style={styles.navButtonText}>Filter Menu</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  headerContainer: {
    paddingVertical: SPACING.l,
    paddingHorizontal: SPACING.l,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    elevation: 5,
  },
  title: { fontSize: 28, fontWeight: "bold", color: COLORS.accent, fontFamily: FONTS.heading },
  subtitle: { fontSize: 16, color: "#EAEAEA", marginTop: 5, fontFamily: FONTS.body },
  listContainer: { flex: 1, paddingHorizontal: SPACING.l, marginTop: 10 },
  emptyText: { textAlign: "center", color: COLORS.textSecondary, marginTop: 40, fontFamily: FONTS.body },
  buttonsContainer: { flexDirection: "row", justifyContent: "space-around", marginVertical: SPACING.l },
  navButton: { backgroundColor: COLORS.accent, padding: 14, borderRadius: 20, flex: 0.45, alignItems: "center" },
  navButtonText: { color: COLORS.primary, fontFamily: FONTS.semi, fontSize: 16, fontWeight: "700" },
});
