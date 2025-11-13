import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { MenuItem } from "../context/MenuContext";
import { COLORS, FONTS, SPACING } from "../theme";

export default function MenuItemCard({ item }: { item: MenuItem }) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{item.dishName}</Text>
      <Text style={styles.course}>{item.course}</Text>
      <Text style={styles.desc}>{item.description}</Text>
      <View style={styles.divider} />
      <Text style={styles.price}>R{item.price.toFixed(2)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    padding: SPACING.m,
    borderRadius: 16,
    marginVertical: SPACING.s,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 3,
  },
  name: { fontFamily: FONTS.heading, fontSize: 18, color: COLORS.textPrimary },
  course: { fontFamily: FONTS.semi, color: COLORS.accent, marginTop: 2 },
  desc: { fontFamily: FONTS.body, color: COLORS.textSecondary, marginTop: 6 },
  divider: { height: 1, backgroundColor: "#EEE", marginVertical: 10 },
  price: { fontFamily: FONTS.semi, color: COLORS.textPrimary, textAlign: "right" },
});
