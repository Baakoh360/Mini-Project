import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Therapist } from '@/types';
import { Card } from './Card';
import { useThemeStore } from '@/store/theme-store';
import { Star, MessageCircle } from 'lucide-react-native';
import { useRouter } from 'expo-router';

interface TherapistCardProps {
  therapist: Therapist;
  compact?: boolean;
}

export const TherapistCard: React.FC<TherapistCardProps> = ({
  therapist,
  compact = false
}) => {
  const router = useRouter();
  const { colors, isDarkMode } = useThemeStore();

  const handlePress = () => {
    router.push(`/therapist/${therapist.id}`);
  };

  const handleChat = () => {
    router.push(`/chat/${therapist.id}`);
  };

  // Dynamic styles based on theme
  const dynamicStyles = {
    name: {
      ...styles.name,
      color: colors.text.primary,
    },
    compactName: {
      ...styles.compactName,
      color: colors.text.primary,
    },
    ratingText: {
      ...styles.ratingText,
      color: colors.text.secondary,
    },
    specialties: {
      ...styles.specialties,
      color: colors.text.secondary,
    },
    availability: {
      ...styles.availability,
      color: colors.text.muted,
    }
  };

  if (compact) {
    return (
      <TouchableOpacity onPress={handlePress}>
        <Card style={styles.compactCard}>
          <View style={styles.compactContent}>
            <Image
              source={{ uri: therapist.imageUrl }}
              style={styles.compactImage}
            />
            <View style={styles.compactInfo}>
              <Text style={dynamicStyles.compactName}>{therapist.name}</Text>
              <View style={styles.ratingContainer}>
                <Star size={14} color={colors.mood.okay} fill={colors.mood.okay} />
                <Text style={dynamicStyles.ratingText}>{therapist.rating}</Text>
              </View>
            </View>
          </View>
        </Card>
      </TouchableOpacity>
    );
  }

  return (
    <Card style={styles.card}>
      <TouchableOpacity onPress={handlePress} style={styles.cardContent}>
        <Image source={{ uri: therapist.imageUrl }} style={styles.image} />
        <View style={styles.infoContainer}>
          <View style={styles.nameRatingContainer}>
            <Text style={dynamicStyles.name}>{therapist.name}</Text>
            <View style={styles.ratingContainer}>
              <Star size={16} color={colors.mood.okay} fill={colors.mood.okay} />
              <Text style={dynamicStyles.ratingText}>{therapist.rating}</Text>
            </View>
          </View>

          <Text style={dynamicStyles.specialties}>
            {therapist.specialties.join(' • ')}
          </Text>

          <Text style={dynamicStyles.availability}>
            Available: {therapist.availability}
          </Text>

          <TouchableOpacity
            style={[styles.chatButton, { backgroundColor: colors.primary }]}
            onPress={handleChat}
          >
            <MessageCircle size={16} color={colors.card} />
            <Text style={[styles.chatButtonText, { color: colors.card }]}>Start Chat</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
    padding: 0,
    overflow: 'hidden',
  },
  cardContent: {
    flexDirection: 'row',
  },
  image: {
    width: 100,
    height: '100%',
    borderTopLeftRadius: 12,
    borderBottomLeftRadius: 12,
  },
  infoContainer: {
    flex: 1,
    padding: 12,
  },
  nameRatingContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    marginLeft: 4,
    fontSize: 14,
  },
  specialties: {
    fontSize: 14,
    marginBottom: 4,
  },
  availability: {
    fontSize: 12,
    marginBottom: 12,
  },
  chatButton: {
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
  chatButtonText: {
    fontWeight: '600',
    marginLeft: 6,
  },
  compactCard: {
    padding: 8,
    marginRight: 12,
    width: 140,
  },
  compactContent: {
    alignItems: 'center',
  },
  compactImage: {
    width: 70,
    height: 70,
    borderRadius: 35,
    marginBottom: 8,
  },
  compactInfo: {
    alignItems: 'center',
  },
  compactName: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 4,
  },
});