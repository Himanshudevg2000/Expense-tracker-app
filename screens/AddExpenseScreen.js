import React, {
  useState,
  useContext,
} from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';

import { Picker } from '@react-native-picker/picker';

import { ExpenseContext } from '../context/ExpenseContext';

export default function AddExpenseScreen() {

  const { addExpense } = useContext(ExpenseContext);

  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');

  const [category, setCategory] =
    useState('Food');

  const [customCategory, setCustomCategory] =
    useState('');

  const handleAddExpense = () => {

    if (!title || !amount) {
      alert('Please fill all fields');
      return;
    }

    const finalCategory =
      category === 'Custom'
        ? customCategory
        : category;

    if (!finalCategory) {
      alert('Please enter custom category');
      return;
    }

    addExpense({
      title,
      amount,
      category: finalCategory,
    });

    alert('Expense Added');

    setTitle('');
    setAmount('');
    setCategory('Food');
    setCustomCategory('');
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={
        styles.contentContainer
      }>

      <Text style={styles.heading}>
        Add Expense
      </Text>

      {/* TITLE */}

      <TextInput
        placeholder="Expense Title"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />

      {/* AMOUNT */}

      <TextInput
        placeholder="Amount"
        value={amount}
        onChangeText={setAmount}
        keyboardType="numeric"
        style={styles.input}
      />

      {/* CATEGORY PICKER */}

      <View style={styles.pickerContainer}>

        <Picker
          selectedValue={category}
          onValueChange={(itemValue) =>
            setCategory(itemValue)
          }>

          <Picker.Item
            label="Food"
            value="Food"
          />

          <Picker.Item
            label="Travel"
            value="Travel"
          />

          <Picker.Item
            label="Shopping"
            value="Shopping"
          />

          <Picker.Item
            label="Bills"
            value="Bills"
          />

          <Picker.Item
            label="Entertainment"
            value="Entertainment"
          />

          <Picker.Item
            label="Rent"
            value="Rent"
          />

          <Picker.Item
            label="Custom"
            value="Custom"
          />

        </Picker>

      </View>

      {/* CUSTOM CATEGORY */}

      {category === 'Custom' && (

        <TextInput
          placeholder="Enter Custom Category"
          value={customCategory}
          onChangeText={setCustomCategory}
          style={styles.input}
        />

      )}

      {/* BUTTON */}

      <TouchableOpacity
        style={styles.button}
        onPress={handleAddExpense}>
        
        <Text style={styles.buttonText}>
          Save Expense
        </Text>

      </TouchableOpacity>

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
    paddingBottom: 100,
  },

  heading: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 25,
  },

  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 16,
    borderRadius: 14,
    marginBottom: 18,
    fontSize: 16,
    backgroundColor: '#fafafa',
  },

  pickerContainer: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 14,
    marginBottom: 20,
    overflow: 'hidden',
    backgroundColor: '#fafafa',
  },

  button: {
    backgroundColor: 'black',
    padding: 18,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 10,
  },

  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },

});