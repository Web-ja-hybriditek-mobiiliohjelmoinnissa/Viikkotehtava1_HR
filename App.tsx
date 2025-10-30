import { StatusBar } from 'expo-status-bar';
import React, { useState } from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";

export default function App() {
  const [ageText, setAgeText] = useState<string>("");

  const normalized: string = ageText.replace(",", ".").trim();
  const ageNumber: number = Number(normalized);
 const valid: boolean = normalized.length > 0 && !isNaN(ageNumber) && ageNumber > 0;


  const max: number = 220 - (valid ? ageNumber : 0);
  const lower: number = valid ? max * 0.65 : 0;
  const upper: number = valid ? max * 0.85 : 0;

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Heart Rate Limits Calculator</Text>

      <Text style={styles.label}>Enter your age:</Text>
      <TextInput
        style={styles.input}
        keyboardType="number-pad"
        placeholder="age"
        value={ageText}
        onChangeText={setAgeText}
      />

      <Text style={styles.result}>Lower limit: {lower.toFixed(2)} bpm</Text>
      <Text style={styles.result}>Upper limit: {upper.toFixed(2)} bpm</Text>
      <StatusBar style="auto" />
      <></>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, justifyContent: "flex-start" },
  heading: { fontSize: 22, marginTop: 28, marginBottom: 16 },
  label: { marginBottom: 8 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 12,
    width: 160
  },
  result: { marginTop: 12, fontSize: 16 }
});
