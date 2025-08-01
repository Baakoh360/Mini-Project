import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { ResourceCard } from '@/components/ResourceCard';
import { EmergencyButton } from '@/components/EmergencyButton';
import { useThemeStore } from '@/store/theme-store';
import { resources } from '@/mocks/resources';
import { ResourceCategory } from '@/types';

export default function ResourcesScreen() {
  const { colors, isDarkMode } = useThemeStore();
  const [selectedCategory, setSelectedCategory] = useState<ResourceCategory | null>(null);

  const categories: { id: ResourceCategory; label: string }[] = [
    { id: 'articles', label: 'Articles' },
    { id: 'videos', label: 'Videos' },
    { id: 'exercises', label: 'Exercises' },
    { id: 'crisis', label: 'Crisis Support' },
  ];

  const filteredResources = selectedCategory
    ? resources.filter(resource => resource.category === selectedCategory)
    : resources;

  const handleCategorySelect = (category: ResourceCategory) => {
    if (selectedCategory === category) {
      setSelectedCategory(null);
    } else {
      setSelectedCategory(category);
    }
  };

  // Emergency container colors that adapt to theme
  const emergencyBackgroundColor = isDarkMode
    ? 'rgba(231, 111, 81, 0.15)'
    : 'rgba(231, 111, 81, 0.1)';
  const emergencyBorderColor = isDarkMode
    ? 'rgba(231, 111, 81, 0.4)'
    : 'rgba(231, 111, 81, 0.3)';

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['left', 'right']}>
      <StatusBar style={isDarkMode ? 'light' : 'dark'} />
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text.primary }]}>Mental Health Resources</Text>
        <Text style={[styles.subtitle, { color: colors.text.secondary }]}>
          Explore articles, videos, and exercises to support your well-being
        </Text>
      </View>

      <View style={styles.categoriesWrapper}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesContainer}
          style={styles.categoriesScrollView}
          decelerationRate="fast"
        >
          {categories.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.categoryButton,
                {
                  backgroundColor: selectedCategory === category.id ? colors.primary : colors.card,
                  borderColor: selectedCategory === category.id ? colors.primary : colors.border,
                }
              ]}
              onPress={() => handleCategorySelect(category.id)}
            >
              <Text
                style={[
                  styles.categoryButtonText,
                  {
                    color: selectedCategory === category.id ? colors.card : colors.text.secondary,
                    fontWeight: selectedCategory === category.id ? '500' : 'normal',
                  }
                ]}
              >
                {category.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={[styles.scrollViewContainer, { backgroundColor: colors.card }]}>
        {/* Top curved cut-out */}
        <View style={styles.curvedCutout}>
          <View style={[styles.leftCorner, { backgroundColor: colors.background }]} />
          <View style={[styles.centerCurve, { backgroundColor: colors.background }]} />
          <View style={[styles.rightCorner, { backgroundColor: colors.background }]} />
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {selectedCategory === 'crisis' && (
            <View style={[
              styles.emergencyContainer,
              {
                backgroundColor: emergencyBackgroundColor,
                borderColor: emergencyBorderColor,
              }
            ]}>
              <Text style={[styles.emergencyTitle, { color: colors.text.primary }]}>
                Need immediate support?
              </Text>
              <Text style={[styles.emergencyText, { color: colors.text.secondary }]}>
                If you're experiencing a mental health crisis, help is available 24/7.
              </Text>
              <EmergencyButton />
            </View>
          )}

          {filteredResources.map((resource) => (
            <ResourceCard key={resource.id} resource={resource} />
          ))}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 70,
  },
  header: {
    paddingHorizontal: 16,
    marginBottom: 30,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 20,
  },
  categoriesWrapper: {
    marginBottom: 16,
  },
  categoriesScrollView: {
    flexGrow: 0,
  },
  categoriesContainer: {
    paddingHorizontal: 16,
    paddingRight: 32,
  },
  categoryButton: {
    borderRadius: 25,
    paddingVertical: 10,
    paddingHorizontal: 18,
    marginRight: 12,
    borderWidth: 1,
  },
  categoryButtonText: {
    fontSize: 14,
  },
  scrollViewContainer: {
    flex: 1,
    position: 'relative',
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
    zIndex: 2,
  },
  leftCorner: {
    width: 25,
    height: 25,
    borderBottomRightRadius: 25,
  },
  centerCurve: {
    flex: 1,
    height: 25,
  },
  rightCorner: {
    width: 25,
    height: 25,
    borderBottomLeftRadius: 25,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 24,
  },
  emergencyContainer: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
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