import React, { useEffect, useState } from "react";
import {
  View,
  ScrollView,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
  TextInput
} from "react-native";
import api from "./services/api";

export default function App() {
  const [items, setItems] = useState([]);
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);
  const [mobile, setMobile] = useState("");

  useEffect(() => {
    fetchItems();
  }, []);

  useEffect(() => {
    calculateTotal();
  }, [cart]);

  const fetchItems = async () => {
    try {
      const res = await api.get("/items");
      setItems(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const addToCart = (item) => {
    const existingItem = cart.find(i => i._id === item._id);
    if (existingItem) {
      setCart(
        cart.map(i =>
          i._id === item._id ? { ...i, qty: i.qty + 1 } : i
        )
      );
    } else {
      setCart([...cart, { ...item, qty: 1 }]);
    }
  };

  const decreaseQty = (item) => {
    if (item.qty === 1) {
      setCart(cart.filter(i => i._id !== item._id));
    } else {
      setCart(
        cart.map(i =>
          i._id === item._id ? { ...i, qty: i.qty - 1 } : i
        )
      );
    }
  };

  const calculateTotal = () => {
    const sum = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
    setTotal(sum);
  };

  const completeOrder = async () => {
    if (!mobile || cart.length === 0) {
      Alert.alert("Error", "Please enter mobile number and add items to cart");
      return;
    }

    try {
      const res = await api.post("/orders", {
        mobile,
        items: cart,
        total
      });
      Alert.alert("Success", `Order placed! Token: ${res.data.token}`);
      setCart([]);
      setMobile("");
    } catch (err) {
      Alert.alert("Error", "Failed to place order");
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>🍹 FRUTERIA</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter Mobile Number"
        placeholderTextColor="#999"
        value={mobile}
        onChangeText={setMobile}
        keyboardType="phone-pad"
      />

      <Text style={styles.sectionTitle}>Available Items</Text>

      <FlatList
        scrollEnabled={false}
        data={items}
        keyExtractor={item => item._id}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => addToCart(item)}
            style={styles.itemCard}
          >
            <Text style={styles.itemText}>
              {item.name} ₹{item.price}
            </Text>
          </TouchableOpacity>
        )}
      />

      <Text style={styles.cartTitle}>Cart</Text>

      {cart.map((item, index) => (
        <View key={index} style={styles.cartItem}>
          <Text>
            {item.name} x{item.qty}
          </Text>

          <View style={{ flexDirection: "row" }}>
            <TouchableOpacity
              onPress={() => decreaseQty(item)}
            >
              <Text style={{ marginHorizontal: 10 }}>➖</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => addToCart(item)}
            >
              <Text>➕</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}

      <Text style={styles.totalText}>
        Total: ₹{total}
      </Text>

      <TouchableOpacity
        onPress={completeOrder}
        style={styles.orderButton}
      >
        <Text style={styles.orderButtonText}>
          Complete Order
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#fff"
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 15
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
    fontSize: 16
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 15,
    marginBottom: 10
  },
  itemCard: {
    backgroundColor: "black",
    padding: 15,
    borderRadius: 8,
    marginBottom: 10
  },
  itemText: {
    color: "white",
    fontSize: 18
  },
  cartTitle: {
    marginTop: 25,
    fontSize: 24,
    fontWeight: "bold"
  },
  cartItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
    backgroundColor: "#f1f1f1",
    padding: 12,
    borderRadius: 10
  },
  totalText: {
    marginTop: 20,
    fontSize: 28,
    fontWeight: "bold"
  },
  orderButton: {
    backgroundColor: "black",
    padding: 18,
    borderRadius: 12,
    marginTop: 20,
    marginBottom: 50
  },
  orderButtonText: {
    color: "white",
    textAlign: "center",
    fontSize: 20,
    fontWeight: "bold"
  }
});
