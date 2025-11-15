// ============================================================
// 📝 Assignment 1
// ============================================================
//
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function App() {
  const [key, setKey] = useState("");
  const [value, setValue] = useState("");
  const [fetchedValue, setFetchedValue] = useState("");

  const storeData = async () => {
    try {
      if (!key || !value) {
        Alert.alert("⚠️ Missing Input", "Please enter both key and value!");
        return;
      }
      await AsyncStorage.setItem(key, value);
      Alert.alert("✅ Success", `Data stored for key: "${key}"`);
      setKey("");
      setValue("");
    } catch (error) {
      Alert.alert("❌ Error", "Failed to store data");
      console.error(error);
    }
  };

  const fetchData = async () => {
    try {
      if (!key) {
        Alert.alert("⚠️ Missing Input", "Please enter a key to fetch data!");
        return;
      }
      const result = await AsyncStorage.getItem(key);
      if (result !== null) {
        setFetchedValue(result);
      } else {
        Alert.alert("ℹ️ Not Found", `No data found for key: "${key}"`);
        setFetchedValue("");
      }
    } catch (error) {
      Alert.alert("❌ Error", "Failed to fetch data");
      console.error(error);
    }
  };

  const removeData = async () => {
    try {
      if (!key) {
        Alert.alert("⚠️ Missing Input", "Please enter a key to remove data!");
        return;
      }
      await AsyncStorage.removeItem(key);
      Alert.alert("🗑️ Success", `Data removed for key: "${key}"`);
      setFetchedValue("");
    } catch (error) {
      Alert.alert("❌ Error", "Failed to remove data");
      console.error(error);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.heading}>💾 AsyncStorage App (Expo)</Text>

        <Text style={styles.label}>Enter Key:</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. userToken"
          placeholderTextColor="#999"
          value={key}
          onChangeText={setKey}
        />

        <Text style={styles.label}>Enter Value:</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. 12345"
          placeholderTextColor="#999"
          value={value}
          onChangeText={setValue}
        />

        <TouchableOpacity style={styles.storeButton} onPress={storeData}>
          <Text style={styles.buttonText}>Store Data</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.fetchButton} onPress={fetchData}>
          <Text style={styles.buttonText}>Fetch Data</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.removeButton} onPress={removeData}>
          <Text style={styles.buttonText}>Remove Data</Text>
        </TouchableOpacity>

        {fetchedValue ? (
          <View style={styles.resultBox}>
            <Text style={styles.resultLabel}>Fetched Value:</Text>
            <Text style={styles.resultValue}>{fetchedValue}</Text>
          </View>
        ) : null}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fef6f9",
  },
  scroll: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 25,
  },
  heading: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    color: "#e91e63",
    marginBottom: 25,
  },
  label: {
    fontSize: 16,
    color: "#444",
    marginBottom: 5,
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    color: "#333",
    marginBottom: 10,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  storeButton: {
    backgroundColor: "#e91e63",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },
  fetchButton: {
    backgroundColor: "#2196F3",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },
  removeButton: {
    backgroundColor: "#f44336",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
  resultBox: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginTop: 25,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  resultLabel: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 5,
  },
  resultValue: {
    fontSize: 16,
    color: "green",
  },
});
