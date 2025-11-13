import { Picker } from "@react-native-picker/picker";
import React, { useState } from "react";
import { Alert, Platform, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import MenuItemCard from "../components/MenuItemCard";
import { useMenu } from "../context/MenuContext";
import { COLORS, FONTS, SPACING } from "../theme";

export default function ManageMenu() {
  const { menuItems, addMenuItem, removeMenuItem } = useMenu();

  // Form states
  const [dishName, setDishName] = useState("");
  const [description, setDescription] = useState("");
  const [course, setCourse] = useState("Starter");
  const [price, setPrice] = useState("");

  // Save new menu item
  const handleAdd = () => {
    if (!dishName || !description || !price) {
      Alert.alert("Missing Info", "Please fill in all fields.");
      return;
    }

    addMenuItem({
      dishName,
      description,
      course,
      price: parseFloat(price),
    });

    // Reset form
    setDishName("");
    setDescription("");
    setPrice("");
    setCourse("Starter");
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.header}>Manage Menu</Text>

        {/* Form to Add Item */}
        <View style={styles.form}>
          <Text style={styles.label}>Dish Name</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. Lemon Butter Salmon"
            value={dishName}
            onChangeText={setDishName}
          />

          <Text style={styles.label}>Description</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            multiline
            numberOfLines={3}
            placeholder="Describe the dish briefly..."
            value={description}
            onChangeText={setDescription}
          />

          <Text style={styles.label}>Course</Text>
          <View style={styles.pickerContainer}>
            {Platform.OS === "web" ? (
              <select
                value={course}
                onChange={(e) => setCourse(e.target.value)}
                style={styles.webPicker}
              >
                <option value="Starter">Starter</option>
                <option value="Main">Main</option>
                <option value="Dessert">Dessert</option>
              </select>
            ) : (
              <Picker selectedValue={course} onValueChange={setCourse}>
                <Picker.Item label="Starter" value="Starter" />
                <Picker.Item label="Main" value="Main" />
                <Picker.Item label="Dessert" value="Dessert" />
              </Picker>
            )}
          </View>

          <Text style={styles.label}>Price (R)</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            placeholder="e.g. 180"
            value={price}
            onChangeText={setPrice}
          />

          <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
            <Text style={styles.addText}>Add Menu Item</Text>
          </TouchableOpacity>
        </View>

        {/* Existing Menu Items */}
        <View style={styles.list}>
          {menuItems.map((item, index) => (
            <View key={index} style={styles.itemContainer}>
              <MenuItemCard item={item} />
              <TouchableOpacity
                style={styles.removeButton}
                onPress={() => removeMenuItem(item.dishName)}
              >
                <Text style={styles.removeText}>Remove</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SPACING.l },
  header: { fontSize: 24, fontFamily: FONTS.heading, marginBottom: SPACING.m, color: COLORS.primary },
  form: { marginBottom: SPACING.l },
  label: { marginTop: SPACING.s, fontWeight: "600", color: COLORS.textPrimary, fontFamily: FONTS.body },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 10,
    marginTop: 5,
    backgroundColor: "#fff",
  },
  textArea: { height: 80 },
  pickerContainer: { borderWidth: 1, borderColor: "#ddd", borderRadius: 10, marginTop: 5, backgroundColor: "#fff" },
  webPicker: { width: "100%", height: 40, fontSize: 16, borderRadius: 10, paddingHorizontal: 10, backgroundColor: "#fff" },
  addButton: { backgroundColor: COLORS.accent, padding: 12, borderRadius: 10, alignItems: "center", marginTop: SPACING.m },
  addText: { fontFamily: FONTS.semi, fontSize: 16, color: COLORS.primary },
  list: { marginTop: SPACING.l },
  itemContainer: { marginBottom: SPACING.m },
  removeButton: { backgroundColor: "#FF4D4D", padding: 10, borderRadius: 10, alignItems: "center", marginTop: SPACING.s },
  removeText: { color: "#fff", fontFamily: FONTS.semi, fontSize: 16 },
});
