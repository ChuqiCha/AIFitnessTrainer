import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';

const { width } = Dimensions.get('window');

const ProfileScreen = ({ navigation }) => {
  const [user] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    joinDate: 'January 2024',
    totalWorkouts: 45,
    totalHours: 32,
    caloriesBurned: 12500,
    streak: 7,
  });

  const [achievements] = useState([
    { title: 'First Workout', icon: 'emoji-events', earned: true },
    { title: 'Week Warrior', icon: 'local-fire-department', earned: true },
    { title: 'Month Master', icon: 'trending-up', earned: false },
    { title: 'Consistency King', icon: 'schedule', earned: true },
  ]);

  const [settings] = useState([
    { title: 'Personal Information', icon: 'person', screen: 'PersonalInfo' },
    { title: 'Workout Preferences', icon: 'fitness-center', screen: 'WorkoutPrefs' },
    { title: 'Notifications', icon: 'notifications', screen: 'Notifications' },
    { title: 'Privacy & Security', icon: 'security', screen: 'Privacy' },
    { title: 'Help & Support', icon: 'help', screen: 'Help' },
    { title: 'About', icon: 'info', screen: 'About' },
  ]);

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Logout', 
          onPress: () => navigation.navigate('Login')
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Profile Header */}
      <LinearGradient
        colors={['#00d4aa', '#00a8cc']}
        style={styles.profileHeader}
      >
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{user.name.charAt(0)}</Text>
          </View>
        </View>
        <Text style={styles.userName}>{user.name}</Text>
        <Text style={styles.userEmail}>{user.email}</Text>
        <Text style={styles.joinDate}>Member since {user.joinDate}</Text>
      </LinearGradient>

      {/* Stats Overview */}
      <View style={styles.statsSection}>
        <Text style={styles.sectionTitle}>Your Progress</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Icon name="fitness-center" size={24} color="#00d4aa" />
            <Text style={styles.statValue}>{user.totalWorkouts}</Text>
            <Text style={styles.statLabel}>Workouts</Text>
          </View>
          <View style={styles.statCard}>
            <Icon name="schedule" size={24} color="#4ecdc4" />
            <Text style={styles.statValue}>{user.totalHours}h</Text>
            <Text style={styles.statLabel}>Total Time</Text>
          </View>
          <View style={styles.statCard}>
            <Icon name="local-fire-department" size={24} color="#ff6b6b" />
            <Text style={styles.statValue}>{user.caloriesBurned.toLocaleString()}</Text>
            <Text style={styles.statLabel}>Calories</Text>
          </View>
          <View style={styles.statCard}>
            <Icon name="trending-up" size={24} color="#ffd93d" />
            <Text style={styles.statValue}>{user.streak}</Text>
            <Text style={styles.statLabel}>Day Streak</Text>
          </View>
        </View>
      </View>

      {/* Achievements */}
      <View style={styles.achievementsSection}>
        <Text style={styles.sectionTitle}>Achievements</Text>
        <View style={styles.achievementsGrid}>
          {achievements.map((achievement, index) => (
            <View key={index} style={styles.achievementCard}>
              <View style={[
                styles.achievementIcon,
                { backgroundColor: achievement.earned ? '#00d4aa' : '#333' }
              ]}>
                <Icon name={achievement.icon} size={20} color="#fff" />
              </View>
              <Text style={[
                styles.achievementTitle,
                { color: achievement.earned ? '#fff' : '#666' }
              ]}>
                {achievement.title}
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* AI Coach Section */}
      <View style={styles.aiSection}>
        <Text style={styles.sectionTitle}>Your AI Coach</Text>
        <View style={styles.aiCard}>
          <View style={styles.aiHeader}>
            <Icon name="psychology" size={24} color="#00d4aa" />
            <Text style={styles.aiTitle}>Coach AI</Text>
          </View>
          <Text style={styles.aiMessage}>
            "Great job on your consistency! You're on a {user.streak}-day streak. 
            Keep pushing yourself and you'll reach your goals faster than expected."
          </Text>
          <TouchableOpacity style={styles.aiButton}>
            <Text style={styles.aiButtonText}>Chat with AI Coach</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Settings */}
      <View style={styles.settingsSection}>
        <Text style={styles.sectionTitle}>Settings</Text>
        {settings.map((setting, index) => (
          <TouchableOpacity key={index} style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <Icon name={setting.icon} size={20} color="#666" />
              <Text style={styles.settingTitle}>{setting.title}</Text>
            </View>
            <Icon name="arrow-forward" size={16} color="#666" />
          </TouchableOpacity>
        ))}
      </View>

      {/* Logout Button */}
      <View style={styles.logoutSection}>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Icon name="logout" size={20} color="#ff6b6b" />
          <Text style={styles.logoutButtonText}>Logout</Text>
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
  profileHeader: {
    padding: 30,
    alignItems: 'center',
  },
  avatarContainer: {
    marginBottom: 15,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  userEmail: {
    fontSize: 16,
    color: '#fff',
    opacity: 0.9,
    marginBottom: 5,
  },
  joinDate: {
    fontSize: 14,
    color: '#fff',
    opacity: 0.7,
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
  achievementsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  achievementCard: {
    width: (width - 60) / 2,
    backgroundColor: '#2d2d2d',
    borderRadius: 15,
    padding: 15,
    alignItems: 'center',
    marginBottom: 15,
  },
  achievementIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  achievementTitle: {
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
  },
  aiSection: {
    padding: 20,
  },
  aiCard: {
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
  aiMessage: {
    fontSize: 14,
    color: '#ccc',
    lineHeight: 20,
    marginBottom: 15,
    fontStyle: 'italic',
  },
  aiButton: {
    backgroundColor: '#00d4aa',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  aiButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  settingsSection: {
    padding: 20,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#2d2d2d',
    borderRadius: 12,
    padding: 20,
    marginBottom: 10,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingTitle: {
    fontSize: 16,
    color: '#fff',
    marginLeft: 15,
  },
  logoutSection: {
    padding: 20,
    paddingBottom: 30,
  },
  logoutButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#2d2d2d',
    borderRadius: 15,
    paddingVertical: 18,
    borderWidth: 1,
    borderColor: '#ff6b6b',
  },
  logoutButtonText: {
    color: '#ff6b6b',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
});

export default ProfileScreen;
