import React from 'react';
import { View, Text, Dimensions } from 'react-native';
import { PieChart } from 'react-native-chart-kit';
import { Expense } from '../types';

type Props = {
  expenses: Expense[];
};

export const ExpenseChart: React.FC<Props> = ({ expenses }) => {
  // Aggregate amount by category
  const dataByCategory = expenses.reduce<Record<string, number>>((acc, expense) => {
    acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
    return acc;
  }, {});

  // Format for PieChart
  const chartData = Object.entries(dataByCategory).map(([category, amount], index) => ({
    name: category,
    amount,
    color: COLORS[index % COLORS.length],
    legendFontColor: '#7F7F7F',
    legendFontSize: 12,
  }));

  if (chartData.length === 0) {
    return <Text style={{ textAlign: 'center', marginTop: 20 }}>No data to display</Text>;
  }

  return (
    <View>
      <PieChart
        data={chartData.map(({ name, amount, color, legendFontColor, legendFontSize }) => ({
          name,
          population: amount,
          color,
          legendFontColor,
          legendFontSize,
        }))}
        width={Dimensions.get('window').width - 32}
        height={220}
        chartConfig={{
          backgroundGradientFrom: '#fff',
          backgroundGradientTo: '#fff',
          color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
        }}
        accessor="population"
        backgroundColor="transparent"
        paddingLeft="15"
        absolute
      />
    </View>
  );
};

const COLORS = [
  '#f44336', // red
  '#2196f3', // blue
  '#ff9800', // orange
  '#4caf50', // green
  '#9c27b0', // purple
  '#00bcd4', // cyan
  '#e91e63', // pink
];