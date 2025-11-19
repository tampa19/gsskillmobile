import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Platform,
} from 'react-native';
import colors from '../styles/colors';

export default function CertificatesScreen() {
  const certificates = [
    {
      id: 1,
      courseName: 'Inteligência Artificial Básica',
      date: '15/10/2025',
      hours: '20 horas',
      icon: '🤖',
    },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.headerIcon}>🎓</Text>
        <Text style={styles.headerTitle}>Meus Certificados</Text>
        <Text style={styles.headerSubtitle}>
          Seus certificados de conclusão de cursos
        </Text>
      </View>

      {certificates.length > 0 ? (
        certificates.map((cert) => (
          <View key={cert.id} style={styles.certCard}>
            <Text style={styles.certIcon}>{cert.icon}</Text>
            <View style={styles.certInfo}>
              <Text style={styles.certTitle}>{cert.courseName}</Text>
              <Text style={styles.certDetail}>📅 Concluído em: {cert.date}</Text>
              <Text style={styles.certDetail}>⏱️ Carga horária: {cert.hours}</Text>
            </View>
            <View style={styles.certBadge}>
              <Text style={styles.certBadgeText}>✓</Text>
            </View>
          </View>
        ))
      ) : (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>📜</Text>
          <Text style={styles.emptyText}>
            Você ainda não possui certificados.
          </Text>
          <Text style={styles.emptySubtext}>
            Complete cursos para receber seus certificados!
          </Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 16,
    paddingTop: Platform.OS === 'web' ? 16 : 16,
    paddingBottom: 32,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  headerIcon: {
    fontSize: 60,
    marginBottom: 12,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  certCard: {
    flexDirection: 'row',
    backgroundColor: colors.cardBackground,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: colors.primary,
    alignItems: 'center',
  },
  certIcon: {
    fontSize: 40,
    marginRight: 16,
  },
  certInfo: {
    flex: 1,
  },
  certTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 8,
  },
  certDetail: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  certBadge: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  certBadgeText: {
    fontSize: 24,
    color: colors.text,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyIcon: {
    fontSize: 80,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtext: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});
