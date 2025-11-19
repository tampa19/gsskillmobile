import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Platform,
} from 'react-native';
import { categories } from '../utils/coursesData';
import colors from '../styles/colors';

export default function CategoryPicker({ selectedValue, onValueChange, onOpenChange }) {
  const [isOpen, setIsOpen] = useState(false);

  const allCategories = [
    { id: 0, name: 'Todas', icon: '📚', color: colors.primary },
    ...categories,
  ];

  const selectedCategory = allCategories.find((cat) => cat.name === selectedValue);

  const toggleOpen = () => {
    const newState = !isOpen;
    setIsOpen(newState);
    if (onOpenChange) {
      onOpenChange(newState);
    }
  };

  const handleSelect = (value) => {
    onValueChange(value);
    setIsOpen(false);
    if (onOpenChange) {
      onOpenChange(false);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.selector}
        onPress={toggleOpen}
      >
        <Text style={styles.selectorText}>
          {selectedCategory?.icon} {selectedCategory?.name || 'Selecione'}
        </Text>
        <Text style={styles.arrow}>{isOpen ? '▲' : '▼'}</Text>
      </TouchableOpacity>

      {isOpen && (
        <View style={styles.dropdown}>
          <ScrollView 
            style={styles.dropdownScroll}
            showsVerticalScrollIndicator={false}
            nestedScrollEnabled={true}
          >
            {allCategories.map((category) => (
              <TouchableOpacity
                key={category.id}
                style={[
                  styles.option,
                  selectedValue === category.name && styles.selectedOption,
                ]}
                onPress={() => handleSelect(category.name)}
              >
                <Text style={styles.optionIcon}>{category.icon}</Text>
                <Text style={styles.optionText}>{category.name}</Text>
                {selectedValue === category.name && (
                  <Text style={styles.checkMark}>✓</Text>
                )}
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    position: 'relative',
    zIndex: 1000,
  },
  selector: {
    backgroundColor: colors.inputBackground,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.border,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  selectorText: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '600',
  },
  arrow: {
    color: colors.primary,
    fontSize: 12,
  },
  dropdown: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    marginTop: 8,
    backgroundColor: colors.cardBackground,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.primary,
    maxHeight: 250,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
    zIndex: 1001,
  },
  dropdownScroll: {
    maxHeight: 250,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  selectedOption: {
    backgroundColor: colors.primary + '20',
  },
  optionIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  optionText: {
    fontSize: 15,
    color: colors.text,
    fontWeight: '500',
    flex: 1,
  },
  checkMark: {
    fontSize: 18,
    color: colors.primary,
    fontWeight: 'bold',
  },
});
