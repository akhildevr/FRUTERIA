import React, { useEffect, useState } from "react";
import {
View,
Text,
TouchableOpacity,
TextInput,
FlatList,
Alert,
ScrollView
} from "react-native";
import api from "./services/api";
export default function App() {
const [mobile, setMobile] = useState("");
const [items, setItems] = useState([]);
const [cart, setCart] = useState([]);
const [freeEligible, setFreeEligible] = useState(false);
const [freeItem, setFreeItem] = useState(null);
useEffect(() => {
fetchItems();
}, []);
const fetchItems = async () => {
const res = await api.get("/items");
setItems(res.data);
};
const addToCart = (item) => {
const existing = cart.find(c => c.name === item.name);
if (existing) {
const updated = cart.map(c => {

if (c.name === item.name) {
return {
...c,
qty: c.qty + 1
};
}
return c;
});
setCart(updated);
} else {
setCart([
...cart,
{
...item,
qty: 1
}
]);
}
};
const decreaseQty = (item) => {
const updated = cart
.map(c => {
if (c.name === item.name) {
return {
...c,
qty: c.qty - 1
};
}
return c;
})
.filter(c => c.qty > 0);
setCart(updated);
};
const subtotal = cart.reduce((sum, item) => {
return sum + (item.price * item.qty);
}, 0);

const total = subtotal - (freeItem ? freeItem.price : 0);
const completeOrder = async () => {
if (!mobile) {
Alert.alert("Enter Mobile Number");
return;
}
if (cart.length === 0) {
Alert.alert("Add Items");
return;
}
try {
const res = await api.post("/orders", {
mobile,
items: cart,
freeItem
});
Alert.alert(
"Order Success",
`Token: ${res.data.order.token}`
);
setCart([]);
setFreeItem(null);
setMobile("");
} catch (err) {
Alert.alert("Error", err.message);
}
};
return (
<ScrollView style={{
padding: 20,
marginTop: 40
}}>
<Text style={{
fontSize: 32,
fontWeight: "bold",
color: "green"
}}>

🍹 FRUTERIA
</Text>
<TextInput
placeholder="Mobile Number"
value={mobile}
onChangeText={setMobile}
keyboardType="phone-pad"
style={{
borderWidth: 1,
padding: 12,
marginTop: 20,
borderRadius: 10
}}
/>
<Text style={{
marginTop: 20,
fontSize: 22,
fontWeight: "bold"
}}>
Juice Items
</Text>
<FlatList
data={items}
keyExtractor={(item, index) => index.toString()}
renderItem={({ item }) => (
<TouchableOpacity
onPress={() => addToCart(item)}
style={{
backgroundColor: "green",
padding: 15,
borderRadius: 12,
marginTop: 10
}}
>
<Text style={{
color: "white",
fontSize: 18
}}>
{item.name} ₹{item.price}
</Text>
</TouchableOpacity>
)}
/>

<Text style={{
marginTop: 25,
fontSize: 24,
fontWeight: "bold"
}}>
Cart
</Text>
{cart.map((item, index) => (
<View
key={index}
style={{
flexDirection: "row",
justifyContent: "space-between",
marginTop: 10,
backgroundColor: "#f1f1f1",
padding: 12,
borderRadius: 10
}}
>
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
<Text style={{
marginTop: 20,
fontSize: 28,
fontWeight: "bold"
}}>

Total: ₹{total}
</Text>
<TouchableOpacity
onPress={completeOrder}
style={{
backgroundColor: "black",
padding: 18,
borderRadius: 12,
marginTop: 20,
marginBottom: 50
}}
>
<Text style={{
color: "white",
textAlign: "center",
fontSize: 20,
fontWeight: "bold"
}}>
Complete Order
</Text>
</TouchableOpacity>
</ScrollView>
);
}