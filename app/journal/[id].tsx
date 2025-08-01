import React, { useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Button } from '@/components/Button';
import { useThemeStore } from '@/store/theme-store';
import { useJournalStore } from '@/store/journal-store';
import { formatDateTime } from '@/utils/date-utils';
import { Edit, Trash } from 'lucide-react-native';

export default function JournalEntryDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { colors, isDarkMode } = useThemeStore();

  // Use a stable selector to avoid infinite loops
  const getEntryById = useJournalStore((state) => state.getEntryById);
  const deleteEntry = useJournalStore((state) => state.deleteEntry);

  const entry = React.useMemo(() => {
    if (id) {
      return getEntryById(id as string);
    }
    return undefined;
  }, [getEntryById, id]);

  const handleEdit = useCallback(() => {
    // In a real app, this would navigate to an edit screen
    // For now, just show an alert
    alert('Edit functionality would be implemented here');
  }, []);

  const handleDelete = useCallback(() => {
    Alert.alert(
      'Delete Entry',
      'Are you sure you want to delete this journal entry? This action cannot be undone.',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            if (id) {
              deleteEntry(id as string);
              router.back();
            }
          },
        },
      ]
    );
  }, [deleteEntry, id, router]);

  if (!entry) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <StatusBar style={isDarkMode ? 'light' : 'dark'} />
        <View style={styles.errorContainer}>
          <Text style={[styles.errorText, { color: colors.text.primary }]}>Journal entry not found</Text>
          <Button
            title="Go Back"
            onPress={() => router.back()}
            style={styles.errorButton}
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['bottom']}>
      <StatusBar style={isDarkMode ? 'light' : 'dark'} />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={[styles.date, { color: colors.text.secondary }]}>{formatDateTime(entry.date)}</Text>
          <Text style={[styles.title, { color: colors.text.primary }]}>{entry.title}</Text>
        </View>

        <View style={[styles.contentContainer, { backgroundColor: colors.card }]}>
          <Text style={[styles.content, { color: colors.text.primary }]}>{entry.content}</Text>
        </View>

        {entry.tags && entry.tags.length > 0 && (
          <View style={styles.tagsContainer}>
            <Text style={[styles.tagsLabel, { color: colors.text.primary }]}>Tags:</Text>
            <View style={styles.tagsList}>
              {entry.tags.map((tag, index) => (
                <View key={index} style={[styles.tag, { backgroundColor: colors.card }]}>
                  <Text style={[styles.tagText, { color: colors.text.secondary }]}>{tag}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        <View style={styles.actionsContainer}>
          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: colors.card }]}
            onPress={handleEdit}
          >
            <Edit size={20} color={colors.primary} />
            <Text style={[styles.actionButtonText, { color: colors.primary }]}>Edit</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, styles.deleteButton, {
              borderColor: colors.button?.danger || '#FF6B6B',
              backgroundColor: 'transparent'
            }]}
            onPress={handleDelete}
          >
            <Trash size={20} color={colors.button?.danger || '#FF6B6B'} />
            <Text style={[styles.deleteButtonText, { color: colors.button?.danger || '#FF6B6B' }]}>Delete</Text>
          </TouchableOpacity>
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
    marginBottom: 24,
  },
  date: {
    fontSize: 14,
    marginBottom: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
  },
  contentContainer: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  content: {
    fontSize: 16,
    lineHeight: 24,
  },
  tagsContainer: {
    marginBottom: 24,
  },
  tagsLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  tagsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tag: {
    borderRadius: 16,
    paddingVertical: 6,
    paddingHorizontal: 12,
    marginRight: 8,
    marginBottom: 8,
  },
  tagText: {
    fontSize: 14,
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    paddingVertical: 12,
    marginHorizontal: 4,
  },
  actionButtonText: {
    marginLeft: 8,
    fontSize: 16,
    fontWeight: '600',
  },
  deleteButton: {
    borderWidth: 1,
  },
  deleteButtonText: {
    marginLeft: 8,
    fontSize: 16,
    fontWeight: '600',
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