import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  StyleSheet,
  RefreshControl,
  FlatList,
  Text,
  TouchableOpacity,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { FAB, Searchbar, Chip } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialIcons';

import TaskCard from '../components/TaskCard';
import EmptyState from '../components/EmptyState';
import { fetchTasks, setFilter } from '../store/slices/taskSlice';
import { colors, spacing } from '../constants/theme';

const HomeScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const { tasks, loading, filter } = useSelector(state => state.tasks);
  const { user } = useSelector(state => state.auth);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadTasks();
  }, [filter]);

  const loadTasks = useCallback(async () => {
    try {
      await dispatch(fetchTasks(filter)).unwrap();
    } catch (error) {
      console.error('Failed to load tasks:', error);
    }
  }, [dispatch, filter]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadTasks();
    setRefreshing(false);
  }, [loadTasks]);

  const handleSearch = (query) => {
    setSearchQuery(query);
    dispatch(setFilter({ ...filter, search: query }));
  };

  const handleFilterChange = (key, value) => {
    const newFilter = { ...filter };
    if (newFilter[key] === value) {
      delete newFilter[key];
    } else {
      newFilter[key] = value;
    }
    dispatch(setFilter(newFilter));
  };

  const renderTask = ({ item }) => (
    <TaskCard
      task={item}
      onPress={() => navigation.navigate('TaskDetail', { taskId: item._id })}
      onEdit={() => navigation.navigate('AddEditTask', { task: item })}
    />
  );

  const renderHeader = () => (
    <View style={styles.header}>
      <View style={styles.welcomeSection}>
        <Text style={styles.welcomeText}>
          Hello, {user?.name?.split(' ')[0] || 'User'}! 👋
        </Text>
        <Text style={styles.subtitleText}>
          You have {tasks.filter(t => t.status !== 'completed').length} pending tasks
        </Text>
      </View>

      <Searchbar
        placeholder="Search tasks..."
        onChangeText={handleSearch}
        value={searchQuery}
        style={styles.searchbar}
        iconColor={colors.primary}
      />

      <View style={styles.filterSection}>
        <Text style={styles.filterTitle}>Filters:</Text>
        <View style={styles.filterChips}>
          <Chip
            selected={filter.status === 'pending'}
            onPress={() => handleFilterChange('status', 'pending')}
            style={styles.chip}
          >
            Pending
          </Chip>
          <Chip
            selected={filter.status === 'in-progress'}
            onPress={() => handleFilterChange('status', 'in-progress')}
            style={styles.chip}
          >
            In Progress
          </Chip>
          <Chip
            selected={filter.priority === 'high'}
            onPress={() => handleFilterChange('priority', 'high')}
            style={styles.chip}
          >
            High Priority
          </Chip>
        </View>
      </View>
    </View>
  );

  const renderEmpty = () => (
    <EmptyState
      icon="assignment"
      title="No tasks found"
      subtitle={searchQuery ? "Try adjusting your search" : "Create your first task to get started"}
      actionText="Add Task"
      onAction={() => navigation.navigate('AddEditTask')}
    />
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={tasks}
        renderItem={renderTask}
        keyExtractor={item => item._id}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmpty}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[colors.primary]}
          />
        }
        contentContainerStyle={tasks.length === 0 ? styles.emptyContainer : styles.listContainer}
        showsVerticalScrollIndicator={false}
      />

      <FAB
        icon="add"
        style={styles.fab}
        onPress={() => navigation.navigate('AddEditTask')}
        color={colors.white}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    padding: spacing.lg,
    paddingBottom: spacing.md,
  },
  welcomeSection: {
    marginBottom: spacing.lg,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  subtitleText: {
    fontSize: 16,
    color: colors.textSecondary,
  },
  searchbar: {
    marginBottom: spacing.lg,
    elevation: 2,
  },
  filterSection: {
    marginBottom: spacing.md,
  },
  filterTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.sm,
  },
  filterChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  chip: {
    marginRight: spacing.sm,
    marginBottom: spacing.sm,
  },
  listContainer: {
    paddingBottom: 100,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  fab: {
    position: 'absolute',
    margin: spacing.lg,
    right: 0,
    bottom: 0,
    backgroundColor: colors.primary,
  },
});

export default HomeScreen;