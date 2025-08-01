import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Button } from '@/components/Button';
import { useThemeStore } from '@/store/theme-store';
import { resources } from '@/mocks/resources';
import { FileText, Video, Activity, AlertCircle, ExternalLink } from 'lucide-react-native';

export default function ResourceDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { colors, isDarkMode } = useThemeStore();

  const resource = resources.find(r => r.id === id);

  if (!resource) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <StatusBar style={isDarkMode ? 'light' : 'dark'} />
        <View style={styles.errorContainer}>
          <Text style={[styles.errorText, { color: colors.text.primary }]}>Resource not found</Text>
          <Button
            title="Go Back"
            onPress={() => router.back()}
            style={styles.errorButton}
          />
        </View>
      </SafeAreaView>
    );
  }

  const getCategoryIcon = () => {
    switch (resource.category) {
      case 'articles':
        return <FileText size={20} color={colors.primary} />;
      case 'videos':
        return <Video size={20} color={colors.primary} />;
      case 'exercises':
        return <Activity size={20} color={colors.primary} />;
      case 'crisis':
        return <AlertCircle size={20} color={colors.button?.danger || '#FF6B6B'} />;
      default:
        return <FileText size={20} color={colors.primary} />;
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

  const handleOpenUrl = async () => {
    if (resource.url) {
      const supported = await Linking.canOpenURL(resource.url);
      if (supported) {
        await Linking.openURL(resource.url);
      } else {
        alert(`Cannot open URL: ${resource.url}`);
      }
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['bottom']}>
      <StatusBar style={isDarkMode ? 'light' : 'dark'} />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {resource.imageUrl && (
          <Image
            source={{ uri: resource.imageUrl }}
            style={styles.headerImage}
          />
        )}

        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.text.primary }]}>{resource.title}</Text>
          <View style={styles.categoryContainer}>
            {getCategoryIcon()}
            <Text style={[styles.categoryText, { color: colors.text.secondary }]}>{getCategoryLabel()}</Text>
          </View>
        </View>

        <Text style={[styles.description, { color: colors.text.secondary }]}>{resource.description}</Text>

        {resource.content && (
          <View style={[styles.contentContainer, { backgroundColor: colors.card }]}>
            <Text style={[styles.content, { color: colors.text.primary }]}>{resource.content}</Text>
          </View>
        )}

        {resource.url && (
          <TouchableOpacity
            style={[styles.linkButton, { backgroundColor: colors.primary }]}
            onPress={handleOpenUrl}
          >
            <ExternalLink size={20} color="#FFFFFF" />
            <Text style={styles.linkButtonText}>
              Open {resource.category === 'videos' ? 'Video' : 'External Link'}
            </Text>
          </TouchableOpacity>
        )}

        {resource.category === 'crisis' && (
          <View style={[
            styles.crisisContainer,
            {
              backgroundColor: isDarkMode
                ? 'rgba(231, 111, 81, 0.15)'
                : 'rgba(231, 111, 81, 0.1)',
              borderColor: isDarkMode
                ? 'rgba(231, 111, 81, 0.4)'
                : 'rgba(231, 111, 81, 0.3)',
            }
          ]}>
            <Text style={[styles.crisisTitle, { color: colors.text.primary }]}>
              If you're experiencing a mental health emergency:
            </Text>
            <Text style={[styles.crisisText, { color: colors.text.secondary }]}>
              • Call the National Suicide Prevention Lifeline: +233 20681466{'\n'}
              • Counselor Prince & Associates Consult: +233 551428486{'\n'}
              • Call 191 or go to your nearest emergency room
            </Text>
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
    paddingBottom: 24,
  },
  headerImage: {
    width: '100%',
    height: 200,
  },
  header: {
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 8,
  },
  categoryContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryText: {
    marginLeft: 6,
    fontSize: 14,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  contentContainer: {
    padding: 16,
    marginHorizontal: 16,
    borderRadius: 12,
    marginBottom: 24,
  },
  content: {
    fontSize: 16,
    lineHeight: 24,
  },
  linkButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginHorizontal: 16,
    marginBottom: 24,
  },
  linkButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  crisisContainer: {
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    borderWidth: 1,
  },
  crisisTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  crisisText: {
    fontSize: 14,
    lineHeight: 22,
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