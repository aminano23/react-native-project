import React, { useState } from "react";
import { View, Text, Button, StyleSheet } from "react-native";

type StudentInfoProps = {
  name: string;
  age: number;
};

export default function StudentInfo({ name, age }: StudentInfoProps) {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Name: {name}</Text>
      <Text style={styles.text}>Age: {age}</Text>

      <Text style={styles.text}>Button clicked: {count} times</Text>

      <Button
        title="Click me"
        onPress={() => setCount(count + 1)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    padding: 10,
    backgroundColor: "#222",
  },
  text: {
    color: "white",
    fontSize: 18,
    marginBottom: 5,
  },
});
