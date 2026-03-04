import { Text, View, StyleSheet } from "react-native";
import{Link, Stack} from "expo-router";

export default function Index() {
  return (
    <View style={style.container}>
      <Text style={style.texto}>Aplicativo de (Hello World)</Text>
      <Link href="/about" style={style.button}>
      Mudar de página
      </Link>
    </View>
  );
}

const style = StyleSheet.create({
  container:{
    flex: 1,
    backgroundColor: '#25292e',
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: '#FFFFFF',
    margin: 10
  },
  texto: {
    color: '#FFFFFF',
    fontSize:30
  },
  button: {
    fontSize: 20,
    textDecorationLine: 'none',
    color: '#fff',
    borderWidth: 2,
    padding: 5,
    borderColor: '#FFFFFF',
    borderRadius: 20,
    marginTop: 10,
  }

})