import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';

import useReservation from '../hooks/useReservation';
import { useTheme } from '../context/ThemeContext';

const ORANGE = '#F47721';

export default function ReservationScreen() {
  const {
    selectedDate,
    setSelectedDate,
    timeSlot,
    setTimeSlot,
    partySize,
    setPartySize,
    table,
    setTable,
    contactName,
    setContactName,
    phone,
    setPhone,
    reservations,
    availableTables,
    availableSlots,
    createReservation,
    cancelReservation,
  } = useReservation();

  const { isDarkMode } = useTheme();

  const colors = {
    background: isDarkMode ? '#121212' : '#FFF8F0',
    card: isDarkMode ? '#222222' : '#FFFFFF',
    input: isDarkMode ? '#303030' : '#FFFFFF',
    text: isDarkMode ? '#FFFFFF' : '#292929',
    secondary: isDarkMode ? '#BBBBBB' : '#777777',
    border: isDarkMode ? '#444444' : '#F0E0D2',
    option: isDarkMode ? '#303030' : '#FFF0E3',
    selectedText: '#FFFFFF',
    warning: '#E09A24',
    cancelBackground: isDarkMode ? '#442626' : '#FCE8E8',
    cancelText: '#E05252',
  };

  const styles = getStyles(colors);

  const handleBooking = () => {
    const result = createReservation();

    Alert.alert(
      result.success ? 'Reservation Confirmed!' : 'Reservation Error',
      result.message
    );
  };

  const handleCancel = (id) => {
    Alert.alert(
      'Cancel Reservation',
      'Do you want to cancel this booking?',
      [
        { text: 'No', style: 'cancel' },
        {
          text: 'Yes, Cancel',
          style: 'destructive',
          onPress: () => cancelReservation(id),
        },
      ]
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.header}>
        <Text style={styles.brand}>QUICKBITE</Text>
        <Text style={styles.heading}>Reserve Your Table</Text>
        <Text style={styles.subtitle}>
          Choose your preferred date, time and table.
        </Text>
      </View>

      <View style={styles.formCard}>
        <Text style={styles.sectionTitle}>Booking Details</Text>

        <Text style={styles.label}>Date (YYYY-MM-DD)</Text>
        <TextInput
          style={styles.input}
          value={selectedDate}
          onChangeText={(value) => {
            setSelectedDate(value);
            setTimeSlot('');
            setTable('');
          }}
          placeholder="2026-12-25"
          placeholderTextColor={colors.secondary}
        />

        <Text style={styles.label}>Number of Guests (1–12)</Text>
        <TextInput
          style={styles.input}
          value={String(partySize)}
          onChangeText={(value) => {
            setPartySize(value);
            setTable('');
          }}
          keyboardType="number-pad"
          placeholder="Enter guests"
          placeholderTextColor={colors.secondary}
        />

        <Text style={styles.label}>Select Time</Text>
        <View style={styles.options}>
          {availableSlots.map((slot) => (
            <TouchableOpacity
              key={slot}
              style={[
                styles.option,
                timeSlot === slot && styles.selected,
              ]}
              onPress={() => {
                setTimeSlot(slot);
                setTable('');
              }}
            >
              <Text
                style={[
                  styles.optionText,
                  timeSlot === slot && styles.selectedText,
                ]}
              >
                {slot}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {availableSlots.length === 0 && (
          <Text style={styles.warning}>
            No time slots available for these details.
          </Text>
        )}

        <Text style={styles.label}>Select Table</Text>
        <View style={styles.options}>
          {availableTables.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.option,
                table === item.id && styles.selected,
              ]}
              onPress={() => setTable(item.id)}
            >
              <Text
                style={[
                  styles.optionText,
                  table === item.id && styles.selectedText,
                ]}
              >
                {item.name} ({item.seats} seats)
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Your Name</Text>
        <TextInput
          style={styles.input}
          value={contactName}
          onChangeText={setContactName}
          placeholder="Enter your name"
          placeholderTextColor={colors.secondary}
        />

        <Text style={styles.label}>Mobile Number</Text>
        <TextInput
          style={styles.input}
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
          maxLength={12}
          placeholder="03XX-XXXXXXX"
          placeholderTextColor={colors.secondary}
        />

        <TouchableOpacity
          style={styles.bookButton}
          onPress={handleBooking}
          activeOpacity={0.85}
        >
          <Text style={styles.bookText}>
            Confirm Reservation
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.reservationHeader}>
        <Text style={styles.subheading}>My Reservations</Text>
        <View style={styles.countBadge}>
          <Text style={styles.countText}>
            {reservations.length}
          </Text>
        </View>
      </View>

      {reservations.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyTitle}>No Reservations Yet</Text>
          <Text style={styles.empty}>
            Your bookings will appear here.
          </Text>
        </View>
      ) : (
        reservations.map((item) => (
          <View key={item.id} style={styles.reservationCard}>
            <View style={styles.cardTop}>
              <Text style={styles.cardTitle}>
                {item.tableName}
              </Text>
              <Text style={styles.status}>
                {item.status}
              </Text>
            </View>

            <Text style={styles.details}>
              Date: {item.date}
            </Text>
            <Text style={styles.details}>
              Time: {item.time}
            </Text>
            <Text style={styles.details}>
              Guests: {item.partySize}
            </Text>
            <Text style={styles.details}>
              Name: {item.contactName}
            </Text>

            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => handleCancel(item.id)}
            >
              <Text style={styles.cancelText}>
                Cancel Reservation
              </Text>
            </TouchableOpacity>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const getStyles = (colors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      padding: 18,
      paddingBottom: 40,
    },
    header: {
      marginBottom: 20,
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
    },
    formCard: {
      backgroundColor: colors.card,
      padding: 17,
      borderRadius: 15,
      borderWidth: 1,
      borderColor: colors.border,
      elevation: 2,
    },
    sectionTitle: {
      fontSize: 19,
      fontWeight: 'bold',
      color: colors.text,
      marginBottom: 8,
    },
    label: {
      fontSize: 14,
      fontWeight: 'bold',
      color: colors.text,
      marginTop: 16,
      marginBottom: 7,
    },
    input: {
      backgroundColor: colors.input,
      color: colors.text,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 10,
      padding: 12,
      fontSize: 15,
    },
    options: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
    },
    option: {
      backgroundColor: colors.option,
      paddingVertical: 11,
      paddingHorizontal: 13,
      borderRadius: 9,
      marginBottom: 3,
    },
    selected: {
      backgroundColor: ORANGE,
    },
    optionText: {
      color: colors.text,
      fontSize: 13,
    },
    selectedText: {
      color: colors.selectedText,
      fontWeight: 'bold',
    },
    warning: {
      color: colors.warning,
      marginTop: 8,
      fontSize: 13,
    },
    bookButton: {
      backgroundColor: ORANGE,
      padding: 16,
      borderRadius: 11,
      alignItems: 'center',
      marginTop: 25,
    },
    bookText: {
      color: '#FFFFFF',
      fontSize: 16,
      fontWeight: 'bold',
    },
    reservationHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 28,
      marginBottom: 13,
    },
    subheading: {
      fontSize: 21,
      fontWeight: 'bold',
      color: colors.text,
    },
    countBadge: {
      backgroundColor: ORANGE,
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 20,
      marginLeft: 10,
    },
    countText: {
      color: '#FFFFFF',
      fontWeight: 'bold',
    },
    emptyCard: {
      backgroundColor: colors.card,
      padding: 22,
      borderRadius: 13,
      alignItems: 'center',
    },
    emptyTitle: {
      color: colors.text,
      fontSize: 16,
      fontWeight: 'bold',
      marginBottom: 6,
    },
    empty: {
      color: colors.secondary,
      textAlign: 'center',
    },
    reservationCard: {
      backgroundColor: colors.card,
      padding: 16,
      borderRadius: 13,
      marginBottom: 12,
      borderWidth: 1,
      borderColor: colors.border,
      elevation: 2,
    },
    cardTop: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 8,
    },
    cardTitle: {
      fontSize: 18,
      fontWeight: 'bold',
      color: colors.text,
    },
    status: {
      color: ORANGE,
      fontWeight: 'bold',
      fontSize: 12,
    },
    details: {
      color: colors.secondary,
      marginTop: 5,
      fontSize: 14,
    },
    cancelButton: {
      backgroundColor: colors.cancelBackground,
      padding: 11,
      borderRadius: 9,
      alignItems: 'center',
      marginTop: 14,
    },
    cancelText: {
      color: colors.cancelText,
      fontWeight: 'bold',
    },
  });