import React, { useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useMoodStore } from '@/store/mood-store';
import { useThemeStore } from '@/store/theme-store';
import { Smile, Frown, Meh, ThumbsUp, ThumbsDown } from 'lucide-react-native';

type MoodOption = 'great' | 'good' | 'okay' | 'bad' | 'awful';

interface MoodSelectorProps {
  onSelect?: (mood: MoodOption) => void;
}

export const MoodSelector: React.FC<MoodSelectorProps> = ({ onSelect }) => {
  const addEntry = useMoodStore((state) => state.addEntry);
  const { colors } = useThemeStore();

  const handleMoodSelect = useCallback((mood: MoodOption) => {
    addEntry(mood);
    if (onSelect) {
      onSelect(mood);
    }
  }, [addEntry, onSelect]);

  const moodOptions: { mood: MoodOption; icon: React.ReactNode; label: string }[] = [
    {
      mood: 'great',
      icon: <ThumbsUp size={24} color={colors.mood?.great || '#4CAF50'} />,
      label: 'Great'
    },
    {
      mood: 'good',
      icon: <Smile size={24} color={colors.mood?.good || '#8BC34A'} />,
      label: 'Good'
    },
    {
      mood: 'okay',
      icon: <Meh size={24} color={colors.mood?.okay || '#FFA500'} />,
      label: 'Okay'
    },
    {
      mood: 'bad',
      icon: <Frown size={24} color={colors.mood?.bad || '#FF9800'} />,
      label: 'Bad'
    },
    {
      mood: 'awful',
      icon: <ThumbsDown size={24} color={colors.mood?.awful || '#F44336'} />,
      label: 'Awful'
    },
  ];

  return (
    <View style={styles.container}>
      <Text style={[styles.question, { color: colors.text.primary }]}>How are you feeling today?</Text>
      <View style={styles.moodContainer}>
        {moodOptions.map((option) => (
          <TouchableOpacity
            key={option.mood}
            style={styles.moodOption}
            onPress={() => handleMoodSelect(option.mood)}
          >
            <View style={[styles.iconContainer, {
              backgroundColor: colors.card,
              shadowColor: colors.shadow || '#000000'
            }]}>
              {option.icon}
            </View>
            <Text style={[styles.moodLabel, { color: colors.text.secondary }]}>{option.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 16,
  },
  question: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
    textAlign: 'center',
  },
  moodContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
  },
  moodOption: {
    alignItems: 'center',
    padding: 8,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  moodLabel: {
    fontSize: 12,
  },
});