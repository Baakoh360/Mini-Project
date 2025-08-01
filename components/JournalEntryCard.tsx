import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { JournalEntry } from '@/types';
import { Card } from './Card';
import colors from '@/constants/colors';
import { useRouter } from 'expo-router';
import { formatDate } from '@/utils/date-utils';

interface JournalEntryCardProps {
  entry: JournalEntry;
}

export const JournalEntryCard: React.FC<JournalEntryCardProps> = ({ entry }) => {
  const router = useRouter();

  const handlePress = () => {
    router.push(`/journal/${entry.id}`);
  };

  return (
    <TouchableOpacity onPress={handlePress}>
      <Card style={styles.card}>
        <Text style={styles.date}>{formatDate(entry.date)}</Text>
        <Text style={styles.title} numberOfLines={1}>
          {entry.title}
        </Text>
        <Text style={styles.content} numberOfLines={2}>
          {entry.content}
        </Text>
        {entry.tags && entry.tags.length > 0 && (
          <View style={styles.tagsContainer}>
            {entry.tags.map((tag, index) => (
              <View key={index} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>
        )}
      </Card>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
  },
  date: {
    fontSize: 12,
    color: colors.text.muted,
    marginBottom: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text.primary,
    marginBottom: 8,
  },
  content: {
    fontSize: 14,
    color: colors.text.secondary,
    marginBottom: 12,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tag: {
    backgroundColor: colors.background,
    borderRadius: 12,
    paddingVertical: 4,
    paddingHorizontal: 8,
    marginRight: 8,
    marginBottom: 4,
  },
  tagText: {
    fontSize: 12,
    color: colors.text.secondary,
  },
});