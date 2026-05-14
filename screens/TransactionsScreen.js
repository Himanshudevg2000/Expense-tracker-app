import React, {
  useContext,
  useState,
} from 'react';

import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

import DateTimePicker from '@react-native-community/datetimepicker';

import { ExpenseContext } from '../context/ExpenseContext';

export default function TransactionsScreen() {

  const {
    expenses,
    deleteExpense,
  } = useContext(ExpenseContext);

  const [selectedCategory, setSelectedCategory] =
    useState('All');

  // DATE STATES
  const [fromDate, setFromDate] =
    useState(null);

  const [toDate, setToDate] =
    useState(null);

  const [showFromPicker, setShowFromPicker] =
    useState(false);

  const [showToPicker, setShowToPicker] =
    useState(false);

  // FILTER LOGIC
  const filteredExpenses = expenses.filter(
    (item) => {

      // CATEGORY FILTER
      const matchesCategory =
        selectedCategory === 'All'
          ? true
          : item.category === selectedCategory;

      // DATE FILTER
      const itemDate = new Date(
        item.createdAt
      );

      const matchesFromDate =
        fromDate
          ? itemDate >= fromDate
          : true;

      const matchesToDate =
        toDate
          ? itemDate <= toDate
          : true;

      return (
        matchesCategory &&
        matchesFromDate &&
        matchesToDate
      );
    }
  );

  // TOTAL
  const filteredTotal =
    filteredExpenses.reduce(
      (total, item) =>
        total + Number(item.amount),
      0
    );

  const categories = [
    'All',
    'Food',
    'Travel',
    'Shopping',
    'Bills',
    'Entertainment',
    'Rent',
  ];

  return (
    <View style={styles.container}>

      {/* HEADER */}

      <Text style={styles.heading}>
        Transactions
      </Text>

      {/* TOTAL CARD */}

      <View style={styles.totalCard}>

        <Text style={styles.totalLabel}>
          Filtered Total
        </Text>

        <Text style={styles.totalAmount}>
          ₹ {filteredTotal}
        </Text>

      </View>

      {/* DATE FILTERS */}

      <View style={styles.dateRow}>

        <TouchableOpacity
          style={styles.dateButton}
          onPress={() =>
            setShowFromPicker(true)
          }>

          <Text style={styles.dateLabel}>
            From
          </Text>

          <Text style={styles.dateValue}>

            {fromDate
              ? fromDate.toLocaleDateString()
              : 'Select Date'}

          </Text>

        </TouchableOpacity>

        <TouchableOpacity
          style={styles.dateButton}
          onPress={() =>
            setShowToPicker(true)
          }>

          <Text style={styles.dateLabel}>
            To
          </Text>

          <Text style={styles.dateValue}>

            {toDate
              ? toDate.toLocaleDateString()
              : 'Select Date'}

          </Text>

        </TouchableOpacity>

      </View>

      {/* DATE PICKERS */}

      {showFromPicker && (

        <DateTimePicker
          value={fromDate || new Date()}
          mode="date"
          display="default"
          onChange={(event, selectedDate) => {

            setShowFromPicker(false);

            if (selectedDate) {
              setFromDate(selectedDate);
            }
          }}
        />

      )}

      {showToPicker && (

        <DateTimePicker
          value={toDate || new Date()}
          mode="date"
          display="default"
          onChange={(event, selectedDate) => {

            setShowToPicker(false);

            if (selectedDate) {
              setToDate(selectedDate);
            }
          }}
        />

      )}

      {/* CATEGORY FILTERS */}

      <View style={styles.filtersWrapper}>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}>

          {categories.map((category) => (

            <TouchableOpacity
              key={category}
              style={[
                styles.categoryPill,

                selectedCategory === category &&
                  styles.activeCategoryPill,
              ]}
              onPress={() =>
                setSelectedCategory(category)
              }>
              
              <Text
                style={[
                  styles.categoryPillText,

                  selectedCategory === category &&
                    styles.activeCategoryPillText,
                ]}>
                
                {category}

              </Text>

            </TouchableOpacity>

          ))}

        </ScrollView>

      </View>

      {/* TRANSACTIONS */}

      {filteredExpenses.length === 0 ? (

        <Text style={styles.emptyText}>
          No expenses found
        </Text>

      ) : (

        <FlatList
          data={filteredExpenses}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingBottom: 120,
          }}
          renderItem={({ item }) => (

            <View style={styles.card}>
              
              <View style={{ flex: 1 }}>

                <Text style={styles.title}>
                  {item.title}
                </Text>

                <View style={styles.infoRow}>

                  <Text style={styles.category}>
                    {item.category}
                  </Text>

                  <Text style={styles.dot}>
                    •
                  </Text>

                  <Text style={styles.date}>
                    {new Date(
                      item.createdAt
                    ).toLocaleDateString()}
                  </Text>

                </View>

              </View>

              <View style={styles.rightSection}>

                <Text style={styles.amount}>
                  ₹ {item.amount}
                </Text>

                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() =>
                    deleteExpense(item.id)
                  }>
                  
                  <Text style={styles.deleteText}>
                    Delete
                  </Text>

                </TouchableOpacity>

              </View>

            </View>

          )}
        />

      )}

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 70,
    paddingHorizontal: 20,
  },

  heading: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  totalCard: {
    backgroundColor: '#f7f7f7',
    padding: 18,
    borderRadius: 18,
    marginBottom: 20,
  },

  totalLabel: {
    color: '#666',
    fontSize: 13,
    marginBottom: 8,
  },

  totalAmount: {
    fontSize: 28,
    fontWeight: 'bold',
  },

  dateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 18,
  },

  dateButton: {
    backgroundColor: '#f7f7f7',
    width: '48%',
    padding: 14,
    borderRadius: 16,
  },

  dateLabel: {
    color: '#777',
    fontSize: 12,
    marginBottom: 6,
  },

  dateValue: {
    fontSize: 14,
    fontWeight: '600',
  },

  filtersWrapper: {
    height: 50,
    marginBottom: 20,
  },

  categoryPill: {
    backgroundColor: '#f3f3f3',
    paddingHorizontal: 18,
    height: 38,
    justifyContent: 'center',
    borderRadius: 30,
    marginRight: 10,
  },

  activeCategoryPill: {
    backgroundColor: 'black',
  },

  categoryPillText: {
    color: '#444',
    fontWeight: '600',
    fontSize: 13,
  },

  activeCategoryPillText: {
    color: 'white',
  },

  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    fontSize: 16,
    color: '#666',
  },

  card: {
    backgroundColor: '#f8f8f8',
    padding: 18,
    borderRadius: 20,
    marginBottom: 14,

    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },

  category: {
    color: '#666',
    fontSize: 13,
  },

  dot: {
    marginHorizontal: 6,
    color: '#999',
  },

  date: {
    color: '#999',
    fontSize: 12,
  },

  rightSection: {
    alignItems: 'flex-end',
  },

  amount: {
    fontSize: 20,
    fontWeight: 'bold',
  },

  deleteButton: {
    marginTop: 10,
    backgroundColor: '#ff4d4d',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },

  deleteText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 12,
  },

});