import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";

export default function HomeScreen() {
  const [tasks, setTasks] = useState<any[]>([]);

  const loadTasks = async () => {
    try {
      const storedTasks = await AsyncStorage.getItem("tasks");

      if (storedTasks) {
        setTasks(JSON.parse(storedTasks));
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>NexTask 🚀</Text>

      <Text style={styles.subText}>
        Manage your daily productivity
      </Text>

      <View style={styles.progressCard}>
        <Text style={styles.progressTitle}>
          Total Tasks
        </Text>

        <Text style={styles.progressNumber}>
          {tasks.length}
        </Text>
      </View>

      <Text style={styles.sectionTitle}>
        Your Tasks
      </Text>

      {tasks.map((task, index) => (
        <View key={index} style={styles.taskCard}>
          <Text style={styles.taskTitle}>
            {task.title}
          </Text>

          <Text style={styles.taskTime}>
            {task.time}
          </Text>
        </View>
      ))}

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => router.push("/addTask")}
      >
        <Text style={styles.addButtonText}>+</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020817",
    padding: 24,
  },

  heading: {
    color: "#FFFFFF",
    fontSize: 38,
    fontWeight: "bold",
    marginTop: 50,
  },

  subText: {
    color: "#94A3B8",
    fontSize: 18,
    marginTop: 10,
    marginBottom: 30,
  },

  progressCard: {
    backgroundColor: "#1E293B",
    borderRadius: 24,
    padding: 24,
    marginBottom: 30,
  },

  progressTitle: {
    color: "#CBD5E1",
    fontSize: 18,
  },

  progressNumber: {
    color: "#3B82F6",
    fontSize: 58,
    fontWeight: "bold",
    marginTop: 10,
  },

  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },

  taskCard: {
    backgroundColor: "#1E293B",
    borderRadius: 20,
    padding: 20,
    marginBottom: 18,
  },

  taskTitle: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "600",
  },

  taskTime: {
    color: "#94A3B8",
    marginTop: 8,
  },

  addButton: {
    backgroundColor: "#3B82F6",
    width: 75,
    height: 75,
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "flex-end",
    marginTop: 20,
    marginBottom: 40,
  },

  addButtonText: {
    color: "#FFFFFF",
    fontSize: 40,
  },
});