import { Stack } from "expo-router";
import { MenuProvider } from "../context/MenuContext";

export default function Layout() {
  return (
    <MenuProvider>
      <Stack>
        <Stack.Screen name="index" options={{ title: "Home" }} />
        <Stack.Screen name="manage-menu" options={{ title: "Manage Menu" }} />
        <Stack.Screen name="filter-menu" options={{ title: "Filter Menu" }} />
      </Stack>
    </MenuProvider>
  );
}
