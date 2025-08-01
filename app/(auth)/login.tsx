import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Button } from '@/components/Button';
import { useThemeStore } from '@/store/theme-store';
import { useAuthStore } from '@/store/auth-store';
import { Lock, Info } from 'lucide-react-native';

export default function LoginScreen() {
  const router = useRouter();
  const { colors, isDarkMode } = useThemeStore();
  const anonymousLogin = useAuthStore((state) => state.anonymousLogin);
  const isLoading = useAuthStore((state) => state.isLoading);
  const error = useAuthStore((state) => state.error);

  const [username, setUsername] = useState('');
  const [usernameError, setUsernameError] = useState('');

  const validateUsername = () => {
    if (!username.trim()) {
      setUsernameError('Please enter a username');
      return false;
    }

    if (username.length < 3) {
      setUsernameError('Username must be at least 3 characters');
      return false;
    }

    setUsernameError('');
    return true;
  };

  const handleLogin = async () => {
    if (!validateUsername()) return;

    try {
      await anonymousLogin(username);
      router.replace('/(tabs)');
    } catch (error) {
      console.error('Login error:', error);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['bottom']}>
      <StatusBar style={isDarkMode ? 'light' : 'dark'} />
      <KeyboardAvoidingView
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.content}>
            <View style={styles.headerContainer}>
              <Text style={[styles.title, { color: colors.text.primary }]}>Anonymous Login</Text>
              <Text style={[styles.subtitle, { color: colors.text.secondary }]}>
                Create a username to get started. No email or personal information required.
              </Text>
            </View>

            <View style={styles.formContainer}>
              <View style={styles.inputContainer}>
                <Text style={[styles.inputLabel, { color: colors.text.primary }]}>Username</Text>
                <View style={[
                  styles.inputWrapper,
                  {
                    backgroundColor: colors.card,
                    borderColor: usernameError ? colors.button.danger : colors.border,
                  }
                ]}>
                  <Lock size={20} color={colors.text.secondary} />
                  <TextInput
                    style={[styles.input, { color: colors.text.primary }]}
                    placeholder="Enter a username"
                    placeholderTextColor={colors.text.muted}
                    value={username}
                    onChangeText={setUsername}
                    autoCapitalize="none"
                    autoCorrect={false}
                  />
                </View>
                {usernameError ? (
                  <Text style={[styles.errorText, { color: colors.button.danger }]}>{usernameError}</Text>
                ) : null}
              </View>

              <View style={[styles.infoContainer, {
                backgroundColor: isDarkMode
                  ? 'rgba(91, 154, 160, 0.15)'
                  : 'rgba(91, 154, 160, 0.1)'
              }]}>
                <Info size={16} color={colors.text.secondary} />
                <Text style={[styles.infoText, { color: colors.text.secondary }]}>
                  Your username is how therapists will identify you. You can change it later in settings.
                </Text>
              </View>

              {error ? (
                <Text style={[styles.errorText, { color: colors.button.danger }]}>{error}</Text>
              ) : null}

              <Button
                title="Continue Anonymously"
                size="large"
                onPress={handleLogin}
                isLoading={isLoading}
                style={styles.button}
              />

              <TouchableOpacity
                style={styles.termsContainer}
                onPress={() => {/* Navigate to terms */ }}
              >
                <Text style={[styles.termsText, { color: colors.text.muted }]}>
                  By continuing, you agree to our Terms of Service and Privacy Policy
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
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
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
    padding: 24,
    justifyContent: 'space-between',
  },
  headerContainer: {
    marginBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 24,
  },
  formContainer: {
    marginBottom: 24,
  },
  inputContainer: {
    marginBottom: 24,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
  },
  input: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
  },
  errorText: {
    fontSize: 14,
    marginTop: 8,
  },
  infoContainer: {
    flexDirection: 'row',
    borderRadius: 8,
    padding: 12,
    marginBottom: 24,
  },
  infoText: {
    flex: 1,
    marginLeft: 12,
    fontSize: 14,
    lineHeight: 20,
  },
  button: {
    marginBottom: 16,
  },
  termsContainer: {
    alignItems: 'center',
  },
  termsText: {
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
  },
});