import React, {
  useContext,
  useState,
} from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { ExpenseContext } from '../context/ExpenseContext';

export default function BudgetScreen() {

  const {
    monthlyBudget,
    updateBudget,
  } = useContext(ExpenseContext);

  const [budget, setBudget] =
    useState(monthlyBudget.toString());

  const handleSaveBudget = () => {

    if (!budget) {
      alert('Enter budget amount');
      return;
    }

    updateBudget(budget);

    alert('Budget Updated');
  };

  return (
    <View style={styles.container}>

      <Text style={styles.heading}>
        Budget Settings
      </Text>

      <View style={styles.card}>

        <Text style={styles.label}>
          Current Monthly Budget
        </Text>

        <Text style={styles.currentBudget}>
          ₹ {monthlyBudget}
        </Text>

      </View>

      <TextInput
        placeholder="Enter Monthly Budget"
        value={budget}
        onChangeText={setBudget}
        keyboardType="numeric"
        style={styles.input}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleSaveBudget}>

        <Text style={styles.buttonText}>
          Save Budget
        </Text>

      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
    paddingTop: 70,
  },

  heading: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 25,
  },

  card: {
    backgroundColor: '#f5f5f5',
    padding: 20,
    borderRadius: 16,
    marginBottom: 20,
  },

  label: {
    color: '#666',
    marginBottom: 10,
  },

  currentBudget: {
    fontSize: 32,
    fontWeight: 'bold',
  },

  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    padding: 14,
    marginBottom: 20,
    fontSize: 16,
  },

  button: {
    backgroundColor: 'black',
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
  },

  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },

});