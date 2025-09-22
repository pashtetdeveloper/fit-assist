import { ScrollView, StyleSheet, TouchableOpacity, View, Alert } from 'react-native';
import { useState } from 'react';
import { ExternalLink } from '@/components/external-link';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useThemeColor } from '@/hooks/use-theme-color';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';

interface MealEntry {
  id: string;
  time: string;
  food: string;
  calories: number;
  type: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack';
  date: string;
}

const sampleMeals: MealEntry[] = [
  {
    id: '1',
    time: '08:30',
    food: 'Oatmeal with berries and honey',
    calories: 320,
    type: 'Breakfast',
    date: '2025-01-27'
  },
  {
    id: '2',
    time: '10:15',
    food: 'Greek yogurt with almonds',
    calories: 180,
    type: 'Snack',
    date: '2025-01-27'
  },
  {
    id: '3',
    time: '13:00',
    food: 'Grilled chicken salad with quinoa',
    calories: 450,
    type: 'Lunch',
    date: '2025-01-27'
  },
  {
    id: '4',
    time: '15:30',
    food: 'Apple with peanut butter',
    calories: 190,
    type: 'Snack',
    date: '2025-01-27'
  },
  {
    id: '5',
    time: '19:15',
    food: 'Salmon with roasted vegetables',
    calories: 520,
    type: 'Dinner',
    date: '2025-01-27'
  },
  {
    id: '6',
    time: '08:45',
    food: 'Smoothie bowl with banana and granola',
    calories: 380,
    type: 'Breakfast',
    date: '2025-01-26'
  },
  {
    id: '7',
    time: '12:30',
    food: 'Turkey and avocado wrap',
    calories: 420,
    type: 'Lunch',
    date: '2025-01-26'
  },
  {
    id: '8',
    time: '18:45',
    food: 'Pasta with marinara and vegetables',
    calories: 480,
    type: 'Dinner',
    date: '2025-01-26'
  }
];

export default function EatingScreen() {
  const [meals, setMeals] = useState<MealEntry[]>(sampleMeals);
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

  const getMealTypeColor = (type: string) => {
    switch (type) {
      case 'Breakfast':
        return '#FF9500';
      case 'Lunch':
        return '#34C759';
      case 'Dinner':
        return '#007AFF';
      case 'Snack':
        return '#AF52DE';
      default:
        return '#8E8E93';
    }
  };

  const getMealTypeIcon = (type: string) => {
    switch (type) {
      case 'Breakfast':
        return '🌅';
      case 'Lunch':
        return '☀️';
      case 'Dinner':
        return '🌙';
      case 'Snack':
        return '🍎';
      default:
        return '🍽️';
    }
  };

  const groupMealsByDate = (meals: MealEntry[]) => {
    return meals.reduce((groups, meal) => {
      const date = meal.date;
      if (!groups[date]) {
        groups[date] = [];
      }
      groups[date].push(meal);
      return groups;
    }, {} as Record<string, MealEntry[]>);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString('en-US', { 
        weekday: 'long', 
        month: 'short', 
        day: 'numeric' 
      });
    }
  };

  const calculateDayCalories = (dayMeals: MealEntry[]) => {
    return dayMeals.reduce((total, meal) => total + meal.calories, 0);
  };

  const addMeal = () => {
    Alert.alert(
      'Add Meal',
      'This feature would open a form to add a new meal entry.',
      [{ text: 'OK' }]
    );
  };

  const showCitations = () => {
    Alert.alert(
      'Medical Information Sources',
      'This app provides nutritional information based on established health guidelines. Tap "View Sources" to see our authoritative references.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'View Sources', onPress: () => {
          // This would typically navigate to a citations screen
          Alert.alert('Citations', 'Citations screen would open here with detailed source links.');
        }}
      ]
    );
  };
  const groupedMeals = groupMealsByDate(meals);
  const sortedDates = Object.keys(groupedMeals).sort((a, b) => 
    new Date(b).getTime() - new Date(a).getTime()
  );

  return (
    <ThemedView style={[styles.container, { backgroundColor }]}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <ThemedText type="title" style={styles.headerTitle}>
              Eating Log
            </ThemedText>
            <ThemedText style={styles.headerSubtitle}>
              Track your daily nutrition
            </ThemedText>
          </View>
          <TouchableOpacity
            style={[
              styles.addButton,
              { backgroundColor: Colors[colorScheme ?? 'light'].tint }
            ]}
            onPress={addMeal}
            activeOpacity={0.7}
          >
            <IconSymbol 
              name="plus.circle.fill" 
              size={24} 
              color="white" 
            />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Medical Citations Section */}
        <View style={[styles.citationsCard, { backgroundColor: cardBackgroundColor, borderColor: borderColor }]}>
          <View style={styles.citationsHeader}>
            <IconSymbol 
              name="lightbulb.fill" 
              size={20} 
              color="#007AFF" 
            />
            <ThemedText type="defaultSemiBold" style={styles.citationsTitle}>
              Medical Information Sources
            </ThemedText>
          </View>
          <ThemedText style={styles.citationsDescription}>
            Nutritional information is based on guidelines from authoritative health organizations:
          </ThemedText>
          
          <View style={styles.sourcesList}>
            <ExternalLink href="https://www.who.int/health-topics/nutrition" style={styles.sourceLink}>
              <View style={styles.sourceLinkContent}>
                <IconSymbol name="paperplane.fill" size={14} color="#007AFF" />
                <ThemedText style={styles.sourceLinkText}>
                  World Health Organization - Nutrition
                </ThemedText>
              </View>
            </ExternalLink>
            
            <ExternalLink href="https://www.cdc.gov/nutrition/" style={styles.sourceLink}>
              <View style={styles.sourceLinkContent}>
                <IconSymbol name="paperplane.fill" size={14} color="#007AFF" />
                <ThemedText style={styles.sourceLinkText}>
                  CDC - Nutrition Guidelines
                </ThemedText>
              </View>
            </ExternalLink>
            
            <ExternalLink href="https://www.nutrition.gov/" style={styles.sourceLink}>
              <View style={styles.sourceLinkContent}>
                <IconSymbol name="paperplane.fill" size={14} color="#007AFF" />
                <ThemedText style={styles.sourceLinkText}>
                  NIH - Nutrition Information
                </ThemedText>
              </View>
            </ExternalLink>
          </View>
          
          <ThemedText style={styles.disclaimer}>
            This app is for informational purposes only and should not replace professional medical advice. 
            Consult with healthcare providers for personalized nutrition guidance.
          </ThemedText>
        </View>
        {sortedDates.map((date) => {
          const dayMeals = groupedMeals[date];
          const totalCalories = calculateDayCalories(dayMeals);
          
          return (
            <View key={date} style={styles.daySection}>
              <View style={styles.dayHeader}>
                <ThemedText type="defaultSemiBold" style={styles.dayTitle}>
                  {formatDate(date)}
                </ThemedText>
                <View style={styles.caloriesSummary}>
                  <IconSymbol 
                    name="flame.fill" 
                    size={16} 
                    color="#FF6B6B" 
                  />
                  <ThemedText style={styles.totalCalories}>
                    {totalCalories} cal
                  </ThemedText>
                </View>
              </View>

              {dayMeals
                .sort((a, b) => a.time.localeCompare(b.time))
                .map((meal) => (
                <TouchableOpacity
                  key={meal.id}
                  style={[
                    styles.mealCard,
                    { 
                      backgroundColor: cardBackgroundColor,
                      borderColor: borderColor,
                      shadowColor: colorScheme === 'dark' ? '#000' : '#000',
                    }
                  ]}
                  activeOpacity={0.7}
                >
                  <View style={styles.mealHeader}>
                    <View style={styles.mealTime}>
                      <IconSymbol 
                        name="clock.fill" 
                        size={16} 
                        color={getMealTypeColor(meal.type)} 
                      />
                      <ThemedText style={styles.timeText}>
                        {meal.time}
                      </ThemedText>
                    </View>
                    <View 
                      style={[
                        styles.mealTypeBadge,
                        { backgroundColor: getMealTypeColor(meal.type) + '20' }
                      ]}
                    >
                      <ThemedText style={styles.mealTypeIcon}>
                        {getMealTypeIcon(meal.type)}
                      </ThemedText>
                      <ThemedText 
                        style={[
                          styles.mealTypeText,
                          { color: getMealTypeColor(meal.type) }
                        ]}
                      >
                        {meal.type}
                      </ThemedText>
                    </View>
                  </View>

                  <ThemedText type="defaultSemiBold" style={styles.foodName}>
                    {meal.food}
                  </ThemedText>

                  <View style={styles.caloriesContainer}>
                    <IconSymbol 
                      name="flame.fill" 
                      size={14} 
                      color="#FF6B6B" 
                    />
                    <ThemedText style={styles.caloriesText}>
                      {meal.calories} calories
                    </ThemedText>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          );
        })}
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
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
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
  addButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  daySection: {
    marginBottom: 32,
  },
  dayHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E7',
  },
  dayTitle: {
    fontSize: 20,
  },
  caloriesSummary: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  totalCalories: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FF6B6B',
  },
  mealCard: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  mealHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  mealTime: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  timeText: {
    fontSize: 14,
    fontWeight: '600',
  },
  mealTypeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 16,
    gap: 4,
  },
  mealTypeIcon: {
    fontSize: 12,
  },
  mealTypeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  foodName: {
    fontSize: 16,
    marginBottom: 8,
  },
  caloriesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  caloriesText: {
    fontSize: 14,
    opacity: 0.7,
  },
  citationsCard: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    borderWidth: 1,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  citationsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 8,
  },
  citationsTitle: {
    fontSize: 16,
    color: '#007AFF',
  },
  citationsDescription: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 16,
    opacity: 0.8,
  },
  sourcesList: {
    marginBottom: 16,
    gap: 12,
  },
  sourceLink: {
    paddingVertical: 8,
  },
  sourceLinkContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sourceLinkText: {
    fontSize: 14,
    color: '#007AFF',
    textDecorationLine: 'underline',
  },
  disclaimer: {
    fontSize: 12,
    lineHeight: 16,
    opacity: 0.7,
    fontStyle: 'italic',
    backgroundColor: '#F8F9FA',
    padding: 12,
    borderRadius: 8,
    color: '#666',
  },
});