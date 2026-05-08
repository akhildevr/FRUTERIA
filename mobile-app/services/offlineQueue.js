import AsyncStorage from "@react-native-async-storage/async-storage";

export const saveOfflineOrder = async (order) => {
  const existing = await AsyncStorage.getItem("offlineOrders");

  let orders = existing ? JSON.parse(existing) : [];

  orders.push(order);

  await AsyncStorage.setItem(
    "offlineOrders",
    JSON.stringify(orders)
  );
};

export const getOfflineOrders = async () => {
  const existing = await AsyncStorage.getItem("offlineOrders");

  return existing ? JSON.parse(existing) : [];
};