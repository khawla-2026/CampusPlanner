import { useTasks, type Task } from '@/context/TasksContext';
import { useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AddTaskScreen() {
  const { addTask } = useTasks();
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState<Task['priority']>('medium');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleAddTask() {
    if (isSubmitting) return;

    if (!title.trim() || !category.trim() || !dueDate.trim()) {
      Alert.alert('Champs obligatoires', 'Veuillez remplir tous les champs.');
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

    setIsSubmitting(true);

    try {
      await addTask(title.trim(), category.trim(), dueDate, priority);

      Alert.alert('Succès', 'Votre tâche a été ajoutée !');
      setTitle('');
      setCategory('');
      setDueDate('');
      setPriority('medium');
    } catch (error) {
      Alert.alert('Erreur', 'Impossible d’ajouter la tâche. Vérifiez le serveur.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <Text style={styles.title}>Ajouter une tâche</Text>
          <Text style={styles.subtitle}>Planifiez une nouvelle activité.</Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>Titre de la tâche</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex : Réviser les mathématiques"
            value={title}
            onChangeText={setTitle}
          />

          <Text style={styles.label}>Catégorie</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex : Études, Projet, Devoirs"
            value={category}
            onChangeText={setCategory}
          />

          <Text style={styles.label}>Date limite (AAAA-MM-JJ)</Text>
          <TextInput
            style={styles.input}
            placeholder="2026-12-30"
            value={dueDate}
            onChangeText={setDueDate}
          />

          <Text style={styles.label}>Priorité</Text>
          <View style={styles.priorities}>
            {(['low', 'medium', 'high'] as const).map((item) => (
              <Pressable
                key={item}
                style={[
                  styles.priorityButton,
                  priority === item && styles.prioritySelected,
                ]}
                onPress={() => setPriority(item)}
              >
                <Text
                  style={[
                    styles.priorityText,
                    priority === item && styles.priorityTextSelected,
                  ]}
                >
                  {item === 'low'
                    ? 'Basse'
                    : item === 'medium'
                    ? 'Moyenne'
                    : 'Haute'}
                </Text>
              </Pressable>
            ))}
          </View>

          <Pressable
            style={[styles.button, isSubmitting && styles.buttonDisabled]}
            onPress={handleAddTask}
            disabled={isSubmitting}
          >
            <Text style={styles.buttonText}>
              {isSubmitting ? 'Ajout en cours...' : 'Ajouter la tâche'}
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FB' },
  header: { padding: 22 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#202B46' },
  subtitle: { fontSize: 14, color: '#78839A', marginTop: 7 },
  form: {
    backgroundColor: '#FFFFFF',
    margin: 20,
    padding: 20,
    borderRadius: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#202B46',
    marginBottom: 8,
    marginTop: 12,
  },
  input: {
    backgroundColor: '#F5F7FB',
    padding: 14,
    borderRadius: 10,
    fontSize: 14,
  },
  priorities: {
    flexDirection: 'row',
    gap: 8,
  },
  priorityButton: {
    flex: 1,
    padding: 12,
    borderRadius: 10,
    backgroundColor: '#F5F7FB',
    alignItems: 'center',
  },
  prioritySelected: { backgroundColor: '#3659B5' },
  priorityText: { color: '#202B46', fontSize: 12 },
  priorityTextSelected: { color: '#FFFFFF', fontWeight: 'bold' },
  button: {
    backgroundColor: '#3659B5',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 25,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 15 },
});