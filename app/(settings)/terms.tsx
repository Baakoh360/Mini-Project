import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Card } from '@/components/Card';
import { useThemeStore } from '@/store/theme-store';

export default function TermsOfServiceScreen() {
    const { colors, isDarkMode } = useThemeStore();
    const lastUpdated = "May 15, 2025";

    const sections = [
        {
            title: "Acceptance of Terms",
            content: [
                "By downloading, installing, or using the InnerEase app, you agree to be bound by these Terms of Service.",
                "If you do not agree to these terms, please do not use our service.",
                "These terms constitute a legally binding agreement between you and InnerEase.",
                "You must be at least 13 years old to use our service."
            ]
        },
        {
            title: "Description of Service",
            content: [
                "InnerEase is a mobile application that provides meditation, mindfulness, and wellness tools.",
                "Our service includes guided meditations, breathing exercises, progress tracking, and community features.",
                "We may modify, suspend, or discontinue any part of our service at any time.",
            ]
        },
        {
            title: "User Accounts and Registration",
            content: [
                "You are responsible for all activities that occur under your account.",
                "You must notify us immediately of any unauthorized use of your account."
            ]
        },
        {
            title: "Acceptable Use",
            content: [
                "You agree to use our service only for lawful purposes and in accordance with these terms.",
                "You will not use our service to harm, harass, or violate the rights of others.",
                "You will not attempt to gain unauthorized access to our systems or other users' accounts.",
                "You will not upload or transmit malicious code, viruses, or other harmful content.",
                "You will not use our service for any commercial purpose without our written consent."
            ]
        },
        {
            title: "Privacy and Data Protection",
            content: [
                "Your privacy is important to us. Please review our Privacy Policy to understand how we collect, use, and protect your information.",
                "By using our service, you consent to the collection and use of your information as described in our Privacy Policy.",
                "We implement reasonable security measures to protect your personal information.",
                "You have certain rights regarding your personal data as described in our Privacy Policy."
            ]
        },
        {
            title: "Disclaimers and Limitations of Liability",
            content: [
                "Our service is provided 'as is' without warranties of any kind, either express or implied.",
                "We do not guarantee that our service will be uninterrupted, error-free, or completely secure.",
                "We are not liable for any indirect, incidental, special, or consequential damages.",
                "Our total liability to you for any claims arising from these terms or your use of our service shall not exceed the amount you paid for our service in the 12 months preceding the claim.",
                "Some jurisdictions do not allow certain limitations of liability, so these limitations may not apply to you."
            ]
        },
    ];

    return (
        <SafeAreaView style={styles.container} edges={['left', 'right']}>
            <StatusBar style={isDarkMode ? 'light' : 'dark'} />
            <View style={styles.header}>
                <Text style={[styles.title, { color: colors.text.primary }]}>Terms of Service</Text>
                <Text style={[styles.lastUpdated, { color: colors.text.secondary }]}>Last updated: {lastUpdated}</Text>
            </View>

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <Card style={[styles.introCard, { backgroundColor: colors.card }]}>
                    <Text style={[styles.introText, { color: colors.text.primary }]}>
                        Welcome to InnerEase. These Terms of Service ("Terms") govern your use of our mobile application
                        and services. Please read these terms carefully before using our app.
                    </Text>
                </Card>

                {sections.map((section, index) => (
                    <Card key={index} style={[styles.sectionCard, { backgroundColor: colors.card }]}>
                        <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>{section.title}</Text>
                        {section.content.map((paragraph, paragraphIndex) => (
                            <Text key={paragraphIndex} style={[styles.sectionContent, { color: colors.text.primary }]}>
                                {paragraph}
                            </Text>
                        ))}
                    </Card>
                ))}

                <Card style={[styles.contactCard, { backgroundColor: colors.card, borderColor: colors.primary }]}>
                    <Text style={[styles.contactTitle, { color: colors.text.primary }]}>Questions About These Terms?</Text>
                    <Text style={[styles.contactContent, { color: colors.text.primary }]}>
                        If you have any questions about these Terms of Service, please contact us at:
                    </Text>
                    <Text style={[styles.contactEmail, { color: colors.primary }]}>peace@innerease.app</Text>
                    <Text style={[styles.contactAddress, { color: colors.text.secondary }]}>
                        InnerEase Legal Team{'\n'}
                        123 Wellness Street{'\n'}
                        Takoradi, WR 2242{'\n'}
                        Ghana.
                    </Text>
                </Card>

                <Text style={[styles.footer, { color: colors.text.muted }]}>
                    These Terms of Service are effective as of {lastUpdated}. By continuing to use
                    InnerEase after this date, you agree to be bound by these terms.
                </Text>
            </ScrollView>
        </SafeAreaView>
    );
}

// Consolidated styles - all styles in one StyleSheet
const styles = StyleSheet.create({
    // Container and layout styles
    container: {
        flex: 1,
        paddingTop: 70,
    },
    header: {
        paddingHorizontal: 16,
        marginBottom: 20,
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        paddingHorizontal: 16,
        paddingBottom: 24,
    },

    // Card styles
    introCard: {
        padding: 20,
        marginBottom: 20,
    },
    sectionCard: {
        padding: 20,
        marginBottom: 16,
    },
    contactCard: {
        padding: 20,
        marginBottom: 20,
        borderWidth: 1,
    },

    // Text styles
    title: {
        fontSize: 24,
        fontWeight: '700',
        marginBottom: 4,
    },
    lastUpdated: {
        fontSize: 14,
    },
    introText: {
        fontSize: 16,
        lineHeight: 24,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 12,
    },
    sectionContent: {
        fontSize: 15,
        lineHeight: 22,
        marginBottom: 10,
    },
    contactTitle: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 12,
    },
    contactContent: {
        fontSize: 15,
        lineHeight: 22,
        marginBottom: 12,
    },
    contactEmail: {
        fontSize: 15,
        fontWeight: '500',
        marginBottom: 12,
    },
    contactAddress: {
        fontSize: 15,
        lineHeight: 22,
    },
    footer: {
        fontSize: 12,
        textAlign: 'center',
        lineHeight: 18,
        marginBottom: 16,
    },
});