import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Platform,
  Linking,
} from 'react-native';
import colors from '../styles/colors';

export default function AboutScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.logo}>📚</Text>
        <Text style={styles.title}>SkillUpPlus 2030+</Text>
        <Text style={styles.subtitle}>Requalificação Profissional</Text>
        <Text style={styles.version}>Versão 1.0.0</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>🎯 Nossa Missão</Text>
        <Text style={styles.cardText}>
          Promover a requalificação profissional através de cursos de qualidade,
          preparando indivíduos para os desafios do mercado de trabalho moderno
          e contribuindo para o desenvolvimento sustentável.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>🌍 Alinhamento com ODS</Text>
        <Text style={styles.cardText}>
          Este projeto está alinhado com os Objetivos de Desenvolvimento
          Sustentável da ONU:
        </Text>
        <View style={styles.odsList}>
          <Text style={styles.odsItem}>🎓 ODS 4 - Educação de Qualidade</Text>
          <Text style={styles.odsItem}>💼 ODS 8 - Trabalho Decente</Text>
          <Text style={styles.odsItem}>🏭 ODS 9 - Indústria e Inovação</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>👥 Equipe de Desenvolvimento</Text>
        <View style={styles.teamMember}>
          <Text style={styles.memberIcon}>👨‍💻</Text>
          <View>
            <Text style={styles.memberName}>Vinicius</Text>
            <Text style={styles.memberRole}>Desenvolvedor Full Stack</Text>
          </View>
        </View>
        <View style={styles.teamMember}>
          <Text style={styles.memberIcon}>👨‍💻</Text>
          <View>
            <Text style={styles.memberName}>Gustavo</Text>
            <Text style={styles.memberRole}>Desenvolvedor Full Stack</Text>
          </View>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>🏫 Instituição</Text>
        <Text style={styles.cardText}>
          <Text style={styles.bold}>FIAP</Text> - Faculdade de Informática e Administração Paulista
        </Text>
        <Text style={styles.cardText}>
          Global Solution 2025.2
        </Text>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          © 2025 SkillUpPlus 2030+
        </Text>
        <Text style={styles.footerSubtext}>
          Todos os direitos reservados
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
  content: {
    padding: 16,
    paddingTop: Platform.OS === 'web' ? 16 : 16,
    paddingBottom: 32,
  },
  header: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  logo: {
    fontSize: 80,
    marginBottom: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    marginBottom: 8,
  },
  version: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 8,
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
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 12,
  },
  cardText: {
    fontSize: 15,
    color: colors.textSecondary,
    lineHeight: 24,
    marginBottom: 8,
  },
  bold: {
    fontWeight: 'bold',
    color: colors.text,
  },
  odsList: {
    marginTop: 12,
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
  teamMember: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  memberIcon: {
    fontSize: 40,
    marginRight: 16,
  },
  memberName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 4,
  },
  memberRole: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  footer: {
    alignItems: 'center',
    marginTop: 32,
    paddingTop: 32,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  footerText: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  footerSubtext: {
    fontSize: 12,
    color: colors.textSecondary,
  },
});
