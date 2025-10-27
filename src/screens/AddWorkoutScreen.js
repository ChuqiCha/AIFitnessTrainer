import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';

const AddWorkoutScreen = ({ navigation }) => {
  const [workoutName, setWorkoutName] = useState('');
  const [workoutDescription, setWorkoutDescription] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Strength');
  const [selectedDifficulty, setSelectedDifficulty] = useState('Intermediate');
  const [exercises, setExercises] = useState([]);
  const [newExercise, setNewExercise] = useState({
    name: '',
    sets: '',
    reps: '',
    rest: '',
    description: '',
  });

  const categories = ['Strength', 'Cardio', 'HIIT', 'Yoga', 'Flexibility'];
  const difficulties = ['Beginner', 'Intermediate', 'Advanced'];

  const addExercise = () => {
    if (!newExercise.name || !newExercise.sets || !newExercise.reps) {
      Alert.alert('Error', 'Please fill in exercise name, sets, and reps');
      return;
    }

    setExercises([...exercises, { ...newExercise, id: Date.now() }]);
    setNewExercise({
      name: '',
      sets: '',
      reps: '',
      rest: '',
      description: '',
    });
  };

  const removeExercise = (id) => {
    setExercises(exercises.filter(exercise => exercise.id !== id));
  };

  const saveWorkout = () => {
    if (!workoutName || exercises.length === 0) {
      Alert.alert('Error', 'Please add a workout name and at least one exercise');
      return;
    }

    const workout = {
      name: workoutName,
      description: workoutDescription,
      category: selectedCategory,
      difficulty: selectedDifficulty,
      exercises: exercises,
      duration: 'Custom',
      calories: exercises.length * 40, // Estimated calories
    };

    Alert.alert(
      'Workout Saved',
      'Your custom workout has been saved successfully!',
      [
        { text: 'OK', onPress: () => navigation.navigate('Workouts') }
      ]
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <LinearGradient
        colors={['#1a1a1a', '#2d2d2d']}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Create Custom Workout</Text>
        <Text style={styles.headerSubtitle}>Build your personalized workout</Text>
      </LinearGradient>

      {/* Workout Details */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Workout Details</Text>
        
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Workout Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter workout name"
            placeholderTextColor="#666"
            value={workoutName}
            onChangeText={setWorkoutName}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Description (Optional)</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Describe your workout"
            placeholderTextColor="#666"
            value={workoutDescription}
            onChangeText={setWorkoutDescription}
            multiline
            numberOfLines={3}
          />
        </View>

        <View style={styles.row}>
          <View style={styles.halfInput}>
            <Text style={styles.inputLabel}>Category</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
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
        </View>

        <View style={styles.row}>
          <View style={styles.halfInput}>
            <Text style={styles.inputLabel}>Difficulty</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {difficulties.map((difficulty) => (
                <TouchableOpacity
                  key={difficulty}
                  style={[
                    styles.difficultyButton,
                    selectedDifficulty === difficulty && styles.selectedDifficultyButton
                  ]}
                  onPress={() => setSelectedDifficulty(difficulty)}
                >
                  <Text style={[
                    styles.difficultyButtonText,
                    selectedDifficulty === difficulty && styles.selectedDifficultyButtonText
                  ]}>
                    {difficulty}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </View>

      {/* Add Exercise */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Add Exercise</Text>
        
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Exercise Name</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., Push-ups"
            placeholderTextColor="#666"
            value={newExercise.name}
            onChangeText={(text) => setNewExercise({...newExercise, name: text})}
          />
        </View>

        <View style={styles.row}>
          <View style={styles.quarterInput}>
            <Text style={styles.inputLabel}>Sets</Text>
            <TextInput
              style={styles.input}
              placeholder="3"
              placeholderTextColor="#666"
              value={newExercise.sets}
              onChangeText={(text) => setNewExercise({...newExercise, sets: text})}
              keyboardType="numeric"
            />
          </View>
          <View style={styles.quarterInput}>
            <Text style={styles.inputLabel}>Reps</Text>
            <TextInput
              style={styles.input}
              placeholder="12"
              placeholderTextColor="#666"
              value={newExercise.reps}
              onChangeText={(text) => setNewExercise({...newExercise, reps: text})}
              keyboardType="numeric"
            />
          </View>
          <View style={styles.quarterInput}>
            <Text style={styles.inputLabel}>Rest</Text>
            <TextInput
              style={styles.input}
              placeholder="60s"
              placeholderTextColor="#666"
              value={newExercise.rest}
              onChangeText={(text) => setNewExercise({...newExercise, rest: text})}
            />
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Description (Optional)</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Exercise instructions"
            placeholderTextColor="#666"
            value={newExercise.description}
            onChangeText={(text) => setNewExercise({...newExercise, description: text})}
            multiline
            numberOfLines={2}
          />
        </View>

        <TouchableOpacity style={styles.addExerciseButton} onPress={addExercise}>
          <Icon name="add" size={20} color="#fff" />
          <Text style={styles.addExerciseButtonText}>Add Exercise</Text>
        </TouchableOpacity>
      </View>

      {/* Exercises List */}
      {exercises.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Exercises ({exercises.length})</Text>
          {exercises.map((exercise, index) => (
            <View key={exercise.id} style={styles.exerciseCard}>
              <View style={styles.exerciseHeader}>
                <View style={styles.exerciseNumber}>
                  <Text style={styles.exerciseNumberText}>{index + 1}</Text>
                </View>
                <View style={styles.exerciseInfo}>
                  <Text style={styles.exerciseName}>{exercise.name}</Text>
                  <Text style={styles.exerciseDetails}>
                    {exercise.sets} sets × {exercise.reps} reps
                    {exercise.rest && ` • ${exercise.rest} rest`}
                  </Text>
                  {exercise.description && (
                    <Text style={styles.exerciseDescription}>{exercise.description}</Text>
                  )}
                </View>
                <TouchableOpacity onPress={() => removeExercise(exercise.id)}>
                  <Icon name="delete" size={20} color="#ff6b6b" />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      )}

      {/* Save Button */}
      <View style={styles.saveSection}>
        <TouchableOpacity style={styles.saveButton} onPress={saveWorkout}>
          <LinearGradient
            colors={['#00d4aa', '#00a8cc']}
            style={styles.saveButtonGradient}
          >
            <Icon name="save" size={20} color="#fff" />
            <Text style={styles.saveButtonText}>Save Workout</Text>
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
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 15,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    color: '#fff',
    marginBottom: 8,
    fontWeight: '600',
  },
  input: {
    backgroundColor: '#2d2d2d',
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 12,
    color: '#fff',
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#333',
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  row: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  halfInput: {
    flex: 1,
  },
  quarterInput: {
    flex: 1,
    marginRight: 10,
  },
  categoryButton: {
    backgroundColor: '#2d2d2d',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 15,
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
  difficultyButton: {
    backgroundColor: '#2d2d2d',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 15,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#333',
  },
  selectedDifficultyButton: {
    backgroundColor: '#ffd93d',
    borderColor: '#ffd93d',
  },
  difficultyButtonText: {
    color: '#ccc',
    fontSize: 14,
    fontWeight: '600',
  },
  selectedDifficultyButtonText: {
    color: '#000',
  },
  addExerciseButton: {
    backgroundColor: '#00d4aa',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 15,
    borderRadius: 12,
  },
  addExerciseButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  exerciseCard: {
    backgroundColor: '#2d2d2d',
    borderRadius: 15,
    padding: 15,
    marginBottom: 10,
  },
  exerciseHeader: {
    flexDirection: 'row',
    alignItems: 'center',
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
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  exerciseDetails: {
    fontSize: 14,
    color: '#ccc',
    marginBottom: 4,
  },
  exerciseDescription: {
    fontSize: 12,
    color: '#999',
    fontStyle: 'italic',
  },
  saveSection: {
    padding: 20,
    paddingBottom: 30,
  },
  saveButton: {
    borderRadius: 15,
    overflow: 'hidden',
  },
  saveButtonGradient: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 18,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
  },
});

export default AddWorkoutScreen;
