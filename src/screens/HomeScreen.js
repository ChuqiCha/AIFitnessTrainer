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
import * as Progress from 'react-native-progress';

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const todayWorkout = {
    name: 'Upper Body Strength',
    duration: '45 min',
    difficulty: 'Intermediate',
    exercises: 8,
  };

  const weeklyStats = {
    workoutsCompleted: 4,
    totalWorkouts: 6,
    caloriesBurned: 1200,
    totalTime: '3h 20m',
  };

  const quickActions = [
    { title: 'Start Workout', icon: 'play-arrow', color: '#00d4aa', screen: 'WorkoutDetail' },
    { title: 'My Workouts', icon: 'fitness-center', color: '#ff6b6b', screen: 'Workouts' },
    { title: 'Add Workout', icon: 'add', color: '#4ecdc4', screen: 'AddWorkout' },
    { title: 'Profile', icon: 'person', color: '#45b7d1', screen: 'Profile' },
  ];

  const aiRecommendations = [
    'Based on your progress, try increasing weights by 5%',
    'Your cardio endurance is improving! Add 5 more minutes',
    'Great job on consistency! You\'re 2 weeks ahead of schedule',
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Welcome Section */}
      <LinearGradient
        colors={['#1a1a1a', '#2d2d2d']}
        style={styles.welcomeSection}
      >
        <Text style={styles.welcomeText}>Welcome back!</Text>
        <Text style={styles.dateText}>{new Date().toLocaleDateString('en-US', { 
          weekday: 'long', 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric' 
        })}</Text>
      </LinearGradient>

      {/* Today's Workout */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Today's Workout</Text>
        <TouchableOpacity 
          style={styles.workoutCard}
          onPress={() => navigation.navigate('WorkoutDetail')}
        >
          <LinearGradient
            colors={['#00d4aa', '#00a8cc']}
            style={styles.workoutGradient}
          >
            <View style={styles.workoutHeader}>
              <Text style={styles.workoutName}>{todayWorkout.name}</Text>
              <Icon name="arrow-forward" size={24} color="#fff" />
            </View>
            <View style={styles.workoutDetails}>
              <View style={styles.workoutDetail}>
                <Icon name="schedule" size={16} color="#fff" />
                <Text style={styles.workoutDetailText}>{todayWorkout.duration}</Text>
              </View>
              <View style={styles.workoutDetail}>
                <Icon name="trending-up" size={16} color="#fff" />
                <Text style={styles.workoutDetailText}>{todayWorkout.difficulty}</Text>
              </View>
              <View style={styles.workoutDetail}>
                <Icon name="fitness-center" size={16} color="#fff" />
                <Text style={styles.workoutDetailText}>{todayWorkout.exercises} exercises</Text>
              </View>
            </View>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      {/* Weekly Progress */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Weekly Progress</Text>
        <View style={styles.progressCard}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressTitle}>Workouts Completed</Text>
            <Text style={styles.progressValue}>{weeklyStats.workoutsCompleted}/{weeklyStats.totalWorkouts}</Text>
          </View>
          <Progress.Bar 
            progress={weeklyStats.workoutsCompleted / weeklyStats.totalWorkouts} 
            width={width - 60} 
            height={8} 
            color="#00d4aa" 
            unfilledColor="#333"
            borderWidth={0}
            borderRadius={4}
          />
          
          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <Icon name="local-fire-department" size={24} color="#ff6b6b" />
              <Text style={styles.statValue}>{weeklyStats.caloriesBurned}</Text>
              <Text style={styles.statLabel}>Calories</Text>
            </View>
            <View style={styles.statItem}>
              <Icon name="schedule" size={24} color="#4ecdc4" />
              <Text style={styles.statValue}>{weeklyStats.totalTime}</Text>
              <Text style={styles.statLabel}>Time</Text>
            </View>
          </View>
        </View>
      </View>

      {/* AI Recommendations */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>AI Recommendations</Text>
        <View style={styles.recommendationsCard}>
          <View style={styles.aiHeader}>
            <Icon name="psychology" size={24} color="#00d4aa" />
            <Text style={styles.aiTitle}>Your AI Coach</Text>
          </View>
          {aiRecommendations.map((rec, index) => (
            <View key={index} style={styles.recommendationItem}>
              <Icon name="lightbulb" size={16} color="#ffd93d" />
              <Text style={styles.recommendationText}>{rec}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionsGrid}>
          {quickActions.map((action, index) => (
            <TouchableOpacity
              key={index}
              style={styles.actionCard}
              onPress={() => navigation.navigate(action.screen)}
            >
              <View style={[styles.actionIcon, { backgroundColor: action.color }]}>
                <Icon name={action.icon} size={24} color="#fff" />
              </View>
              <Text style={styles.actionTitle}>{action.title}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  welcomeSection: {
    padding: 20,
    marginBottom: 20,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  dateText: {
    fontSize: 16,
    color: '#ccc',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 15,
  },
  workoutCard: {
    borderRadius: 15,
    overflow: 'hidden',
  },
  workoutGradient: {
    padding: 20,
  },
  workoutHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  workoutName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  workoutDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  workoutDetail: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  workoutDetailText: {
    color: '#fff',
    marginLeft: 5,
    fontSize: 14,
  },
  progressCard: {
    backgroundColor: '#2d2d2d',
    borderRadius: 15,
    padding: 20,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  progressTitle: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '600',
  },
  progressValue: {
    fontSize: 16,
    color: '#00d4aa',
    fontWeight: 'bold',
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 5,
  },
  statLabel: {
    fontSize: 12,
    color: '#ccc',
    marginTop: 2,
  },
  recommendationsCard: {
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
  recommendationItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  recommendationText: {
    color: '#ccc',
    marginLeft: 10,
    flex: 1,
    lineHeight: 20,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionCard: {
    width: (width - 60) / 2,
    backgroundColor: '#2d2d2d',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    marginBottom: 15,
  },
  actionIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  actionTitle: {
    fontSize: 14,
    color: '#fff',
    textAlign: 'center',
    fontWeight: '600',
  },
});

export default HomeScreen;
