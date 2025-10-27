import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';

const { width } = Dimensions.get('window');

const WorkoutsScreen = ({ navigation }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Strength', 'Cardio', 'HIIT', 'Yoga', 'Beginner'];

  const workouts = [
    {
      id: 1,
      name: 'Upper Body Strength',
      category: 'Strength',
      duration: '45 min',
      difficulty: 'Intermediate',
      calories: 320,
      exercises: 8,
      image: '💪',
      description: 'Build upper body strength with compound movements',
    },
    {
      id: 2,
      name: 'HIIT Cardio Blast',
      category: 'HIIT',
      duration: '30 min',
      difficulty: 'Advanced',
      calories: 450,
      exercises: 6,
      image: '🔥',
      description: 'High-intensity interval training for maximum fat burn',
    },
    {
      id: 3,
      name: 'Morning Yoga Flow',
      category: 'Yoga',
      duration: '25 min',
      difficulty: 'Beginner',
      calories: 150,
      exercises: 12,
      image: '🧘',
      description: 'Gentle yoga flow to start your day',
    },
    {
      id: 4,
      name: 'Lower Body Power',
      category: 'Strength',
      duration: '40 min',
      difficulty: 'Intermediate',
      calories: 280,
      exercises: 6,
      image: '🦵',
      description: 'Target your legs and glutes with powerful movements',
    },
    {
      id: 5,
      name: 'Core Crusher',
      category: 'Strength',
      duration: '20 min',
      difficulty: 'Beginner',
      calories: 180,
      exercises: 8,
      image: '💪',
      description: 'Strengthen your core with targeted exercises',
    },
    {
      id: 6,
      name: 'Cardio Endurance',
      category: 'Cardio',
      duration: '35 min',
      difficulty: 'Intermediate',
      calories: 380,
      exercises: 5,
      image: '🏃',
      description: 'Build cardiovascular endurance',
    },
  ];

  const filteredWorkouts = selectedCategory === 'All' 
    ? workouts 
    : workouts.filter(workout => workout.category === selectedCategory);

  const getDifficultyColor = (difficulty) => {
    switch (difficulty.toLowerCase()) {
      case 'beginner': return '#4ecdc4';
      case 'intermediate': return '#ffd93d';
      case 'advanced': return '#ff6b6b';
      default: return '#00d4aa';
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <LinearGradient
        colors={['#1a1a1a', '#2d2d2d']}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>My Workouts</Text>
        <Text style={styles.headerSubtitle}>Choose your next challenge</Text>
      </LinearGradient>

      {/* Category Filter */}
      <View style={styles.categoriesSection}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesContainer}
        >
          {categories.map((category) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryButton,
                selectedCategory === category && styles.selectedCategoryButton
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text style={[
                styles.categoryButtonText,
                selectedCategory === category && styles.selectedCategoryButtonText
              ]}>
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Workouts Grid */}
      <View style={styles.workoutsSection}>
        {filteredWorkouts.map((workout) => (
          <TouchableOpacity
            key={workout.id}
            style={styles.workoutCard}
            onPress={() => navigation.navigate('WorkoutDetail', { workout })}
          >
            <View style={styles.workoutHeader}>
              <Text style={styles.workoutEmoji}>{workout.image}</Text>
              <View style={styles.workoutInfo}>
                <Text style={styles.workoutName}>{workout.name}</Text>
                <Text style={styles.workoutDescription}>{workout.description}</Text>
              </View>
              <Icon name="arrow-forward" size={20} color="#666" />
            </View>

            <View style={styles.workoutStats}>
              <View style={styles.workoutStat}>
                <Icon name="schedule" size={16} color="#666" />
                <Text style={styles.workoutStatText}>{workout.duration}</Text>
              </View>
              <View style={styles.workoutStat}>
                <Icon name="trending-up" size={16} color="#666" />
                <Text style={styles.workoutStatText}>{workout.difficulty}</Text>
              </View>
              <View style={styles.workoutStat}>
                <Icon name="local-fire-department" size={16} color="#666" />
                <Text style={styles.workoutStatText}>{workout.calories} cal</Text>
              </View>
              <View style={styles.workoutStat}>
                <Icon name="fitness-center" size={16} color="#666" />
                <Text style={styles.workoutStatText}>{workout.exercises} exercises</Text>
              </View>
            </View>

            <View style={styles.workoutFooter}>
              <View style={[styles.difficultyBadge, { backgroundColor: getDifficultyColor(workout.difficulty) }]}>
                <Text style={styles.difficultyText}>{workout.difficulty}</Text>
              </View>
              <View style={styles.categoryBadge}>
                <Text style={styles.categoryText}>{workout.category}</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* Add Workout Button */}
      <View style={styles.addWorkoutSection}>
        <TouchableOpacity 
          style={styles.addWorkoutButton}
          onPress={() => navigation.navigate('AddWorkout')}
        >
          <LinearGradient
            colors={['#00d4aa', '#00a8cc']}
            style={styles.addWorkoutGradient}
          >
            <Icon name="add" size={24} color="#fff" />
            <Text style={styles.addWorkoutText}>Add Custom Workout</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  header: {
    padding: 25,
    paddingTop: 15,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#ccc',
  },
  categoriesSection: {
    paddingVertical: 20,
  },
  categoriesContainer: {
    paddingHorizontal: 20,
  },
  categoryButton: {
    backgroundColor: '#2d2d2d',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#333',
  },
  selectedCategoryButton: {
    backgroundColor: '#00d4aa',
    borderColor: '#00d4aa',
  },
  categoryButtonText: {
    color: '#ccc',
    fontSize: 14,
    fontWeight: '600',
  },
  selectedCategoryButtonText: {
    color: '#fff',
  },
  workoutsSection: {
    paddingHorizontal: 20,
  },
  workoutCard: {
    backgroundColor: '#2d2d2d',
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
  },
  workoutHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  workoutEmoji: {
    fontSize: 30,
    marginRight: 15,
  },
  workoutInfo: {
    flex: 1,
  },
  workoutName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  workoutDescription: {
    fontSize: 14,
    color: '#ccc',
    lineHeight: 18,
  },
  workoutStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  workoutStat: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  workoutStatText: {
    color: '#666',
    fontSize: 12,
    marginLeft: 4,
  },
  workoutFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  difficultyBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  difficultyText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  categoryBadge: {
    backgroundColor: '#333',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  categoryText: {
    color: '#ccc',
    fontSize: 12,
    fontWeight: '600',
  },
  addWorkoutSection: {
    padding: 20,
    paddingBottom: 30,
  },
  addWorkoutButton: {
    borderRadius: 15,
    overflow: 'hidden',
  },
  addWorkoutGradient: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 18,
  },
  addWorkoutText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
  },
});

export default WorkoutsScreen;
