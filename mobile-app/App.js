import React, { useState } from "react";
import { View, Text, Button, TextInput, ScrollView } from "react-native";

export default function App() {

  const [mobile, setMobile] = useState("");
  const [cart, setCart] = useState([]);

  const juices = [
    { name: "Mango Juice", price: 40 },
    { name: "Apple Juice", price: 50 },
    { name: "Watermelon", price: 30 }
  ];

  const addItem = (item) => {
    setCart([...cart, item]);
  };

  const total = cart.reduce((sum, item) => {
    return sum + item.price;
  }, 0);

  return (
    <ScrollView style={{ padding: 20, marginTop: 40 }}>
      <Text style={{ fontSize: 28, color: "green", fontWeight: "bold" }}>
        🍹 FRUTERIA
      </Text>

      <TextInput
        placeholder="Mobile Number"
        value={mobile}
        onChangeText={setMobile}
        style={{
          borderWidth: 1,
          marginTop: 20,
          padding: 10
        }}
      />

      <Text style={{ marginTop: 20, fontSize: 20 }}>
        Juice Items
      </Text>

      {juices.map((item, index) => (
        <View key={index} style={{ marginTop: 10 }}>
          <Button
            title={`${item.name} ₹${item.price}`}
            onPress={() => addItem(item)}
          />
        </View>
      ))}

      <Text style={{
        marginTop: 20,
        fontSize: 24,
        fontWeight: "bold"
      }}>
        Total: ₹{total}
      </Text>

      <View style={{ marginTop: 20 }}>
        <Button title="Complete Order" />
      </View>
    </ScrollView>
  );
}