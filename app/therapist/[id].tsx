import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Button } from '@/components/Button';
import { useThemeStore } from '@/store/theme-store';
import { therapists } from '@/mocks/therapists';
import { Star, Calendar, MessageCircle } from 'lucide-react-native';

export default function TherapistProfileScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { colors, isDarkMode } = useThemeStore();

  const therapist = therapists.find(t => t.id === id);

  if (!therapist) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <StatusBar style={isDarkMode ? 'light' : 'dark'} />
        <View style={styles.errorContainer}>
          <Text style={[styles.errorText, { color: colors.text.primary }]}>Therapist not found</Text>
          <Button
            title="Go Back"
            onPress={() => router.back()}
            style={styles.errorButton}
          />
        </View>
      </SafeAreaView>
    );
  }

  const handleChat = () => {
    router.push(`/chat/${therapist.id}`);
  };

  const handleSchedule = () => {
    // In a real app, this would navigate to a scheduling screen
    // For now, just show an alert
    alert('Scheduling functionality would be implemented here');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['bottom']}>
      <StatusBar style={isDarkMode ? 'light' : 'dark'} />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Image
            source={{ uri: therapist.imageUrl }}
            style={styles.profileImage}
          />
          <Text style={[styles.name, { color: colors.text.primary }]}>{therapist.name}</Text>
          <View style={styles.ratingContainer}>
            <Star size={16} color={colors.mood?.okay || '#FFA500'} fill={colors.mood?.okay || '#FFA500'} />
            <Text style={[styles.ratingText, { color: colors.text.secondary }]}>{therapist.rating}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>Specialties</Text>
          <View style={styles.specialtiesContainer}>
            {therapist.specialties.map((specialty, index) => (
              <View key={index} style={[styles.specialtyChip, {
                backgroundColor: colors.card,
                borderColor: colors.border
              }]}>
                <Text style={[styles.specialtyText, { color: colors.text.secondary }]}>{specialty}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>About</Text>
          <Text style={[styles.bioText, { color: colors.text.secondary }]}>{therapist.bio}</Text>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>Availability</Text>
          <Text style={[styles.availabilityText, { color: colors.text.secondary }]}>
            Available: {therapist.availability}
          </Text>
        </View>

        <View style={styles.actionsContainer}>
          <TouchableOpacity
            style={[styles.actionButton, {
              backgroundColor: colors.card,
              borderColor: colors.border
            }]}
            onPress={handleSchedule}
          >
            <Calendar size={20} color={colors.primary} />
            <Text style={[styles.actionButtonText, { color: colors.primary }]}>Schedule</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, styles.chatButton, {
              backgroundColor: colors.primary,
              borderColor: colors.primary
            }]}
            onPress={handleChat}
          >
            <MessageCircle size={20} color="#FFFFFF" />
            <Text style={styles.chatButtonText}>Start Chat</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.disclaimerContainer}>
          <Text style={[styles.disclaimerText, { color: colors.text.muted || colors.text.secondary }]}>
            All conversations are anonymous and encrypted. Your privacy is our priority.
          </Text>
        </View>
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
    padding: 16,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 16,
  },
  name: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    marginLeft: 4,
    fontSize: 16,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  specialtiesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  specialtyChip: {
    borderRadius: 16,
    paddingVertical: 6,
    paddingHorizontal: 12,
    marginRight: 8,
    marginBottom: 8,
    borderWidth: 1,
  },
  specialtyText: {
    fontSize: 14,
  },
  bioText: {
    fontSize: 16,
    lineHeight: 24,
  },
  availabilityText: {
    fontSize: 16,
  },
  actionsContainer: {
    flexDirection: 'row',
    marginBottom: 24,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    paddingVertical: 12,
    marginHorizontal: 4,
    borderWidth: 1,
  },
  actionButtonText: {
    marginLeft: 8,
    fontSize: 16,
    fontWeight: '600',
  },
  chatButton: {
    // backgroundColor and borderColor are set dynamically above
  },
  chatButtonText: {
    marginLeft: 8,
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  disclaimerContainer: {
    marginBottom: 16,
  },
  disclaimerText: {
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
  },
  errorContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  errorText: {
    fontSize: 18,
    marginBottom: 16,
  },
  errorButton: {
    minWidth: 120,
  },
});