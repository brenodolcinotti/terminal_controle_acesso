import React, { useState } from 'react';
import {
  StyleSheet, Text, View, ScrollView, TextInput, TouchableOpacity, Image, Alert} from 'react-native';

export default function App() {
  const [codigo, setCodigo] = useState('');

  const adicionarNumero = (numero) => {
    setCodigo(codigo + numero);
  };

  const limpar = () => {
    setCodigo('');
  };

  const acessar = () => {
    if (codigo === '') {
      Alert.alert("Erro", "Digite o código");
    } else {
      Alert.alert("Acesso Liberado", `Código: ${codigo}`);
      setCodigo('');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>

      {/* Logo */}
      <Image
        source={{ uri: 'https://logodownload.org/wp-content/uploads/2019/08/senai-logo.png' }}
        style={styles.logo}
      />

      {/* Título */}
      <Text style={styles.titulo}>
        Terminal de Controle de Acesso
      </Text>

      {/* Input */}
      <TextInput
        style={styles.input}
        value={codigo}
        secureTextEntry={true}
        editable={false}
      />

      {/* Teclado */}
      <View style={styles.teclado}>
        {[1,2,3,4,5,6,7,8,9].map((num) => (
          <TouchableOpacity
            key={num}
            style={styles.botaoNumero}
            onPress={() => adicionarNumero(num.toString())}
          >
            <Text style={styles.textoNumero}>{num}</Text>
          </TouchableOpacity>
        ))}

        <View style={styles.espaco}></View>

        <TouchableOpacity
          style={styles.botaoNumero}
          onPress={() => adicionarNumero('0')}
        >
          <Text style={styles.textoNumero}>0</Text>
        </TouchableOpacity>

        <View style={styles.espaco}></View>

      </View>

      {/* Botões */}
      <View style={styles.botoesContainer}>
        
        <TouchableOpacity
          style={styles.botaoLimpar}
          onPress={limpar}
        >
          <Text style={styles.textoBotao}>Limpar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botaoAcessar}
          onPress={acessar}
        >
          <Text style={styles.textoBotao}>Acessar</Text>
        </TouchableOpacity>

      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

container: {
  flexGrow: 1,
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: '#f2f2f2',
  padding: 20
},

logo: {
  width: 120,
  height: 60,
  resizeMode: 'contain',
  marginBottom: 20
},

titulo: {
  fontSize: 22,
  fontWeight: 'bold',
  textAlign: 'center',
  marginBottom: 25
},

input: {
  width: '90%',
  height: 55,
  borderWidth: 1,
  borderColor: '#ccc',
  borderRadius: 10,
  fontSize: 22,
  textAlign: 'center',
  marginBottom: 30,
  backgroundColor: '#fff'
},

teclado: {
  width: '80%',
  flexDirection: 'row',
  flexWrap: 'wrap',
  justifyContent: 'center'
},

botaoNumero: {
  width: 70,
  height: 70,
  borderRadius: 50,
  backgroundColor: '#2f6fb3',
  justifyContent: 'center',
  alignItems: 'center',
  margin: 10,
  elevation: 5
},

textoNumero: {
  color: '#fff',
  fontSize: 24,
  fontWeight: 'bold'
},

espaco: {
  width: 70,
  margin: 10
},

botoesContainer: {
  flexDirection: 'row',
  marginTop: 20
},

botaoLimpar: {
  backgroundColor: '#d63b3b',
  paddingVertical: 15,
  paddingHorizontal: 30,
  borderRadius: 30,
  marginRight: 15,
  elevation: 5
},

botaoAcessar: {
  backgroundColor: '#1e8e3e',
  paddingVertical: 15,
  paddingHorizontal: 30,
  borderRadius: 30,
  elevation: 5
},

textoBotao: {
  color: '#fff',
  fontSize: 18,
  fontWeight: 'bold'
}

});