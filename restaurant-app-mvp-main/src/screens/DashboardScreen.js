import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';

import { menuItems } from '../data/menu';
import { useOrders } from '../context/OrderContext';
import { useTheme } from '../context/ThemeContext';

const ORANGE = '#F47721';

export default function DashboardScreen({ navigation }) {
  const { isDarkMode } = useTheme();
  const { orders } = useOrders();

  const colors = {
    background: isDarkMode ? '#121212' : '#FFF8F0',
    card: isDarkMode ? '#222222' : '#FFFFFF',
    text: isDarkMode ? '#FFFFFF' : '#29231F',
    secondary: isDarkMode ? '#BBBBBB' : '#817970',
    input: isDarkMode ? '#333333' : '#FAFAFA',
    border: isDarkMode ? '#383838' : '#F0E6DC',
    category: isDarkMode ? '#383838' : '#FFF0E5',
    cancel: '#D94B42',
  };

  const styles = getStyles(colors);

  const [items, setItems] = useState(menuItems);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('Mains');
  const [editingId, setEditingId] = useState(null);

  const availableCount = items.filter(
    item => item.isAvailable
  ).length;

  const resetForm = () => {
    setName('');
    setDescription('');
    setPrice('');
    setCategory('Mains');
    setEditingId(null);
  };

  const saveItem = () => {
    if (
      !name.trim() ||
      !description.trim() ||
      !price.trim()
    ) {
      Alert.alert(
        'Missing Information',
        'Please fill in all fields.'
      );
      return;
    }

    const numericPrice = Number(price);

    if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
      Alert.alert(
        'Invalid Price',
        'Enter a valid price greater than zero.'
      );
      return;
    }

    if (editingId !== null) {
      setItems(previous =>
        previous.map(item =>
          item.id === editingId
            ? {
                ...item,
                name: name.trim(),
                description: description.trim(),
                price: numericPrice,
                category,
              }
            : item
        )
      );

      Alert.alert('Success', 'Menu item updated.');
    } else {
      const newItem = {
        id: Date.now().toString(),
        name: name.trim(),
        description: description.trim(),
        price: numericPrice,
        category,
        isSpecial: false,
        isAvailable: true,
      };

      setItems(previous => [...previous, newItem]);

      Alert.alert('Success', 'New menu item added.');
    }

    resetForm();
  };

  const editItem = item => {
    setEditingId(item.id);
    setName(item.name);
    setDescription(item.description);
    setPrice(String(item.price));
    setCategory(item.category);
  };

  const deleteItem = id => {
    Alert.alert(
      'Delete Item',
      'Are you sure you want to delete this item?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setItems(previous =>
              previous.filter(item => item.id !== id)
            );

            if (editingId === id) {
              resetForm();
            }
          },
        },
      ]
    );
  };

  const toggleAvailability = id => {
    setItems(previous =>
      previous.map(item =>
        item.id === id
          ? { ...item, isAvailable: !item.isAvailable }
          : item
      )
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.header}>
        <Text style={styles.welcome}>QUICKBITE</Text>
        <Text style={styles.title}>Manager Dashboard</Text>
        <Text style={styles.subtitle}>
          Manage your restaurant with ease
        </Text>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statEmoji}>🍽️</Text>
          <Text style={styles.statNumber}>{items.length}</Text>
          <Text style={styles.statLabel}>Total Items</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statEmoji}>✅</Text>
          <Text style={styles.statNumber}>{availableCount}</Text>
          <Text style={styles.statLabel}>Available</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statEmoji}>📦</Text>
          <Text style={styles.statNumber}>{orders.length}</Text>
          <Text style={styles.statLabel}>Orders</Text>
        </View>
      </View>

      <TouchableOpacity
        style={styles.ordersButton}
        onPress={() => navigation.navigate('Orders')}
        activeOpacity={0.85}
      >
        <Text style={styles.ordersEmoji}>📋</Text>
        <View style={styles.ordersInfo}>
          <Text style={styles.ordersTitle}>
            Manage Customer Orders
          </Text>
          <Text style={styles.ordersSubtitle}>
            View and update customer orders
          </Text>
        </View>
        <Text style={styles.ordersCount}>{orders.length} →</Text>
      </TouchableOpacity>

      <View style={styles.formCard}>
        <Text style={styles.sectionTitle}>
          {editingId !== null
            ? '✏️ Edit Menu Item'
            : '➕ Add New Menu Item'}
        </Text>

        <Text style={styles.label}>Food Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter food name"
          placeholderTextColor={colors.secondary}
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.label}>Description</Text>
        <TextInput
          style={[styles.input, styles.descriptionInput]}
          placeholder="Enter food description"
          placeholderTextColor={colors.secondary}
          value={description}
          onChangeText={setDescription}
          multiline
        />

        <Text style={styles.label}>Price</Text>
        <TextInput
          style={styles.input}
          placeholder="Price (Rs.)"
          placeholderTextColor={colors.secondary}
          value={price}
          onChangeText={setPrice}
          keyboardType="decimal-pad"
        />

        <Text style={styles.label}>Select Category</Text>

        <View style={styles.categoryRow}>
          {['Starters', 'Mains', 'Desserts', 'Drinks'].map(
            value => (
              <TouchableOpacity
                key={value}
                style={[
                  styles.categoryButton,
                  category === value && styles.selectedCategory,
                ]}
                onPress={() => setCategory(value)}
              >
                <Text
                  style={[
                    styles.categoryText,
                    category === value &&
                      styles.selectedCategoryText,
                  ]}
                >
                  {value}
                </Text>
              </TouchableOpacity>
            )
          )}
        </View>

        <TouchableOpacity
          style={styles.saveButton}
          onPress={saveItem}
          activeOpacity={0.85}
        >
          <Text style={styles.buttonText}>
            {editingId !== null ? 'Update Item' : '+ Add Item'}
          </Text>
        </TouchableOpacity>

        {editingId !== null && (
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={resetForm}
          >
            <Text style={styles.cancelText}>
              Cancel Editing
            </Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.menuHeader}>
        <Text style={styles.sectionTitle}>
          Manage Menu Items
        </Text>
        <Text style={styles.itemCount}>
          {items.length} Items
        </Text>
      </View>

      {items.map(item => (
        <View key={item.id} style={styles.itemCard}>
          <View style={styles.itemTopRow}>
            <View style={styles.itemNameContainer}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.categoryLabel}>
                {item.category}
              </Text>
            </View>

            <Text style={styles.price}>
              Rs. {Number(item.price).toFixed(2)}
            </Text>
          </View>

          <Text style={styles.descriptionText}>
            {item.description}
          </Text>

          <View style={styles.itemBottomRow}>
            <Text
              style={[
                styles.availability,
                item.isAvailable
                  ? styles.available
                  : styles.unavailable,
              ]}
            >
              {item.isAvailable
                ? '● Available'
                : '● Unavailable'}
            </Text>
          </View>

          <View style={styles.actionRow}>
            <TouchableOpacity
              style={styles.editButton}
              onPress={() => editItem(item)}
            >
              <Text style={styles.buttonText}>Edit</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.toggleButton}
              onPress={() => toggleAvailability(item.id)}
            >
              <Text style={styles.buttonText}>
                {item.isAvailable ? 'Disable' : 'Enable'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => deleteItem(item.id)}
            >
              <Text style={styles.buttonText}>Delete</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}

      {items.length === 0 && (
        <Text style={styles.emptyText}>
          No menu items available. Add your first item above.
        </Text>
      )}
    </ScrollView>
  );
}

const getStyles = colors =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      padding: 17,
      paddingBottom: 35,
    },
    header: {
      marginBottom: 22,
    },
    welcome: {
      color: ORANGE,
      fontSize: 12,
      fontWeight: '900',
      letterSpacing: 3,
      marginBottom: 7,
    },
    title: {
      color: colors.text,
      fontSize: 27,
      fontWeight: '900',
    },
    subtitle: {
      color: colors.secondary,
      fontSize: 13,
      marginTop: 5,
    },
    statsRow: {
      flexDirection: 'row',
      gap: 9,
      marginBottom: 17,
    },
    statCard: {
      flex: 1,
      backgroundColor: colors.card,
      paddingVertical: 16,
      borderRadius: 17,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: colors.border,
      elevation: 2,
    },
    statEmoji: {
      fontSize: 20,
      marginBottom: 7,
    },
    statNumber: {
      fontSize: 23,
      fontWeight: '900',
      color: ORANGE,
    },
    statLabel: {
      color: colors.secondary,
      fontSize: 11,
      marginTop: 5,
    },
    ordersButton: {
      backgroundColor: ORANGE,
      padding: 16,
      borderRadius: 16,
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 22,
    },
    ordersEmoji: {
      fontSize: 25,
      marginRight: 12,
    },
    ordersInfo: {
      flex: 1,
    },
    ordersTitle: {
      color: '#FFFFFF',
      fontSize: 15,
      fontWeight: '900',
    },
    ordersSubtitle: {
      color: '#FFF0E5',
      fontSize: 11,
      marginTop: 4,
    },
    ordersCount: {
      color: '#FFFFFF',
      fontWeight: '900',
      fontSize: 14,
    },
    formCard: {
      backgroundColor: colors.card,
      padding: 17,
      borderRadius: 19,
      marginBottom: 25,
      borderWidth: 1,
      borderColor: colors.border,
      elevation: 2,
    },
    sectionTitle: {
      color: colors.text,
      fontSize: 19,
      fontWeight: '900',
      marginBottom: 15,
    },
    label: {
      color: colors.text,
      fontWeight: '700',
      fontSize: 13,
      marginBottom: 7,
    },
    input: {
      backgroundColor: colors.input,
      color: colors.text,
      borderColor: colors.border,
      borderWidth: 1,
      padding: 13,
      borderRadius: 11,
      marginBottom: 14,
      fontSize: 14,
    },
    descriptionInput: {
      minHeight: 75,
      textAlignVertical: 'top',
    },
    categoryRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
      marginBottom: 17,
    },
    categoryButton: {
      backgroundColor: colors.category,
      paddingVertical: 10,
      paddingHorizontal: 12,
      borderRadius: 10,
    },
    selectedCategory: {
      backgroundColor: ORANGE,
    },
    categoryText: {
      color: colors.text,
      fontSize: 12,
      fontWeight: '600',
    },
    selectedCategoryText: {
      color: '#FFFFFF',
      fontWeight: '900',
    },
    saveButton: {
      backgroundColor: ORANGE,
      padding: 15,
      borderRadius: 12,
      alignItems: 'center',
    },
    buttonText: {
      color: '#FFFFFF',
      fontWeight: '900',
      fontSize: 13,
    },
    cancelButton: {
      alignItems: 'center',
      padding: 12,
    },
    cancelText: {
      color: colors.cancel,
      fontWeight: 'bold',
    },
    menuHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    itemCount: {
      color: ORANGE,
      fontWeight: '800',
      fontSize: 12,
    },
    itemCard: {
      backgroundColor: colors.card,
      padding: 16,
      borderRadius: 17,
      marginBottom: 13,
      borderWidth: 1,
      borderColor: colors.border,
      elevation: 2,
    },
    itemTopRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
    },
    itemNameContainer: {
      flex: 1,
      marginRight: 8,
    },
    itemName: {
      color: colors.text,
      fontSize: 17,
      fontWeight: '900',
    },
    categoryLabel: {
      color: ORANGE,
      fontSize: 11,
      fontWeight: '700',
      marginTop: 5,
    },
    price: {
      fontSize: 15,
      fontWeight: '900',
      color: ORANGE,
    },
    descriptionText: {
      color: colors.secondary,
      marginTop: 10,
      fontSize: 13,
      lineHeight: 19,
    },
    itemBottomRow: {
      marginTop: 12,
    },
    availability: {
      fontWeight: '800',
      fontSize: 12,
    },
    available: {
      color: '#35A66B',
    },
    unavailable: {
      color: '#E05252',
    },
    actionRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
      marginTop: 14,
    },
    editButton: {
      backgroundColor: '#1976D2',
      paddingVertical: 10,
      paddingHorizontal: 17,
      borderRadius: 9,
    },
    toggleButton: {
      backgroundColor: '#555555',
      paddingVertical: 10,
      paddingHorizontal: 15,
      borderRadius: 9,
    },
    deleteButton: {
      backgroundColor: '#D94B42',
      paddingVertical: 10,
      paddingHorizontal: 15,
      borderRadius: 9,
    },
    emptyText: {
      color: colors.secondary,
      textAlign: 'center',
      padding: 20,
    },
  });