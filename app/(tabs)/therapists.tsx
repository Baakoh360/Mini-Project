import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { TherapistCard } from '@/components/TherapistCard';
import { useThemeStore } from '@/store/theme-store';
import { therapists } from '@/mocks/therapists';
import { Search, X } from 'lucide-react-native';

export default function TherapistsScreen() {
  const { colors, isDarkMode } = useThemeStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState<string | null>(null);

  // Extract all unique specialties from therapists
  const allSpecialties = Array.from(
    new Set(
      therapists.flatMap(therapist => therapist.specialties)
    )
  ).sort();

  const filteredTherapists = therapists.filter(therapist => {
    const matchesSearch = searchQuery === '' ||
      therapist.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      therapist.specialties.some(specialty =>
        specialty.toLowerCase().includes(searchQuery.toLowerCase())
      );

    const matchesSpecialty = selectedSpecialty === null ||
      therapist.specialties.includes(selectedSpecialty);

    return matchesSearch && matchesSpecialty;
  });

  const handleSpecialtySelect = (specialty: string) => {
    if (selectedSpecialty === specialty) {
      setSelectedSpecialty(null);
    } else {
      setSelectedSpecialty(specialty);
    }
  };

  const clearSearch = () => {
    setSearchQuery('');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['left', 'right']}>
      <StatusBar style={isDarkMode ? 'light' : 'dark'} />
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text.primary }]}>Find a Therapist</Text>
        <Text style={[styles.subtitle, { color: colors.text.secondary }]}>
          Connect anonymously with licensed professionals
        </Text>
      </View>

      <View style={styles.searchContainer}>
        <View style={[
          styles.searchInputContainer,
          {
            backgroundColor: colors.card,
            borderColor: colors.border,
          }
        ]}>
          <Search size={20} color={colors.text.secondary} />
          <TextInput
            style={[styles.searchInput, { color: colors.text.primary }]}
            placeholder="Search by name or specialty"
            placeholderTextColor={colors.text.muted}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={clearSearch}>
              <X size={20} color={colors.text.secondary} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <View style={styles.filtersWrapper}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filtersContainer}
          style={styles.filtersScrollView}
          decelerationRate="fast"
          snapToInterval={120}
          snapToAlignment="start"
        >
          {allSpecialties.map((specialty) => (
            <TouchableOpacity
              key={specialty}
              style={[
                styles.filterChip,
                {
                  backgroundColor: selectedSpecialty === specialty ? colors.primary : colors.card,
                  borderColor: selectedSpecialty === specialty ? colors.primary : colors.border,
                }
              ]}
              onPress={() => handleSpecialtySelect(specialty)}
            >
              <Text
                style={[
                  styles.filterChipText,
                  {
                    color: selectedSpecialty === specialty ? colors.card : colors.text.secondary,
                    fontWeight: selectedSpecialty === specialty ? '600' : '500',
                  }
                ]}
                numberOfLines={1}
              >
                {specialty}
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
          {filteredTherapists.length > 0 ? (
            filteredTherapists.map((therapist) => (
              <TherapistCard key={therapist.id} therapist={therapist} />
            ))
          ) : (
            <View style={styles.emptyContainer}>
              <Text style={[styles.emptyTitle, { color: colors.text.primary }]}>No therapists found</Text>
              <Text style={[styles.emptyText, { color: colors.text.secondary }]}>
                Try adjusting your search or filters to find a therapist that matches your needs.
              </Text>
            </View>
          )}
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
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 16,
  },
  searchContainer: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
  },
  filtersWrapper: {
    marginBottom: 16,
  },
  filtersScrollView: {
    flexGrow: 0,
  },
  filtersContainer: {
    paddingHorizontal: 16,
    paddingRight: 32,
  },
  filterChip: {
    borderRadius: 25,
    paddingVertical: 10,
    paddingHorizontal: 18,
    marginRight: 12,
    borderWidth: 1,
    minWidth: 80,
    maxWidth: 140,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterChipText: {
    fontSize: 13,
    textAlign: 'center',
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
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    marginTop: 40,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
});