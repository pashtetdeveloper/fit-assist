import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { useState } from 'react';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useThemeColor } from '@/hooks/use-theme-color';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface Recommendation {
  id: string;
  category: 'Training' | 'Nutrition' | 'Sleep' | 'Recovery';
  title: string;
  description: string;
  priority: 'High' | 'Medium' | 'Low';
  icon: string;
  tips: string[];
  isPersonalized: boolean;
}

const recommendations: Recommendation[] = [
  {
    id: '1',
    category: 'Training',
    title: 'Increase Cardio Intensity',
    description: 'Based on your recent workouts, consider adding more high-intensity intervals to boost cardiovascular fitness.',
    priority: 'High',
    icon: '🏃‍♂️',
    tips: [
      'Try 30-second sprints with 90-second recovery periods',
      'Aim for 3-4 HIIT sessions per week',
      'Monitor your heart rate during workouts'
    ],
    isPersonalized: true
  },
  {
    id: '2',
    category: 'Nutrition',
    title: 'Optimize Post-Workout Nutrition',
    description: 'Your recovery could improve with better post-workout meal timing and protein intake.',
    priority: 'High',
    icon: '🥗',
    tips: [
      'Eat within 30 minutes after training',
      'Include 20-25g of protein in post-workout meals',
      'Add complex carbohydrates for energy replenishment'
    ],
    isPersonalized: true
  },
  {
    id: '3',
    category: 'Sleep',
    title: 'Improve Sleep Consistency',
    description: 'Your sleep schedule varies significantly. A consistent bedtime can enhance recovery and performance.',
    priority: 'Medium',
    icon: '😴',
    tips: [
      'Set a fixed bedtime and wake time',
      'Create a relaxing pre-sleep routine',
      'Avoid screens 1 hour before bed'
    ],
    isPersonalized: true
  },
  {
    id: '4',
    category: 'Training',
    title: 'Add Strength Training',
    description: 'Incorporating resistance exercises can improve your overall fitness and support your cardio goals.',
    priority: 'Medium',
    icon: '💪',
    tips: [
      'Start with 2-3 strength sessions per week',
      'Focus on compound movements',
      'Progressive overload is key for improvement'
    ],
    isPersonalized: false
  },
  {
    id: '5',
    category: 'Recovery',
    title: 'Include Active Recovery Days',
    description: 'Light activity on rest days can improve circulation and reduce muscle stiffness.',
    priority: 'Low',
    icon: '🧘‍♀️',
    tips: [
      'Try gentle yoga or stretching',
      'Take leisurely walks',
      'Consider foam rolling or massage'
    ],
    isPersonalized: false
  },
  {
    id: '6',
    category: 'Nutrition',
    title: 'Increase Vegetable Intake',
    description: 'Adding more colorful vegetables can provide essential micronutrients for optimal health.',
    priority: 'Medium',
    icon: '🥬',
    tips: [
      'Aim for 5-7 servings of vegetables daily',
      'Include a variety of colors',
      'Try new vegetables each week'
    ],
    isPersonalized: false
  },
  {
    id: '7',
    category: 'Training',
    title: 'Focus on Flexibility',
    description: 'Regular stretching can improve mobility and reduce injury risk.',
    priority: 'Low',
    icon: '🤸‍♀️',
    tips: [
      'Stretch for 10-15 minutes daily',
      'Hold stretches for 30 seconds',
      'Focus on tight areas like hips and shoulders'
    ],
    isPersonalized: false
  }
];

export default function RecommendationsScreen() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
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

  const categories = ['All', 'Training', 'Nutrition', 'Sleep', 'Recovery'];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High':
        return '#FF3B30';
      case 'Medium':
        return '#FF9500';
      case 'Low':
        return '#34C759';
      default:
        return '#8E8E93';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Training':
        return '#007AFF';
      case 'Nutrition':
        return '#34C759';
      case 'Sleep':
        return '#5856D6';
      case 'Recovery':
        return '#AF52DE';
      default:
        return '#8E8E93';
    }
  };

  const filteredRecommendations = selectedCategory === 'All' 
    ? recommendations 
    : recommendations.filter(rec => rec.category === selectedCategory);

  const sortedRecommendations = filteredRecommendations.sort((a, b) => {
    const priorityOrder = { 'High': 3, 'Medium': 2, 'Low': 1 };
    return priorityOrder[b.priority] - priorityOrder[a.priority];
  });

  return (
    <ThemedView style={[styles.container, { backgroundColor }]}>
      <View style={styles.header}>
        <ThemedText type="title" style={styles.headerTitle}>
          AI Recommendations
        </ThemedText>
        <ThemedText style={styles.headerSubtitle}>
          Personalized tips to improve your fitness journey
        </ThemedText>
      </View>

      {/* Category Filter */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.categoryScroll}
        contentContainerStyle={styles.categoryContainer}
      >
        {categories.map((category) => (
          <TouchableOpacity
            key={category}
            style={[
              styles.categoryButton,
              selectedCategory === category && styles.categoryButtonActive,
              selectedCategory === category && { 
                backgroundColor: getCategoryColor(category === 'All' ? 'Training' : category) 
              }
            ]}
            onPress={() => setSelectedCategory(category)}
            activeOpacity={0.7}
          >
            <ThemedText 
              style={[
                styles.categoryButtonText,
                selectedCategory === category && styles.categoryButtonTextActive
              ]}
            >
              {category}
            </ThemedText>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {sortedRecommendations.map((recommendation) => (
          <TouchableOpacity
            key={recommendation.id}
            style={[
              styles.recommendationCard,
              { 
                backgroundColor: cardBackgroundColor,
                borderColor: borderColor,
                shadowColor: colorScheme === 'dark' ? '#000' : '#000',
              }
            ]}
            activeOpacity={0.7}
          >
            <View style={styles.cardHeader}>
              <View style={styles.titleSection}>
                <View style={styles.iconContainer}>
                  <ThemedText style={styles.recommendationIcon}>
                    {recommendation.icon}
                  </ThemedText>
                </View>
                <View style={styles.titleInfo}>
                  <View style={styles.titleRow}>
                    <ThemedText type="defaultSemiBold" style={styles.recommendationTitle}>
                      {recommendation.title}
                    </ThemedText>
                    {recommendation.isPersonalized && (
                      <View style={styles.personalizedBadge}>
                        <ThemedText style={styles.personalizedText}>AI</ThemedText>
                      </View>
                    )}
                  </View>
                  <View style={styles.metaRow}>
                    <View 
                      style={[
                        styles.categoryBadge,
                        { backgroundColor: getCategoryColor(recommendation.category) + '20' }
                      ]}
                    >
                      <ThemedText 
                        style={[
                          styles.categoryText,
                          { color: getCategoryColor(recommendation.category) }
                        ]}
                      >
                        {recommendation.category}
                      </ThemedText>
                    </View>
                    <View 
                      style={[
                        styles.priorityBadge,
                        { backgroundColor: getPriorityColor(recommendation.priority) + '20' }
                      ]}
                    >
                      <ThemedText 
                        style={[
                          styles.priorityText,
                          { color: getPriorityColor(recommendation.priority) }
                        ]}
                      >
                        {recommendation.priority}
                      </ThemedText>
                    </View>
                  </View>
                </View>
              </View>
            </View>

            <ThemedText style={styles.description}>
              {recommendation.description}
            </ThemedText>

            <View style={styles.tipsContainer}>
              <ThemedText style={styles.tipsTitle}>Action Steps:</ThemedText>
              {recommendation.tips.map((tip, index) => (
                <View key={index} style={styles.tipItem}>
                  <ThemedText style={styles.tipBullet}>•</ThemedText>
                  <ThemedText style={styles.tipText}>{tip}</ThemedText>
                </View>
              ))}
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
  categoryScroll: {
    marginBottom: 20,
  },
  categoryContainer: {
    paddingHorizontal: 20,
    gap: 12,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F2F2F7',
  },
  categoryButtonActive: {
    backgroundColor: '#007AFF',
  },
  categoryButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#8E8E93',
  },
  categoryButtonTextActive: {
    color: 'white',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  recommendationCard: {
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
    marginBottom: 16,
  },
  titleSection: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#F2F2F7',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  recommendationIcon: {
    fontSize: 24,
  },
  titleInfo: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  recommendationTitle: {
    fontSize: 18,
    flex: 1,
  },
  personalizedBadge: {
    backgroundColor: '#FF6B6B',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    marginLeft: 8,
  },
  personalizedText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: 'white',
  },
  metaRow: {
    flexDirection: 'row',
    gap: 8,
  },
  categoryBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '600',
  },
  priorityBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  priorityText: {
    fontSize: 12,
    fontWeight: '600',
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 16,
    opacity: 0.8,
  },
  tipsContainer: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 16,
  },
  tipsTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 12,
    color: '#1D1D1F',
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  tipBullet: {
    fontSize: 16,
    marginRight: 8,
    marginTop: 2,
    color: '#007AFF',
  },
  tipText: {
    fontSize: 14,
    flex: 1,
    lineHeight: 20,
    color: '#1D1D1F',
  },
});