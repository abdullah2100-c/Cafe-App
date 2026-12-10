// app/index.js
// Main screen: cafe menu with order total and clear button
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useState } from 'react';                   // useState to track order
import MenuCard from '../components/MenuCard';       // our card component

// --- Menu data array ---
// id must be a string for FlatList keyExtractor
// details is optional — some items have it, some don't (required by assignment)
const menu = [
  { id: '1', name: 'Biryani',          price: 350, details: 'Spicy chicken biryani with raita' },
  { id: '2', name: 'Nihari',           price: 420, details: 'Slow-cooked beef with naan' },
  { id: '3', name: 'Karahi Chicken',   price: 480 },                 // no details
  { id: '4', name: 'Daal Chawal',      price: 180, details: 'Lentils served with steamed rice' },
  { id: '5', name: 'Aloo Paratha',     price: 120 },                 // no details
  { id: '6', name: 'Seekh Kebab',      price: 250, details: '4 pieces served with chutney' },
  { id: '7', name: 'Lassi',            price: 100, details: 'Sweet or salted, 300ml' },
];

export default function HomeScreen() {

  // --- State variables ---
  // itemCount: how many items have been tapped (added to order)
  const [itemCount, setItemCount] = useState(0);
  // total: sum of prices of all tapped items
  const [total, setTotal] = useState(0);

  // --- Handler: called when a card is tapped ---
  // price is passed in from renderItem so we know which item was tapped
  function handleAddItem(price) {
    setItemCount(itemCount + 1);   // add 1 to the item count
    setTotal(total + price);       // add the item's price to the total
  }

  // --- Handler: resets both count and total back to zero ---
  function handleClear() {
    setItemCount(0);
    setTotal(0);
  }

  return (
    <View style={styles.container}>

      {/* Cafe name heading */}
      <Text style={styles.heading}>Campus Bites Cafe</Text>

      {/* Item count — uses menu.length, never hardcoded */}
      <Text style={styles.count}>
        {menu.length} items on the menu
      </Text>

      {/* FlatList takes up the available space; order summary stays below */}
      <FlatList
        data={menu}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          // Pass onPress to MenuCard — when card is tapped, handleAddItem runs
          <MenuCard
            name={item.name}
            price={item.price}
            details={item.details}
            onPress={() => handleAddItem(item.price)}
          />
        )}
        ListEmptyComponent={
          // Shown only when menu array is empty
          <Text style={styles.emptyText}>No items found</Text>
        }
        contentContainerStyle={styles.list}
      />

      {/* Order summary — always visible below the list */}
      <View style={styles.orderBox}>

        <Text style={styles.orderTitle}>Your Order</Text>

        {/* Item count and total update after every tap */}
        <Text style={styles.orderText}>Items: {itemCount}</Text>
        <Text style={styles.orderText}>Total: Rs. {total}</Text>

        {/* Clear Order button — calls handleClear which resets both to 0 */}
        <TouchableOpacity style={styles.clearButton} onPress={handleClear}>
          <Text style={styles.clearButtonText}>Clear Order</Text>
        </TouchableOpacity>

      </View>

    </View>
  );
}

// All styles in StyleSheet.create — no inline objects
const styles = StyleSheet.create({
  container: {
    flex: 1,                      // fill the whole screen
    backgroundColor: '#FFF8F0',
    paddingHorizontal: 16,
    paddingTop: 50,
  },
  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#B5451B',
    textAlign: 'center',
    marginBottom: 6,
  },
  count: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 16,
  },
  list: {
    paddingBottom: 10,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 60,
    fontSize: 20,
    color: '#999',
  },

  // Order summary box at the bottom
  orderBox: {
    borderTopWidth: 2,
    borderTopColor: '#C8A97E',
    paddingTop: 14,
    paddingBottom: 20,
    backgroundColor: '#FFF8F0',
  },
  orderTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#2C2C2C',
    marginBottom: 6,
  },
  orderText: {
    fontSize: 15,
    color: '#444',
    marginBottom: 4,
  },
  clearButton: {
    marginTop: 10,
    backgroundColor: '#B5451B',   // red-brown button
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  clearButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: 'bold',
  },
});
