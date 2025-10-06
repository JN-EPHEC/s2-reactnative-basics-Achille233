import React from "react";
import { StyleSheet, Text, View } from "react-native";
import TodoItem from "../../components/ui/TodoItem";

export default function IndexScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Todo List</Text>

      <TodoItem text="League of legends" />
      <TodoItem text="Minecraft" />
      <TodoItem text="BF6" />
      <TodoItem text="Farcry 4" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },
});
