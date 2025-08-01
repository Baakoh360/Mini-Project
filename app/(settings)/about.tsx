import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Card } from '@/components/Card';
import { useThemeStore } from '@/store/theme-store';
import { Heart, Users, Shield, Sparkles } from 'lucide-react-native';

export default function AboutScreen() {
    const { colors, isDarkMode } = useThemeStore();

    const features = [
        {
            icon: <Heart size={24} color={colors.primary} />,
            title: 'Mental Wellness',
            description: 'Guided meditation, breathing exercises, and mindfulness practices'
        },
        {
            icon: <Users size={24} color={colors.primary} />,
            title: 'Community Support',
            description: 'Connect with others on their wellness journey'
        },
        {
            icon: <Shield size={24} color={colors.primary} />,
            title: 'Privacy First',
            description: 'Your personal data is encrypted and secure'
        },
        {
            icon: <Sparkles size={24} color={colors.primary} />,
            title: 'Personalized Experience',
            description: 'Tailored recommendations based on your progress'
        }
    ];

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['left', 'right']}>
            <StatusBar style={isDarkMode ? "light" : "dark"} />
            <View style={styles.header}>
                <Text style={[styles.title, { color: colors.text.primary }]}>About InnerEase</Text>
            </View>

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <Card style={styles.logoCard}>
                    <View style={styles.logoContainer}>
                        <View style={[styles.logo, { backgroundColor: colors.primary }]}>
                            <Text style={styles.logoText}>IE</Text>
                        </View>
                        <Text style={[styles.appName, { color: colors.text.primary }]}>InnerEase</Text>
                        <Text style={[styles.version, { color: colors.text.secondary }]}>Version 1.0.0</Text>
                    </View>
                </Card>

                <Card style={styles.descriptionCard}>
                    <Text style={[styles.description, { color: colors.text.primary }]}>
                        InnerEase is your personal companion for mental wellness and mindfulness.
                        We believe that everyone deserves access to tools that help them find peace,
                        reduce stress, and improve their overall well-being.
                    </Text>
                </Card>

                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: colors.text.primary }]}>What We Offer</Text>
                    {features.map((feature, index) => (
                        <Card key={index} style={styles.featureCard}>
                            <View style={styles.featureContent}>
                                <View style={styles.featureIcon}>
                                    {feature.icon}
                                </View>
                                <View style={styles.featureText}>
                                    <Text style={[styles.featureTitle, { color: colors.text.primary }]}>{feature.title}</Text>
                                    <Text style={[styles.featureDescription, { color: colors.text.secondary }]}>{feature.description}</Text>
                                </View>
                            </View>
                        </Card>
                    ))}
                </View>

                <Card style={styles.missionCard}>
                    <Text style={[styles.missionTitle, { color: colors.text.primary }]}>Our Mission</Text>
                    <Text style={[styles.missionText, { color: colors.text.primary }]}>
                        To make mental wellness accessible, approachable, and effective for everyone.
                        We're committed to providing evidence-based tools and creating a supportive
                        community where you can grow and thrive.
                    </Text>
                </Card>

                <Card style={styles.contactCard}>
                    <Text style={[styles.contactTitle, { color: colors.text.primary }]}>Get in Touch</Text>
                    <Text style={[styles.contactText, { color: colors.text.secondary }]}>
                        Have questions or feedback? We'd love to hear from you.
                    </Text>
                    <Text style={[styles.contactEmail, { color: colors.primary }]}>peace@innerease.app</Text>
                </Card>

                <Text style={[styles.copyright, { color: colors.text.muted }]}>
                    © 2025 InnerEase. All rights reserved.
                </Text>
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
        marginBottom: 8,
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        paddingHorizontal: 16,
        paddingBottom: 24,
    },
    logoCard: {
        marginBottom: 20,
        alignItems: 'center',
        paddingVertical: 32,
    },
    logoContainer: {
        alignItems: 'center',
    },
    logo: {
        width: 80,
        height: 80,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    logoText: {
        fontSize: 32,
        fontWeight: '700',
        color: 'white',
    },
    appName: {
        fontSize: 28,
        fontWeight: '700',
        marginBottom: 4,
    },
    version: {
        fontSize: 16,
    },
    descriptionCard: {
        marginBottom: 24,
        padding: 20,
    },
    description: {
        fontSize: 16,
        lineHeight: 24,
        textAlign: 'center',
    },
    section: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '600',
        marginBottom: 16,
        marginLeft: 4,
    },
    featureCard: {
        marginBottom: 12,
        padding: 16,
    },
    featureContent: {
        flexDirection: 'row',
        alignItems: 'flex-start',
    },
    featureIcon: {
        marginRight: 16,
        marginTop: 2,
    },
    featureText: {
        flex: 1,
    },
    featureTitle: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 4,
    },
    featureDescription: {
        fontSize: 14,
        lineHeight: 20,
    },
    missionCard: {
        marginBottom: 20,
        padding: 20,
    },
    missionTitle: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 12,
    },
    missionText: {
        fontSize: 16,
        lineHeight: 24,
    },
    contactCard: {
        marginBottom: 20,
        padding: 20,
        alignItems: 'center',
    },
    contactTitle: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 8,
    },
    contactText: {
        fontSize: 16,
        textAlign: 'center',
        marginBottom: 12,
    },
    contactEmail: {
        fontSize: 16,
        fontWeight: '500',
    },
    copyright: {
        fontSize: 12,
        textAlign: 'center',
        marginBottom: 16,
    },
});