import { ScrollView, StyleSheet, TouchableOpacity, View, Alert } from 'react-native';
import { useState } from 'react';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useThemeColor } from '@/hooks/use-theme-color';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';

interface SleepEntry {
  id: string;
  date: string;
  bedtime: string;
  wakeTime: string;
  duration: number; // in hours
  quality: 'Poor' | 'Fair' | 'Good' | 'Excellent';
  notes?: string;
}

const sampleSleepData: SleepEntry[] = [
  {
    id: '1',
    date: '2025-01-27',
    bedtime: '23:15',
    wakeTime: '07:30',
    duration: 8.25,
    quality: 'Good',
    notes: 'Felt refreshed in the morning'
  },
  {
    id: '2',
    date: '2025-01-26',
    bedtime: '22:45',
    wakeTime: '06:45',
    duration: 8.0,
    quality: 'Excellent',
    notes: 'Deep sleep, no interruptions'
  },
  {
    id: '3',
    date: '2025-01-25',
    bedtime: '00:30',
    wakeTime: '07:15',
    duration: 6.75,
    quality: 'Fair',
    notes: 'Went to bed too late, felt tired'
  },
  {
    id: '4',
    date: '2025-01-24',
    bedtime: '23:00',
    wakeTime: '07:00',
    duration: 8.0,
    quality: 'Good',
  },
  {
    id: '5',
    date: '2025-01-23',
    bedtime: '22:30',
    wakeTime: '06:30',
    duration: 8.0,
    quality: 'Excellent',
    notes: 'Perfect sleep schedule'
  },
  {
    id: '6',
    date: '2025-01-22',
    bedtime: '01:15',
    wakeTime: '08:00',
    duration: 6.75,
    quality: 'Poor',
    notes: 'Stayed up too late, hard to wake up'
  },
  {
    id: '7',
    date: '2025-01-21',
    bedtime: '23:30',
    wakeTime: '07:45',
    duration: 8.25,
    quality: 'Good',
  }
];

export default function SleepingScreen() {
  const [sleepEntries, setSleepEntries] = useState<SleepEntry[]>(sampleSleepData);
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

  const getQualityColor = (quality: string) => {
    switch (quality) {
      case 'Excellent':
        return '#34C759';
      case 'Good':
        return '#30D158';
      case 'Fair':
        return '#FF9500';
      case 'Poor':
        return '#FF3B30';
      default:
        return '#8E8E93';
    }
  };

  const getQualityIcon = (quality: string) => {
    switch (quality) {
      case 'Excellent':
        return '😴';
      case 'Good':
        return '😊';
      case 'Fair':
        return '😐';
      case 'Poor':
        return '😵';
      default:
        return '😴';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Last Night';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Night Before';
    } else {
      return date.toLocaleDateString('en-US', { 
        weekday: 'short', 
        month: 'short', 
        day: 'numeric' 
      });
    }
  };

  const formatDuration = (hours: number) => {
    const wholeHours = Math.floor(hours);
    const minutes = Math.round((hours - wholeHours) * 60);
    return `${wholeHours}h ${minutes}m`;
  };

  const calculateAverageStats = () => {
    if (sleepEntries.length === 0) return { avgDuration: 0, avgBedtime: '', avgWakeTime: '' };
    
    const avgDuration = sleepEntries.reduce((sum, entry) => sum + entry.duration, 0) / sleepEntries.length;
    
    return {
      avgDuration,
      totalNights: sleepEntries.length,
      excellentNights: sleepEntries.filter(e => e.quality === 'Excellent').length
    };
  };

  const addSleepEntry = () => {
    Alert.alert(
      'Add Sleep Entry',
      'This feature would open a form to log your sleep data.',
      [{ text: 'OK' }]
    );
  };

  const stats = calculateAverageStats();

  return (
    <ThemedView style={[styles.container, { backgroundColor }]}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <ThemedText type="title" style={styles.headerTitle}>
              Sleep Log
            </ThemedText>
            <ThemedText style={styles.headerSubtitle}>
              Track your nightly rest
            </ThemedText>
          </View>
          <TouchableOpacity
            style={[
              styles.addButton,
              { backgroundColor: Colors[colorScheme ?? 'light'].tint }
            ]}
            onPress={addSleepEntry}
            activeOpacity={0.7}
          >
            <IconSymbol 
              name="plus.circle.fill" 
              size={24} 
              color="white" 
            />
          </TouchableOpacity>
        </View>

        {/* Stats Summary */}
        <View style={[styles.statsContainer, { backgroundColor: cardBackgroundColor, borderColor }]}>
          <View style={styles.statItem}>
            <ThemedText style={styles.statValue}>
              {formatDuration(stats.avgDuration)}
            </ThemedText>
            <ThemedText style={styles.statLabel}>Avg Sleep</ThemedText>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <ThemedText style={styles.statValue}>
              {stats.excellentNights}
            </ThemedText>
            <ThemedText style={styles.statLabel}>Great Nights</ThemedText>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <ThemedText style={styles.statValue}>
              {stats.totalNights}
            </ThemedText>
            <ThemedText style={styles.statLabel}>Total Logged</ThemedText>
          </View>
        </View>
      </View>

      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {sleepEntries
          .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
          .map((entry) => (
          <TouchableOpacity
            key={entry.id}
            style={[
              styles.sleepCard,
              { 
                backgroundColor: cardBackgroundColor,
                borderColor: borderColor,
                shadowColor: colorScheme === 'dark' ? '#000' : '#000',
              }
            ]}
            activeOpacity={0.7}
          >
            <View style={styles.cardHeader}>
              <View>
                <ThemedText type="defaultSemiBold" style={styles.dateText}>
                  {formatDate(entry.date)}
                </ThemedText>
                <ThemedText style={styles.durationText}>
                  {formatDuration(entry.duration)} of sleep
                </ThemedText>
              </View>
              <View 
                style={[
                  styles.qualityBadge,
                  { backgroundColor: getQualityColor(entry.quality) + '20' }
                ]}
              >
                <ThemedText style={styles.qualityIcon}>
                  {getQualityIcon(entry.quality)}
                </ThemedText>
                <ThemedText 
                  style={[
                    styles.qualityText,
                    { color: getQualityColor(entry.quality) }
                  ]}
                >
                  {entry.quality}
                </ThemedText>
              </View>
            </View>

            <View style={styles.timeContainer}>
              <View style={styles.timeItem}>
                <IconSymbol 
                  name="moon.fill" 
                  size={16} 
                  color="#6366F1" 
                />
                <View>
                  <ThemedText style={styles.timeLabel}>Bedtime</ThemedText>
                  <ThemedText style={styles.timeValue}>{entry.bedtime}</ThemedText>
                </View>
              </View>
              
              <View style={styles.timeArrow}>
                <ThemedText style={styles.arrowText}>→</ThemedText>
              </View>
              
              <View style={styles.timeItem}>
                <IconSymbol 
                  name="lightbulb.fill" 
                  size={16} 
                  color="#F59E0B" 
                />
                <View>
                  <ThemedText style={styles.timeLabel}>Wake Up</ThemedText>
                  <ThemedText style={styles.timeValue}>{entry.wakeTime}</ThemedText>
                </View>
              </View>
            </View>

            {entry.notes && (
              <View style={styles.notesContainer}>
                <ThemedText style={styles.notesText}>
                  "{entry.notes}"
                </ThemedText>
              </View>
            )}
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
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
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
  statsContainer: {
    flexDirection: 'row',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    opacity: 0.7,
  },
  statDivider: {
    width: 1,
    backgroundColor: '#E5E5E7',
    marginHorizontal: 16,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  sleepCard: {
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
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  dateText: {
    fontSize: 18,
    marginBottom: 4,
  },
  durationText: {
    fontSize: 14,
    opacity: 0.7,
  },
  qualityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
  },
  qualityIcon: {
    fontSize: 16,
  },
  qualityText: {
    fontSize: 14,
    fontWeight: '600',
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  timeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  timeLabel: {
    fontSize: 12,
    opacity: 0.7,
  },
  timeValue: {
    fontSize: 16,
    fontWeight: '600',
  },
  timeArrow: {
    paddingHorizontal: 16,
  },
  arrowText: {
    fontSize: 18,
    opacity: 0.5,
  },
  notesContainer: {
    backgroundColor: '#F2F2F7',
    borderRadius: 12,
    padding: 12,
  },
  notesText: {
    fontSize: 14,
    fontStyle: 'italic',
    opacity: 0.8,
  },
});