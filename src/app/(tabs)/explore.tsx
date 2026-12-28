import TaskCard from '@/components/task-card';
import { useTasks } from '@/context/TasksContext';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function TasksScreen() {
  const { tasks, toggleTask } = useTasks();
  const [filter, setFilter] = useState('Toutes');
  const [priorityFilter, setPriorityFilter] = useState('Toutes');
  const [search, setSearch] = useState('');

  const filteredTasks = tasks.filter(task => {
    const matchesFilter =
      filter === 'Toutes' ||
      (filter === 'Terminées' && task.done) ||
      (filter === 'En cours' && !task.done);

    const matchesPriority =
      priorityFilter === 'Toutes' ||
      task.priority === priorityFilter;

    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      task.category.toLowerCase().includes(search.toLowerCase());

    return matchesFilter && matchesPriority && matchesSearch;
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Mes tâches</Text>
        <Text style={styles.subtitle}>
          Organisez et suivez vos activités.
        </Text>
      </View>

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Rechercher une tâche..."
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <Text style={styles.sectionLabel}>Statut</Text>
      <View style={styles.filters}>
        {['Toutes', 'En cours', 'Terminées'].map(item => (
          <Pressable
            key={item}
            onPress={() => setFilter(item)}
            style={[
              styles.filterButton,
              filter === item && styles.activeFilter,
            ]}
          >
            <Text style={[
              styles.filterText,
              filter === item && styles.activeFilterText,
            ]}>
              {item}
            </Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.sectionLabel}>Priorité</Text>
      <View style={styles.filters}>
        {[
          { label: 'Toutes', value: 'Toutes' },
          { label: 'Basse', value: 'low' },
          { label: 'Moyenne', value: 'medium' },
          { label: 'Haute', value: 'high' },
        ].map(item => (
          <Pressable
            key={item.value}
            onPress={() => setPriorityFilter(item.value)}
            style={[
              styles.filterButton,
              priorityFilter === item.value && styles.activeFilter,
            ]}
          >
            <Text style={[
              styles.filterText,
              priorityFilter === item.value && styles.activeFilterText,
            ]}>
              {item.label}
            </Text>
          </Pressable>
        ))}
      </View>

      <FlatList
        data={filteredTasks}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.empty}>Aucune tâche trouvée.</Text>
        }
      renderItem={({ item }) => (
  <TaskCard
    task={item}
    onToggle={toggleTask}
    onPress={(id) =>
      router.push({
        pathname: '/task/[id]',
        params: { id },
      })
    }
  />
)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FB' },
  header: { padding: 22 },
  title: { fontSize: 27, fontWeight: 'bold', color: '#202B46' },
  subtitle: { fontSize: 14, color: '#78839A', marginTop: 7 },
  searchContainer: { paddingHorizontal: 20, marginBottom: 12 },
  searchInput: {
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 12,
    fontSize: 14,
    borderWidth: 1,
    borderColor: '#E5EAF3',
  },
  sectionLabel: {
    marginLeft: 20,
    marginBottom: 7,
    color: '#202B46',
    fontWeight: '600',
  },
  filters: {
    flexDirection: 'row',
    paddingHorizontal: 18,
    gap: 8,
    marginBottom: 12,
    flexWrap: 'wrap',
  },
  filterButton: {
    paddingVertical: 10,
    paddingHorizontal: 13,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
  },
  activeFilter: { backgroundColor: '#3659B5' },
  filterText: { color: '#78839A', fontSize: 12, fontWeight: '600' },
  activeFilterText: { color: '#FFFFFF' },
  list: { paddingHorizontal: 20, paddingBottom: 25 },
  taskCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 17,
    borderRadius: 14,
    marginBottom: 12,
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
  checked: { backgroundColor: '#3659B5', borderColor: '#3659B5' },
  checkmark: { color: '#FFFFFF', fontWeight: 'bold' },
  taskInfo: { marginLeft: 13, flex: 1 },
  taskTitle: { fontSize: 14, color: '#202B46', fontWeight: '600' },
  doneText: { textDecorationLine: 'line-through', color: '#9AA3B5' },
  category: { color: '#8993A7', fontSize: 12, marginTop: 5 },
  detailsLink: { color: '#3659B5', fontSize: 12, marginTop: 6 },
  empty: { textAlign: 'center', color: '#8993A7', marginTop: 30 },
});