import React, {
  useContext,
  useState,
} from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';

import { ExpenseContext } from '../context/ExpenseContext';

export default function ExportScreen() {

  const { expenses } =
    useContext(ExpenseContext);

  const [exportType, setExportType] =
    useState(null);

  // JSON EXPORT
  const generateJSON = () => {

    return JSON.stringify(
      expenses,
      null,
      2
    );
  };

  // CSV EXPORT
  const generateCSV = () => {

    if (expenses.length === 0) {
      return 'No expenses found';
    }

    const headers =
      'Title,Amount,Category,Date';

    const rows = expenses.map((item) => {

      return `${item.title},${item.amount},${item.category},${new Date(
        item.createdAt
      ).toLocaleDateString()}`;
    });

    return [
      headers,
      ...rows,
    ].join('\n');
  };

  return (
    <View style={styles.container}>

      {/* HEADER */}

      <Text style={styles.heading}>
        Export Data
      </Text>

      {/* BUTTONS */}

      <View style={styles.buttonRow}>

        <TouchableOpacity
          style={[
            styles.exportButton,

            exportType === 'JSON' &&
              styles.activeButton,
          ]}
          onPress={() =>
            setExportType('JSON')
          }>

          <Text
            style={[
              styles.buttonText,

              exportType === 'JSON' &&
                styles.activeButtonText,
            ]}>
            
            JSON

          </Text>

        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.exportButton,

            exportType === 'CSV' &&
              styles.activeButton,
          ]}
          onPress={() =>
            setExportType('CSV')
          }>

          <Text
            style={[
              styles.buttonText,

              exportType === 'CSV' &&
                styles.activeButtonText,
            ]}>
            
            CSV

          </Text>

        </TouchableOpacity>

      </View>

      {/* EXPORT PREVIEW */}

      <ScrollView style={styles.previewBox}>

        <Text style={styles.previewText}>

          {exportType === 'JSON'
            ? generateJSON()
            : exportType === 'CSV'
            ? generateCSV()
            : 'Select export format'}

        </Text>

      </ScrollView>

      {/* INFO */}

      <View style={styles.infoCard}>

        <Text style={styles.infoText}>
          Excel export and downloadable
          files are best added after moving
          outside Expo Snack into a real
          Expo project.
        </Text>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 70,
    paddingHorizontal: 20,
    paddingBottom: 30,
  },

  heading: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 24,
  },

  buttonRow: {
    flexDirection: 'row',
    marginBottom: 20,
  },

  exportButton: {
    backgroundColor: '#f3f3f3',
    paddingHorizontal: 22,
    height: 44,
    justifyContent: 'center',
    borderRadius: 30,
    marginRight: 12,
  },

  activeButton: {
    backgroundColor: 'black',
  },

  buttonText: {
    color: '#444',
    fontWeight: '600',
  },

  activeButtonText: {
    color: 'white',
  },

  previewBox: {
    flex: 1,
    backgroundColor: '#f7f7f7',
    borderRadius: 20,
    padding: 18,
  },

  previewText: {
    fontSize: 13,
    lineHeight: 22,
    color: '#333',
  },

  infoCard: {
    backgroundColor: '#f7f7f7',
    padding: 16,
    borderRadius: 18,
    marginTop: 20,
  },

  infoText: {
    color: '#666',
    lineHeight: 22,
  },

});