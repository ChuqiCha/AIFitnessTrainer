import React from 'react';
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

const WorkoutSummaryScreen = ({ navigation, route }) => {
  const { workout, completedExercises } = route.params;
  
  const workoutStats = {
    duration: '42 min',
    caloriesBurned: 320,
    exercisesCompleted: completedExercises.length,
    totalExercises: workout.exercises.length,
    setsCompleted: workout.exercises.reduce((total, exercise) => total + exercise.sets, 0),
  };

  const achievements = [
    { title: 'Workout Complete!', icon: 'emoji-events', color: '#ffd93d' },
    { title: 'Consistency Streak', icon: 'local-fire-department', color: '#ff6b6b' },
    { title: 'Personal Best', icon: 'trending-up', color: '#00d4aa' },
  ];

  const handleBackToHome = () => {
    navigation.navigate('Home');
  };

  const handleStartNewWorkout = () => {
    navigation.navigate('Workouts');
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Success Header */}
      <LinearGradient
        colors={['#00d4aa', '#00a8cc']}
        style={styles.successHeader}
      >
        <Icon name="check-circle" size={80} color="#fff" />
        <Text style={styles.successTitle}>Workout Complete!</Text>
        <Text style={styles.successSubtitle}>Great job on finishing your workout</Text>
      </LinearGradient>

      {/* Workout Stats */}
      <View style={styles.statsSection}>
        <Text style={styles.sectionTitle}>Workout Summary</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Icon name="schedule" size={24} color="#00d4aa" />
            <Text style={styles.statValue}>{workoutStats.duration}</Text>
            <Text style={styles.statLabel}>Duration</Text>
          </View>
          <View style={styles.statCard}>
            <Icon name="local-fire-department" size={24} color="#ff6b6b" />
            <Text style={styles.statValue}>{workoutStats.caloriesBurned}</Text>
            <Text style={styles.statLabel}>Calories</Text>
          </View>
          <View style={styles.statCard}>
            <Icon name="fitness-center" size={24} color="#4ecdc4" />
            <Text style={styles.statValue}>{workoutStats.exercisesCompleted}</Text>
            <Text style={styles.statLabel}>Exercises</Text>
          </View>
          <View style={styles.statCard}>
            <Icon name="repeat" size={24} color="#45b7d1" />
            <Text style={styles.statValue}>{workoutStats.setsCompleted}</Text>
            <Text style={styles.statLabel}>Sets</Text>
          </View>
        </View>
      </View>

      {/* Achievements */}
      <View style={styles.achievementsSection}>
        <Text style={styles.sectionTitle}>Achievements Unlocked</Text>
        {achievements.map((achievement, index) => (
          <View key={index} style={styles.achievementCard}>
            <View style={[styles.achievementIcon, { backgroundColor: achievement.color }]}>
              <Icon name={achievement.icon} size={24} color="#fff" />
            </View>
            <Text style={styles.achievementTitle}>{achievement.title}</Text>
          </View>
        ))}
      </View>

      {/* Exercise Breakdown */}
      <View style={styles.exercisesSection}>
        <Text style={styles.sectionTitle}>Exercises Completed</Text>
        {workout.exercises.map((exercise, index) => (
          <View key={exercise.id} style={styles.exerciseItem}>
            <View style={styles.exerciseInfo}>
              <View style={styles.exerciseNumber}>
                <Text style={styles.exerciseNumberText}>{index + 1}</Text>
              </View>
              <View style={styles.exerciseDetails}>
                <Text style={styles.exerciseName}>{exercise.name}</Text>
                <Text style={styles.exerciseSets}>{exercise.sets} sets × {exercise.reps}</Text>
              </View>
            </View>
            <Icon 
              name={completedExercises.includes(index) ? "check-circle" : "radio-button-unchecked"} 
              size={24} 
              color={completedExercises.includes(index) ? "#00d4aa" : "#666"} 
            />
          </View>
        ))}
      </View>

      {/* AI Feedback */}
      <View style={styles.feedbackSection}>
        <Text style={styles.sectionTitle}>AI Coach Feedback</Text>
        <View style={styles.feedbackCard}>
          <View style={styles.aiHeader}>
            <Icon name="psychology" size={24} color="#00d4aa" />
            <Text style={styles.aiTitle}>Your AI Coach</Text>
          </View>
          <Text style={styles.feedbackText}>
            Excellent work! You completed all exercises with great form. 
            Your strength is improving - consider increasing weights by 5% next time. 
            Keep up the consistency!
          </Text>
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionsSection}>
        <TouchableOpacity style={styles.primaryButton} onPress={handleBackToHome}>
          <LinearGradient
            colors={['#00d4aa', '#00a8cc']}
            style={styles.primaryButtonGradient}
          >
            <Icon name="home" size={20} color="#fff" />
            <Text style={styles.primaryButtonText}>Back to Home</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryButton} onPress={handleStartNewWorkout}>
          <Icon name="fitness-center" size={20} color="#00d4aa" />
          <Text style={styles.secondaryButtonText}>Start New Workout</Text>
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
  successHeader: {
    padding: 40,
    alignItems: 'center',
  },
  successTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 15,
    marginBottom: 8,
  },
  successSubtitle: {
    fontSize: 16,
    color: '#fff',
    opacity: 0.9,
  },
  statsSection: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 15,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    width: (width - 60) / 2,
    backgroundColor: '#2d2d2d',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    marginBottom: 15,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 8,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#ccc',
  },
  achievementsSection: {
    padding: 20,
  },
  achievementCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2d2d2d',
    borderRadius: 15,
    padding: 20,
    marginBottom: 10,
  },
  achievementIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  achievementTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  exercisesSection: {
    padding: 20,
  },
  exerciseItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#2d2d2d',
    borderRadius: 15,
    padding: 20,
    marginBottom: 10,
  },
  exerciseInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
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
  exerciseDetails: {
    flex: 1,
  },
  exerciseName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 2,
  },
  exerciseSets: {
    fontSize: 14,
    color: '#ccc',
  },
  feedbackSection: {
    padding: 20,
  },
  feedbackCard: {
    backgroundColor: '#2d2d2d',
    borderRadius: 15,
    padding: 20,
  },
  aiHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  aiTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginLeft: 10,
  },
  feedbackText: {
    fontSize: 14,
    color: '#ccc',
    lineHeight: 20,
  },
  actionsSection: {
    padding: 20,
    paddingBottom: 30,
  },
  primaryButton: {
    borderRadius: 15,
    overflow: 'hidden',
    marginBottom: 15,
  },
  primaryButtonGradient: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 18,
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  secondaryButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#2d2d2d',
    borderRadius: 15,
    paddingVertical: 18,
    borderWidth: 1,
    borderColor: '#00d4aa',
  },
  secondaryButtonText: {
    color: '#00d4aa',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 10,
  },
});

export default WorkoutSummaryScreen;
