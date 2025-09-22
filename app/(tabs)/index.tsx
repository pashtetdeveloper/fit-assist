import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useThemeColor } from '@/hooks/use-theme-color';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';

interface Training {
  id: string;
  name: string;
  icon: string;
  duration: string;
  calories: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  category: 'Cardio' | 'Strength' | 'Flexibility' | 'Mind & Body';
}

const trainings: Training[] = [
  {
    id: '1',
    name: 'Running',
    icon: '🏃‍♂️',
    duration: '30-60 min',
    calories: '300-600 cal',
    difficulty: 'Intermediate',
    category: 'Cardio',
  },
  {
    id: '2',
    name: 'Walking',
    icon: '🚶‍♀️',
    duration: '20-45 min',
    calories: '150-300 cal',
    difficulty: 'Beginner',
    category: 'Cardio',
  },
  {
    id: '3',
    name: 'Yoga',
    icon: '🧘‍♀️',
    duration: '30-90 min',
    calories: '180-400 cal',
    difficulty: 'Beginner',
    category: 'Mind & Body',
  },
  {
    id: '4',
    name: 'HIIT Workout',
    icon: '💪',
    duration: '20-45 min',
    calories: '400-800 cal',
    difficulty: 'Advanced',
    category: 'Strength',
  },
  {
    id: '5',
    name: 'Cycling',
    icon: '🚴‍♂️',
    duration: '30-90 min',
    calories: '250-700 cal',
    difficulty: 'Intermediate',
    category: 'Cardio',
  },
  {
    id: '6',
    name: 'Swimming',
    icon: '🏊‍♀️',
    duration: '30-60 min',
    calories: '350-650 cal',
    difficulty: 'Intermediate',
    category: 'Cardio',
  },
  {
    id: '7',
    name: 'Pilates',
    icon: '🤸‍♀️',
    duration: '45-60 min',
    calories: '200-400 cal',
    difficulty: 'Intermediate',
    category: 'Flexibility',
  },
  {
    id: '8',
    name: 'Weight Training',
    icon: '🏋️‍♂️',
    duration: '45-90 min',
    calories: '300-500 cal',
    difficulty: 'Advanced',
    category: 'Strength',
  },
  {
    id: '9',
    name: 'Dance Workout',
    icon: '💃',
    duration: '30-60 min',
    calories: '250-450 cal',
    difficulty: 'Beginner',
    category: 'Cardio',
  },
  {
    id: '10',
    name: 'Boxing',
    icon: '🥊',
    duration: '30-60 min',
    calories: '400-700 cal',
    difficulty: 'Advanced',
    category: 'Strength',
  },
  {
    id: '11',
    name: 'Stretching',
    icon: '🤲',
    duration: '15-30 min',
    calories: '50-150 cal',
    difficulty: 'Beginner',
    category: 'Flexibility',
  },
  {
    id: '12',
    name: 'CrossFit',
    icon: '⚡',
    duration: '45-60 min',
    calories: '500-800 cal',
    difficulty: 'Advanced',
    category: 'Strength',
  },
];

export default function TrainingsScreen() {
  const colorScheme = useColorScheme();
  const backgroundColor = useThemeColor({}, 'background');
  const cardBackgroundColor = useThemeColor(
    { light: '#FFFFFF', dark: '#1C1C1E' },
    'background'
  );
  const borderColor = useThemeColor(
    { light: '#E5E5E7', dark: '#38383A' },
    'text'
  );

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner':
        return '#34C759';
      case 'Intermediate':
        return '#FF9500';
      case 'Advanced':
        return '#FF3B30';
      default:
        return '#8E8E93';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Cardio':
        return '#FF6B6B';
      case 'Strength':
        return '#4ECDC4';
      case 'Flexibility':
        return '#45B7D1';
      case 'Mind & Body':
        return '#96CEB4';
      default:
        return '#8E8E93';
    }
  };

  return (
    <ThemedView style={[styles.container, { backgroundColor }]}>
      <View style={styles.header}>
        <ThemedText type='title' style={styles.headerTitle}>
          Trainings
        </ThemedText>
        <ThemedText style={styles.headerSubtitle}>
          Choose your workout and start training
        </ThemedText>
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {trainings.map((training) => (
          <TouchableOpacity
            key={training.id}
            style={[
              styles.trainingCard,
              {
                backgroundColor: cardBackgroundColor,
                borderColor: borderColor,
                shadowColor: colorScheme === 'dark' ? '#000' : '#000',
              },
            ]}
            activeOpacity={0.7}
          >
            <View style={styles.cardHeader}>
              <View style={styles.iconContainer}>
                <ThemedText style={styles.trainingIcon}>
                  {training.icon}
                </ThemedText>
              </View>
              <View style={styles.trainingInfo}>
                <ThemedText type='defaultSemiBold' style={styles.trainingName}>
                  {training.name}
                </ThemedText>
                <View style={styles.metaInfo}>
                  <ThemedText style={styles.duration}>
                    {training.duration}
                  </ThemedText>
                  <ThemedText style={styles.separator}>•</ThemedText>
                  <ThemedText style={styles.calories}>
                    {training.calories}
                  </ThemedText>
                </View>
              </View>
            </View>

            <View style={styles.cardFooter}>
              <View
                style={[
                  styles.categoryBadge,
                  {
                    backgroundColor: getCategoryColor(training.category) + '20',
                  },
                ]}
              >
                <ThemedText
                  style={[
                    styles.categoryText,
                    { color: getCategoryColor(training.category) },
                  ]}
                >
                  {training.category}
                </ThemedText>
              </View>
              <View
                style={[
                  styles.difficultyBadge,
                  {
                    backgroundColor:
                      getDifficultyColor(training.difficulty) + '20',
                  },
                ]}
              >
                <ThemedText
                  style={[
                    styles.difficultyText,
                    { color: getDifficultyColor(training.difficulty) },
                  ]}
                >
                  {training.difficulty}
                </ThemedText>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  headerTitle: {
    fontSize: 34,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    opacity: 0.7,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  trainingCard: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#F2F2F7',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  trainingIcon: {
    fontSize: 28,
  },
  trainingInfo: {
    flex: 1,
  },
  trainingName: {
    fontSize: 18,
    marginBottom: 4,
  },
  metaInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  duration: {
    fontSize: 14,
    opacity: 0.7,
  },
  separator: {
    fontSize: 14,
    opacity: 0.7,
    marginHorizontal: 8,
  },
  calories: {
    fontSize: 14,
    opacity: 0.7,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '600',
  },
  difficultyBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  difficultyText: {
    fontSize: 12,
    fontWeight: '600',
  },
});
