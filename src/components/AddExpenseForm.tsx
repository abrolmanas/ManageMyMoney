import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Text, Alert } from 'react-native';
import { addExpense } from '../db/database';

type Props = {
  onAdded: () => void;
};

const categories = ['Food', 'Transport', 'Shopping', 'Bills', 'Others'];

export const AddExpenseForm: React.FC<Props> = ({ onAdded }) => {
  const [category, setCategory] = useState<string>(categories[0]);
  const [amount, setAmount] = useState<string>('');

  const onSubmit = async () => {
    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      Alert.alert('Invalid amount', 'Please enter a valid positive number');
      return;
    }

    try {
      await addExpense({
        category,
        amount: numAmount,
        date: new Date().toISOString(),
      });
      setAmount('');
      onAdded();
    } catch (e) {
      Alert.alert('Error', 'Failed to add expense');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Category:</Text>
      <View style={styles.categoryContainer}>
        {categories.map((cat) => (
          <Text
            key={cat}
            onPress={() => setCategory(cat)}
            style={[
              styles.category,
              category === cat && styles.selectedCategory,
            ]}
          >
            {cat}
          </Text>
        ))}
      </View>

      <TextInput
        keyboardType="numeric"
        placeholder="Amount"
        value={amount}
        onChangeText={setAmount}
        style={styles.input}
      />

      <Button title="Add Expense" onPress={onSubmit} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { margin: 16 },
  label: { fontWeight: 'bold', marginBottom: 8 },
  categoryContainer: { flexDirection: 'row', marginBottom: 12 },
  category: {
    marginRight: 12,
    padding: 8,
    borderWidth: 1,
    borderColor: '#888',
    borderRadius: 4,
  },
  selectedCategory: { backgroundColor: '#4caf50', color: 'white', borderColor: '#4caf50' },
  input: {
    borderWidth: 1,
    borderColor: '#888',
    padding: 8,
    marginBottom: 12,
    borderRadius: 4,
  },
});