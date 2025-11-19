import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Platform,
} from 'react-native';
import { CommonActions } from '@react-navigation/native';
import { StorageService } from '../services/storage';
import colors from '../styles/colors';
import ProgressBar from '../components/ProgressBar';

export default function ProfileScreen({ navigation }) {
  const [user, setUser] = useState(null);
  const [progress, setProgress] = useState({ completed: 0, total: 100 });
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    const userData = await StorageService.getUser();
    const progressData = await StorageService.getProgress();
    const coursesData = await StorageService.getCourses();

    if (userData) {
      const displayName = userData.email ? userData.email.split('@')[0] : 'Usuário';
      setUser({ ...userData, name: displayName });
    }
    if (progressData) setProgress(progressData);
    if (coursesData) {
      setCourses(coursesData);
      calculateProgress(coursesData);
    }
  };

  const calculateProgress = (coursesData) => {
    const completed = coursesData.filter((c) => c.completed).length;
    const total = coursesData.length || 6;
    const percentage = total > 0 ? (completed / total) * 100 : 0;
    
    const progressData = {
      completed: Math.round(percentage),
      total: 100,
      coursesCompleted: completed,
      totalCourses: total,
    };
    
    setProgress(progressData);
    StorageService.saveProgress(progressData);
  };

  const handleLogout = () => {
    Alert.alert(
      'Sair da Conta',
      'Deseja realmente sair?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Sair',
          style: 'destructive',
          onPress: async () => {
            await StorageService.logout();
            // Navega para o root e reseta completamente a pilha
            navigation.dispatch(
              CommonActions.reset({
                index: 0,
                routes: [{ name: 'Login' }],
              })
            );
          },
        },
      ]
    );
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Data não disponível';
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <Text style={styles.avatar}>👤</Text>
        </View>
        <Text style={styles.name}>{user?.name || 'Usuário'}</Text>
        <Text style={styles.email}>{user?.email || 'email@exemplo.com'}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>📊 Progresso de Aprendizado</Text>
        <View style={styles.progressSection}>
          <ProgressBar
            progress={progress.completed}
            total={progress.total}
            color={colors.primary}
          />
          <Text style={styles.progressText}>
            {progress.completed}% Completo
          </Text>
          <Text style={styles.progressSubtext}>
            {progress.coursesCompleted || 0} de {progress.totalCourses || 6} cursos concluídos
          </Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>📈 Estatísticas</Text>
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{courses.length || 6}</Text>
            <Text style={styles.statLabel}>Cursos Inscritos</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>
              {courses.filter((c) => c.completed).length || 0}
            </Text>
            <Text style={styles.statLabel}>Concluídos</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>
              {courses.reduce((acc, c) => acc + (c.modules || 0), 0)}
            </Text>
            <Text style={styles.statLabel}>Módulos</Text>
          </View>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>ℹ️ Informações da Conta</Text>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>E-mail:</Text>
          <Text style={styles.infoValue}>{user?.email}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Membro desde:</Text>
          <Text style={styles.infoValue}>{formatDate(user?.loginDate)}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Tipo de conta:</Text>
          <Text style={styles.infoValue}>Estudante</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>🎯 ODS - Objetivos de Desenvolvimento</Text>
        <Text style={styles.odsText}>
          Este aplicativo está alinhado com os seguintes ODS da ONU:
        </Text>
        <View style={styles.odsList}>
          <Text style={styles.odsItem}>🎓 ODS 4 - Educação de Qualidade</Text>
          <Text style={styles.odsItem}>💼 ODS 8 - Trabalho Decente</Text>
          <Text style={styles.odsItem}>🏭 ODS 9 - Indústria e Inovação</Text>
          <Text style={styles.odsItem}>🤝 ODS 10 - Redução das Desigualdades</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutButtonText}>🚪 Sair da Conta</Text>
      </TouchableOpacity>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Desenvolvido por Vinicius e Gustavo
        </Text>
        <Text style={styles.footerSubtext}>FIAP - Global Solution 2025.2</Text>
      </View>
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
    paddingVertical: 32,
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.cardBackground,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    borderWidth: 3,
    borderColor: colors.primary,
  },
  avatar: {
    fontSize: 50,
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 4,
  },
  email: {
    fontSize: 16,
    color: colors.textSecondary,
  },
  card: {
    backgroundColor: colors.cardBackground,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 16,
  },
  progressSection: {
    alignItems: 'center',
  },
  progressText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary,
    marginTop: 12,
  },
  progressSubtext: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 4,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.primary,
  },
  statLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 4,
    textAlign: 'center',
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: colors.border,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  infoLabel: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  infoValue: {
    fontSize: 14,
    color: colors.text,
    fontWeight: '600',
  },
  odsText: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 12,
  },
  odsList: {
    gap: 8,
  },
  odsItem: {
    fontSize: 14,
    color: colors.text,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: colors.inputBackground,
    borderRadius: 8,
  },
  logoutButton: {
    backgroundColor: colors.error,
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 16,
  },
  logoutButtonText: {
    color: colors.text,
    fontSize: 16,
    fontWeight: 'bold',
  },
  footer: {
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 8,
  },
  footerText: {
    color: colors.textSecondary,
    fontSize: 14,
    marginBottom: 4,
  },
  footerSubtext: {
    color: colors.textSecondary,
    fontSize: 12,
  },
});
