// components/MenuCard.js
// Shows one menu item inside a tappable card.
// Props:
//   name     - item name (string)
//   price    - item price (number)
//   details  - extra description (string, optional)
//   onPress  - function called when the card is tapped (passed from the screen)
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function MenuCard({ name, price, details, onPress }) {
  return (
    // TouchableOpacity makes the whole card tappable
    // When tapped it calls onPress, which is passed in from HomeScreen
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.75}>

      {/* Item name */}
      <Text style={styles.name}>{name}</Text>

      {/* Price — always shown as "Rs. 120" format */}
      <Text style={styles.price}>Rs. {price}</Text>

      {/* Details or fallback text when details prop is not provided */}
      <Text style={styles.details}>
        {details ? details : 'No details yet'}
      </Text>

    </TouchableOpacity>
  );
}

// All styles in StyleSheet.create — no inline objects
const styles = StyleSheet.create({
  card: {
    borderWidth: 1,           // visible border around the card
    borderColor: '#C8A97E',   // warm brown border
    borderRadius: 10,         // rounded corners
    padding: 14,              // space inside the card
    marginBottom: 10,         // gap between cards
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  name: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#2C2C2C',
  },
  price: {
    fontSize: 15,
    color: '#B5451B',
    marginTop: 5,
    fontWeight: '600',
  },
  details: {
    fontSize: 13,
    color: '#777',
    marginTop: 5,
    fontStyle: 'italic',
  },
});
