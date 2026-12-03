/**
 * Reproducer: on Android, the Escape key dismisses a <Modal> natively
 * without calling onRequestClose, so JS still has visible === true.
 *
 * 1. Tap "Open the Modal".
 * 2. Press Back: "onRequestClose" is logged and visible becomes false.
 * 3. Open the Modal again and press Escape
 *    (`adb shell input keyevent KEYCODE_ESCAPE`): the Modal disappears,
 *    nothing is logged, and visible stays true.
 *
 * @format
 */

import React, { useState } from 'react';
import {
  Button,
  Modal,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

function App() {
  const [visible, setVisible] = useState(false);
  const [log, setLog] = useState<string[]>([]);

  const addLog = (line: string) => {
    console.log(line);
    setLog(old => [...old, `${old.length + 1}. ${line}`]);
  };

  const status = (
    <Text style={styles.status} testID="visible-status">
      visible: {String(visible)}
    </Text>
  );

  const logView = (
    <View style={styles.log}>
      <Text style={styles.logTitle}>Log:</Text>
      {log.length === 0 ? <Text>(empty)</Text> : null}
      {log.map(line => (
        <Text key={line}>{line}</Text>
      ))}
    </View>
  );

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.title}>Modal + Escape reproducer</Text>
          {status}
          <Button
            title="Open the Modal (visible = true)"
            onPress={() => setVisible(true)}
          />
          <Button
            title="Set visible = false"
            onPress={() => setVisible(false)}
          />
          {logView}
        </ScrollView>
        <Modal
          visible={visible}
          onRequestClose={() => {
            addLog('onRequestClose');
            setVisible(false);
          }}
        >
          <SafeAreaView style={styles.modal}>
            <Text style={styles.title}>Inside the Modal</Text>
            {status}
            <Text>Press Back or Escape.</Text>
            {logView}
          </SafeAreaView>
        </Modal>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
    gap: 12,
  },
  modal: {
    flex: 1,
    padding: 16,
    gap: 12,
    backgroundColor: '#fde68a',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  status: {
    fontSize: 20,
  },
  log: {
    gap: 4,
  },
  logTitle: {
    fontWeight: 'bold',
  },
});

export default App;
