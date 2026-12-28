import { useTasks, type Task } from '@/context/TasksContext';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import {
  Alert, Pressable, StyleSheet, Text, TextInput, View,
} from 'react-native';

export default function EditTaskScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { tasks, updateTask } = useTasks();

  const task = tasks.find(item => item.id === id);

  const [title, setTitle] = useState(task?.title ?? '');
  const [category, setCategory] = useState(task?.category ?? '');
  const [dueDate, setDueDate] = useState(task?.dueDate ?? '');
  const [priority, setPriority] = useState<Task['priority']>(
    task?.priority ?? 'medium'
  );

  async function handleUpdate() {
    if (!title.trim() || !category.trim() || !dueDate.trim()) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs.');
      return;
    }

    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(dueDate) ||
      Number.isNaN(Date.parse(dueDate)) ||
      new Date(dueDate).toISOString().slice(0, 10) !== dueDate
    ) {
      Alert.alert('Date invalide', 'Utilisez le format AAAA-MM-JJ.');
      return;
    }

    if (!task) {
      Alert.alert('Erreur', 'Tâche introuvable.');
      return;
    }

    try {
      await updateTask(
        id,
        title.trim(),
        category.trim(),
        dueDate,
        priority
      );
      Alert.alert('Succès', 'Tâche modifiée avec succès.');
      router.back();
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de modifier la tâche.');
    }
  }

  if (!task) {
    return (
      <View style={styles.container}>
        <Text style={styles.heading}>Tâche introuvable</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: 'Modifier la tâche' }} />

      <Text style={styles.heading}>Modifier une tâche</Text>

      <Text style={styles.label}>Titre de la tâche</Text>
      <TextInput
        style={styles.input}
        value={title}
        onChangeText={setTitle}
        placeholder="Titre"
      />

      <Text style={styles.label}>Catégorie</Text>
      <TextInput
        style={styles.input}
        value={category}
        onChangeText={setCategory}
        placeholder="Catégorie"
      />

      <Text style={styles.label}>Date limite (AAAA-MM-JJ)</Text>
      <TextInput
        style={styles.input}
        value={dueDate}
        onChangeText={setDueDate}
        placeholder="2026-12-30"
      />

      <Text style={styles.label}>Priorité</Text>
      <View style={styles.priorityContainer}>
        {(['low', 'medium', 'high'] as const).map(value => (
          <Pressable
            key={value}
            style={[
              styles.priorityButton,
              priority === value && styles.selectedPriority,
            ]}
            onPress={() => setPriority(value)}
          >
            <Text style={[
              styles.priorityText,
              priority === value && styles.selectedPriorityText,
            ]}>
              {value === 'low' ? 'Basse' : value === 'medium' ? 'Moyenne' : 'Haute'}
            </Text>
          </Pressable>
        ))}
      </View>

      <Pressable style={styles.button} onPress={handleUpdate}>
        <Text style={styles.buttonText}>Enregistrer les modifications</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#F5F7FB',
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#202B46',
    marginBottom: 25,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 8,
    color: '#202B46',
  },
  input: {
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E5EAF3',
  },
  priorityContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 20,
  },
  priorityButton: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 13,
    borderRadius: 10,
    alignItems: 'center',
  },
  selectedPriority: {
    backgroundColor: '#3659B5',
  },
  priorityText: {
    color: '#202B46',
  },
  selectedPriorityText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: '#3659B5',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});