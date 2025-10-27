import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';

// Simple Login Screen Component
const LoginScreen = ({ onLogin }) => {
  const handleLogin = () => {
    Alert.alert('Login', 'Welcome to AI Fitness Trainer!', [
      { text: 'OK', onPress: onLogin }
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Text style={styles.logo}>💪</Text>
        <Text style={styles.title}>AI Fitness Trainer</Text>
        <Text style={styles.subtitle}>Your Personal AI Coach</Text>
      </View>
      
      <View style={styles.featuresContainer}>
        <Text style={styles.featuresTitle}>AI-Powered Features</Text>
        <View style={styles.featureItem}>
          <Text style={styles.featureIcon}>🧠</Text>
          <Text style={styles.featureText}>Smart Workout Plans</Text>
        </View>
        <View style={styles.featureItem}>
          <Text style={styles.featureIcon}>📊</Text>
          <Text style={styles.featureText}>Progress Tracking</Text>
        </View>
        <View style={styles.featureItem}>
          <Text style={styles.featureIcon}>📅</Text>
          <Text style={styles.featureText}>Personalized Schedule</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
        <Text style={styles.loginButtonText}>Login</Text>
      </TouchableOpacity>
    </View>
  );
};

// Simple Home Screen Component
const HomeScreen = ({ onLogout }) => {
  const handleStartWorkout = () => {
    Alert.alert('Workout', 'Starting your workout!', [
      { text: 'OK' }
    ]);
  };

  const handleViewWorkouts = () => {
    Alert.alert('Workouts', 'Browse your workout library!', [
      { text: 'OK' }
    ]);
  };

  const handleProfile = () => {
    Alert.alert('Profile', 'View your profile and stats!', [
      { text: 'OK' }
    ]);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.welcomeText}>Welcome back!</Text>
        <Text style={styles.dateText}>{new Date().toLocaleDateString()}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Today's Workout</Text>
        <TouchableOpacity style={styles.workoutCard} onPress={handleStartWorkout}>
          <Text style={styles.workoutName}>Upper Body Strength</Text>
          <Text style={styles.workoutDetails}>45 min • Intermediate • 8 exercises</Text>
          <Text style={styles.workoutArrow}>→</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionsGrid}>
          <TouchableOpacity style={styles.actionCard} onPress={handleStartWorkout}>
            <Text style={styles.actionIcon}>🏃‍♂️</Text>
            <Text style={styles.actionText}>Start Workout</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionCard} onPress={handleViewWorkouts}>
            <Text style={styles.actionIcon}>💪</Text>
            <Text style={styles.actionText}>My Workouts</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionCard} onPress={handleProfile}>
            <Text style={styles.actionIcon}>👤</Text>
            <Text style={styles.actionText}>Profile</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionCard} onPress={onLogout}>
            <Text style={styles.actionIcon}>🚪</Text>
            <Text style={styles.actionText}>Logout</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>AI Recommendations</Text>
        <View style={styles.aiCard}>
          <Text style={styles.aiIcon}>🤖</Text>
          <Text style={styles.aiText}>
            "Great job on your consistency! You're on a 7-day streak. 
            Keep pushing yourself and you'll reach your goals faster than expected."
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};

// Main App Component
export default function App() {
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  return (
    <View style={styles.appContainer}>
      {isLoggedIn ? (
        <HomeScreen onLogout={handleLogout} />
      ) : (
        <LoginScreen onLogin={handleLogin} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
    padding: 20,
  },
  logoContainer: {
    alignItems: 'center',
    marginTop: 100,
    marginBottom: 50,
  },
  logo: {
    fontSize: 80,
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#00d4aa',
    textAlign: 'center',
  },
  featuresContainer: {
    marginBottom: 50,
  },
  featuresTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 20,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    justifyContent: 'center',
  },
  featureIcon: {
    fontSize: 20,
    marginRight: 10,
  },
  featureText: {
    color: '#ccc',
    fontSize: 16,
  },
  loginButton: {
    backgroundColor: '#00d4aa',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  header: {
    padding: 20,
    backgroundColor: '#2d2d2d',
    borderRadius: 15,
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
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 15,
  },
  workoutCard: {
    backgroundColor: '#2d2d2d',
    borderRadius: 15,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  workoutName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    flex: 1,
  },
  workoutDetails: {
    fontSize: 14,
    color: '#ccc',
    marginRight: 10,
  },
  workoutArrow: {
    fontSize: 20,
    color: '#00d4aa',
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionCard: {
    width: '48%',
    backgroundColor: '#2d2d2d',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    marginBottom: 15,
  },
  actionIcon: {
    fontSize: 30,
    marginBottom: 10,
  },
  actionText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  aiCard: {
    backgroundColor: '#2d2d2d',
    borderRadius: 15,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  aiIcon: {
    fontSize: 24,
    marginRight: 15,
  },
  aiText: {
    flex: 1,
    color: '#ccc',
    fontSize: 14,
    lineHeight: 20,
    fontStyle: 'italic',
  },
});
