import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Resource } from '@/types';
import { Card } from './Card';
import { useThemeStore } from '@/store/theme-store';
import { FileText, Video, Activity, AlertCircle } from 'lucide-react-native';
import { useRouter } from 'expo-router';

interface ResourceCardProps {
  resource: Resource;
}

export const ResourceCard: React.FC<ResourceCardProps> = ({ resource }) => {
  const router = useRouter();
  const { colors, isDarkMode } = useThemeStore();

  const handlePress = () => {
    router.push(`/resource/${resource.id}`);
  };

  const getCategoryIcon = () => {
    switch (resource.category) {
      case 'articles':
        return <FileText size={16} color={colors.primary} />;
      case 'videos':
        return <Video size={16} color={colors.primary} />;
      case 'exercises':
        return <Activity size={16} color={colors.primary} />;
      case 'crisis':
        return <AlertCircle size={16} color={colors.button.danger} />;
      default:
        return <FileText size={16} color={colors.primary} />;
    }
  };

  const getCategoryLabel = () => {
    switch (resource.category) {
      case 'articles':
        return 'Article';
      case 'videos':
        return 'Video';
      case 'exercises':
        return 'Exercise';
      case 'crisis':
        return 'Crisis Support';
      default:
        return resource.category;
    }
  };

  // Dynamic styles based on theme
  const dynamicStyles = {
    title: {
      ...styles.title,
      color: colors.text.primary,
    },
    description: {
      ...styles.description,
      color: colors.text.secondary,
    },
    categoryText: {
      ...styles.categoryText,
      color: colors.text.muted,
    },
    imagePlaceholder: {
      ...styles.imagePlaceholder,
      backgroundColor: colors.border,
    }
  };

  return (
    <TouchableOpacity onPress={handlePress}>
      <Card style={styles.card}>
        <View style={styles.cardContent}>
          {resource.imageUrl ? (
            <Image source={{ uri: resource.imageUrl }} style={styles.image} />
          ) : (
            <View style={dynamicStyles.imagePlaceholder} />
          )}
          <View style={styles.infoContainer}>
            <Text style={dynamicStyles.title} numberOfLines={2}>
              {resource.title}
            </Text>
            <Text style={dynamicStyles.description} numberOfLines={2}>
              {resource.description}
            </Text>
            <View style={styles.categoryContainer}>
              {getCategoryIcon()}
              <Text style={dynamicStyles.categoryText}>
                {getCategoryLabel()}
              </Text>
            </View>
          </View>
        </View>
      </Card>
    </TouchableOpacity>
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
    height: 100,
    borderTopLeftRadius: 12,
    borderBottomLeftRadius: 12,
  },
  imagePlaceholder: {
    width: 100,
    height: 100,
    borderTopLeftRadius: 12,
    borderBottomLeftRadius: 12,
  },
  infoContainer: {
    flex: 1,
    padding: 12,
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    marginBottom: 8,
  },
  categoryContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryText: {
    marginLeft: 6,
    fontSize: 12,
  },
});