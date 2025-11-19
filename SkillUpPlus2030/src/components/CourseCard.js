import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import colors from '../styles/colors';

export default function CourseCard({ course, onStart, onViewDetails }) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onViewDetails}
      activeOpacity={0.8}
    >
      <View style={styles.header}>
        <Text style={styles.icon}>{course.icon}</Text>
        <View style={styles.headerInfo}>
          <Text style={styles.title} numberOfLines={2}>
            {course.title}
          </Text>
          <Text style={styles.category}>{course.category}</Text>
        </View>
      </View>

      <Text style={styles.description} numberOfLines={2}>
        {course.description}
      </Text>

      <View style={styles.infoRow}>
        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>⏱️ {course.duration}</Text>
        </View>
        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>📚 {course.modules} módulos</Text>
        </View>
      </View>

      <View style={styles.footer}>
        <View style={[styles.badge, { backgroundColor: course.color + '30' }]}>
          <Text style={[styles.badgeText, { color: course.color }]}>
            {course.level}
          </Text>
        </View>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: course.color }]}
          onPress={(e) => {
            e.stopPropagation();
            onStart();
          }}
        >
          <Text style={styles.buttonText}>
            {course.completed ? '✅ Iniciado' : '🚀 Iniciar'}
          </Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.cardBackground,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  icon: {
    fontSize: 50,
    marginRight: 12,
  },
  headerInfo: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 4,
  },
  category: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  description: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: 12,
    gap: 12,
  },
  infoItem: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  button: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
  },
  buttonText: {
    color: colors.text,
    fontSize: 14,
    fontWeight: 'bold',
  },
});
