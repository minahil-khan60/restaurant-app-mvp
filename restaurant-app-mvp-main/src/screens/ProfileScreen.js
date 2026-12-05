import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Switch,
  Alert,
  ScrollView,
} from 'react-native';

import { useProfile } from '../context/ProfileContext';
import { useTheme } from '../context/ThemeContext';

const ORANGE = '#F47721';

export default function ProfileScreen() {
  const { profile, updateProfile } = useProfile();
  const { isDarkMode, toggleTheme } = useTheme();

  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);

  const colors = {
    background: isDarkMode ? '#121212' : '#FFF8F0',
    card: isDarkMode ? '#222222' : '#FFFFFF',
    text: isDarkMode ? '#FFFFFF' : '#292929',
    secondary: isDarkMode ? '#BBBBBB' : '#777777',
    input: isDarkMode ? '#303030' : '#FFF5ED',
    border: isDarkMode ? '#444444' : '#F0E0D2',
    button: ORANGE,
  };

  const styles = getStyles(colors);

  const handleSave = () => {
    if (!name.trim() || !email.trim()) {
      Alert.alert(
        'Missing Information',
        'Please enter your name and email.'
      );
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {
      Alert.alert(
        'Invalid Email',
        'Please enter a valid email address.'
      );
      return;
    }

    updateProfile({
      name: name.trim(),
      email: email.trim(),
    });

    Alert.alert(
      'Success',
      'Your profile has been updated successfully!'
    );
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.brand}>QUICKBITE</Text>
      <Text style={styles.heading}>My Profile</Text>
      <Text style={styles.subtitle}>
        Manage your personal information and preferences.
      </Text>

      <View style={styles.profileHeader}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {name.trim()
              ? name.trim().charAt(0).toUpperCase()
              : 'U'}
          </Text>
        </View>

        <Text style={styles.profileName}>
          {name.trim() || 'Restaurant User'}
        </Text>

        <Text style={styles.profileEmail}>
          {email || 'user@example.com'}
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>
          Personal Information
        </Text>

        <Text style={styles.label}>Full Name</Text>

        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="Enter your name"
          placeholderTextColor={colors.secondary}
        />

        <Text style={styles.label}>Email Address</Text>

        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          placeholder="Enter your email"
          placeholderTextColor={colors.secondary}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <TouchableOpacity
          style={styles.button}
          onPress={handleSave}
          activeOpacity={0.85}
        >
          <Text style={styles.buttonText}>
            Save Profile
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.themeCard}>
        <View style={styles.themeRow}>
          <View style={styles.themeIcon}>
            <Text style={styles.themeIconText}>
              {isDarkMode ? '🌙' : '☀️'}
            </Text>
          </View>

          <View style={styles.themeInfo}>
            <Text style={styles.themeTitle}>
              Dark Mode
            </Text>

            <Text style={styles.themeDescription}>
              Switch between light and dark appearance
            </Text>
          </View>

          <Switch
            value={isDarkMode}
            onValueChange={toggleTheme}
            trackColor={{
              false: '#BBBBBB',
              true: ORANGE,
            }}
            thumbColor="#FFFFFF"
          />
        </View>
      </View>

      <Text style={styles.footer}>
        Thank you for choosing QuickBite!
      </Text>
    </ScrollView>
  );
}

const getStyles = (colors) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.background,
    },
    container: {
      padding: 18,
      paddingBottom: 40,
    },
    brand: {
      color: ORANGE,
      fontSize: 13,
      fontWeight: 'bold',
      letterSpacing: 2,
      marginBottom: 7,
    },
    heading: {
      fontSize: 27,
      fontWeight: 'bold',
      color: colors.text,
    },
    subtitle: {
      fontSize: 14,
      color: colors.secondary,
      marginTop: 5,
      marginBottom: 22,
    },
    profileHeader: {
      alignItems: 'center',
      backgroundColor: colors.card,
      padding: 22,
      borderRadius: 15,
      marginBottom: 18,
      borderWidth: 1,
      borderColor: colors.border,
    },
    avatar: {
      width: 78,
      height: 78,
      borderRadius: 39,
      backgroundColor: ORANGE,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 12,
    },
    avatarText: {
      color: '#FFFFFF',
      fontSize: 32,
      fontWeight: 'bold',
    },
    profileName: {
      color: colors.text,
      fontSize: 20,
      fontWeight: 'bold',
    },
    profileEmail: {
      color: colors.secondary,
      fontSize: 14,
      marginTop: 5,
    },
    card: {
      backgroundColor: colors.card,
      padding: 18,
      borderRadius: 15,
      marginBottom: 18,
      borderWidth: 1,
      borderColor: colors.border,
      elevation: 2,
    },
    sectionTitle: {
      fontSize: 19,
      fontWeight: 'bold',
      color: colors.text,
      marginBottom: 18,
    },
    label: {
      fontSize: 14,
      fontWeight: 'bold',
      color: colors.text,
      marginBottom: 8,
    },
    input: {
      backgroundColor: colors.input,
      color: colors.text,
      borderWidth: 1,
      borderColor: colors.border,
      padding: 13,
      borderRadius: 10,
      marginBottom: 17,
      fontSize: 15,
    },
    button: {
      backgroundColor: colors.button,
      padding: 15,
      borderRadius: 10,
      alignItems: 'center',
      marginTop: 5,
    },
    buttonText: {
      color: '#FFFFFF',
      fontSize: 16,
      fontWeight: 'bold',
    },
    themeCard: {
      backgroundColor: colors.card,
      padding: 17,
      borderRadius: 15,
      borderWidth: 1,
      borderColor: colors.border,
      elevation: 2,
    },
    themeRow: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    themeIcon: {
      width: 43,
      height: 43,
      borderRadius: 12,
      backgroundColor: colors.input,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 12,
    },
    themeIconText: {
      fontSize: 21,
    },
    themeInfo: {
      flex: 1,
      paddingRight: 8,
    },
    themeTitle: {
      fontSize: 17,
      fontWeight: 'bold',
      color: colors.text,
      marginBottom: 5,
    },
    themeDescription: {
      fontSize: 12,
      color: colors.secondary,
    },
    footer: {
      textAlign: 'center',
      color: colors.secondary,
      marginTop: 25,
      fontSize: 13,
    },
  });