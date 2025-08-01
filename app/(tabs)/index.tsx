import React, { useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Card } from '@/components/Card';
import { MoodSelector } from '@/components/MoodSelector';
import { TherapistCard } from '@/components/TherapistCard';
import { ResourceCard } from '@/components/ResourceCard';
import { EmergencyButton } from '@/components/EmergencyButton';
import { useThemeStore } from '@/store/theme-store';
import { useAuthStore } from '@/store/auth-store';
import { useMoodStore } from '@/store/mood-store';
import { therapists } from '@/mocks/therapists';
import { resources } from '@/mocks/resources';
import { ChevronRight, Calendar, BookOpen } from 'lucide-react-native';
import { formatDate } from '@/utils/date-utils';

export default function HomeScreen() {
  const router = useRouter();
  const { colors, isDarkMode } = useThemeStore();
  const user = useAuthStore((state) => state.user);
  // Use a stable selector to avoid infinite loops
  const getRecentEntries = useMoodStore((state) => state.getRecentEntries);
  const recentMoods = React.useMemo(() => getRecentEntries(5), [getRecentEntries]);

  const getTimeOfDay = useCallback(() => {
    const hour = new Date().getHours();
    if (hour < 12) return 'morning';
    if (hour < 18) return 'afternoon';
    return 'evening';
  }, []);

  const getGreeting = useCallback(() => {
    return `Good ${getTimeOfDay()}, ${user?.username || 'there'}`;
  }, [getTimeOfDay, user?.username]);

  const featuredTherapists = therapists.slice(0, 3);
  const featuredResources = resources.filter(r => r.category !== 'crisis').slice(0, 2);
  const crisisResource = resources.find(r => r.category === 'crisis');

  // Emergency container colors that adapt to theme
  const emergencyBackgroundColor = isDarkMode
    ? 'rgba(231, 111, 81, 0.15)'
    : 'rgba(231, 111, 81, 0.1)';
  const emergencyBorderColor = isDarkMode
    ? 'rgba(231, 111, 81, 0.4)'
    : 'rgba(231, 111, 81, 0.3)';

  // Action button background that adapts to theme
  const actionIconBackgroundColor = isDarkMode
    ? 'rgba(91, 154, 160, 0.2)'
    : 'rgba(91, 154, 160, 0.1)';

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['left', 'right']}>
      <StatusBar style={isDarkMode ? 'light' : 'dark'} />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.headerContainer, { backgroundColor: colors.primary }]}>
          <View style={styles.header}>
            <Text style={styles.greeting}>{getGreeting()}</Text>
            <Text style={styles.date}>{formatDate(new Date().toISOString())}</Text>
          </View>
        </View>

        <MoodSelector />

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>Talk to Someone</Text>
            <TouchableOpacity
              style={styles.seeAllButton}
              onPress={() => router.push('/therapists')}
            >
              <Text style={[styles.seeAllText, { color: colors.primary }]}>See All</Text>
              <ChevronRight size={16} color={colors.primary} />
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalScrollContent}
          >
            {featuredTherapists.map((therapist) => (
              <TherapistCard
                key={therapist.id}
                therapist={therapist}
                compact
              />
            ))}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>Resources for You</Text>
            <TouchableOpacity
              style={styles.seeAllButton}
              onPress={() => router.push('/resources')}
            >
              <Text style={[styles.seeAllText, { color: colors.primary }]}>See All</Text>
              <ChevronRight size={16} color={colors.primary} />
            </TouchableOpacity>
          </View>

          {featuredResources.map((resource) => (
            <ResourceCard key={resource.id} resource={resource} />
          ))}
        </View>

        <View style={styles.section}>
          <View style={styles.actionsContainer}>
            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: colors.card }]}
              onPress={() => router.push('/journal/new')}
            >
              <View style={[
                styles.actionIconContainer,
                { backgroundColor: actionIconBackgroundColor }
              ]}>
                <Calendar size={24} color={colors.primary} />
              </View>
              <Text style={[styles.actionText, { color: colors.text.primary }]}>New Journal Entry</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: colors.card }]}
              onPress={() => router.push('/resources')}
            >
              <View style={[
                styles.actionIconContainer,
                { backgroundColor: actionIconBackgroundColor }
              ]}>
                <BookOpen size={24} color={colors.primary} />
              </View>
              <Text style={[styles.actionText, { color: colors.text.primary }]}>Browse Resources</Text>
            </TouchableOpacity>
          </View>
        </View>

        {crisisResource && (
          <View style={styles.section}>
            <Card style={[
              styles.emergencyCard,
              {
                backgroundColor: emergencyBackgroundColor,
                borderColor: emergencyBorderColor,
              }
            ]}>
              <Text style={[styles.emergencyTitle, { color: colors.text.primary }]}>Need immediate help?</Text>
              <Text style={[styles.emergencyText, { color: colors.text.secondary }]}>
                If you're experiencing a mental health crisis, help is available 24/7.
              </Text>
              <EmergencyButton />
            </Card>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  headerContainer: {
    borderRadius: 16,
    marginBottom: 20,
    marginTop: 50,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  header: {
    padding: 20,
  },
  greeting: {
    fontSize: 24,
    fontWeight: '700',
    color: 'white',
    marginBottom: 4,
  },
  date: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  seeAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  seeAllText: {
    fontSize: 14,
    marginRight: 4,
  },
  horizontalScrollContent: {
    paddingRight: 16,
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  actionIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  actionText: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  emergencyCard: {
    borderWidth: 1,
  },
  emergencyTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  emergencyText: {
    fontSize: 14,
    marginBottom: 16,
    lineHeight: 20,
  },
});