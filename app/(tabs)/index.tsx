import { View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
// 1. Caminho de importação corrigido:
import { UserItem } from '../../components/list';

function App() {
  let list = [
    { id: 1, name: 'Bolsonaro', age: 50 },
    { id: 2, name: 'Kratos', age: 20 },
    { id: 3, name: 'Lion Kenedy', age: 5 },
  ];

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.container}>
        {list.map((user) => (
          // 2. Propriedade "id" adicionada aqui para satisfazer o TypeScript:
          <UserItem key={user.id} id={user.id} name={user.name} age={user.age} />
        ))}  
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, // Ajuda a centralizar o conteúdo na tela toda
    justifyContent: 'center',
    alignItems: 'center',
  }
});

export default App;