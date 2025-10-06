import React from "react";
import { StyleSheet, Text, View } from "react-native";

type TodoItemProps = {
  text: string;
};

const TodoItem: React.FC<TodoItemProps> = ({ text }) => {
  return (
    <View style={styles.item}>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  item: {
    backgroundColor: "#E3F2FD",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
    color: "#1565C0",
  },
});

export default TodoItem;
