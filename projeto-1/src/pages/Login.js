import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useState } from 'react';

export default function Login({ setLogado }) {

  const [usuario, setUsuario] = useState('')
  const [senha, setSenha] = useState('')

  const usuarioFixo = "samuel"
  const senhaFixa = "ds"

  function entrar() {
    if (usuario === usuarioFixo && senha === senhaFixa) {
      setLogado(true);
    } else {
      alert("Usuário ou senha incorretos")
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Controle de Tarefas</Text>
      <Text style={styles.subtitulo}>Faça seu login</Text>

      <TextInput
        placeholder="Usuário"
        value={usuario}
        onChangeText={setUsuario}
        style={styles.input}
      />

      <TextInput
        placeholder="Senha"
        secureTextEntry
        value={senha}
        onChangeText={setSenha}
        style={styles.input}
      />

      <TouchableOpacity style={styles.botao} onPress={entrar}>
        <Text style={styles.botaoTexto}>Entrar</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#0f2027'
  },

  titulo: {
    fontSize: 32,
    color: '#00ffff',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10
  },

  subtitulo: {
    color: '#aaa',
    textAlign: 'center',
    marginBottom: 30
  },

  input: {
    backgroundColor: '#1c2b33',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    color: 'white'
  },

  botao: {
    backgroundColor: '#00ffff',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center'
  },

  botaoTexto: {
    color: '#0f2027',
    fontWeight: 'bold',
    fontSize: 16
  }

})