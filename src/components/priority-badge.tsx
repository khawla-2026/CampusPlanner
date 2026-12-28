import { StyleSheet, Text, View } from 'react-native';

type PriorityBadgeProps = {
  priority: 'low' | 'medium' | 'high';
};

export default function PriorityBadge({ priority }: PriorityBadgeProps) {
  const label =
    priority === 'high'
      ? 'Haute'
      : priority === 'medium'
        ? 'Moyenne'
        : 'Basse';

  return (
    <View
      style={[
        styles.badge,
        priority === 'high'
          ? styles.high
          : priority === 'medium'
            ? styles.medium
            : styles.low,
      ]}
    >
      <Text style={styles.text}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    marginTop: 5,
  },
  high: {
    backgroundColor: '#FDE2E2',
  },
  medium: {
    backgroundColor: '#FFF1CC',
  },
  low: {
    backgroundColor: '#DDF5E5',
  },
  text: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#333333',
  },
});