import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Card } from '@/components/Card';
import { useThemeStore } from '@/store/theme-store';

export default function PrivacyPolicyScreen() {
    const { colors, isDarkMode } = useThemeStore();
    const lastUpdated = "May 15, 2025";

    const sections = [
        {
            title: "Anonymous Usage",
            content: [
                "InnerEase is designed to protect your identity. You can use our core features without providing any personal information.",
                "We never require your real name, address, or other identifiable details to use the app.",
                "All account identifiers are randomly generated to ensure your activities cannot be traced back to you."
            ]
        },
        {
            title: "Data We Don't Collect",
            content: [
                "We do not collect your name, email, phone number, or physical address unless explicitly provided for optional features.",
                "No contacts, photos, or files from your device are accessed.",
                "Location services are disabled by default and only used with explicit permission for limited features."
            ]
        },



        {
            title: "No Tracking",
            content: [
                "We don't use advertising trackers or sell data to third parties.",
                "Analytics are anonymized and cannot be traced to individual users.",
                "All cookies and local storage are strictly necessary for app functionality."
            ]
        }
    ];

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['left', 'right']}>
            <StatusBar style={isDarkMode ? "light" : "dark"} />

            <View style={styles.header}>
                <Text style={[styles.title, { color: colors.text.primary }]}>Your Privacy Matters</Text>
                <Text style={[styles.subtitle, { color: colors.text.secondary }]}>
                    Built on principles of anonymity and security
                </Text>
            </View>

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <Card style={[styles.introCard, { backgroundColor: colors.card }]}>
                    <Text style={[styles.introText, { color: colors.text.primary }]}>
                        InnerEase is designed to be your private mental health sanctuary. We've built our systems from the ground up to respect your anonymity while providing meaningful support.
                    </Text>
                </Card>

                {sections.map((section, index) => (
                    <Card key={index} style={[styles.sectionCard, { backgroundColor: colors.card }]}>
                        <Text style={[styles.sectionTitle, { color: colors.primary }]}>{section.title}</Text>
                        {section.content.map((paragraph, paragraphIndex) => (
                            <View key={paragraphIndex} style={styles.bulletPoint}>
                                <Text style={[styles.bullet, { color: colors.primary }]}>•</Text>
                                <Text style={[styles.sectionContent, { color: colors.text.primary }]}>
                                    {paragraph}
                                </Text>
                            </View>
                        ))}
                    </Card>
                ))}

                <View style={styles.footer}>
                    <Text style={[styles.footerText, { color: colors.text.secondary }]}>
                        Policy updated: {lastUpdated}
                    </Text>
                    <Text style={[styles.footerText, { color: colors.text.muted }]}>
                        For questions: privacy@innerease.app
                    </Text>
                </View>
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
        padding: 24,
        paddingBottom: 16,
    },
    title: {
        fontSize: 28,
        fontWeight: '800',
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 16,
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        paddingBottom: 40,
    },
    introCard: {
        marginHorizontal: 24,
        marginBottom: 24,
        padding: 20,
    },
    introText: {
        fontSize: 16,
        lineHeight: 24,
    },
    sectionCard: {
        marginHorizontal: 24,
        marginBottom: 16,
        padding: 20,
        borderRadius: 12,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 12,
    },
    bulletPoint: {
        flexDirection: 'row',
        marginBottom: 8,
    },
    bullet: {
        marginRight: 8,
        lineHeight: 22,
    },
    sectionContent: {
        flex: 1,
        fontSize: 15,
        lineHeight: 22,
    },
    footer: {
        marginTop: 24,
        paddingHorizontal: 24,
        alignItems: 'center',
    },
    footerText: {
        fontSize: 13,
        marginBottom: 4,
        textAlign: 'center',
    },
});