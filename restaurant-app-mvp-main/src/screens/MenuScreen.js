import React, { useState, useMemo, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Image,
  ScrollView,
} from 'react-native';

import { menuItems as menuData } from '../data/menu';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';

const ORANGE = '#F47721';
const CREAM = '#FFF8F0';

const categories = ['All', 'Starters', 'Mains', 'Desserts', 'Drinks'];

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600';

export default function MenuScreen({ navigation }) {
  const { isDarkMode } = useTheme();
  const { addToCart, cartCount = 0 } = useCart();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [showTopButton, setShowTopButton] = useState(false);

  const flatListRef = useRef(null);

  // Screen render counter
  const renderCount = useRef(0);
  renderCount.current += 1;

  const items = Array.isArray(menuData) ? menuData : [];

  const bg = isDarkMode ? '#121212' : CREAM;
  const card = isDarkMode ? '#222222' : '#FFFFFF';
  const text = isDarkMode ? '#FFFFFF' : '#29231F';
  const muted = isDarkMode ? '#BBBBBB' : '#817970';
  const inputBg = isDarkMode ? '#292929' : '#FFFFFF';
  const borderColor = isDarkMode ? '#444444' : '#EFE5DA';

  const filteredItems = useMemo(() => {
    const searchText = search.trim().toLowerCase();

    return items.filter(item => {
      const matchCategory =
        category === 'All' ||
        String(item.category || '').toLowerCase() ===
          category.toLowerCase();

      const searchableText = [
        item.name,
        item.description,
        item.category,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      const matchSearch = searchableText.includes(searchText);

      return matchCategory && matchSearch;
    });
  }, [items, category, search]);

  // Scroll to top
  const scrollToTop = () => {
    flatListRef.current?.scrollToOffset({
      offset: 0,
      animated: true,
    });
  };

  // Show Top button after scrolling
  const handleScroll = event => {
    const scrollPosition = event.nativeEvent.contentOffset.y;
    setShowTopButton(scrollPosition > 300);
  };

  const renderItem = ({ item }) => {
    const available = item.isAvailable !== false;

    const imageSource =
      typeof item.image === 'number'
        ? item.image
        : typeof item.image === 'string' &&
          item.image.startsWith('http')
        ? { uri: item.image }
        : { uri: FALLBACK_IMAGE };

    return (
      <View style={[styles.foodCard, { backgroundColor: card }]}>
        <Image
          source={imageSource}
          style={styles.foodImage}
          resizeMode="cover"
        />

        <View style={styles.foodInfo}>
          <View style={styles.nameRow}>
            <Text style={[styles.foodName, { color: text }]}>
              {item.name}
            </Text>

            {item.isSpecial && (
              <Text style={styles.special}>SPECIAL</Text>
            )}
          </View>

          <Text style={[styles.description, { color: muted }]}>
            {item.description}
          </Text>

          <View style={styles.bottomRow}>
            <View>
              <Text style={styles.price}>
                Rs. {item.price}
              </Text>

              <Text
                style={{
                  color: available ? '#299B57' : '#E05252',
                  fontSize: 11,
                  marginTop: 4,
                }}
              >
                {available ? '● Available' : '● Unavailable'}
              </Text>
            </View>

            <TouchableOpacity
              style={[
                styles.addButton,
                !available && { backgroundColor: '#888888' },
              ]}
              disabled={!available}
              onPress={() => addToCart(item)}
            >
              <Text style={styles.addText}>+ Add</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  };

  const listHeader = (
    <View>
      <View style={styles.topRow}>
        <View style={{ flex: 1 }}>
          <Text style={[styles.greeting, { color: muted }]}>
            WELCOME TO
          </Text>

          <Text style={[styles.brand, { color: text }]}>
            Quick<Text style={{ color: ORANGE }}>Bite.</Text>
          </Text>

          <Text style={[styles.subtitle, { color: muted }]}>
            Delicious food, delivered with love!
          </Text>
        </View>

        <TouchableOpacity
          style={styles.cartIcon}
          onPress={() => navigation.navigate('Cart')}
        >
          <Text style={{ fontSize: 23 }}>🛒</Text>

          <View style={styles.cartBadge}>
            <Text style={styles.badgeText}>{cartCount}</Text>
          </View>
        </TouchableOpacity>
      </View>

      <View style={styles.quickButtons}>
        <TouchableOpacity
          style={styles.quickButton}
          onPress={() => navigation.navigate('OrderHistory')}
        >
          <Text style={styles.quickText}>📦 Orders</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.quickButton}
          onPress={() => navigation.navigate('Reservation')}
        >
          <Text style={styles.quickText}>🍽 Reservation</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.quickButton}
          onPress={() => navigation.navigate('Profile')}
        >
          <Text style={styles.quickText}>👤 Profile</Text>
        </TouchableOpacity>
      </View>

      <Text style={[styles.sectionTitle, { color: text }]}>
        Find your favourite food
      </Text>

      <View
        style={[
          styles.searchBox,
          {
            backgroundColor: inputBg,
            borderColor: borderColor,
          },
        ]}
      >
        <Text style={{ fontSize: 19 }}>🔍</Text>

        <TextInput
          style={[styles.searchInput, { color: text }]}
          placeholder="Search food, category..."
          placeholderTextColor={muted}
          value={search}
          onChangeText={setSearch}
          autoCorrect={false}
        />

        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch('')}>
            <Text style={{ fontSize: 18, color: ORANGE }}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      <Text style={[styles.sectionTitle, { color: text }]}>
        Food Categories
      </Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {categories.map(item => (
          <TouchableOpacity
            key={item}
            onPress={() => setCategory(item)}
            style={[
              styles.categoryButton,
              {
                backgroundColor:
                  category === item ? ORANGE : card,
                borderColor: borderColor,
              },
            ]}
          >
            <Text
              style={[
                styles.categoryText,
                {
                  color: category === item ? '#FFFFFF' : text,
                },
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Screen renders counter */}
      <Text style={styles.renderCounter}>
        Screen renders: {renderCount.current}
      </Text>

      <View style={styles.menuHeading}>
        <Text style={[styles.sectionTitle, { color: text }]}>
          Popular Dishes
        </Text>

        <Text style={{ color: muted, fontSize: 12 }}>
          {filteredItems.length} items
        </Text>
      </View>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      <FlatList
        ref={flatListRef}
        data={filteredItems}
        keyExtractor={item => String(item.id)}
        renderItem={renderItem}
        ListHeaderComponent={listHeader}
        ListEmptyComponent={
          <Text
            style={{
              color: muted,
              textAlign: 'center',
              margin: 25,
            }}
          >
            No food found. Try another search.
          </Text>
        }
        contentContainerStyle={{
          padding: 18,
          paddingBottom: 30,
        }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        onScroll={handleScroll}
        scrollEventThrottle={16}
      />

      {/* Orange Scroll To Top Button */}
      {showTopButton && (
        <TouchableOpacity
          style={styles.topButton}
          onPress={scrollToTop}
          activeOpacity={0.8}
          accessibilityLabel="Scroll to top"
        >
          <Text style={styles.topButtonText}>↑ Top</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },

  greeting: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 2,
  },

  brand: {
    fontSize: 32,
    fontWeight: '900',
    marginTop: 3,
  },

  subtitle: {
    fontSize: 12,
    marginTop: 4,
  },

  cartIcon: {
    backgroundColor: '#FFF0E3',
    padding: 13,
    borderRadius: 16,
  },

  cartBadge: {
    position: 'absolute',
    right: -5,
    top: -5,
    backgroundColor: ORANGE,
    width: 21,
    height: 21,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },

  badgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: 'bold',
  },

  quickButtons: {
    flexDirection: 'row',
    marginHorizontal: -3,
    marginBottom: 24,
  },

  quickButton: {
    flex: 1,
    backgroundColor: ORANGE,
    paddingVertical: 12,
    paddingHorizontal: 3,
    borderRadius: 12,
    marginHorizontal: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },

  quickText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 10,
    textAlign: 'center',
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: '900',
    marginBottom: 12,
    marginTop: 8,
  },

  searchBox: {
    borderRadius: 14,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1,
  },

  searchInput: {
    flex: 1,
    padding: 14,
    fontSize: 13,
  },

  categoryButton: {
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 22,
    marginRight: 9,
    marginBottom: 16,
    borderWidth: 1,
  },

  categoryText: {
    fontSize: 12,
    fontWeight: 'bold',
  },

  renderCounter: {
    color: '#888888',
    fontSize: 12,
    marginTop: 5,
    marginBottom: 12,
  },

  menuHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  foodCard: {
    borderRadius: 19,
    marginBottom: 17,
    overflow: 'hidden',
    elevation: 3,
  },

  foodImage: {
    width: '100%',
    height: 175,
    backgroundColor: '#EEEEEE',
  },

  foodInfo: {
    padding: 15,
  },

  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },

  foodName: {
    fontSize: 18,
    fontWeight: '900',
  },

  special: {
    color: '#FFFFFF',
    backgroundColor: ORANGE,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 7,
    fontSize: 9,
    fontWeight: 'bold',
    marginLeft: 8,
  },

  description: {
    fontSize: 12,
    lineHeight: 19,
    marginTop: 7,
  },

  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 13,
  },

  price: {
    color: ORANGE,
    fontSize: 17,
    fontWeight: '900',
  },

  addButton: {
    backgroundColor: ORANGE,
    paddingHorizontal: 20,
    paddingVertical: 11,
    borderRadius: 11,
  },

  addText: {
    color: '#FFFFFF',
    fontWeight: '900',
    fontSize: 12,
  },

  topButton: {
    position: 'absolute',
    bottom: 25,
    right: 18,
    backgroundColor: ORANGE,
    paddingHorizontal: 19,
    paddingVertical: 13,
    borderRadius: 30,
    elevation: 6,
  },

  topButtonText: {
    color: '#FFFFFF',
    fontWeight: '900',
    fontSize: 14,
  },
});