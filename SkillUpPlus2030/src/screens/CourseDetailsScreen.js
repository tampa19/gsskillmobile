import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Platform,
  Animated,
} from 'react-native';
import { StorageService } from '../services/storage';
import colors from '../styles/colors';

export default function CourseDetailsScreen({ route, navigation }) {
  const { course } = route.params;
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [scaleAnim] = useState(new Animated.Value(1));

  useEffect(() => {
    checkEnrollment();
  }, []);

  const checkEnrollment = async () => {
    const courses = await StorageService.getCourses();
    const enrolled = courses.find(c => c.id === course.id && c.enrolled);
    setIsEnrolled(!!enrolled);
  };

  const handleStartCourse = async () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    const courses = await StorageService.getCourses();
    const updatedCourses = courses.map((c) =>
      c.id === course.id ? { ...c, completed: true, enrolled: true } : c
    );
    await StorageService.saveCourses(updatedCourses);
    
    Alert.alert(
      '🎉 Curso Iniciado!',
      `Parabéns! Você começou o curso "${course.title}".\n\n✓ Acesso liberado a todos os módulos\n✓ Certificado disponível ao concluir\n✓ Progresso sendo rastreado\n\nBons estudos!`,
      [
        {
          text: '📚 Começar Agora',
          onPress: () => navigation.goBack(),
        },
      ]
    );
  };

  const handleEnroll = async () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    const courses = await StorageService.getCourses();
    const updatedCourses = courses.map((c) =>
      c.id === course.id ? { ...c, enrolled: true } : c
    );
    await StorageService.saveCourses(updatedCourses);
    setIsEnrolled(true);

    Alert.alert(
      '✅ Inscrição Confirmada!',
      `Você foi inscrito com sucesso no curso "${course.title}"!\n\n🎯 O que você ganha:\n• Acesso vitalício ao conteúdo\n• ${course.modules} módulos interativos\n• Certificado de conclusão\n• Suporte do instrutor\n• Materiais complementares\n\nPronto para começar?`,
      [
        { text: 'Depois', style: 'cancel' },
        {
          text: '🚀 Iniciar Agora',
          onPress: handleStartCourse,
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.icon}>{course.icon}</Text>
        <Text style={styles.title}>{course.title}</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{course.level}</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>📝 Descrição</Text>
        <Text style={styles.description}>{course.description}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>ℹ️ Informações do Curso</Text>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>⏱️ Duração:</Text>
          <Text style={styles.infoValue}>{course.duration}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>📚 Módulos:</Text>
          <Text style={styles.infoValue}>{course.modules} módulos</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>🎯 Nível:</Text>
          <Text style={styles.infoValue}>{course.level}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>📂 Categoria:</Text>
          <Text style={styles.infoValue}>{course.category}</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>🎓 O que você vai aprender</Text>
        <View style={styles.topicsList}>
          {course.syllabus && course.syllabus.map((item, index) => (
            <Text key={index} style={styles.topic}>{item}</Text>
          ))}
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>👨‍🏫 Instrutor</Text>
        <Text style={styles.instructor}>{course.instructor || 'Prof. Especialista'}</Text>
        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Text style={styles.statValue}>⭐ {course.rating || '4.8'}</Text>
            <Text style={styles.statLabel}>Avaliação</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statValue}>👥 {course.students || '2000+'}</Text>
            <Text style={styles.statLabel}>Alunos</Text>
          </View>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>🌍 Alinhamento com ODS</Text>
        <Text style={styles.odsText}>
          Este curso está alinhado com os seguintes Objetivos de Desenvolvimento Sustentável da ONU:
        </Text>
        <View style={styles.odsList}>
          <Text style={styles.odsItem}>🎓 ODS 4 - Educação de Qualidade</Text>
          <Text style={styles.odsItem}>💼 ODS 8 - Trabalho Decente</Text>
          <Text style={styles.odsItem}>🏭 ODS 9 - Indústria e Inovação</Text>
        </View>
      </View>

      <View style={styles.buttonContainer}>
        {isEnrolled && (
          <View style={styles.enrolledBadge}>
            <Text style={styles.enrolledText}>✓ Você está inscrito neste curso</Text>
          </View>
        )}
        
        <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
          <TouchableOpacity
            style={[styles.button, styles.primaryButton]}
            onPress={handleStartCourse}
          >
            <Text style={styles.buttonText}>🚀 Iniciar Curso</Text>
          </TouchableOpacity>
        </Animated.View>

        {!isEnrolled && (
          <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
            <TouchableOpacity
              style={[styles.button, styles.secondaryButton]}
              onPress={handleEnroll}
            >
              <Text style={[styles.buttonText, styles.secondaryButtonText]}>
                ✅ Inscrever-se Agora
              </Text>
            </TouchableOpacity>
          </Animated.View>
        )}
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Desenvolvido por Vinicius e Gustavo
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    alignItems: 'center',
    padding: 32,
    backgroundColor: colors.cardBackground,
    borderBottomWidth: 2,
    borderBottomColor: colors.primary,
  },
  icon: {
    fontSize: 80,
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
    textAlign: 'center',
    marginBottom: 12,
  },
  badge: {
    backgroundColor: colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  badgeText: {
    color: colors.text,
    fontWeight: 'bold',
    fontSize: 14,
  },
  card: {
    backgroundColor: colors.cardBackground,
    margin: 16,
    marginBottom: 8,
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    color: colors.textSecondary,
    lineHeight: 24,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  infoLabel: {
    fontSize: 16,
    color: colors.textSecondary,
  },
  infoValue: {
    fontSize: 16,
    color: colors.text,
    fontWeight: '600',
  },
  topicsList: {
    gap: 12,
  },
  topic: {
    fontSize: 16,
    color: colors.text,
    lineHeight: 24,
  },
  odsText: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 12,
    lineHeight: 20,
  },
  odsList: {
    gap: 8,
  },
  odsItem: {
    fontSize: 14,
    color: colors.text,
    paddingVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: colors.inputBackground,
    borderRadius: 8,
  },
  instructor: {
    fontSize: 18,
    color: colors.text,
    fontWeight: '600',
    marginBottom: 16,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 20,
  },
  stat: {
    flex: 1,
    backgroundColor: colors.inputBackground,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  buttonContainer: {
    padding: 16,
    gap: 12,
  },
  enrolledBadge: {
    backgroundColor: colors.primary,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 8,
  },
  enrolledText: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '600',
  },
  button: {
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
  },
  primaryButton: {
    backgroundColor: colors.primary,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: colors.secondary,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
  },
  secondaryButtonText: {
    color: colors.secondary,
  },
  footer: {
    alignItems: 'center',
    padding: 20,
    marginTop: 16,
  },
  footerText: {
    color: colors.textSecondary,
    fontSize: 14,
  },
});
