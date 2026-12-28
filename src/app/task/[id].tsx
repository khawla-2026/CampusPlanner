import { router, Stack, useLocalSearchParams } from 'expo-router';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { useTasks } from '../../context/TasksContext';

export default function TaskDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { tasks, deleteTask } = useTasks();

  const task = tasks.find(item => item.id === id);

  function handleDelete() {
    Alert.alert(
      'Supprimer la tâche',
      'Voulez-vous vraiment supprimer cette tâche ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Supprimer',
          style: 'destructive',
          onPress: () => {
            deleteTask(id);
            router.replace('/(tabs)/explore');
          },
        },
      ]
    );
  }

  if (!task) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Tâche introuvable</Text>
      </View>
    );
  }

  const priorityLabel =
    task.priority === 'high'
      ? 'Haute'
      : task.priority === 'medium'
        ? 'Moyenne'
        : 'Basse';

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: 'Détails de la tâche' }} />

      <Text style={styles.title}>{task.title}</Text>

      <Text style={styles.info}>Catégorie : {task.category}</Text>
      <Text style={styles.info}>Date limite : {task.dueDate}</Text>
      <Text style={styles.info}>Priorité : {priorityLabel}</Text>
      <Text style={styles.info}>
        Statut : {task.done ? 'Terminée' : 'En cours'}
      </Text>

      <Pressable
        style={styles.button}
        onPress={() =>
          router.push({
            pathname: '/edit/[id]',
            params: { id: task.id },
          })
        }
      >
        <Text style={styles.buttonText}>Modifier la tâche</Text>
      </Pressable>

      <Pressable style={styles.deleteButton} onPress={handleDelete}>
        <Text style={styles.buttonText}>Supprimer la tâche</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  info: {
    fontSize: 17,
    marginBottom: 12,
  },
  button: {
    backgroundColor: '#3659B5',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 25,
  },
  deleteButton: {
    backgroundColor: '#D32F2F',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 15,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});