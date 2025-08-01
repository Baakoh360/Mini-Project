import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Image,
  ActivityIndicator,
  Modal,
  Alert,
  Animated,
  Pressable,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useThemeStore } from '@/store/theme-store';
import { therapists } from '@/mocks/therapists';
import { useAuthStore } from '@/store/auth-store';
import { useChatStore, MessageType } from '@/store/chat-store';
import { Send, Smile, Edit3, Trash2, X, Check } from 'lucide-react-native';
import { formatTime } from '@/utils/date-utils';

// Emoji picker data
const emojiCategories = {
  'Smileys': ['😀', '😃', '😄', '😁', '😆', '😅', '😂', '🤣', '😊', '😇', '🙂', '🙃', '😉', '😌', '😍', '🥰', '😘', '😗', '😙', '😚', '😋', '😛', '😜', '🤪', '😝'],
  'Hearts': ['❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍', '🤎', '💔', '❣️', '💕', '💞', '💓', '💗', '💖', '💘', '💝'],
  'Gestures': ['👍', '👎', '👌', '✌️', '🤞', '🤟', '🤘', '🤙', '👈', '👉', '👆', '👇', '☝️', '✋', '🤚', '🖐️', '🖖', '👋', '🤏', '💪', '🙏'],
  'Objects': ['💯', '🔥', '⭐', '🌟', '✨', '🎉', '🎊', '🎈', '🎁', '🏆', '🥇', '🎯', '💎', '🌹', '🌺', '🌸', '🌼', '🌻', '🌷', '🍀'],
};

export default function ChatScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { colors, isDarkMode } = useThemeStore();
  const user = useAuthStore((state) => state.user);

  // Chat store hooks
  const messages = useChatStore((state) => state.getMessages(id || ''));
  const addMessage = useChatStore((state) => state.addMessage);
  const updateMessage = useChatStore((state) => state.updateMessage);
  const deleteMessage = useChatStore((state) => state.deleteMessage);
  const initializeChat = useChatStore((state) => state.initializeChat);

  const therapist = therapists.find(t => t.id === id);
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [editingMessage, setEditingMessage] = useState<string | null>(null);
  const [editingText, setEditingText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Smileys');
  const scrollViewRef = useRef<ScrollView>(null);
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (therapist && id) {
      initializeChat(id, therapist.name);
    }
  }, [therapist, id, initializeChat]);

  useEffect(() => {
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  }, [messages]);

  // Theme-adaptive colors
  const placeholderTextColor = isDarkMode
    ? 'rgba(255, 255, 255, 0.5)'
    : colors.text.muted;

  const sendButtonDisabledColor = isDarkMode
    ? 'rgba(255, 255, 255, 0.3)'
    : colors.text.muted;

  const userMessageTimeColor = isDarkMode
    ? 'rgba(255, 255, 255, 0.8)'
    : 'rgba(255, 255, 255, 0.7)';

  if (!therapist || !user) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <StatusBar style={isDarkMode ? 'light' : 'dark'} />
        <View style={styles.errorContainer}>
          <Text style={[styles.errorText, { color: colors.text.primary }]}>
            {!therapist ? 'Therapist not found' : 'User not authenticated'}
          </Text>
          <TouchableOpacity
            style={[styles.errorButton, { backgroundColor: colors.primary }]}
            onPress={() => router.back()}
          >
            <Text style={styles.errorButtonText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const getAIResponse = async (userMessage: string) => {
    setIsLoading(true);
    try {
      const specialtiesText = therapist.specialties.join(', ');
      const conversationContext = messages.map(msg =>
        `${msg.sender === 'user' ? 'Client' : therapist.name}: ${msg.text}`
      ).join('\n');

      const prompt = `You are ${therapist.name}, a licensed therapist specializing in ${specialtiesText}. 
      You are continuing an ongoing conversation with a client. 
      
      CONVERSATION HISTORY:
      ${conversationContext}
      
      Client: ${userMessage}
      
      REMEMBER: You are continuing this conversation - don't repeat introductions or ask things they already told you.
      Be human, read their emotions, and respond naturally based on what you already know about them.
      Build on what they've already shared with you.
      
      ${therapist.name}:`;

      const GEMINI_API_KEY = 'AIzaSyAzzexr8F54RFAYk-WHzLWdJj786N_1FWs';

      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{ text: prompt }]
          }]
        }),
      });

      if (!response.ok) {
        throw new Error(`Gemini API error: ${response.status}`);
      }

      const data = await response.json();

      if (data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts) {
        return data.candidates[0].content.parts[0].text;
      } else {
        throw new Error('Unexpected response format from Gemini');
      }

    } catch (error) {
      console.error('Error getting Gemini response:', error);
      return "I'm sorry, I'm having trouble connecting right now. Could you please try again in a moment?";
    } finally {
      setIsLoading(false);
    }
  };

  const handleSend = async () => {
    if (!message.trim() || isLoading || !id) return;

    // Button press animation
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.9,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      })
    ]).start();

    const userMessage: MessageType = {
      id: `msg_user_${Date.now()}`,
      text: message,
      sender: 'user',
      timestamp: new Date().toISOString(),
    };

    addMessage(id, userMessage);
    const sentMessage = message;
    setMessage('');

    const aiResponse = await getAIResponse(sentMessage);

    const therapistMessage: MessageType = {
      id: `msg_therapist_${Date.now()}`,
      text: aiResponse,
      sender: 'therapist',
      timestamp: new Date().toISOString(),
    };

    addMessage(id, therapistMessage);
  };

  const handleEmojiSelect = (emoji: string) => {
    setMessage(prev => prev + emoji);
  };

  const handleLongPress = (msg: MessageType) => {
    if (msg.sender === 'user') {
      Alert.alert(
        'Message Options',
        'What would you like to do?',
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Edit',
            onPress: () => {
              setEditingMessage(msg.id);
              setEditingText(msg.text);
            }
          },
          {
            text: 'Delete',
            style: 'destructive',
            onPress: () => {
              Alert.alert(
                'Delete Message',
                'Are you sure you want to delete this message?',
                [
                  { text: 'Cancel', style: 'cancel' },
                  {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: () => id && deleteMessage(id, msg.id)
                  }
                ]
              );
            }
          }
        ]
      );
    }
  };

  const handleEditSave = () => {
    if (editingMessage && editingText.trim() && id) {
      updateMessage(id, editingMessage, editingText.trim());
      setEditingMessage(null);
      setEditingText('');
    }
  };

  const handleEditCancel = () => {
    setEditingMessage(null);
    setEditingText('');
  };

  const renderMessage = (msg: MessageType) => {
    const isEditing = editingMessage === msg.id;

    return (
      <Pressable
        key={msg.id}
        onLongPress={() => handleLongPress(msg)}
        style={[
          styles.messageBubble,
          msg.sender === 'user'
            ? [styles.userBubble, { backgroundColor: colors.primary }]
            : [styles.therapistBubble, { backgroundColor: colors.card }],
          isEditing && styles.editingBubble,
        ]}
      >
        {isEditing ? (
          <View style={styles.editContainer}>
            <TextInput
              style={[
                styles.editInput,
                {
                  backgroundColor: isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
                  color: colors.text.primary,
                  borderColor: colors.border,
                }
              ]}
              value={editingText}
              onChangeText={setEditingText}
              multiline
              autoFocus
            />
            <View style={styles.editActions}>
              <TouchableOpacity
                style={[styles.editButton, { backgroundColor: colors.primary }]}
                onPress={handleEditSave}
              >
                <Check size={16} color="#FFFFFF" />
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.editButton, { backgroundColor: colors.text.muted }]}
                onPress={handleEditCancel}
              >
                <X size={16} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <>
            <Text
              style={[
                styles.messageText,
                msg.sender === 'user'
                  ? styles.userMessageText
                  : { color: colors.text.primary }
              ]}
            >
              {msg.text}
            </Text>
            <Text
              style={[
                styles.messageTime,
                msg.sender === 'user'
                  ? { color: userMessageTimeColor }
                  : { color: colors.text.muted }
              ]}
            >
              {formatTime(msg.timestamp)}
            </Text>
          </>
        )}
      </Pressable>
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['bottom']}>
      <StatusBar style={isDarkMode ? 'light' : 'dark'} />
      <KeyboardAvoidingView
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        {/* Header with gradient effect */}
        <View style={[styles.chatHeader, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
          <View style={styles.headerContent}>
            <Image
              source={{ uri: therapist.imageUrl }}
              style={[styles.therapistImage, { borderColor: colors.primary }]}
            />
            <View style={styles.therapistInfo}>
              <Text style={[styles.therapistName, { color: colors.text.primary }]}>{therapist.name}</Text>
              <Text style={[styles.therapistSpecialties, { color: colors.text.secondary }]}>
                {therapist.specialties.slice(0, 2).join(' • ')}
              </Text>
            </View>
            <View style={[styles.onlineIndicator, { backgroundColor: '#4CAF50' }]} />
          </View>
        </View>

        <ScrollView
          ref={scrollViewRef}
          style={styles.messagesContainer}
          contentContainerStyle={styles.messagesContent}
          onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
          showsVerticalScrollIndicator={false}
        >
          {messages.map(renderMessage)}

          {isLoading && (
            <View style={[styles.messageBubble, styles.therapistBubble, styles.typingBubble, { backgroundColor: colors.card }]}>
              <View style={styles.typingIndicator}>
                <View style={styles.typingDots}>
                  <View style={[styles.dot, { backgroundColor: colors.primary }]} />
                  <View style={[styles.dot, { backgroundColor: colors.primary }]} />
                  <View style={[styles.dot, { backgroundColor: colors.primary }]} />
                </View>
                <Text style={[styles.typingText, { color: colors.text.secondary }]}>Typing...</Text>
              </View>
            </View>
          )}
        </ScrollView>

        {/* Enhanced Input Container */}
        <View style={[styles.inputContainer, { backgroundColor: colors.card, borderTopColor: colors.border }]}>
          <View style={[styles.inputWrapper, { backgroundColor: colors.background }]}>
            <TextInput
              style={[styles.input, { color: colors.text.primary }]}
              placeholder="Type a message..."
              placeholderTextColor={placeholderTextColor}
              value={message}
              onChangeText={setMessage}
              multiline
              editable={!isLoading}
            />
            <TouchableOpacity
              style={styles.emojiButton}
              onPress={() => setShowEmojiPicker(true)}
            >
              <Smile size={24} color={colors.text.secondary} />
            </TouchableOpacity>
          </View>
          <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
            <TouchableOpacity
              style={[
                styles.sendButton,
                { backgroundColor: colors.primary },
                (!message.trim() || isLoading) && { backgroundColor: sendButtonDisabledColor },
              ]}
              onPress={handleSend}
              disabled={!message.trim() || isLoading}
            >
              <Send size={20} color="#FFFFFF" />
            </TouchableOpacity>
          </Animated.View>
        </View>

        {/* Emoji Picker Modal */}
        <Modal
          visible={showEmojiPicker}
          animationType="slide"
          transparent={true}
          onRequestClose={() => setShowEmojiPicker(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={[styles.emojiPickerContainer, { backgroundColor: colors.card }]}>
              <View style={[styles.emojiHeader, { borderBottomColor: colors.border }]}>
                <Text style={[styles.emojiTitle, { color: colors.text.primary }]}>Choose Emoji</Text>
                <TouchableOpacity
                  style={styles.closeButton}
                  onPress={() => setShowEmojiPicker(false)}
                >
                  <X size={24} color={colors.text.primary} />
                </TouchableOpacity>
              </View>

              <ScrollView horizontal style={styles.categoryTabs} showsHorizontalScrollIndicator={false}>
                {Object.keys(emojiCategories).map((category) => (
                  <TouchableOpacity
                    key={category}
                    style={[
                      styles.categoryTab,
                      selectedCategory === category && { backgroundColor: colors.primary }
                    ]}
                    onPress={() => setSelectedCategory(category)}
                  >
                    <Text
                      style={[
                        styles.categoryTabText,
                        { color: selectedCategory === category ? '#FFFFFF' : colors.text.secondary }
                      ]}
                    >
                      {category}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>

              <ScrollView style={styles.emojiGrid} showsVerticalScrollIndicator={false}>
                <View style={styles.emojiRow}>
                  {emojiCategories[selectedCategory].map((emoji, index) => (
                    <TouchableOpacity
                      key={index}
                      style={styles.emojiItem}
                      onPress={() => {
                        handleEmojiSelect(emoji);
                        setShowEmojiPicker(false);
                      }}
                    >
                      <Text style={styles.emojiText}>{emoji}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </ScrollView>
            </View>
          </View>
        </Modal>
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
  chatHeader: {
    borderBottomWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  therapistImage: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 12,
    borderWidth: 2,
  },
  therapistInfo: {
    flex: 1,
  },
  therapistName: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 2,
  },
  therapistSpecialties: {
    fontSize: 13,
    fontWeight: '500',
  },
  onlineIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginLeft: 8,
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    padding: 16,
    paddingBottom: 20,
  },
  messageBubble: {
    maxWidth: '85%',
    padding: 14,
    borderRadius: 20,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  userBubble: {
    alignSelf: 'flex-end',
    borderBottomRightRadius: 6,
  },
  therapistBubble: {
    alignSelf: 'flex-start',
    borderBottomLeftRadius: 6,
  },
  editingBubble: {
    borderWidth: 2,
    borderColor: '#4CAF50',
  },
  messageText: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '400',
  },
  userMessageText: {
    color: '#FFFFFF',
  },
  messageTime: {
    fontSize: 11,
    alignSelf: 'flex-end',
    marginTop: 6,
    fontWeight: '500',
  },
  typingBubble: {
    padding: 16,
  },
  typingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  typingDots: {
    flexDirection: 'row',
    marginRight: 10,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginHorizontal: 2,
  },
  typingText: {
    fontSize: 14,
    fontStyle: 'italic',
  },
  editContainer: {
    minHeight: 60,
  },
  editInput: {
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    borderWidth: 1,
    marginBottom: 10,
    minHeight: 40,
  },
  editActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
  },
  editButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 16,
    borderTopWidth: 1,
    alignItems: 'flex-end',
    gap: 12,
  },
  inputWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-end',
    borderRadius: 25,
    paddingHorizontal: 16,
    paddingVertical: 8,
    minHeight: 50,
  },
  input: {
    flex: 1,
    fontSize: 16,
    maxHeight: 100,
    paddingVertical: 8,
  },
  emojiButton: {
    padding: 8,
    marginLeft: 8,
  },
  sendButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  emojiPickerContainer: {
    height: 400,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  emojiHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
  },
  emojiTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  closeButton: {
    padding: 4,
  },
  categoryTabs: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  categoryTab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
  },
  categoryTabText: {
    fontSize: 14,
    fontWeight: '600',
  },
  emojiGrid: {
    flex: 1,
    paddingHorizontal: 16,
  },
  emojiRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  emojiItem: {
    width: '12%',
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  emojiText: {
    fontSize: 24,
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
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  errorButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});