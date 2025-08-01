import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Button } from '@/components/Button';
import { useThemeStore } from '@/store/theme-store';
import { useJournalStore } from '@/store/journal-store';
import { X } from 'lucide-react-native';

export default function NewJournalEntryScreen() {
  const router = useRouter();
  const { colors, isDarkMode } = useThemeStore();
  const addEntry = useJournalStore((state) => state.addEntry);

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tag, setTag] = useState('');
  const [tags, setTags] = useState<string[]>([]);

  const [titleError, setTitleError] = useState('');
  const [contentError, setContentError] = useState('');

  // Theme-adaptive colors
  const placeholderTextColor = isDarkMode
    ? 'rgba(255, 255, 255, 0.5)'
    : colors.text.muted;

  const validateForm = () => {
    let isValid = true;

    if (!title.trim()) {
      setTitleError('Please enter a title');
      isValid = false;
    } else {
      setTitleError('');
    }

    if (!content.trim()) {
      setContentError('Please enter some content');
      isValid = false;
    } else {
      setContentError('');
    }

    return isValid;
  };

  const handleAddTag = () => {
    if (tag.trim() && !tags.includes(tag.trim())) {
      setTags([...tags, tag.trim()]);
      setTag('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter(t => t !== tagToRemove));
  };

  const handleSave = () => {
    if (!validateForm()) return;

    addEntry(title, content, tags.length > 0 ? tags : undefined);
    router.back();
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['bottom']}>
      <StatusBar style={isDarkMode ? 'light' : 'dark'} />
      <KeyboardAvoidingView
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.formContainer}>
            <View style={styles.inputContainer}>
              <Text style={[styles.inputLabel, { color: colors.text.primary }]}>Title</Text>
              <TextInput
                style={[
                  styles.titleInput,
                  {
                    backgroundColor: colors.card,
                    color: colors.text.primary,
                    borderColor: colors.border
                  },
                  titleError ? { borderColor: colors.button?.danger || '#FF6B6B' } : null,
                ]}
                placeholder="Enter a title for your entry"
                placeholderTextColor={placeholderTextColor}
                value={title}
                onChangeText={setTitle}
              />
              {titleError ? (
                <Text style={[styles.errorText, { color: colors.button?.danger || '#FF6B6B' }]}>{titleError}</Text>
              ) : null}
            </View>

            <View style={styles.inputContainer}>
              <Text style={[styles.inputLabel, { color: colors.text.primary }]}>Content</Text>
              <TextInput
                style={[
                  styles.contentInput,
                  {
                    backgroundColor: colors.card,
                    color: colors.text.primary,
                    borderColor: colors.border
                  },
                  contentError ? { borderColor: colors.button?.danger || '#FF6B6B' } : null,
                ]}
                placeholder="Write your thoughts here..."
                placeholderTextColor={placeholderTextColor}
                value={content}
                onChangeText={setContent}
                multiline
                textAlignVertical="top"
              />
              {contentError ? (
                <Text style={[styles.errorText, { color: colors.button?.danger || '#FF6B6B' }]}>{contentError}</Text>
              ) : null}
            </View>

            <View style={styles.inputContainer}>
              <Text style={[styles.inputLabel, { color: colors.text.primary }]}>Tags (Optional)</Text>
              <View style={styles.tagInputContainer}>
                <TextInput
                  style={[
                    styles.tagInput,
                    {
                      backgroundColor: colors.card,
                      color: colors.text.primary,
                      borderColor: colors.border
                    }
                  ]}
                  placeholder="Add tags"
                  placeholderTextColor={placeholderTextColor}
                  value={tag}
                  onChangeText={setTag}
                  onSubmitEditing={handleAddTag}
                />
                <TouchableOpacity
                  style={[styles.addTagButton, { backgroundColor: colors.primary }]}
                  onPress={handleAddTag}
                  disabled={!tag.trim()}
                >
                  <Text style={styles.addTagButtonText}>Add</Text>
                </TouchableOpacity>
              </View>

              {tags.length > 0 && (
                <View style={styles.tagsContainer}>
                  {tags.map((t, index) => (
                    <View key={index} style={[styles.tag, { backgroundColor: colors.card }]}>
                      <Text style={[styles.tagText, { color: colors.text.secondary }]}>{t}</Text>
                      <TouchableOpacity
                        onPress={() => handleRemoveTag(t)}
                        style={styles.removeTagButton}
                      >
                        <X size={12} color={colors.text.muted || colors.text.secondary} />
                      </TouchableOpacity>
                    </View>
                  ))}
                </View>
              )}
            </View>
          </View>
        </ScrollView>

        <View style={[styles.buttonsContainer, {
          borderTopColor: colors.border,
          backgroundColor: colors.card
        }]}>
          <Button
            title="Cancel"
            variant="outline"
            onPress={() => router.back()}
            style={styles.cancelButton}
          />
          <Button
            title="Save Entry"
            onPress={handleSave}
            style={styles.saveButton}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
  },
  formContainer: {
    marginBottom: 16,
  },
  inputContainer: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  titleInput: {
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    borderWidth: 1,
  },
  contentInput: {
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    minHeight: 200,
    borderWidth: 1,
  },
  errorText: {
    fontSize: 14,
    marginTop: 4,
  },
  tagInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tagInput: {
    flex: 1,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    borderWidth: 1,
  },
  addTagButton: {
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginLeft: 8,
  },
  addTagButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 12,
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    paddingVertical: 6,
    paddingHorizontal: 12,
    marginRight: 8,
    marginBottom: 8,
  },
  tagText: {
    fontSize: 14,
    marginRight: 4,
  },
  removeTagButton: {
    padding: 2,
  },
  buttonsContainer: {
    flexDirection: 'row',
    padding: 16,
    borderTopWidth: 1,
  },
  cancelButton: {
    flex: 1,
    marginRight: 8,
  },
  saveButton: {
    flex: 1,
    marginLeft: 8,
  },
});