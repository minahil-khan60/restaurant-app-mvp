import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';

import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';

const ORANGE = '#F47721';

export default function CartScreen({ navigation }) {
  const {
    cartItems,
    removeFromCart,
    changeQuantity,
    clearCart,
    totalPrice,
  } = useCart();

  const { isDarkMode } = useTheme();

  const colors = {
    bg: isDarkMode ? '#121212' : '#FFF8F0',
    card: isDarkMode ? '#222222' : '#FFFFFF',
    text: isDarkMode ? '#FFFFFF' : '#29231F',
    muted: isDarkMode ? '#BBBBBB' : '#817970',
    border: isDarkMode ? '#383838' : '#F0E6DC',
  };

  const styles = getStyles(colors);

  const placeOrder = () => {
    if (!cartItems.length) {
      Alert.alert('Empty Cart', 'Please add food first.');
      return;
    }

    navigation.navigate('Checkout');
  };

  const renderItem = ({ item }) => (
    <View style={styles.itemCard}>
      <View style={styles.itemInfo}>
        <Text style={styles.itemName}>{item.name}</Text>

        <Text style={styles.price}>
          Rs. {Number(item.price).toFixed(2)} each
        </Text>

        <Text style={styles.subtotal}>
          Subtotal: Rs. {(Number(item.price) * item.quantity).toFixed(2)}
        </Text>

        <View style={styles.quantityRow}>
          <TouchableOpacity
            style={styles.quantityButton}
            onPress={() => changeQuantity(item.id, -1)}
          >
            <Text style={styles.quantityText}>−</Text>
          </TouchableOpacity>

          <Text style={styles.quantity}>{item.quantity}</Text>

          <TouchableOpacity
            style={styles.quantityButton}
            onPress={() => changeQuantity(item.id, 1)}
          >
            <Text style={styles.quantityText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity
        style={styles.removeButton}
        onPress={() => removeFromCart(item.id)}
      >
        <Text style={styles.removeText}>Remove</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      {cartItems.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyEmoji}>🛒</Text>
          <Text style={styles.emptyTitle}>Your Cart is Empty</Text>
          <Text style={styles.emptyDescription}>
            Your favourite food is waiting for you!
          </Text>

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => navigation.navigate('Menu')}
          >
            <Text style={styles.buttonText}>Explore Menu →</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <FlatList
            data={cartItems}
            renderItem={renderItem}
            keyExtractor={item => String(item.id)}
            contentContainerStyle={styles.list}
            ListHeaderComponent={
              <View style={styles.header}>
                <Text style={styles.heading}>My Cart 🛒</Text>
                <Text style={styles.subheading}>
                  Review your delicious choices
                </Text>
              </View>
            }
          />

          <View style={styles.footer}>
            <Text style={styles.summaryTitle}>Order Summary</Text>

            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total Items</Text>
              <Text style={styles.totalValue}>
                {cartItems.reduce((sum, item) => sum + item.quantity, 0)}
              </Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total Bill</Text>
              <Text style={styles.totalPrice}>
                Rs. {Number(totalPrice).toFixed(2)}
              </Text>
            </View>

            <TouchableOpacity
              style={styles.orderButton}
              onPress={placeOrder}
            >
              <Text style={styles.buttonText}>
                Proceed to Checkout →
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.clearButton}
              onPress={() =>
                Alert.alert(
                  'Clear Cart',
                  'Remove all items from your cart?',
                  [
                    { text: 'Cancel', style: 'cancel' },
                    { text: 'Yes, Clear', onPress: clearCart },
                  ]
                )
              }
            >
              <Text style={styles.clearText}>Clear Cart</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
}

const getStyles = colors => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  list: {
    padding: 17,
    paddingBottom: 10,
  },
  header: {
    marginBottom: 20,
  },
  heading: {
    color: colors.text,
    fontSize: 28,
    fontWeight: '900',
  },
  subheading: {
    color: colors.muted,
    fontSize: 13,
    marginTop: 5,
  },
  itemCard: {
    backgroundColor: colors.card,
    padding: 17,
    borderRadius: 18,
    marginBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    elevation: 2,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '900',
    marginBottom: 6,
  },
  price: {
    color: colors.muted,
    fontSize: 12,
  },
  subtotal: {
    color: ORANGE,
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 6,
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 13,
  },
  quantityButton: {
    backgroundColor: ORANGE,
    width: 32,
    height: 32,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityText: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
  },
  quantity: {
    color: colors.text,
    fontWeight: 'bold',
    fontSize: 17,
    marginHorizontal: 17,
  },
  removeButton: {
    backgroundColor: '#FFE8E2',
    padding: 9,
    borderRadius: 9,
    marginLeft: 8,
  },
  removeText: {
    color: '#D94B42',
    fontWeight: 'bold',
    fontSize: 11,
  },
  footer: {
    backgroundColor: colors.card,
    padding: 20,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderWidth: 1,
    borderColor: colors.border,
  },
  summaryTitle: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '900',
    marginBottom: 15,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 7,
  },
  totalLabel: {
    color: colors.muted,
    fontSize: 14,
  },
  totalValue: {
    color: colors.text,
    fontWeight: 'bold',
  },
  totalPrice: {
    color: ORANGE,
    fontSize: 23,
    fontWeight: '900',
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 10,
  },
  orderButton: {
    backgroundColor: ORANGE,
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 15,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '900',
    fontSize: 15,
  },
  clearButton: {
    alignItems: 'center',
    padding: 12,
  },
  clearText: {
    color: '#E05252',
    fontWeight: 'bold',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },
  emptyEmoji: {
    fontSize: 65,
    marginBottom: 15,
  },
  emptyTitle: {
    color: colors.text,
    fontSize: 23,
    fontWeight: '900',
  },
  emptyDescription: {
    color: colors.muted,
    marginTop: 8,
    marginBottom: 22,
    textAlign: 'center',
  },
  primaryButton: {
    backgroundColor: ORANGE,
    paddingHorizontal: 27,
    paddingVertical: 14,
    borderRadius: 13,
  },
});