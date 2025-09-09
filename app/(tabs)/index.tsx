// import { Image } from 'expo-image';
// import { Platform, StyleSheet } from 'react-native';

// import { HelloWave } from '@/components/HelloWave';
// import ParallaxScrollView from '@/components/ParallaxScrollView';
// import { ThemedText } from '@/components/ThemedText';
// import { ThemedView } from '@/components/ThemedView';

// export default function HomeScreen() {
//   return (
//     <ParallaxScrollView
//       headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
//       headerImage={
//         <Image
//           source={require('@/assets/images/partial-react-logo.png')}
//           style={styles.reactLogo}
//         />
//       }>
//       <ThemedView style={styles.titleContainer}>
//         <ThemedText type="title">Welcome!</ThemedText>
//         <HelloWave />
//       </ThemedView>
//       <ThemedView style={styles.stepContainer}>
//         <ThemedText type="subtitle">Step 1: Try it</ThemedText>
//         <ThemedText>
//           Edit <ThemedText type="defaultSemiBold">app/(tabs)/index.tsx</ThemedText> to see changes.
//           Press{' '}
//           <ThemedText type="defaultSemiBold">
//             {Platform.select({
//               ios: 'cmd + d',
//               android: 'cmd + m',
//               web: 'F12',
//             })}
//           </ThemedText>{' '}
//           to open developer tools.
//         </ThemedText>
//       </ThemedView>
//       <ThemedView style={styles.stepContainer}>
//         <ThemedText type="subtitle">Step 2: Explore</ThemedText>
//         <ThemedText>
//           {`Tap the Explore tab to learn more about what's included in this starter app.`}
//         </ThemedText>
//       </ThemedView>
//       <ThemedView style={styles.stepContainer}>
//         <ThemedText type="subtitle">Step 3: Get a fresh start</ThemedText>
//         <ThemedText>
//           {`When you're ready, run `}
//           <ThemedText type="defaultSemiBold">npm run reset-project</ThemedText> to get a fresh{' '}
//           <ThemedText type="defaultSemiBold">app</ThemedText> directory. This will move the current{' '}
//           <ThemedText type="defaultSemiBold">app</ThemedText> to{' '}
//           <ThemedText type="defaultSemiBold">app-example</ThemedText>.
//         </ThemedText>
//       </ThemedView>
//     </ParallaxScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   titleContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 8,
//   },
//   stepContainer: {
//     gap: 8,
//     marginBottom: 8,
//   },
//   reactLogo: {
//     height: 178,
//     width: 290,
//     bottom: 0,
//     left: 0,
//     position: 'absolute',
//   },
// });
import React, { useState } from "react";
import { SafeAreaView, View, Text, TextInput, Button, FlatList, StyleSheet, TouchableOpacity } from "react-native";

// Mock AI summarizer function
const summarizeFeedback = (feedbacks) => {
  if (feedbacks.length === 0) return "No feedback yet.";
  if (feedbacks.length === 1) return "1 feedback collected.";
  return `Collected ${feedbacks.length} feedbacks. Students are mostly ${feedbacks.some(f => f.includes("good")) ? "positive" : "mixed"}.`;
};

export default function App() {
  const [feedback, setFeedback] = useState("");
  const [feedbackList, setFeedbackList] = useState([]);
  const [summary, setSummary] = useState("No feedback yet.");

  const addFeedback = () => {
    if (feedback.trim() === "") return;
    const newList = [...feedbackList, feedback];
    setFeedbackList(newList);
    setFeedback("");
    setSummary(summarizeFeedback(newList));
  };

  const deleteFeedback = (index) => {
    const newList = feedbackList.filter((_, i) => i !== index);
    setFeedbackList(newList);
    setSummary(summarizeFeedback(newList));
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Iron Lady Feedback App</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter your feedback"
        value={feedback}
        onChangeText={setFeedback}
      />
      <Button title="Submit Feedback" onPress={addFeedback} color="#b31e5b" />

      <Text style={styles.subHeader}>All Feedback</Text>
      <FlatList
        data={feedbackList}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item, index }) => (
          <View style={styles.feedbackItem}>
            <Text style={{ flex: 1 }}>{item}</Text>
            <TouchableOpacity onPress={() => deleteFeedback(index)}>
              <Text style={styles.delete}>Delete</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      <Text style={styles.subHeader}>AI Summary</Text>
      <Text style={styles.summary}>{summary}</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f6f4f8" },
  header: { fontSize: 22, fontWeight: "bold", marginBottom: 16, color: "#b31e5b", textAlign: "center" },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 10, marginBottom: 12, backgroundColor: "#fff" },
  subHeader: { fontSize: 18, fontWeight: "600", marginTop: 20, marginBottom: 8 },
  feedbackItem: { flexDirection: "row", alignItems: "center", backgroundColor: "#fff", padding: 10, borderRadius: 6, marginBottom: 8, borderWidth: 1, borderColor: "#eee" },
  delete: { color: "red", marginLeft: 10 },
  summary: { fontSize: 16, backgroundColor: "#fff", padding: 10, borderRadius: 8, borderWidth: 1, borderColor: "#ddd" }
});
