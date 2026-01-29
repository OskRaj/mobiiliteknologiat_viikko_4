import { Text, FlatList, Pressable, StyleSheet } from 'react-native';
import { Todo } from '../types/todo';

export default function TodoItems({ todos, onToggleTodo }: { todos: Todo[]; onToggleTodo: (id: string) => void }) {
  const renderTodo = ({ item }: { item: Todo }) => {
    return (
      <Pressable 
        style={styles.todoItem}
        onPress={() => onToggleTodo(item.id)}
      >
        <Text style={item.done ? styles.todoDone : styles.todoText}>
          {item.text}
        </Text>
      </Pressable>
    );
  };

  return (
    <FlatList
      data={todos}
      renderItem={renderTodo}
      keyExtractor={(item) => item.id}
    />
  );
}

const styles = StyleSheet.create({
  todoItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  todoText: {
    fontSize: 16,
  },
  todoDone: {
    fontSize: 16,
    textDecorationLine: 'line-through',
    color: '#999',
  },
});
