import ProgressCard from '@/components/progress-card';
import StatCard from '@/components/stat-card';
import { useTasks } from '@/context/TasksContext';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
 const {
    tasks,
    toggleTask,
    loading,
    error,
    retryLoading,
  } = useTasks();

  const completed = tasks.filter(task => task.done).length;
  const remaining = tasks.length - completed;

  const today = new Date();
  const todayString = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, '0'),
    String(today.getDate()).padStart(2, '0'),
  ].join('-');

  const overdue = tasks.filter(
    task => !task.done && task.dueDate < todayString
  ).length;

  const progress =
    tasks.length === 0 ? 0 : (completed / tasks.length) * 100;

  return (
    <SafeAreaView style={styles.container}>
      {loading ? (
  <View style={styles.messageContainer}>
    <Text style={styles.messageText}>Chargement des tâches...</Text>
  </View>
) : error ? (
  <View style={styles.messageContainer}>
    <Text style={styles.errorText}>{error}</Text>
    <Pressable style={styles.retryButton} onPress={retryLoading}>
      <Text style={styles.retryText}>Réessayer</Text>
    </Pressable>
  </View>
) : (
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Bonjour 👋</Text>
            <Text style={styles.subtitle}>
              Prêt(e) pour une nouvelle journée ?
            </Text>
          </View>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>CP</Text>
          </View>
        </View>

        <View style={styles.welcomeCard}>
          <Text style={styles.welcomeTitle}>CampusPlanner</Text>
          <Text style={styles.welcomeText}>
            Organisez vos études et atteignez vos objectifs.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Vue d'ensemble</Text>

       <View style={styles.statsContainer}>
  <StatCard value={tasks.length} label="Total des tâches" />
  <StatCard value={completed} label="Terminées" />
  <StatCard value={remaining} label="Restantes" />
  <StatCard value={overdue} label="En retard" danger />
</View>
  <ProgressCard
  completed={completed}
  total={tasks.length}
/>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Mes tâches du jour</Text>
          <Text style={styles.counter}>
            {completed}/{tasks.length}
          </Text>
        </View>

        {tasks.map(task => (
          <Pressable
            key={task.id}
            style={styles.taskCard}
            onPress={() => toggleTask(task.id)}
          >
            <View style={[styles.checkbox, task.done && styles.checked]}>
              {task.done && <Text style={styles.checkmark}>✓</Text>}
            </View>

            <View style={styles.taskInfo}>
              <Text style={[styles.taskTitle, task.done && styles.doneText]}>
                {task.title}
              </Text>
              <Text style={styles.taskTime}>{task.category}</Text>
            </View>
          </Pressable>
        ))}

        <Text style={styles.footer}>
          Chaque jour est une nouvelle opportunité ✨
        </Text>
      </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FB',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 22,
  },
  greeting: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#202B46',
  },
  subtitle: {
    fontSize: 13,
    color: '#78839A',
    marginTop: 5,
  },
  avatar: {
    width: 45,
    height: 45,
    borderRadius: 23,
    backgroundColor: '#DCE6FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#3659B5',
    fontWeight: 'bold',
  },
  welcomeCard: {
    backgroundColor: '#3659B5',
    marginHorizontal: 20,
    padding: 22,
    borderRadius: 18,
  },
  welcomeTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  welcomeText: {
    color: '#E5EBFF',
    fontSize: 14,
    marginTop: 8,
    lineHeight: 21,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#202B46',
    marginHorizontal: 20,
    marginTop: 25,
    marginBottom: 15,
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: 20,
    gap: 12,
  },
  statCard: {
    width: '48%',
    flexGrow: 1,
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 15,
  },
  statNumber: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#3659B5',
  },
  overdueNumber: {
    color: '#D32F2F',
  },
  statLabel: {
    color: '#78839A',
    fontSize: 12,
    marginTop: 5,
  },
  progressCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginTop: 18,
    padding: 18,
    borderRadius: 15,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  progressTitle: {
    color: '#202B46',
    fontWeight: 'bold',
    fontSize: 15,
  },
  progressPercentage: {
    color: '#3659B5',
    fontWeight: 'bold',
  },
  progressBackground: {
    height: 10,
    backgroundColor: '#E5EAF3',
    borderRadius: 10,
    overflow: 'hidden',
  },
  progressFill: {
    height: 10,
    backgroundColor: '#3659B5',
    borderRadius: 10,
  },
  progressDescription: {
    color: '#78839A',
    fontSize: 12,
    marginTop: 10,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginRight: 20,
  },
  counter: {
    color: '#3659B5',
    fontWeight: 'bold',
  },
  taskCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginBottom: 12,
    padding: 16,
    borderRadius: 14,
  },
  checkbox: {
    width: 23,
    height: 23,
    borderWidth: 2,
    borderColor: '#B8C4D9',
    borderRadius: 7,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checked: {
    backgroundColor: '#3659B5',
    borderColor: '#3659B5',
  },
  checkmark: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  taskInfo: {
    marginLeft: 13,
    flex: 1,
  },
  taskTitle: {
    fontSize: 14,
    color: '#202B46',
    fontWeight: '600',
  },
  doneText: {
    textDecorationLine: 'line-through',
    color: '#9AA3B5',
  },
  taskTime: {
    fontSize: 12,
    color: '#8993A7',
    marginTop: 5,
  },
  messageContainer: {
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
  padding: 25,
},
messageText: {
  fontSize: 16,
  color: '#3659B5',
  textAlign: 'center',
},
errorText: {
  fontSize: 15,
  color: '#D32F2F',
  textAlign: 'center',
  marginBottom: 18,
},
retryButton: {
  backgroundColor: '#3659B5',
  paddingHorizontal: 25,
  paddingVertical: 12,
  borderRadius: 10,
},
retryText: {
  color: '#FFFFFF',
  fontWeight: 'bold',
},
  footer: {
    textAlign: 'center',
    color: '#8993A7',
    fontSize: 12,
    marginVertical: 25,
  },
});