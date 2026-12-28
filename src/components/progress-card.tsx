import { StyleSheet, Text, View } from 'react-native';

type ProgressCardProps = {
  completed: number;
  total: number;
};

export default function ProgressCard({
  completed,
  total,
}: ProgressCardProps) {
  const progress = total === 0 ? 0 : (completed / total) * 100;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>Progression</Text>
        <Text style={styles.percentage}>{progress.toFixed(1)} %</Text>
      </View>

      <View style={styles.background}>
        <View style={[styles.fill, { width: `${progress}%` }]} />
      </View>

      <Text style={styles.description}>
        {completed} tâche(s) terminée(s) sur {total}.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginVertical: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#3659B5',
  },
  percentage: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#3659B5',
  },
  background: {
    height: 10,
    backgroundColor: '#E5E7EB',
    borderRadius: 10,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    backgroundColor: '#3659B5',
    borderRadius: 10,
  },
  description: {
    fontSize: 13,
    color: '#666666',
    marginTop: 10,
  },
});