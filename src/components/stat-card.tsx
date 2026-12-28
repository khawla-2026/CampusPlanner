import { StyleSheet, Text, View } from 'react-native';

type StatCardProps = {
  value: number;
  label: string;
  danger?: boolean;
};

export default function StatCard({
  value,
  label,
  danger = false,
}: StatCardProps) {
  return (
    <View style={styles.card}>
      <Text style={[styles.number, danger && styles.danger]}>
        {value}
      </Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    padding: 15,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  number: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#3659B5',
  },
  danger: {
    color: '#D32F2F',
  },
  label: {
    fontSize: 12,
    color: '#666666',
    marginTop: 5,
  },
});