import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { Card, Chip, IconButton } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { SwipeRow } from 'react-native-swipe-list-view';

import { colors, spacing } from '../constants/theme';
import { formatDate, isOverdue } from '../utils/dateUtils';

const TaskCard = ({ task, onPress, onEdit, onDelete, onToggleComplete }) => {
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return colors.error;
      case 'medium': return colors.warning;
      case 'low': return colors.success;
      default: return colors.textSecondary;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return colors.success;
      case 'in-progress': return colors.primary;
      case 'pending': return colors.textSecondary;
      default: return colors.textSecondary;
    }
  };

  const getCategoryIcon = (category) => {
    const icons = {
      work: 'work',
      personal: 'person',
      shopping: 'shopping-cart',
      health: 'favorite',
      education: 'school',
      other: 'category',
    };
    return icons[category] || 'category';
  };

  const renderFrontRow = () => (
    <Card style={[styles.card, task.status === 'completed' && styles.completedCard]}>
      <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
        <Card.Content style={styles.cardContent}>
          <View style={styles.header}>
            <View style={styles.titleSection}>
              <TouchableOpacity
                onPress={() => onToggleComplete?.(task)}
                style={styles.checkbox}
              >
                <Icon
                  name={task.status === 'completed' ? 'check-circle' : 'radio-button-unchecked'}
                  size={24}
                  color={task.status === 'completed' ? colors.success : colors.textSecondary}
                />
              </TouchableOpacity>
              <View style={styles.titleContainer}>
                <Text
                  style={[
                    styles.title,
                    task.status === 'completed' && styles.completedTitle
                  ]}
                  numberOfLines={2}
                >
                  {task.title}
                </Text>
                {task.description && (
                  <Text
                    style={[
                      styles.description,
                      task.status === 'completed' && styles.completedText
                    ]}
                    numberOfLines={2}
                  >
                    {task.description}
                  </Text>
                )}
              </View>
            </View>
            
            <View style={styles.priorityIndicator}>
              <View
                style={[
                  styles.priorityDot,
                  { backgroundColor: getPriorityColor(task.priority) }
                ]}
              />
            </View>
          </View>

          <View style={styles.footer}>
            <View style={styles.metaInfo}>
              <View style={styles.categoryChip}>
                <Icon
                  name={getCategoryIcon(task.category)}
                  size={16}
                  color={colors.primary}
                />
                <Text style={styles.categoryText}>{task.category}</Text>
              </View>
              
              {task.dueDate && (
                <View style={styles.dueDateContainer}>
                  <Icon
                    name="schedule"
                    size={16}
                    color={isOverdue(task.dueDate) && task.status !== 'completed' ? colors.error : colors.textSecondary}
                  />
                  <Text
                    style={[
                      styles.dueDate,
                      isOverdue(task.dueDate) && task.status !== 'completed' && styles.overdue
                    ]}
                  >
                    {formatDate(task.dueDate)}
                  </Text>
                </View>
              )}
            </View>

            <Chip
              mode="outlined"
              compact
              style={[styles.statusChip, { borderColor: getStatusColor(task.status) }]}
              textStyle={{ color: getStatusColor(task.status), fontSize: 12 }}
            >
              {task.status.replace('-', ' ')}
            </Chip>
          </View>

          {task.tags && task.tags.length > 0 && (
            <View style={styles.tagsContainer}>
              {task.tags.slice(0, 3).map((tag, index) => (
                <Chip key={index} mode="outlined" compact style={styles.tag}>
                  {tag}
                </Chip>
              ))}
              {task.tags.length > 3 && (
                <Text style={styles.moreTagsText}>+{task.tags.length - 3} more</Text>
              )}
            </View>
          )}
        </Card.Content>
      </TouchableOpacity>
    </Card>
  );

  const renderBackRow = () => (
    <View style={styles.backRow}>
      <TouchableOpacity
        style={[styles.backAction, styles.editAction]}
        onPress={() => onEdit?.(task)}
      >
        <Icon name="edit" size={24} color={colors.white} />
        <Text style={styles.backActionText}>Edit</Text>
      </TouchableOpacity>
      
      <TouchableOpacity
        style={[styles.backAction, styles.deleteAction]}
        onPress={() => onDelete?.(task)}
      >
        <Icon name="delete" size={24} color={colors.white} />
        <Text style={styles.backActionText}>Delete</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SwipeRow
      rightOpenValue={-160}
      disableRightSwipe
      style={styles.swipeRow}
    >
      {renderBackRow()}
      {renderFrontRow()}
    </SwipeRow>
  );
};

const styles = StyleSheet.create({
  swipeRow: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  card: {
    elevation: 2,
    backgroundColor: colors.white,
  },
  completedCard: {
    opacity: 0.7,
  },
  cardContent: {
    padding: spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  titleSection: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  checkbox: {
    marginRight: spacing.sm,
    marginTop: 2,
  },
  titleContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  completedTitle: {
    textDecorationLine: 'line-through',
    color: colors.textSecondary,
  },
  description: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  completedText: {
    textDecorationLine: 'line-through',
  },
  priorityIndicator: {
    marginLeft: spacing.sm,
  },
  priorityDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  metaInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primaryLight,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 12,
    marginRight: spacing.sm,
  },
  categoryText: {
    fontSize: 12,
    color: colors.primary,
    marginLeft: spacing.xs,
    textTransform: 'capitalize',
  },
  dueDateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dueDate: {
    fontSize: 12,
    color: colors.textSecondary,
    marginLeft: spacing.xs,
  },
  overdue: {
    color: colors.error,
    fontWeight: '600',
  },
  statusChip: {
    height: 28,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: spacing.sm,
    alignItems: 'center',
  },
  tag: {
    marginRight: spacing.sm,
    marginBottom: spacing.xs,
    height: 24,
  },
  moreTagsText: {
    fontSize: 12,
    color: colors.textSecondary,
    fontStyle: 'italic',
  },
  backRow: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
  backAction: {
    width: 80,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  editAction: {
    backgroundColor: colors.primary,
  },
  deleteAction: {
    backgroundColor: colors.error,
  },
  backActionText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '600',
    marginTop: spacing.xs,
  },
});

export default TaskCard;