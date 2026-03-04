import { View, Text, StyleSheet } from "react-native";

type Props = {
  id: number;
  name: string;
  age: number;
}

export const UserItem = (props: Props) => {
  return (
    <View style={styles.item}>
      <Text style={styles.texto}>
        Meu nome é {props.name} e tenho {props.age} anos!
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  item: {
    padding: 10,
    marginVertical: 5,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
  },
  texto: {
    fontSize: 16,
  }
});