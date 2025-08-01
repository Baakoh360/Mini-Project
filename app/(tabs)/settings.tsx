import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { useThemeStore } from '@/store/theme-store';
import { useAuthStore } from '@/store/auth-store';
import { useRouter } from 'expo-router';
import {
  User,
  Bell,
  Moon,
  Shield,
  HelpCircle,
  Info,
  LogOut,
  ChevronRight,
} from 'lucide-react-native';

export default function SettingsScreen() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  // Theme store
  const { isDarkMode, colors, toggleDarkMode } = useThemeStore();

  const [notificationsEnabled, setNotificationsEnabled] = React.useState(false);

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await logout();
            router.replace('/(auth)');
          },
        },
      ]
    );
  };

  const settingsSections = [
    {
      title: 'Account',
      items: [
        {
          icon: <User size={20} color={colors.text.secondary} />,
          label: 'Username',
          value: user?.username,
          action: 'navigate',
          destination: '/profile',
        },
      ],
    },
    {
      title: 'Preferences',
      items: [
        {
          icon: <Bell size={20} color={colors.text.secondary} />,
          label: 'Notifications',
          action: 'toggle',
          value: notificationsEnabled,
          onToggle: setNotificationsEnabled,
        },
        {
          icon: <Moon size={20} color={colors.text.secondary} />,
          label: 'Dark Mode',
          action: 'toggle',
          value: isDarkMode,
          onToggle: toggleDarkMode,
        },
      ],
    },
    {
      title: 'Privacy & Security',
      items: [
        {
          icon: <Shield size={20} color={colors.text.secondary} />,
          label: 'Privacy Policy',
          action: 'navigate',
          destination: '/(settings)/privacy',
        },
        {
          icon: <Shield size={20} color={colors.text.secondary} />,
          label: 'Terms of Service',
          action: 'navigate',
          destination: '/(settings)/terms',
        },
      ],
    },
    {
      title: 'Support',
      items: [
        {
          icon: <HelpCircle size={20} color={colors.text.secondary} />,
          label: 'Help Center',
          action: 'navigate',
          destination: '/(settings)/help',
        },
        {
          icon: <Info size={20} color={colors.text.secondary} />,
          label: 'About InnerEase',
          action: 'navigate',
          destination: '/(settings)/about',
        },
      ],
    },
  ];

  const styles = createStyles(colors);

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right']}>
      <StatusBar style={isDarkMode ? "light" : "dark"} />
      <View style={styles.header}>
        <Text style={styles.title}>Settings</Text>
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
          {settingsSections.map((section, sectionIndex) => (
            <View key={sectionIndex} style={styles.section}>
              <Text style={styles.sectionTitle}>{section.title}</Text>
              <Card style={styles.sectionCard}>
                {section.items.map((item, itemIndex) => (
                  <React.Fragment key={itemIndex}>
                    {itemIndex > 0 && <View style={styles.divider} />}
                    <TouchableOpacity
                      style={styles.settingItem}
                      disabled={item.action === 'toggle'}
                      onPress={() => {
                        if (item.action === 'navigate' && item.destination) {
                          router.push(item.destination);
                        }
                      }}
                    >
                      <View style={styles.settingItemLeft}>
                        {item.icon}
                        <Text style={styles.settingItemLabel}>{item.label}</Text>
                      </View>

                      {item.action === 'toggle' ? (
                        <Switch
                          value={item.value}
                          onValueChange={item.onToggle}
                          trackColor={{
                            false: Platform.OS === 'ios' ? (isDarkMode ? '#374151' : '#E1E1E1') : '#767577',
                            true: colors.primary
                          }}
                          thumbColor={Platform.OS === 'ios'
                            ? '#FFFFFF'
                            : item.value ? '#FFFFFF' : '#f4f3f4'
                          }
                          ios_backgroundColor={isDarkMode ? '#374151' : '#E1E1E1'}
                        />
                      ) : item.action === 'navigate' ? (
                        <ChevronRight size={20} color={colors.text.muted} />
                      ) : (
                        <Text style={styles.settingItemValue}>{item.value}</Text>
                      )}
                    </TouchableOpacity>
                  </React.Fragment>
                ))}
              </Card>
            </View>
          ))}

          <View style={styles.logoutContainer}>
            <Button
              title="Logout"
              variant="outline"
              onPress={handleLogout}
              style={styles.logoutButton}
              textStyle={styles.logoutButtonText}
            />
          </View>

          <Text style={styles.versionText}>
            InnerEase v1.0.0
          </Text>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const createStyles = (colors: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: 70,
  },
  header: {
    paddingHorizontal: 16,
    marginBottom: 30,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.text.primary,
    marginBottom: 8,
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
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text.secondary,
    marginBottom: 8,
    marginLeft: 4,
  },
  sectionCard: {
    padding: 0,
    overflow: 'hidden',
    backgroundColor: colors.card,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  settingItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingItemLabel: {
    fontSize: 16,
    color: colors.text.primary,
    marginLeft: 12,
  },
  settingItemValue: {
    fontSize: 16,
    color: colors.text.secondary,
  },
  logoutContainer: {
    marginTop: 8,
    marginBottom: 24,
  },
  logoutButton: {
    borderColor: colors.button.danger,
    backgroundColor: 'transparent',
  },
  logoutButtonText: {
    color: colors.button.danger,
  },
  versionText: {
    fontSize: 12,
    color: colors.text.muted,
    textAlign: 'center',
    marginBottom: 16,
  },
});