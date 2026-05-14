import React, {
  useContext,
  useState,
} from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
  TouchableOpacity,
} from 'react-native';

import DateTimePicker from '@react-native-community/datetimepicker';

import { PieChart } from 'react-native-chart-kit';

import { ExpenseContext } from '../context/ExpenseContext';

export default function DashboardScreen() {

  const {
    expenses,
    monthlyBudget,
  } = useContext(ExpenseContext);

  // FILTER TYPE
  const [filterType, setFilterType] =
    useState('Monthly');

  // DATE STATES
  const [fromDate, setFromDate] =
    useState(null);

  const [toDate, setToDate] =
    useState(null);

  const [showFromPicker, setShowFromPicker] =
    useState(false);

  const [showToPicker, setShowToPicker] =
    useState(false);

  const today = new Date();

  // FILTERED EXPENSES
  const filteredExpenses = expenses.filter(
    (item) => {

      const itemDate = new Date(
        item.createdAt
      );

      // QUICK FILTERS

      if (filterType === 'Weekly') {

        const weekAgo = new Date();

        weekAgo.setDate(
          today.getDate() - 7
        );

        return itemDate >= weekAgo;
      }

      if (filterType === 'Monthly') {

        return (
          itemDate.getMonth() ===
            today.getMonth() &&
          itemDate.getFullYear() ===
            today.getFullYear()
        );
      }

      if (filterType === 'Yearly') {

        return (
          itemDate.getFullYear() ===
          today.getFullYear()
        );
      }

      // CUSTOM FILTER

      const matchesFromDate =
        fromDate
          ? itemDate >= fromDate
          : true;

      const matchesToDate =
        toDate
          ? itemDate <= toDate
          : true;

      return (
        matchesFromDate &&
        matchesToDate
      );
    }
  );

  // TOTAL
  const totalExpenses =
    filteredExpenses.reduce(
      (total, item) =>
        total + Number(item.amount),
      0
    );

  // CATEGORY TOTALS
  const foodTotal =
    filteredExpenses
      .filter(
        (item) =>
          item.category === 'Food'
      )
      .reduce(
        (total, item) =>
          total + Number(item.amount),
        0
      );

  const travelTotal =
    filteredExpenses
      .filter(
        (item) =>
          item.category === 'Travel'
      )
      .reduce(
        (total, item) =>
          total + Number(item.amount),
        0
      );

  const shoppingTotal =
    filteredExpenses
      .filter(
        (item) =>
          item.category === 'Shopping'
      )
      .reduce(
        (total, item) =>
          total + Number(item.amount),
        0
      );

  const billsTotal =
    filteredExpenses
      .filter(
        (item) =>
          item.category === 'Bills'
      )
      .reduce(
        (total, item) =>
          total + Number(item.amount),
        0
      );

  const rentTotal =
    filteredExpenses
      .filter(
        (item) =>
          item.category === 'Rent'
      )
      .reduce(
        (total, item) =>
          total + Number(item.amount),
        0
      );

  // TOP CATEGORY
  const categories = [
    {
      name: 'Food',
      total: foodTotal,
    },

    {
      name: 'Travel',
      total: travelTotal,
    },

    {
      name: 'Shopping',
      total: shoppingTotal,
    },

    {
      name: 'Bills',
      total: billsTotal,
    },

    {
      name: 'Rent',
      total: rentTotal,
    },
  ];

  const topCategory = categories.reduce(
    (max, category) =>
      category.total > max.total
        ? category
        : max,
    categories[0]
  );

  // AVG
  const averageExpense =
    filteredExpenses.length > 0
      ? (
          totalExpenses /
          filteredExpenses.length
        ).toFixed(0)
      : 0;

  // BUDGET LEFT
  const remainingBudget =
    monthlyBudget - totalExpenses;

  // PIE DATA
  const chartData = [
    {
      name: 'Food',
      amount: foodTotal,
      color: '#ff7675',
      legendFontColor: '#333',
      legendFontSize: 13,
    },

    {
      name: 'Travel',
      amount: travelTotal,
      color: '#74b9ff',
      legendFontColor: '#333',
      legendFontSize: 13,
    },

    {
      name: 'Shopping',
      amount: shoppingTotal,
      color: '#55efc4',
      legendFontColor: '#333',
      legendFontSize: 13,
    },

    {
      name: 'Bills',
      amount: billsTotal,
      color: '#ffeaa7',
      legendFontColor: '#333',
      legendFontSize: 13,
    },

    {
      name: 'Rent',
      amount: rentTotal,
      color: '#a29bfe',
      legendFontColor: '#333',
      legendFontSize: 13,
    },
  ].filter((item) => item.amount > 0);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={
        styles.contentContainer
      }>

      {/* HEADER */}

      <Text style={styles.heading}>
        Dashboard
      </Text>

      {/* FILTER PILLS */}

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterScroll}>

        {[
          'Weekly',
          'Monthly',
          'Yearly',
          'Custom',
        ].map((item) => (

          <TouchableOpacity
            key={item}
            style={[
              styles.filterPill,

              filterType === item &&
                styles.activeFilterPill,
            ]}
            onPress={() =>
              setFilterType(item)
            }>
            
            <Text
              style={[
                styles.filterText,

                filterType === item &&
                  styles.activeFilterText,
              ]}>
              
              {item}

            </Text>

          </TouchableOpacity>

        ))}

      </ScrollView>

      {/* CUSTOM DATE FILTER */}

      {filterType === 'Custom' && (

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
                : 'Select'}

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
                : 'Select'}

            </Text>

          </TouchableOpacity>

        </View>

      )}

      {/* PICKERS */}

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

      {/* TOTAL */}

      <View style={styles.totalCard}>

        <Text style={styles.totalLabel}>
          Total Expenses
        </Text>

        <Text style={styles.totalAmount}>
          ₹ {totalExpenses}
        </Text>

      </View>

      {/* GRID */}

      <View style={styles.grid}>

        <View style={styles.smallCard}>

          <Text style={styles.smallLabel}>
            Avg Expense
          </Text>

          <Text style={styles.smallValue}>
            ₹ {averageExpense}
          </Text>

        </View>

        <View style={styles.smallCard}>

          <Text style={styles.smallLabel}>
            Budget Left
          </Text>

          <Text style={styles.smallValue}>
            ₹ {remainingBudget}
          </Text>

        </View>

      </View>

      {/* TOP CATEGORY */}

      <View style={styles.infoCard}>

        <Text style={styles.infoLabel}>
          Highest Spending Category
        </Text>

        <Text style={styles.infoValue}>
          {topCategory.name}
        </Text>

      </View>

      {/* CHART */}

      {chartData.length > 0 && (

        <View style={styles.chartCard}>

          <Text style={styles.chartTitle}>
            Expense Analytics
          </Text>

          <PieChart
            data={chartData}
            width={
              Dimensions.get('window').width - 70
            }
            height={220}
            chartConfig={{
              color: () => '#000',
            }}
            accessor={'amount'}
            backgroundColor={'transparent'}
            paddingLeft={'15'}
            absolute
          />

        </View>

      )}

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  contentContainer: {
    padding: 20,
    paddingTop: 70,
    paddingBottom: 120,
  },

  heading: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 22,
  },

  filterScroll: {
    marginBottom: 20,
  },

  filterPill: {
    backgroundColor: '#f3f3f3',
    paddingHorizontal: 18,
    height: 38,
    justifyContent: 'center',
    borderRadius: 30,
    marginRight: 10,
  },

  activeFilterPill: {
    backgroundColor: 'black',
  },

  filterText: {
    color: '#444',
    fontWeight: '600',
    fontSize: 13,
  },

  activeFilterText: {
    color: 'white',
  },

  dateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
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

  totalCard: {
    backgroundColor: 'black',
    padding: 24,
    borderRadius: 20,
    marginBottom: 20,
  },

  totalLabel: {
    color: '#aaa',
    fontSize: 14,
  },

  totalAmount: {
    color: 'white',
    fontSize: 38,
    fontWeight: 'bold',
    marginTop: 10,
  },

  grid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },

  smallCard: {
    backgroundColor: '#f7f7f7',
    width: '48%',
    padding: 18,
    borderRadius: 18,
  },

  smallLabel: {
    color: '#777',
    fontSize: 13,
    marginBottom: 10,
  },

  smallValue: {
    fontSize: 22,
    fontWeight: 'bold',
  },

  infoCard: {
    backgroundColor: '#f7f7f7',
    padding: 20,
    borderRadius: 18,
    marginBottom: 20,
  },

  infoLabel: {
    color: '#777',
    marginBottom: 10,
  },

  infoValue: {
    fontSize: 24,
    fontWeight: 'bold',
  },

  chartCard: {
    backgroundColor: '#f7f7f7',
    borderRadius: 22,
    paddingVertical: 20,
    paddingHorizontal: 10,
    alignItems: 'center',
  },

  chartTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },

});