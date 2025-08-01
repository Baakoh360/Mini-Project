import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Linking,
  Platform
} from 'react-native';
import { useThemeStore } from '@/store/theme-store';
import { AlertCircle, Phone, X } from 'lucide-react-native';
import { Button } from './Button';

export const EmergencyButton: React.FC = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const { colors } = useThemeStore();

  const emergencyContacts = [
    {
      name: 'National Suicide Prevention Lifeline',
      number: ' +233 206814666',
      description: '24/7, free and confidential support for people in distress',
    },
    {
      name: 'Crisis Text Line - Counselor Prince & Associates Consult',
      number: ' +233 551428486',
      description: 'Free 24/7 support with a crisis counselor',
    },
    {
      name: 'Emergency Services',
      number: '191',
      description: 'For immediate emergency assistance',
    },
  ];

  const handleCall = (phoneNumber: string) => {
    let number = phoneNumber;
    if (phoneNumber.includes('Text')) {
      // This is a text service, not a phone number
      return;
    }

    // Clean the phone number
    number = phoneNumber.replace(/\D/g, '');

    const url = Platform.OS === 'android'
      ? `tel:${number}`
      : `telprompt:${number}`;

    Linking.canOpenURL(url)
      .then(supported => {
        if (supported) {
          return Linking.openURL(url);
        }
      })
      .catch(error => console.error('Error making call', error));
  };

  return (
    <>
      <TouchableOpacity
        style={[styles.emergencyButton, { backgroundColor: colors.button.danger }]}
        onPress={() => setModalVisible(true)}
      >
        <AlertCircle size={20} color="#FFFFFF" />
        <Text style={styles.emergencyButtonText}>Emergency Help</Text>
      </TouchableOpacity>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: colors.card }]}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: colors.text.primary }]}>Emergency Support</Text>
              <TouchableOpacity
                onPress={() => setModalVisible(false)}
                style={styles.closeButton}
              >
                <X size={24} color={colors.text.primary} />
              </TouchableOpacity>
            </View>

            <Text style={[styles.modalDescription, { color: colors.text.secondary }]}>
              If you're experiencing a mental health emergency, please reach out to one of these resources for immediate help:
            </Text>

            {emergencyContacts.map((contact, index) => (
              <View key={index} style={[styles.contactCard, { backgroundColor: colors.background }]}>
                <View style={styles.contactInfo}>
                  <Text style={[styles.contactName, { color: colors.text.primary }]}>{contact.name}</Text>
                  <Text style={[styles.contactNumber, { color: colors.primary }]}>{contact.number}</Text>
                  <Text style={[styles.contactDescription, { color: colors.text.secondary }]}>
                    {contact.description}
                  </Text>
                </View>
                {!contact.number.includes('Text') && (
                  <TouchableOpacity
                    style={[styles.callButton, { backgroundColor: colors.primary }]}
                    onPress={() => handleCall(contact.number)}
                  >
                    <Phone size={20} color="#FFFFFF" />
                  </TouchableOpacity>
                )}
              </View>
            ))}

            <Button
              title="Close"
              variant="outline"
              style={styles.closeModalButton}
              onPress={() => setModalVisible(false)}
            />
          </View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  emergencyButton: {
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emergencyButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    marginLeft: 8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    borderRadius: 16,
    padding: 20,
    width: '100%',
    maxWidth: 500,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
  },
  closeButton: {
    padding: 4,
  },
  modalDescription: {
    fontSize: 16,
    marginBottom: 20,
    lineHeight: 22,
  },
  contactCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  contactNumber: {
    fontSize: 16,
    marginBottom: 4,
    fontWeight: '500',
  },
  contactDescription: {
    fontSize: 14,
  },
  callButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
  },
  closeModalButton: {
    marginTop: 16,
  },
});