import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';

import { useOrders } from '../context/OrderContext';
import { useTheme } from '../context/ThemeContext';

const ORANGE = '#F47721';

export default function OrdersScreen() {
  const { orders, updateOrderStatus } = useOrders();
  const { isDarkMode } = useTheme();

  const colors = {
    background: isDarkMode ? '#121212' : '#FFF8F0',
    card: isDarkMode ? '#222222' : '#FFFFFF',
    text: isDarkMode ? '#FFFFFF' : '#29231F',
    secondary: isDarkMode ? '#BBBBBB' : '#817970',
    border: isDarkMode ? '#383838' : '#F0E6DC',
    button: isDarkMode ? '#383838' : '#FFF0E5',
  };

  const styles = getStyles(colors);

  const statuses = [
    'Pending',
    'Preparing',
    'Ready',
    'Delivered',
    'Cancelled',
  ];

  const getStatusColor = status => {
    switch (status) {
      case 'Pending':
        return '#E5A000';
      case 'Preparing':
        return '#2585D8';
      case 'Ready':
        return '#8B61D5';
      case 'Delivered':
        return '#299D62';
      case 'Cancelled':
        return '#D94B42';
      default:
        return ORANGE;
    }
  };

  const renderOrder = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.orderHeader}>
        <View>
          <Text style={styles.orderTitle}>
            Order #{String(item.id).slice(-6)}
          </Text>
          <Text style={styles.date}>{item.date}</Text>
        </View>

        <View
          style={[
            styles.statusBadge,
            { backgroundColor: getStatusColor(item.status) + '22' },
          ]}
        >
          <Text
            style={[
              styles.badgeText,
              { color: getStatusColor(item.status) },
            ]}
          >
            {item.status}
          </Text>
        </View>
      </View>

      <View style={styles.divider} />

      <Text style={styles.sectionTitle}>🍽️ Order Items</Text>

      {item.items.map((food, index) => (
        <View
          key={`${food.id}-${index}`}
          style={styles.foodRow}
        >
          <Text style={styles.foodName}>
            {food.name}
          </Text>

          <Text style={styles.foodQuantity}>
            x {food.quantity}
          </Text>
        </View>
      ))}

      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>Total Amount</Text>
        <Text style={styles.total}>
          Rs. {Number(item.totalPrice).toFixed(2)}
        </Text>
      </View>

      <View style={styles.divider} />

      <Text style={styles.sectionTitle}>
        Update Order Status
      </Text>

      <View style={styles.statusRow}>
        {statuses.map(status => (
          <TouchableOpacity
            key={status}
            style={[
              styles.statusButton,
              item.status === status && {
                backgroundColor: getStatusColor(status),
              },
            ]}
            onPress={() => updateOrderStatus(item.id, status)}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.statusButtonText,
                item.status === status && styles.selectedText,
              ]}
            >
              {status}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.brand}>QUICKBITE</Text>
        <Text style={styles.title}>Customer Orders 📦</Text>
        <Text style={styles.subtitle}>
          Track and manage customer orders
        </Text>
      </View>

      <View style={styles.countCard}>
        <Text style={styles.countNumber}>{orders.length}</Text>
        <Text style={styles.countLabel}>Total Customer Orders</Text>
      </View>

      {orders.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyEmoji}>📦</Text>
          <Text style={styles.emptyTitle}>No Orders Yet</Text>
          <Text style={styles.empty}>
            Customer orders will appear here.
          </Text>
        </View>
      ) : (
        <FlatList
          data={[...orders].reverse()}
          keyExtractor={item => String(item.id)}
          renderItem={renderOrder}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const getStyles = colors =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
      padding: 16,
    },
    header: {
      marginBottom: 18,
    },
    brand: {
      color: ORANGE,
      fontSize: 12,
      fontWeight: '900',
      letterSpacing: 3,
      marginBottom: 6,
    },
    title: {
      color: colors.text,
      fontSize: 25,
      fontWeight: '900',
    },
    subtitle: {
      color: colors.secondary,
      fontSize: 13,
      marginTop: 5,
    },
    countCard: {
      backgroundColor: ORANGE,
      padding: 16,
      borderRadius: 16,
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 18,
    },
    countNumber: {
      color: '#FFFFFF',
      fontSize: 27,
      fontWeight: '900',
      marginRight: 12,
    },
    countLabel: {
      color: '#FFFFFF',
      fontSize: 14,
      fontWeight: '800',
    },
    list: {
      paddingBottom: 25,
    },
    card: {
      backgroundColor: colors.card,
      padding: 16,
      borderRadius: 18,
      marginBottom: 15,
      borderWidth: 1,
      borderColor: colors.border,
      elevation: 2,
    },
    orderHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    orderTitle: {
      fontSize: 18,
      fontWeight: '900',
      color: ORANGE,
    },
    date: {
      color: colors.secondary,
      fontSize: 11,
      marginTop: 5,
    },
    statusBadge: {
      paddingHorizontal: 10,
      paddingVertical: 7,
      borderRadius: 9,
    },
    badgeText: {
      fontSize: 11,
      fontWeight: '900',
    },
    divider: {
      height: 1,
      backgroundColor: colors.border,
      marginVertical: 13,
    },
    sectionTitle: {
      fontSize: 15,
      fontWeight: '900',
      color: colors.text,
      marginBottom: 10,
    },
    foodRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginVertical: 5,
    },
    foodName: {
      color: colors.text,
      fontSize: 14,
      flex: 1,
    },
    foodQuantity: {
      color: colors.secondary,
      fontWeight: '700',
    },
    totalRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 15,
    },
    totalLabel: {
      color: colors.secondary,
      fontWeight: '700',
    },
    total: {
      fontSize: 19,
      fontWeight: '900',
      color: ORANGE,
    },
    statusRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
    },
    statusButton: {
      backgroundColor: colors.button,
      paddingVertical: 9,
      paddingHorizontal: 11,
      borderRadius: 9,
    },
    statusButtonText: {
      color: colors.text,
      fontSize: 11,
      fontWeight: '700',
    },
    selectedText: {
      color: '#FFFFFF',
      fontWeight: '900',
    },
    emptyContainer: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingBottom: 60,
    },
    emptyEmoji: {
      fontSize: 60,
      marginBottom: 15,
    },
    emptyTitle: {
      color: colors.text,
      fontSize: 22,
      fontWeight: '900',
    },
    empty: {
      textAlign: 'center',
      marginTop: 8,
      fontSize: 14,
      color: colors.secondary,
    },
  });