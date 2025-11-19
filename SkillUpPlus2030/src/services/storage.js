import AsyncStorage from '@react-native-async-storage/async-storage';

export const StorageService = {
  async saveUser(user) {
    try {
      await AsyncStorage.setItem('@user', JSON.stringify(user));
      return true;
    } catch (error) {
      console.error('Erro ao salvar usuário:', error);
      return false;
    }
  },

  async getUser() {
    try {
      const user = await AsyncStorage.getItem('@user');
      return user ? JSON.parse(user) : null;
    } catch (error) {
      console.error('Erro ao obter usuário:', error);
      return null;
    }
  },

  async saveProgress(progress) {
    try {
      await AsyncStorage.setItem('@progress', JSON.stringify(progress));
      return true;
    } catch (error) {
      console.error('Erro ao salvar progresso:', error);
      return false;
    }
  },

  async getProgress() {
    try {
      const progress = await AsyncStorage.getItem('@progress');
      return progress ? JSON.parse(progress) : { completed: 0, total: 100 };
    } catch (error) {
      console.error('Erro ao obter progresso:', error);
      return { completed: 0, total: 100 };
    }
  },

  async saveCourses(courses) {
    try {
      await AsyncStorage.setItem('@courses', JSON.stringify(courses));
      return true;
    } catch (error) {
      console.error('Erro ao salvar cursos:', error);
      return false;
    }
  },

  async getCourses() {
    try {
      const courses = await AsyncStorage.getItem('@courses');
      return courses ? JSON.parse(courses) : [];
    } catch (error) {
      console.error('Erro ao obter cursos:', error);
      return [];
    }
  },

  async clearAll() {
    try {
      await AsyncStorage.clear();
      return true;
    } catch (error) {
      console.error('Erro ao limpar dados:', error);
      return false;
    }
  },

  async logout() {
    try {
      await AsyncStorage.removeItem('@user');
      return true;
    } catch (error) {
      console.error('Erro ao fazer logout:', error);
      return false;
    }
  }
};
