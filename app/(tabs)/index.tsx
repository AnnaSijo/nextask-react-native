import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { router } from "expo-router";

export default function HomeScreen() {
  return (
    <View style={styles.container}>

      <Text style={styles.heading}>
        Hello Anna 
      </Text>

      <Text style={styles.subText}>
        Stay productive today
      </Text>

      <View style={styles.progressCard}>
        <Text style={styles.progressTitle}>Today's Progress</Text>

        <Text style={styles.progressNumber}>75%</Text>

        <Text style={styles.progressText}>
          You completed 6 out of 8 tasks
        </Text>
      </View>

      <Text style={styles.taskHeading}>Today's Tasks</Text>

      <View style={styles.taskCard}>
        <View>
          <Text style={styles.taskTitle}>
            UI Design for NexTask
          </Text>

          <Text style={styles.taskTime}>10:00 AM</Text>
        </View>

        <View style={styles.highBadge}>
          <Text style={styles.badgeText}>High</Text>
        </View>
      </View>

      <View style={styles.taskCard}>
        <View>
          <Text style={styles.taskTitle}>
            Complete MongoDB Setup
          </Text>

          <Text style={styles.taskTime}>1:30 PM</Text>
        </View>

        <View style={styles.mediumBadge}>
          <Text style={styles.badgeText}>Medium</Text>
        </View>
      </View>

      <View style={styles.taskCard}>
        <View>
          <Text style={styles.taskTitle}>
            Internship Project Review
          </Text>

          <Text style={styles.taskTime}>5:00 PM</Text>
        </View>
      </View>

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => router.push("/addTask")}
      >
        <Text style={styles.addButtonText}>+</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#071339",
    padding: 25,
  },

  heading: {
    color: "#FFFFFF",
    fontSize: 42,
    fontWeight: "bold",
    marginTop: 40,
  },

  subText: {
    color: "#8A94B8",
    fontSize: 18,
    marginTop: 10,
  },

  progressCard: {
    backgroundColor: "#1B294A",
    borderRadius: 30,
    padding: 30,
    marginTop: 40,
  },

  progressTitle: {
    color: "#D5D9E5",
    fontSize: 18,
  },

  progressNumber: {
    color: "#3B82F6",
    fontSize: 72,
    fontWeight: "bold",
    marginTop: 20,
  },

  progressText: {
    color: "#AAB2CF",
    fontSize: 18,
    marginTop: 15,
  },

  taskHeading: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 40,
    marginBottom: 20,
  },

  taskCard: {
    backgroundColor: "#1B294A",
    borderRadius: 25,
    padding: 25,
    marginBottom: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  taskTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
  },

  taskTime: {
    color: "#8A94B8",
    fontSize: 16,
    marginTop: 10,
  },

  highBadge: {
    backgroundColor: "#EF4444",
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 15,
  },

  mediumBadge: {
    backgroundColor: "#F59E0B",
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 15,
  },

  badgeText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },

  addButton: {
    position: "absolute",
    bottom: 30,
    right: 30,
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#3B82F6",
    justifyContent: "center",
    alignItems: "center",
  },

  addButtonText: {
    color: "#FFFFFF",
    fontSize: 42,
    marginTop: -4,
  },
});