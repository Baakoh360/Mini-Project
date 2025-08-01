import React, { useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { JournalEntryCard } from '@/components/JournalEntryCard';
import { Button } from '@/components/Button';
import { useThemeStore } from '@/store/theme-store';
import { useJournalStore } from '@/store/journal-store';
import { Plus, BookOpen } from 'lucide-react-native';

export default function JournalScreen() {
  const router = useRouter();
  const { colors, isDarkMode } = useThemeStore();

  // Use a stable selector to avoid infinite loops
  const getEntries = useJournalStore((state) => state.getEntries);
  const entries = React.useMemo(() => getEntries(), [getEntries]);

  const handleNewEntry = useCallback(() => {
    router.push('/journal/new');
  }, [router]);

  const styles = createStyles(colors);

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right']}>
      <StatusBar style={isDarkMode ? 'light' : 'dark'} />
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.headerIcon}>
            <BookOpen size={24} color={colors.primary} />
          </View>
          <View style={styles.headerTextContainer}>
            <Text style={styles.title}>Your Journal</Text>
            <Text style={styles.subtitle}>
              Record your thoughts, feelings, and experiences
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.scrollViewContainer}>
        {/* Curved cutout effect */}
        <View style={styles.curvedCutout}>
          <View style={[styles.cutoutCornerLeft, { backgroundColor: colors.background }]} />
          <View style={styles.cutoutCenter} />
          <View style={[styles.cutoutCornerRight, { backgroundColor: colors.background }]} />
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {entries.length > 0 ? (
            entries.map((entry) => (
              <JournalEntryCard key={entry.id} entry={entry} />
            ))
          ) : (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyTitle}>No journal entries yet</Text>
              <Text style={styles.emptyText}>
                Start writing about your thoughts and feelings to track your mental well-being over time.
              </Text>
              <Button
                title="Create Your First Entry"
                onPress={handleNewEntry}
                style={styles.emptyButton}
              />
            </View>
          )}
        </ScrollView>
      </View>

      {entries.length > 0 && (
        <View style={styles.fabContainer}>
          <TouchableOpacity
            style={styles.fab}
            onPress={handleNewEntry}
          >
            <Plus size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const createStyles = (colors: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 75,
    paddingBottom: 20,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    backgroundColor: colors.background,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  headerTextContainer: {
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 4,
    color: colors.text.primary,
  },
  subtitle: {
    fontSize: 16,
    color: colors.text.secondary,
  },
  scrollViewContainer: {
    flex: 1,
    position: 'relative',
    backgroundColor: colors.card,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    marginTop: 10,
  },
  curvedCutout: {
    position: 'absolute',
    top: -25,
    left: 0,
    right: 0,
    height: 25,
    flexDirection: 'row',
    zIndex: 1,
  },
  cutoutCornerLeft: {
    width: 25,
    height: 25,
    borderBottomRightRadius: 25,
  },
  cutoutCenter: {
    flex: 1,
    height: 25,
  },
  cutoutCornerRight: {
    width: 25,
    height: 25,
    borderBottomLeftRadius: 25,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 24,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    marginTop: 40,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
    color: colors.text.primary,
  },
  emptyText: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
    color: colors.text.secondary,
  },
  emptyButton: {
    width: '100%',
  },
  fabContainer: {
    position: 'absolute',
    right: 16,
    bottom: 16,
  },
  fab: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.primary,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
});