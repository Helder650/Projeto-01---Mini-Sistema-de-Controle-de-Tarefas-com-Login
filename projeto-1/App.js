import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet } from 'react-native'
import { useState } from 'react'
import Login from './src/pages/Login'

export default function App() {

  const [logado, setLogado] = useState(false)
  const [texto, setTexto] = useState('')
  const [tarefas, setTarefas] = useState([])
  const [filtro, setFiltro] = useState('todas')
  const [prioridade, setPrioridade] = useState('baixa')

  function adicionarTarefa() {
    if (texto.trim() === "") return;

    const existe = tarefas.some(t => t.nome.toLowerCase() === texto.toLowerCase())
    if (existe) return

    const novaTarefa = {
      id: Date.now().toString(),
      nome: texto,
      concluida: false,
      prioridade: prioridade
    }

    setTarefas([...tarefas, novaTarefa])
    setTexto("")
  }

  function removerTarefa(id) {
    setTarefas(tarefas.filter(t => t.id !== id))
  }

  function concluirTarefa(id) {
    setTarefas(
      tarefas.map(t =>
        t.id === id ? { ...t, concluida: !t.concluida } : t
      )
    )
  }

  function limparConcluidas() {
    setTarefas(tarefas.filter(t => !t.concluida))
  }

  const concluidas = tarefas.filter(t => t.concluida).length

  const tarefasFiltradas = tarefas.filter(t => {
    if (filtro === 'pendentes') return !t.concluida
    if (filtro === 'concluidas') return t.concluida
    return true
  })

  if (!logado) {
    return <Login setLogado={setLogado} />
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Controle de Tarefas</Text>

      <TouchableOpacity style={styles.logout} onPress={() => setLogado(false)}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>

      <TextInput
        placeholder="Digite uma tarefa"
        value={texto}
        onChangeText={setTexto}
        style={styles.input}
      />

      <View style={styles.prioridadeContainer}>
        <TouchableOpacity onPress={() => setPrioridade('baixa')}>
          <Text style={[styles.prioridadeBtn, prioridade === 'baixa' && styles.ativo]}>Baixa</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setPrioridade('media')}>
          <Text style={[styles.prioridadeBtn, prioridade === 'media' && styles.ativo]}>Média</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setPrioridade('alta')}>
          <Text style={[styles.prioridadeBtn, prioridade === 'alta' && styles.ativo]}>Alta</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.botaoAdd} onPress={adicionarTarefa}>
        <Text style={styles.botaoTexto}>Adicionar</Text>
      </TouchableOpacity>

      <View style={styles.filtroContainer}>
        <TouchableOpacity onPress={() => setFiltro('todas')}>
          <Text style={[styles.filtroBtn, filtro === 'todas' && styles.ativo]}>Todas</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setFiltro('pendentes')}>
          <Text style={[styles.filtroBtn, filtro === 'pendentes' && styles.ativo]}>Pendentes</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setFiltro('concluidas')}>
          <Text style={[styles.filtroBtn, filtro === 'concluidas' && styles.ativo]}>Concluídas</Text>
        </TouchableOpacity>
      </View>

      {tarefasFiltradas.length === 0 ? (
        <Text style={styles.vazio}>Nenhuma tarefa encontrada</Text>
      ) : (
        <FlatList
          data={tarefasFiltradas}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={[
              styles.tarefa,
              item.concluida && styles.concluidaCard,
              item.prioridade === 'alta' && styles.alta,
              item.prioridade === 'media' && styles.media,
              item.prioridade === 'baixa' && styles.baixa,
            ]}>
              <TouchableOpacity onPress={() => concluirTarefa(item.id)} style={{ flex: 1 }}>
                <Text style={[
                  styles.textoTarefa,
                  item.concluida && styles.textoConcluido
                ]}>
                  {item.nome} ({item.prioridade})
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.botaoRemover}
                onPress={() => removerTarefa(item.id)}
              >
                <Text style={styles.removerTexto}>Remover</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}

      <TouchableOpacity style={styles.limparBtn} onPress={limparConcluidas}>
        <Text style={{ color: 'white' }}>Limpar Concluídas</Text>
      </TouchableOpacity>

      <Text style={styles.contador}>
        Concluídas: {concluidas}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
    backgroundColor: '#0f2027'
  },

  titulo: {
    fontSize: 28,
    marginBottom: 20,
    color: '#00ffff',
    textAlign: 'center',
    fontWeight: 'bold'
  },

  input: {
    backgroundColor: '#1c2b33',
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
    color: 'white'
  },

  prioridadeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 10
  },

  prioridadeBtn: {
    color: 'white'
  },

  filtroContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 10
  },

  filtroBtn: {
    color: 'white'
  },

  ativo: {
    color: '#00ffff',
    fontWeight: 'bold'
  },

  botaoAdd: {
    backgroundColor: '#00ffff',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 15
  },

  botaoTexto: {
    fontWeight: 'bold',
    color: '#0f2027'
  },

  tarefa: {
    flexDirection: 'row',
    padding: 12,
    marginTop: 10,
    borderRadius: 8,
    alignItems: 'center'
  },

  baixa: { backgroundColor: '#1c2b33' },
  media: { backgroundColor: '#005f73' },
  alta: { backgroundColor: '#9b2226' },

  concluidaCard: {
    opacity: 0.6
  },

  textoTarefa: {
    color: 'white',
    fontSize: 16
  },

  textoConcluido: {
    textDecorationLine: 'line-through'
  },

  botaoRemover: {
    backgroundColor: '#ff4d4d',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6
  },

  removerTexto: {
    color: 'white',
    fontWeight: 'bold'
  },

  contador: {
    marginTop: 15,
    textAlign: 'center',
    color: '#00ffff',
    fontSize: 16
  },

  vazio: {
    marginTop: 20,
    textAlign: 'center',
    color: '#aaa'
  },

  logout: {
    alignSelf: 'flex-end',
    marginBottom: 15
  },

  logoutText: {
    color: '#ff4d4d',
    fontWeight: 'bold'
  },

  limparBtn: {
    backgroundColor: '#444',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10
  }

})