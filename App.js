import React, { useState } from 'react';
import { StyleSheet, View, Text, FlatList, SafeAreaView } from 'react-native';
import { CheckBox, Input, Button } from '@rneui/themed';

export default function App() {
  const [tasks, setTasks] = useState([
    { key: '1', description: 'Walk the dog', completed: false },
    { key: '2', description: 'Make my bed', completed: true },
    { key: '3', description: 'Shave', completed: false },
  ]);

  const [newTask, setNewTask] = useState('');

  const toggleTask = (key) => {
    setTasks(tasks.map(task =>
      task.key === key ? { ...task, completed: !task.completed } : task
    ));
  };

  const addTask = () => {
    if (newTask.trim() === '') return;

    setTasks([
      ...tasks,
      {
        key: Date.now().toString(),
        description: newTask,
        completed: false
      }
    ]);

    setNewTask('');
  };

  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <CheckBox
        checked={item.completed}
        onPress={() => toggleTask(item.key)}
      />

      <Text style={item.completed ? styles.done : styles.text}>
        {item.description}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>journal task list app thing</Text>
    <View style={styles.row}>
      <Input
        placeholder="task name..."
        value={newTask}
        onChangeText={setNewTask}
        containerStyle={{ width: '70%', textAlign: 'center' }}
      />

      <Button title="add!" onPress={addTask}/>
    </View>
      <FlatList
        data={tasks}
        renderItem={renderItem}
        keyExtractor={(item) => item.key}
        
      />

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 28,
    textAlign: 'center',
    marginBottom: 20,
    paddingBottom: 10,
    paddingTop: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'black',
  },
  container: {
    flex: 1,
    padding: 20,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  text: {
    fontSize: 18,
  },
  done: {
    fontSize: 18,
    textDecorationLine: 'line-through',
  },
  row: {
  flexDirection: 'row',
  alignItems: 'center',
}
});