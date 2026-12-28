import { useTasks } from '@/context/TasksContext';
import {
    FlatList,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function DeadlinesScreen() {
  const { tasks } = useTasks();

  const today = new Date();
  const todayString = `${today.getFullYear()}-${String(
    today.getMonth() + 1
  ).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  const sortedTasks = [...tasks].sort((a, b) =>
    a.dueDate.localeCompare(b.dueDate)
  );

  const getDeadlineStatus = (dueDate: string, done: boolean) => {
    if (done) return 'Terminée';
    if (dueDate < todayString) return 'En retard';
    if (dueDate === todayString) return "Aujourd'hui";
    return 'À venir';
  };

  const renderTask = ({ item }: { item: (typeof sortedTasks)[number] }) => {
    const status = getDeadlineStatus(item.dueDate, item.done);

    return (
      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.taskTitle}>{item.title}</Text>
          <Text
            style={[
              styles.status,
              status === 'En retard' && styles.late,
              status === 'Terminée' && styles.completed,
              status === "Aujourd'hui" && styles.today,
            ]}
          >
            {status}
          </Text>
        </View>

        <Text style={styles.category}>{item.category}</Text>
        <Text style={styles.date}>Date limite : {item.dueDate}</Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Échéances</Text>
      <Text style={styles.subtitle}>
        Suivez les dates limites de vos tâches.
      </Text>

      <FlatList
        data={sortedTasks}
        keyExtractor={item => item.id}
        renderItem={renderTask}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.empty}>Aucune échéance disponible.</Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#202A44',
    marginTop: 10,
  },
  subtitle: {
    fontSize: 15,
    color: '#7B8494',
    marginTop: 8,
    marginBottom: 20,
  },
  list: {
    paddingBottom: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 16,
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  taskTitle: {
    flex: 1,
    fontSize: 17,
    fontWeight: 'bold',
    color: '#202A44',
  },
  status: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#3560B5',
  },
  late: {
    color: '#D32F2F',
  },
  completed: {
    color: '#2E8B57',
  },
  today: {
    color: '#E58A00',
  },
  category: {
    color: '#7B8494',
    marginTop: 8,
  },
  date: {
    color: '#3560B5',
    marginTop: 8,
    fontWeight: '600',
  },
  empty: {
    textAlign: 'center',
    color: '#7B8494',
    marginTop: 40,
  },
});