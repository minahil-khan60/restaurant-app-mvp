import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';

import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrderContext';
import { useTheme } from '../context/ThemeContext';

const ORANGE = '#F47721';

const orderTypes = ['Dine In', 'Take Away', 'Delivery'];

export default function CheckoutScreen({ navigation }) {
  const { cartItems, totalPrice, clearCart } = useCart();
  const { addOrder } = useOrders();
  const { isDarkMode } = useTheme();

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [orderType, setOrderType] = useState('Delivery');
  const [submitting, setSubmitting] = useState(false);

  const colors = {
    bg: isDarkMode ? '#121212' : '#FFF8F0',
    card: isDarkMode ? '#222222' : '#FFFFFF',
    text: isDarkMode ? '#FFFFFF' : '#29231F',
    muted: isDarkMode ? '#BBBBBB' : '#817970',
    border: isDarkMode ? '#444444' : '#EFE5DA',
    input: isDarkMode ? '#292929' : '#FFFFFF',
  };

  const styles = getStyles(colors);

  const handlePlaceOrder = () => {
    if (cartItems.length === 0) {
      Alert.alert('Empty Cart', 'Please add food to your cart.');
      return;
    }

    if (!customerName.trim()) {
      Alert.alert('Missing Name', 'Please enter your name.');
      return;
    }

    const phoneDigits = phone.replace(/\D/g, '');

    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      Alert.alert('Invalid Phone', 'Please enter a valid phone number.');
      return;
    }

    if (orderType === 'Delivery' && !address.trim()) {
      Alert.alert('Missing Address', 'Please enter your delivery address.');
      return;
    }

    if (submitting) return;

    setSubmitting(true);

    try {
      addOrder(cartItems, totalPrice, {
        customerName: customerName.trim(),
        phone: phone.trim(),
        orderType,
        address: orderType === 'Delivery' ? address.trim() : '',
      });

      clearCart();

      Alert.alert(
        'Order Successful!',
        'Your order has been placed successfully.',
        [
          {
            text: 'OK',
            onPress: () => navigation.navigate('Menu'),
          },
        ]
      );
    } catch (error) {
      console.log('Order error:', error);
      Alert.alert('Error', 'Could not place your order. Please try again.');
      setSubmitting(false);
    }
  };

  return (
    <ScrollView
      style={{ backgroundColor: colors.bg }}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.heading}>Checkout 🧾</Text>
      <Text style={styles.subtitle}>Complete your order details</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Choose Order Type</Text>

        <View style={styles.typeContainer}>
          {orderTypes.map(type => (
            <TouchableOpacity
              key={type}
              style={[
                styles.typeButton,
                orderType === type && styles.selectedType,
              ]}
              onPress={() => setOrderType(type)}
            >
              <Text
                style={[
                  styles.typeText,
                  orderType === type && styles.selectedTypeText,
                ]}
              >
                {type === 'Dine In' ? '🍽 ' : type === 'Take Away' ? '🥡 ' : '🚚 '}
                {type}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Customer Details</Text>

        <Text style={styles.label}>Full Name *</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your name"
          placeholderTextColor={colors.muted}
          value={customerName}
          onChangeText={setCustomerName}
        />

        <Text style={styles.label}>Phone Number *</Text>
        <TextInput
          style={styles.input}
          placeholder="03XXXXXXXXX"
          placeholderTextColor={colors.muted}
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
          maxLength={15}
        />

        {orderType === 'Delivery' && (
          <>
            <Text style={styles.label}>Delivery Address *</Text>
            <TextInput
              style={[styles.input, styles.addressInput]}
              placeholder="Enter complete delivery address"
              placeholderTextColor={colors.muted}
              value={address}
              onChangeText={setAddress}
              multiline
              textAlignVertical="top"
            />
          </>
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Order Summary</Text>

        {cartItems.map(item => (
          <View key={String(item.id)} style={styles.summaryRow}>
            <Text style={styles.itemName}>
              {item.name} × {item.quantity}
            </Text>
            <Text style={styles.itemPrice}>
              Rs. {(Number(item.price) * item.quantity).toFixed(2)}
            </Text>
          </View>
        ))}

        <View style={styles.divider} />

        <View style={styles.summaryRow}>
          <Text style={styles.totalLabel}>Total Bill</Text>
          <Text style={styles.totalPrice}>
            Rs. {Number(totalPrice).toFixed(2)}
          </Text>
        </View>
      </View>

      <TouchableOpacity
        style={[styles.placeButton, submitting && { opacity: 0.6 }]}
        onPress={handlePlaceOrder}
        disabled={submitting}
      >
        <Text style={styles.placeButtonText}>
          {submitting ? 'Placing Order...' : 'Confirm & Place Order →'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const getStyles = colors => StyleSheet.create({
  container: {
    padding: 18,
    paddingBottom: 35,
  },
  heading: {
    color: colors.text,
    fontSize: 28,
    fontWeight: '900',
  },
  subtitle: {
    color: colors.muted,
    marginTop: 5,
    marginBottom: 20,
  },
  section: {
    backgroundColor: colors.card,
    borderRadius: 17,
    padding: 16,
    marginBottom: 17,
    borderWidth: 1,
    borderColor: colors.border,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '900',
    marginBottom: 15,
  },
  typeContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  typeButton: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 11,
    paddingVertical: 12,
    paddingHorizontal: 10,
  },
  selectedType: {
    backgroundColor: ORANGE,
    borderColor: ORANGE,
  },
  typeText: {
    color: colors.text,
    fontWeight: 'bold',
    fontSize: 12,
  },
  selectedTypeText: {
    color: '#FFFFFF',
  },
  label: {
    color: colors.text,
    fontSize: 13,
    fontWeight: 'bold',
    marginBottom: 7,
    marginTop: 10,
  },
  input: {
    backgroundColor: colors.input,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 11,
    padding: 13,
    color: colors.text,
    fontSize: 14,
  },
  addressInput: {
    minHeight: 90,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 8,
  },
  itemName: {
    color: colors.text,
    flex: 1,
    fontSize: 13,
  },
  itemPrice: {
    color: colors.muted,
    fontSize: 13,
    marginLeft: 8,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 10,
  },
  totalLabel: {
    color: colors.text,
    fontSize: 15,
    fontWeight: 'bold',
  },
  totalPrice: {
    color: ORANGE,
    fontSize: 20,
    fontWeight: '900',
  },
  placeButton: {
    backgroundColor: ORANGE,
    padding: 17,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 3,
  },
  placeButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '900',
  },
});