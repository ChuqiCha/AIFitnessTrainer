import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import * as Progress from 'react-native-progress';

const { width } = Dimensions.get('window');

const WorkoutInProgressScreen = ({ navigation, route }) => {
  const { workout } = route.params;
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [currentSet, setCurrentSet] = useState(1);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [isResting, setIsResting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [completedExercises, setCompletedExercises] = useState([]);

  const currentExercise = workout.exercises[currentExerciseIndex];
  const totalExercises = workout.exercises.length;
  const progress = (currentExerciseIndex / totalExercises) * 100;

  useEffect(() => {
    let interval;
    if (timeRemaining > 0 && !isPaused) {
      interval = setInterval(() => {
        setTimeRemaining(timeRemaining - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timeRemaining, isPaused]);

  const startRest = (restTime) => {
    const restSeconds = parseInt(restTime) * 60; // Convert minutes to seconds
    setTimeRemaining(restSeconds);
    setIsResting(true);
  };

  const completeSet = () => {
    if (currentSet < currentExercise.sets) {
      setCurrentSet(currentSet + 1);
      startRest(currentExercise.rest);
    } else {
      // Exercise completed
      setCompletedExercises([...completedExercises, currentExerciseIndex]);
      if (currentExerciseIndex < totalExercises - 1) {
        setCurrentExerciseIndex(currentExerciseIndex + 1);
        setCurrentSet(1);
        startRest(currentExercise.rest);
      } else {
        // Workout completed
        navigation.navigate('WorkoutSummary', { 
          workout, 
          completedExercises: [...completedExercises, currentExerciseIndex] 
        });
      }
    }
  };

  const skipRest = () => {
    setIsResting(false);
    setTimeRemaining(0);
  };

  const togglePause = () => {
    setIsPaused(!isPaused);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleFinishWorkout = () => {
    Alert.alert(
      'Finish Workout',
      'Are you sure you want to finish this workout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Finish', 
          onPress: () => navigation.navigate('WorkoutSummary', { 
            workout, 
            completedExercises 
          })
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      {/* Progress Header */}
      <LinearGradient
        colors={['#1a1a1a', '#2d2d2d']}
        style={styles.progressHeader}
      >
        <View style={styles.progressInfo}>
          <Text style={styles.workoutName}>{workout.name}</Text>
          <Text style={styles.progressText}>
            Exercise {currentExerciseIndex + 1} of {totalExercises}
          </Text>
        </View>
        <Progress.Bar 
          progress={progress / 100} 
          width={width - 40} 
          height={6} 
          color="#00d4aa" 
          unfilledColor="#333"
          borderWidth={0}
          borderRadius={3}
        />
      </LinearGradient>

      {/* Current Exercise */}
      <View style={styles.exerciseSection}>
        <View style={styles.exerciseCard}>
          <View style={styles.exerciseHeader}>
            <Text style={styles.exerciseName}>{currentExercise.name}</Text>
            <Text style={styles.exerciseDescription}>{currentExercise.description}</Text>
          </View>
          
          <View style={styles.setInfo}>
            <Text style={styles.setText}>Set {currentSet} of {currentExercise.sets}</Text>
            <Text style={styles.repsText}>{currentExercise.reps} reps</Text>
          </View>

          {isResting ? (
            <View style={styles.restSection}>
              <Text style={styles.restTitle}>Rest Time</Text>
              <Text style={styles.timerText}>{formatTime(timeRemaining)}</Text>
              <View style={styles.restButtons}>
                <TouchableOpacity style={styles.skipButton} onPress={skipRest}>
                  <Text style={styles.skipButtonText}>Skip Rest</Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <View style={styles.actionSection}>
              <TouchableOpacity style={styles.completeButton} onPress={completeSet}>
                <LinearGradient
                  colors={['#00d4aa', '#00a8cc']}
                  style={styles.completeButtonGradient}
                >
                  <Icon name="check" size={24} color="#fff" />
                  <Text style={styles.completeButtonText}>Complete Set</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>

      {/* Controls */}
      <View style={styles.controlsSection}>
        <TouchableOpacity style={styles.controlButton} onPress={togglePause}>
          <Icon name={isPaused ? "play-arrow" : "pause"} size={24} color="#fff" />
          <Text style={styles.controlButtonText}>{isPaused ? "Resume" : "Pause"}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.finishButton} onPress={handleFinishWorkout}>
          <Icon name="stop" size={24} color="#fff" />
          <Text style={styles.finishButtonText}>Finish Workout</Text>
        </TouchableOpacity>
      </View>

      {/* Exercise List */}
      <View style={styles.exerciseListSection}>
        <Text style={styles.listTitle}>Workout Progress</Text>
        {workout.exercises.map((exercise, index) => (
          <View 
            key={exercise.id} 
            style={[
              styles.exerciseListItem,
              index === currentExerciseIndex && styles.currentExerciseItem,
              completedExercises.includes(index) && styles.completedExerciseItem
            ]}
          >
            <View style={styles.exerciseListItemContent}>
              <Icon 
                name={
                  completedExercises.includes(index) ? "check-circle" : 
                  index === currentExerciseIndex ? "play-circle" : "radio-button-unchecked"
                } 
                size={20} 
                color={
                  completedExercises.includes(index) ? "#00d4aa" : 
                  index === currentExerciseIndex ? "#ffd93d" : "#666"
                } 
              />
              <Text style={[
                styles.exerciseListItemText,
                index === currentExerciseIndex && styles.currentExerciseText,
                completedExercises.includes(index) && styles.completedExerciseText
              ]}>
                {exercise.name}
              </Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  progressHeader: {
    padding: 20,
    paddingTop: 10,
  },
  progressInfo: {
    marginBottom: 15,
  },
  workoutName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  progressText: {
    fontSize: 14,
    color: '#ccc',
  },
  exerciseSection: {
    flex: 1,
    padding: 20,
  },
  exerciseCard: {
    backgroundColor: '#2d2d2d',
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
  },
  exerciseHeader: {
    alignItems: 'center',
    marginBottom: 30,
  },
  exerciseName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
    textAlign: 'center',
  },
  exerciseDescription: {
    fontSize: 16,
    color: '#ccc',
    textAlign: 'center',
    lineHeight: 22,
  },
  setInfo: {
    alignItems: 'center',
    marginBottom: 30,
  },
  setText: {
    fontSize: 18,
    color: '#fff',
    marginBottom: 5,
  },
  repsText: {
    fontSize: 16,
    color: '#00d4aa',
    fontWeight: '600',
  },
  restSection: {
    alignItems: 'center',
  },
  restTitle: {
    fontSize: 18,
    color: '#fff',
    marginBottom: 15,
  },
  timerText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#ffd93d',
    marginBottom: 20,
  },
  restButtons: {
    flexDirection: 'row',
  },
  skipButton: {
    backgroundColor: '#333',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  skipButtonText: {
    color: '#fff',
    fontSize: 16,
  },
  actionSection: {
    width: '100%',
  },
  completeButton: {
    borderRadius: 15,
    overflow: 'hidden',
  },
  completeButtonGradient: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 18,
  },
  completeButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  controlsSection: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#2d2d2d',
    justifyContent: 'space-around',
  },
  controlButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#333',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
  },
  controlButtonText: {
    color: '#fff',
    marginLeft: 8,
    fontSize: 16,
  },
  finishButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ff6b6b',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
  },
  finishButtonText: {
    color: '#fff',
    marginLeft: 8,
    fontSize: 16,
  },
  exerciseListSection: {
    padding: 20,
    backgroundColor: '#1a1a1a',
  },
  listTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 15,
  },
  exerciseListItem: {
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 10,
    marginBottom: 8,
  },
  currentExerciseItem: {
    backgroundColor: '#2d2d2d',
  },
  completedExerciseItem: {
    backgroundColor: '#1a3d1a',
  },
  exerciseListItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  exerciseListItemText: {
    color: '#ccc',
    marginLeft: 12,
    fontSize: 16,
  },
  currentExerciseText: {
    color: '#ffd93d',
    fontWeight: '600',
  },
  completedExerciseText: {
    color: '#00d4aa',
    fontWeight: '600',
  },
});

export default WorkoutInProgressScreen;
