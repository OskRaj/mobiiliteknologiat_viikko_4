import { useState } from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';

export default function AddTodo({ onAddTodo }: { onAddTodo: (text: string) => void }) {
  const [inputText, setInputText] = useState('');

  const handleAddPress = () => {
    if (inputText.trim() !== '') {
      onAddTodo(inputText);
      setInputText('');
    }
  };

  return (
    <View style={styles.container}>
      <TextInput 
        style={styles.input} 
        placeholder="Enter task" 
        value={inputText} 
        onChangeText={setInputText}
      />
      
      <Button 
        title="Add" 
        onPress={handleAddPress}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', marginBottom: 20 },
  input: { flex: 1, padding: 10, marginRight: 10, borderWidth: 1 },
});
