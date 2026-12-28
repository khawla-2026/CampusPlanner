import PriorityBadge from '@/components/priority-badge';
import { Pressable, StyleSheet, Text, View } from 'react-native';
type TaskCardProps = {
  task: {
    id: string;
    title: string;
    category: string;
    priority: 'low' | 'medium' | 'high';
    done: boolean;
  };
  onToggle: (id: string) => void;
  onPress: (id: string) => void;
};

export default function TaskCard({
  task,
  onToggle,
  onPress,
}: TaskCardProps) {
  return (
    <View style={styles.taskCard}>
      <Pressable
        style={[styles.checkbox, task.done && styles.checked]}
        onPress={() => onToggle(task.id)}
      >
        {task.done && <Text style={styles.checkmark}>✓</Text>}
      </Pressable>

      <Pressable
        style={styles.taskInfo}
        onPress={() => onPress(task.id)}
      >
        <Text style={[styles.taskTitle, task.done && styles.doneText]}>
          {task.title}
        </Text>

        <Text style={styles.category}>{task.category}</Text>

        <PriorityBadge priority={task.priority} />

        <Text style={styles.detailsLink}>Voir les détails →</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  taskCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    padding: 15,
    marginBottom: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  checkbox: {
    width: 25,
    height: 25,
    borderWidth: 2,
    borderColor: '#3659B5',
    borderRadius: 7,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  checked: {
    backgroundColor: '#3659B5',
  },
  checkmark: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  taskInfo: {
    flex: 1,
  },
  taskTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222222',
  },
  doneText: {
    textDecorationLine: 'line-through',
    color: '#888888',
  },
  category: {
    fontSize: 13,
    color: '#666666',
    marginTop: 4,
  },
  detailsLink: {
    fontSize: 13,
    color: '#3659B5',
    marginTop: 6,
  },
});