import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
} from 'react-native';

import { useOrders } from '../context/OrderContext';
import { useTheme } from '../context/ThemeContext';

const ORANGE = '#F47721';

export default function OrderHistoryScreen() {
  const { orders } = useOrders();
  const { isDarkMode } = useTheme();

  const colors = {
    background: isDarkMode ? '#121212' : '#FFF8F0',
    card: isDarkMode ? '#222222' : '#FFFFFF',
    text: isDarkMode ? '#FFFFFF' : '#29231F',
    secondary: isDarkMode ? '#BBBBBB' : '#817970',
    border: isDarkMode ? '#383838' : '#F0E6DC',
  };

  const styles = getStyles(colors);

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
        <View style={styles.orderInfo}>
          <Text style={styles.orderTitle}>
            Order #{String(item.id).slice(-6)}
          </Text>

          <Text style={styles.date}>
            {item.date}
          </Text>
        </View>

        <View
          style={[
            styles.statusBadge,
            {
              backgroundColor:
                getStatusColor(item.status) + '22',
            },
          ]}
        >
          <Text
            style={[
              styles.status,
              { color: getStatusColor(item.status) },
            ]}
          >
            {item.status}
          </Text>
        </View>
      </View>

      <View style={styles.divider} />

      <Text style={styles.sectionTitle}>
        🍽️ Ordered Items
      </Text>

      {item.items.map((food, index) => (
        <View
          key={`${food.id}-${index}`}
          style={styles.foodRow}
        >
          <Text style={styles.foodName}>
            {food.name}
          </Text>

          <Text style={styles.quantity}>
            x {food.quantity || 1}
          </Text>
        </View>
      ))}

      <View style={styles.divider} />

      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>
          Total Amount
        </Text>

        <Text style={styles.total}>
          Rs. {Number(item.totalPrice).toFixed(2)}
        </Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.brand}>QUICKBITE</Text>
        <Text style={styles.heading}>My Order History 📋</Text>
        <Text style={styles.subtitle}>
          Keep track of your delicious orders
        </Text>
      </View>

      <View style={styles.countCard}>
        <Text style={styles.countNumber}>
          {orders.length}
        </Text>

        <Text style={styles.countLabel}>
          Total Orders Placed
        </Text>
      </View>

      <FlatList
        data={[...orders].reverse()}
        keyExtractor={item => String(item.id)}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyEmoji}>🛒</Text>

            <Text style={styles.emptyTitle}>
              No Orders Yet
            </Text>

            <Text style={styles.empty}>
              Your placed orders will appear here.
            </Text>
          </View>
        }
        renderItem={renderOrder}
      />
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
      marginBottom: 17,
    },
    brand: {
      color: ORANGE,
      fontSize: 12,
      fontWeight: '900',
      letterSpacing: 3,
      marginBottom: 6,
    },
    heading: {
      fontSize: 24,
      fontWeight: '900',
      color: colors.text,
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
      marginBottom: 17,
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
      flexGrow: 1,
    },
    card: {
      backgroundColor: colors.card,
      padding: 16,
      borderRadius: 17,
      marginBottom: 14,
      borderWidth: 1,
      borderColor: colors.border,
      elevation: 2,
    },
    orderHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    orderInfo: {
      flex: 1,
      marginRight: 8,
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
    status: {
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
    quantity: {
      color: colors.secondary,
      fontWeight: '700',
    },
    totalRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    totalLabel: {
      color: colors.secondary,
      fontWeight: '700',
      fontSize: 13,
    },
    total: {
      color: ORANGE,
      fontSize: 19,
      fontWeight: '900',
    },
    emptyContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingBottom: 50,
    },
    emptyEmoji: {
      fontSize: 60,
      marginBottom: 15,
    },
    emptyTitle: {
      color: colors.text,
      fontSize: 21,
      fontWeight: '900',
    },
    empty: {
      textAlign: 'center',
      marginTop: 8,
      fontSize: 13,
      color: colors.secondary,
    },
  });