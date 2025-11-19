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
import { StorageService } from '../services/storage';
import { coursesData, categories } from '../utils/coursesData';
import colors from '../styles/colors';
import CourseCard from '../components/CourseCard';
import CategoryPicker from '../components/CategoryPicker';

export default function HomeScreen({ navigation }) {
  const [user, setUser] = useState(null);
  const [courses, setCourses] = useState(coursesData);
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const [filteredCourses, setFilteredCourses] = useState(coursesData);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  useEffect(() => {
    loadUserData();
    loadCourses();
  }, []);

  useEffect(() => {
    filterCourses();
  }, [selectedCategory, courses]);

  const loadUserData = async () => {
    const userData = await StorageService.getUser();
    if (userData) {
      const displayName = userData.email ? userData.email.split('@')[0] : 'Usuário';
      setUser({ ...userData, name: displayName });
    }
  };

  const loadCourses = async () => {
    const savedCourses = await StorageService.getCourses();
    if (savedCourses && savedCourses.length > 0) {
      setCourses(savedCourses);
    }
  };

  const filterCourses = () => {
    if (selectedCategory === 'Todas') {
      setFilteredCourses(courses);
    } else {
      const filtered = courses.filter(
        (course) => course.category === selectedCategory
      );
      setFilteredCourses(filtered);
    }
  };

  const handleStartCourse = async (course) => {
    Alert.alert(
      'Iniciar Curso',
      `Deseja iniciar o curso "${course.title}"?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Iniciar',
          onPress: async () => {
            const updatedCourses = courses.map((c) =>
              c.id === course.id ? { ...c, completed: true } : c
            );
            setCourses(updatedCourses);
            await StorageService.saveCourses(updatedCourses);
            
            Alert.alert('Sucesso!', `Curso "${course.title}" iniciado!`);
          },
        },
      ]
    );
  };

  const handleViewDetails = (course) => {
    navigation.navigate('CourseDetails', { course });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.welcomeText}>
          Olá, {user?.name || 'Usuário'}! 👋
        </Text>
        <Text style={styles.headerSubtitle}>
          Explore cursos e desenvolva novas habilidades
        </Text>
      </View>

      <View style={[styles.filterSection, isFilterOpen && styles.filterSectionOpen]}>
        <View style={styles.filterContainer}>
          <Text style={styles.filterLabel}>📂 Área de Interesse:</Text>
          <CategoryPicker
            selectedValue={selectedCategory}
            onValueChange={(value) => setSelectedCategory(value)}
            onOpenChange={(open) => setIsFilterOpen(open)}
          />
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Text style={styles.sectionTitle}>
          📚 Cursos Disponíveis ({filteredCourses.length})
        </Text>

        {filteredCourses.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
            onStart={() => handleStartCourse(course)}
            onViewDetails={() => handleViewDetails(course)}
          />
        ))}


        {filteredCourses.length === 0 && (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              Nenhum curso encontrado nesta categoria
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    padding: 20,
    paddingTop: Platform.OS === 'web' ? 16 : 50,
    backgroundColor: colors.cardBackground,
    borderBottomWidth: 2,
    borderBottomColor: colors.primary,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  filterSection: {
    backgroundColor: colors.cardBackground,
    zIndex: 100,
  },
  filterSectionOpen: {
    paddingBottom: 280,
  },
  filterContainer: {
    padding: 16,
    backgroundColor: colors.cardBackground,
    marginTop: 8,
  },
  filterLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 8,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 16,
  },
  emptyContainer: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});
