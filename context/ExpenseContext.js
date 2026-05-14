import React, {
  createContext,
  useState,
  useEffect,
} from 'react';

import AsyncStorage from '@react-native-async-storage/async-storage';

export const ExpenseContext = createContext();

export const ExpenseProvider = ({ children }) => {

  const [expenses, setExpenses] = useState([]);

  const [monthlyBudget, setMonthlyBudget] =
    useState(10000);

  // LOAD SAVED DATA
  useEffect(() => {
    loadData();
  }, []);

  // SAVE DATA
  useEffect(() => {
    saveData();
  }, [expenses, monthlyBudget]);

  // LOAD FUNCTION
  const loadData = async () => {

    try {

      const expensesData =
        await AsyncStorage.getItem(
          'expenses'
        );

      const budgetData =
        await AsyncStorage.getItem(
          'monthlyBudget'
        );

      if (expensesData !== null) {
        setExpenses(JSON.parse(expensesData));
      }

      if (budgetData !== null) {
        setMonthlyBudget(
          JSON.parse(budgetData)
        );
      }

    } catch (error) {
      console.log(error);
    }
  };

  // SAVE FUNCTION
  const saveData = async () => {

    try {

      await AsyncStorage.setItem(
        'expenses',
        JSON.stringify(expenses)
      );

      await AsyncStorage.setItem(
        'monthlyBudget',
        JSON.stringify(monthlyBudget)
      );

    } catch (error) {
      console.log(error);
    }
  };

  // ADD EXPENSE
  const addExpense = (expense) => {

    const newExpense = {
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      ...expense,
    };

    setExpenses((prev) => [
      newExpense,
      ...prev,
    ]);
  };

  // DELETE EXPENSE
  const deleteExpense = (id) => {

    setExpenses((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  // UPDATE BUDGET
  const updateBudget = (amount) => {
    setMonthlyBudget(Number(amount));
  };

  return (
    <ExpenseContext.Provider
      value={{
        expenses,
        addExpense,
        deleteExpense,

        monthlyBudget,
        updateBudget,
      }}>
      
      {children}

    </ExpenseContext.Provider>
  );
};