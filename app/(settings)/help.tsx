import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Alert,
    Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { useThemeStore } from '@/store/theme-store';
import {
    ChevronRight,
    MessageCircle,
    Mail,
    Phone,
    Book,
    Settings,
    User,
    CreditCard,
    Shield,
    Smartphone
} from 'lucide-react-native';

export default function HelpCenterScreen() {
    const { colors, isDarkMode } = useThemeStore();
    const [expandedFAQ, setExpandedFAQ] = React.useState<number | null>(null);

    const faqItems = [
        {
            question: "How do I get started with InnerEase?",
            answer: "Simply create an account and complete the onboarding process. We'll guide you through selecting your wellness goals and preferences to personalize your experience."
        },
        {
            question: "Is my data secure and private?",
            answer: "Yes, we take your privacy seriously. All personal data is encrypted and stored securely. We never share your information with third parties without your consent."
        },
        {
            question: "Can I use InnerEase offline?",
            answer: "Some features like downloaded meditations and breathing exercises can be used offline. However, progress syncing and community features require an internet connection."
        },
        {
            question: "What meditation styles are available?",
            answer: "We offer various meditation styles including mindfulness, loving-kindness, body scan, breathing meditations, and guided visualizations for different experience levels."
        },
        {
            question: "How do I track my progress?",
            answer: "Your progress is automatically tracked in the app. You can view your meditation streaks, total minutes practiced, and personal insights in your profile section."
        }
    ];

    const helpCategories = [
        {
            icon: <User size={20} color={colors.text.secondary} />,
            title: "Account & Profile",
            description: "Manage your account settings and profile information"
        },
        {
            icon: <Settings size={20} color={colors.text.secondary} />,
            title: "App Settings",
            description: "Notifications, preferences, and app configuration"
        },
        {
            icon: <CreditCard size={20} color={colors.text.secondary} />,
            title: "Billing & Subscriptions",
            description: "Payment methods, billing history, and subscription management"
        },
        {
            icon: <Shield size={20} color={colors.text.secondary} />,
            title: "Privacy & Security",
            description: "Data protection, privacy settings, and security features"
        },
        {
            icon: <Smartphone size={20} color={colors.text.secondary} />,
            title: "Technical Issues",
            description: "Troubleshooting app problems and technical support"
        },
        {
            icon: <Book size={20} color={colors.text.secondary} />,
            title: "Using InnerEase",
            description: "How to use features, meditation guides, and tips"
        }
    ];

    const handleContactSupport = (method: string) => {
        switch (method) {
            case 'email':
                Linking.openURL('mailto:innerease.app.gmail.com');
                break;
            case 'phone':
                Alert.alert('Phone Support', 'Phone support is available Monday-Friday, 9AM-6PM EST at +233-555-33-57-INNEREASE');
                break;
            case 'chat':
                Alert.alert('Live Chat', 'Live chat feature will be available soon!');
                break;
        }
    };

    const toggleFAQ = (index: number) => {
        setExpandedFAQ(expandedFAQ === index ? null : index);
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['left', 'right']}>
            <StatusBar style={isDarkMode ? "light" : "dark"} />
            <View style={styles.header}>
                <Text style={[styles.title, { color: colors.text.primary }]}>Help Center</Text>
                <Text style={[styles.subtitle, { color: colors.text.secondary }]}>We're here to help you succeed</Text>
            </View>

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Quick Actions */}
                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>Get Quick Help</Text>
                    <Card style={styles.quickActionsCard}>
                        <TouchableOpacity
                            style={styles.quickAction}
                            onPress={() => handleContactSupport('email')}
                        >
                            <Mail size={24} color={colors.primary} />
                            <Text style={[styles.quickActionText, { color: colors.text.primary }]}>Email Support</Text>
                        </TouchableOpacity>
                        <View style={[styles.quickActionDivider, { backgroundColor: colors.border }]} />
                        <TouchableOpacity
                            style={styles.quickAction}
                            onPress={() => handleContactSupport('chat')}
                        >
                            <MessageCircle size={24} color={colors.primary} />
                            <Text style={[styles.quickActionText, { color: colors.text.primary }]}>Live Chat</Text>
                        </TouchableOpacity>
                        <View style={[styles.quickActionDivider, { backgroundColor: colors.border }]} />
                        <TouchableOpacity
                            style={styles.quickAction}
                            onPress={() => handleContactSupport('phone')}
                        >
                            <Phone size={24} color={colors.primary} />
                            <Text style={[styles.quickActionText, { color: colors.text.primary }]}>Call Us</Text>
                        </TouchableOpacity>
                    </Card>
                </View>

                {/* Help Categories */}
                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>Browse by Category</Text>
                    <Card style={styles.categoriesCard}>
                        {helpCategories.map((category, index) => (
                            <React.Fragment key={index}>
                                {index > 0 && <View style={[styles.divider, { backgroundColor: colors.border }]} />}
                                <TouchableOpacity
                                    style={styles.categoryItem}
                                    onPress={() => Alert.alert('Category', `Opening ${category.title} help section`)}
                                >
                                    <View style={styles.categoryLeft}>
                                        {category.icon}
                                        <View style={styles.categoryText}>
                                            <Text style={[styles.categoryTitle, { color: colors.text.primary }]}>{category.title}</Text>
                                            <Text style={[styles.categoryDescription, { color: colors.text.secondary }]}>{category.description}</Text>
                                        </View>
                                    </View>
                                    <ChevronRight size={20} color={colors.text.muted} />
                                </TouchableOpacity>
                            </React.Fragment>
                        ))}
                    </Card>
                </View>

                {/* FAQ Section */}
                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>Frequently Asked Questions</Text>
                    <Card style={styles.faqCard}>
                        {faqItems.map((item, index) => (
                            <React.Fragment key={index}>
                                {index > 0 && <View style={[styles.divider, { backgroundColor: colors.border }]} />}
                                <TouchableOpacity
                                    style={styles.faqItem}
                                    onPress={() => toggleFAQ(index)}
                                >
                                    <View style={styles.faqQuestion}>
                                        <Text style={[styles.faqQuestionText, { color: colors.text.primary }]}>{item.question}</Text>
                                        <ChevronRight
                                            size={20}
                                            color={colors.text.muted}
                                            style={[
                                                styles.faqChevron,
                                                expandedFAQ === index && styles.faqChevronExpanded
                                            ]}
                                        />
                                    </View>
                                    {expandedFAQ === index && (
                                        <Text style={[styles.faqAnswer, { color: colors.text.secondary }]}>{item.answer}</Text>
                                    )}
                                </TouchableOpacity>
                            </React.Fragment>
                        ))}
                    </Card>
                </View>

                {/* Contact Card */}
                <Card style={styles.contactCard}>
                    <Text style={[styles.contactTitle, { color: colors.text.primary }]}>Still need help?</Text>
                    <Text style={[styles.contactDescription, { color: colors.text.secondary }]}>
                        Our support team is available 24/7 to assist you with any questions or concerns.
                    </Text>
                    <Button
                        title="Contact Support"
                        onPress={() => handleContactSupport('email')}
                        style={styles.contactButton}
                    />
                </Card>

                {/* Support Hours */}
                <Card style={styles.hoursCard}>
                    <Text style={[styles.hoursTitle, { color: colors.text.primary }]}>Support Hours</Text>
                    <View style={styles.hoursContent}>
                        <View style={styles.hoursRow}>
                            <Text style={[styles.hoursLabel, { color: colors.text.secondary }]}>Email Support:</Text>
                            <Text style={[styles.hoursValue, { color: colors.text.primary }]}>24/7</Text>
                        </View>
                        <View style={styles.hoursRow}>
                            <Text style={[styles.hoursLabel, { color: colors.text.secondary }]}>Live Chat:</Text>
                            <Text style={[styles.hoursValue, { color: colors.text.primary }]}>Mon-Fri, 9AM-6PM EST</Text>
                        </View>
                        <View style={styles.hoursRow}>
                            <Text style={[styles.hoursLabel, { color: colors.text.secondary }]}>Phone Support:</Text>
                            <Text style={[styles.hoursValue, { color: colors.text.primary }]}>Mon-Fri, 9AM-6PM EST</Text>
                        </View>
                    </View>
                </Card>
            </ScrollView>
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
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 16,
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        paddingHorizontal: 16,
        paddingBottom: 24,
    },
    section: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 12,
        marginLeft: 4,
    },
    quickActionsCard: {
        padding: 0,
        overflow: 'hidden',
    },
    quickAction: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 20,
        justifyContent: 'center',
    },
    quickActionDivider: {
        height: 1,
    },
    quickActionText: {
        fontSize: 16,
        fontWeight: '500',
        marginLeft: 12,
    },
    categoriesCard: {
        padding: 0,
        overflow: 'hidden',
    },
    categoryItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 16,
    },
    categoryLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    categoryText: {
        marginLeft: 12,
        flex: 1,
    },
    categoryTitle: {
        fontSize: 16,
        fontWeight: '500',
        marginBottom: 2,
    },
    categoryDescription: {
        fontSize: 14,
    },
    divider: {
        height: 1,
    },
    faqCard: {
        padding: 0,
        overflow: 'hidden',
    },
    faqItem: {
        padding: 16,
    },
    faqQuestion: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    faqQuestionText: {
        fontSize: 16,
        fontWeight: '500',
        flex: 1,
        marginRight: 12,
    },
    faqChevron: {
        transform: [{ rotate: '0deg' }],
    },
    faqChevronExpanded: {
        transform: [{ rotate: '90deg' }],
    },
    faqAnswer: {
        fontSize: 14,
        lineHeight: 20,
        marginTop: 12,
    },
    contactCard: {
        padding: 20,
        alignItems: 'center',
        marginBottom: 20,
    },
    contactTitle: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 8,
    },
    contactDescription: {
        fontSize: 16,
        textAlign: 'center',
        marginBottom: 20,
    },
    contactButton: {
        minWidth: 150,
    },
    hoursCard: {
        padding: 20,
    },
    hoursTitle: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 12,
    },
    hoursContent: {
        gap: 8,
    },
    hoursRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    hoursLabel: {
        fontSize: 14,
    },
    hoursValue: {
        fontSize: 14,
        fontWeight: '500',
    },
});