import React, { createContext, useContext, useState } from "react";

export interface MenuItem {
  dishName: string;
  description: string;
  course: string;
  price: number;
}

interface MenuContextProps {
  menuItems: MenuItem[];
  addMenuItem: (item: MenuItem) => void;
  removeMenuItem: (dishName: string) => void; // new
}

const MenuContext = createContext<MenuContextProps>({
  menuItems: [],
  addMenuItem: () => {},
  removeMenuItem: () => {},
});

export const useMenu = () => useContext(MenuContext);

export const MenuProvider = ({ children }: { children: React.ReactNode }) => {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);

  const addMenuItem = (item: MenuItem) => {
    setMenuItems((prev) => [...prev, item]);
  };

  const removeMenuItem = (dishName: string) => {
    setMenuItems((prev) => prev.filter((item) => item.dishName !== dishName));
  };

  return (
    <MenuContext.Provider value={{ menuItems, addMenuItem, removeMenuItem }}>
      {children}
    </MenuContext.Provider>
  );
};
