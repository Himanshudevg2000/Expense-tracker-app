import React from 'react';

import { NavigationContainer } from '@react-navigation/native';

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import DashboardScreen from './screens/DashboardScreen';

import AddExpenseScreen from './screens/AddExpenseScreen';

import TransactionsScreen from './screens/TransactionsScreen';

import BudgetScreen from './screens/BudgetScreen';

import ExportScreen from './screens/ExportScreen';

import { ExpenseProvider } from './context/ExpenseContext';

const Tab = createBottomTabNavigator();

export default function App() {

  return (

    <ExpenseProvider>

      <NavigationContainer>

        <Tab.Navigator
          screenOptions={{
            headerShown: false,
          }}>

          <Tab.Screen
            name="Dashboard"
            component={DashboardScreen}
          />

          <Tab.Screen
            name="Add Expense"
            component={AddExpenseScreen}
          />

          <Tab.Screen
            name="Transactions"
            component={TransactionsScreen}
          />

          <Tab.Screen
            name="Budget"
            component={BudgetScreen}
          />

          <Tab.Screen
            name="Export"
            component={ExportScreen}
          />

        </Tab.Navigator>

      </NavigationContainer>

    </ExpenseProvider>
  );
}