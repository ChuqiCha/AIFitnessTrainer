import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';

const WorkoutDetailScreen = ({ navigation }) => {
  const [workout] = useState({
    name: 'Upper Body Strength',
    duration: '45 min',
    difficulty: 'Intermediate',
    calories: 320,
    exercises: [
      {
        id: 1,
        name: 'Push-ups',
        sets: 3,
        reps: '12-15',
        rest: '60s',
        description: 'Standard push-ups for chest and triceps',
      },
      {
        id: 2,
        name: 'Pull-ups',
        sets: 3,
        reps: '8-10',
        rest: '90s',
        description: 'Pull-ups for back and biceps',
      },
      {
        id: 3,
        name: 'Dumbbell Press',
        sets: 4,
        reps: '10-12',
        rest: '90s',
        description: 'Chest press with dumbbells',
      },
      {
        id: 4,
        name: 'Bent-over Rows',
        sets: 3,
        reps: '12-15',
        rest: '60s',
        description: 'Back rows with dumbbells',
      },
      {
        id: 5,
        name: 'Shoulder Press',
        sets: 3,
        reps: '10-12',
        rest: '60s',
        description: 'Overhead shoulder press',
      },
      {
        id: 6,
        name: 'Bicep Curls',
        sets: 3,
        reps: '12-15',
        rest: '45s',
        description: 'Bicep curls with dumbbells',
      },
      {
        id: 7,
        name: 'Tricep Dips',
        sets: 3,
        reps: '10-12',
        rest: '60s',
        description: 'Tricep dips on bench or floor',
      },
      {
        id: 8,
        name: 'Plank',
        sets: 3,
        reps: '30-45s',
        rest: '60s',
        description: 'Core strengthening plank hold',
      },
    ],
  });

  const handleStartWorkout = () => {
    Alert.alert(
      'Start Workout',
      'Are you ready to begin your workout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Start', 
          onPress: () => navigation.navigate('WorkoutInProgress', { workout })
        },
      ]
    );
  };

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
      {/* Workout Header */}
      <LinearGradient
        colors={['#00d4aa', '#00a8cc']}
        style={styles.header}
      >
        <Text style={styles.workoutName}>{workout.name}</Text>
        <View style={styles.workoutStats}>
          <View style={styles.statItem}>
            <Icon name="schedule" size={20} color="#fff" />
            <Text style={styles.statText}>{workout.duration}</Text>
          </View>
          <View style={styles.statItem}>
            <Icon name="trending-up" size={20} color="#fff" />
            <Text style={styles.statText}>{workout.difficulty}</Text>
          </View>
          <View style={styles.statItem}>
            <Icon name="local-fire-department" size={20} color="#fff" />
            <Text style={styles.statText}>{workout.calories} cal</Text>
          </View>
        </View>
      </LinearGradient>

      {/* Workout Info */}
      <View style={styles.infoSection}>
        <View style={styles.infoCard}>
          <Icon name="info" size={24} color="#00d4aa" />
          <View style={styles.infoContent}>
            <Text style={styles.infoTitle}>Workout Overview</Text>
            <Text style={styles.infoText}>
              This upper body strength workout targets your chest, back, shoulders, arms, and core. 
              Perfect for building muscle and improving overall upper body strength.
            </Text>
          </View>
        </View>
      </View>

      {/* Exercises List */}
      <View style={styles.exercisesSection}>
        <Text style={styles.sectionTitle}>Exercises ({workout.exercises.length})</Text>
        {workout.exercises.map((exercise, index) => (
          <View key={exercise.id} style={styles.exerciseCard}>
            <View style={styles.exerciseHeader}>
              <View style={styles.exerciseNumber}>
                <Text style={styles.exerciseNumberText}>{index + 1}</Text>
              </View>
              <View style={styles.exerciseInfo}>
                <Text style={styles.exerciseName}>{exercise.name}</Text>
                <Text style={styles.exerciseDescription}>{exercise.description}</Text>
              </View>
            </View>
            
            <View style={styles.exerciseDetails}>
              <View style={styles.detailItem}>
                <Icon name="repeat" size={16} color="#666" />
                <Text style={styles.detailText}>{exercise.sets} sets × {exercise.reps} reps</Text>
              </View>
              <View style={styles.detailItem}>
                <Icon name="timer" size={16} color="#666" />
                <Text style={styles.detailText}>{exercise.rest} rest</Text>
              </View>
            </View>
          </View>
        ))}
      </View>

      {/* Start Button */}
      <View style={styles.startSection}>
        <TouchableOpacity style={styles.startButton} onPress={handleStartWorkout}>
          <LinearGradient
            colors={['#00d4aa', '#00a8cc']}
            style={styles.startButtonGradient}
          >
            <Icon name="play-arrow" size={24} color="#fff" />
            <Text style={styles.startButtonText}>Start Workout</Text>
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
    marginBottom: 20,
  },
  workoutName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 15,
    textAlign: 'center',
  },
  workoutStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statText: {
    color: '#fff',
    fontSize: 14,
    marginTop: 5,
    fontWeight: '600',
  },
  infoSection: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  infoCard: {
    backgroundColor: '#2d2d2d',
    borderRadius: 15,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  infoContent: {
    flex: 1,
    marginLeft: 15,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#ccc',
    lineHeight: 20,
  },
  exercisesSection: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 15,
  },
  exerciseCard: {
    backgroundColor: '#2d2d2d',
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
  },
  exerciseHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  exerciseNumber: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#00d4aa',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  exerciseNumberText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  exerciseInfo: {
    flex: 1,
  },
  exerciseName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  exerciseDescription: {
    fontSize: 14,
    color: '#ccc',
    lineHeight: 18,
  },
  exerciseDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailText: {
    color: '#666',
    fontSize: 14,
    marginLeft: 5,
  },
  startSection: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  startButton: {
    borderRadius: 15,
    overflow: 'hidden',
  },
  startButtonGradient: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 18,
  },
  startButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
  },
});

export default WorkoutDetailScreen;
