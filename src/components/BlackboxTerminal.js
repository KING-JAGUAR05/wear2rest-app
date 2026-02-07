import React, { useState, useRef } from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

export default function BlackboxTerminal({ navigation, user }) {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState(['Welcome to Blackbox Terminal. Type "help" for commands.']);
  const [isVisible, setIsVisible] = useState(false);
  const scrollViewRef = useRef();

  const commands = {
    help: () => 'Available commands: help, clear, status, scan gear, calculate readiness, navigate [screen], logout',
    clear: () => { setOutput([]); return ''; },
    status: () => `User: ${user ? user.email : 'Not logged in'}\nTerminal active`,
    'scan gear': () => 'Simulating gear scan... Jacket and Boots detected. Medikit and Food not detected.',
    'calculate readiness': () => 'Readiness calculation requires trip data. Please navigate to PackingScreen.',
    navigate: (screen) => {
      if (screen) {
        try {
          navigation.navigate(screen);
          return `Navigating to ${screen}`;
        } catch (error) {
          return `Navigation error: ${error.message}`;
        }
      }
      return 'Usage: navigate [screen name]';
    },
    logout: () => {
      try {
        navigation.navigate('Auth');
        return 'Logging out...';
      } catch (error) {
        return `Logout error: ${error.message}`;
      }
    }
  };

  const executeCommand = (cmd) => {
    const parts = cmd.trim().split(' ');
    const command = parts[0].toLowerCase();
    const args = parts.slice(1);

    if (commands[command]) {
      const result = typeof commands[command] === 'function' ? commands[command](...args) : commands[command];
      return result;
    } else {
      return `Unknown command: ${command}. Type "help" for available commands.`;
    }
  };

  const handleSubmit = () => {
    if (input.trim()) {
      const newOutput = [...output, `> ${input}`, executeCommand(input)];
      setOutput(newOutput);
      setInput('');
      setTimeout(() => scrollViewRef.current?.scrollToEnd({ animated: true }), 100);
    }
  };

  if (!isVisible) {
    return (
      <TouchableOpacity style={styles.toggleButton} onPress={() => setIsVisible(true)}>
        <MaterialIcons name="terminal" size={24} color="#0da2e7" />
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Blackbox Terminal</Text>
        <TouchableOpacity onPress={() => setIsVisible(false)}>
          <MaterialIcons name="close" size={24} color="#0da2e7" />
        </TouchableOpacity>
      </View>
      <ScrollView ref={scrollViewRef} style={styles.output} showsVerticalScrollIndicator={false}>
        {output.map((line, index) => (
          <Text key={index} style={styles.outputText}>{line}</Text>
        ))}
      </ScrollView>
      <View style={styles.inputContainer}>
        <Text style={styles.prompt}>$</Text>
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={setInput}
          onSubmitEditing={handleSubmit}
          placeholder="Enter command..."
          placeholderTextColor="#666"
          returnKeyType="send"
        />
        <TouchableOpacity onPress={handleSubmit}>
          <MaterialIcons name="send" size={20} color="#0da2e7" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  toggleButton: {
    position: 'absolute',
    top: 50,
    right: 10,
    backgroundColor: 'rgba(0,0,0,0.8)',
    padding: 10,
    borderRadius: 25,
    zIndex: 1000,
  },
  container: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: width * 0.4,
    height: height,
    backgroundColor: 'rgba(0,0,0,0.9)',
    borderLeftWidth: 1,
    borderLeftColor: '#0da2e7',
    zIndex: 999,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#0da2e7',
  },
  title: {
    color: '#0da2e7',
    fontSize: 16,
    fontWeight: 'bold',
  },
  output: {
    flex: 1,
    padding: 10,
  },
  outputText: {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'monospace',
    marginBottom: 5,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderTopWidth: 1,
    borderTopColor: '#0da2e7',
  },
  prompt: {
    color: '#0da2e7',
    fontSize: 16,
    fontFamily: 'monospace',
    marginRight: 5,
  },
  promptText: {
    color: '#0da2e7',
    fontSize: 16,
    fontFamily: 'monospace',
  },
  input: {
    flex: 1,
    color: '#fff',
    fontSize: 14,
    fontFamily: 'monospace',
    padding: 5,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 5,
    marginRight: 10,
  },
});
