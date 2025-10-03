import React from 'react';
import { View, Text, StyleSheet, Linking, TouchableOpacity, ScrollView } from 'react-native';
import Header from '../components/Header'; // Importa o componente de cabeçalho com o logo

const ContatoScreen = () => (
  <ScrollView contentContainerStyle={styles.screen}>
    {/* Componente de cabeçalho com a logo */}
    <Header logo={require('../assets/logo-panco.png')} />

    {/* Título da página */}
    <Text style={styles.title}>Fale Conosco 📞</Text>

    {/* Bloco com informações de contato */}
    <View style={styles.contactBox}>
      <Text style={styles.label}>Endereço:</Text>
      <Text style={styles.text}>Rua Ministro Hipólito, 868 - Guarulhos, SP</Text>

      <Text style={styles.label}>Telefone:</Text>
      {/* Link para abrir o telefone */}
      <TouchableOpacity onPress={() => Linking.openURL('tel:+5511999999999')}>
        <Text style={[styles.text, styles.link]}>+55 (11) 99999-9999</Text>
      </TouchableOpacity>

      <Text style={styles.label}>E-mail:</Text>
      {/* Link para abrir o app de e-mail */}
      <TouchableOpacity onPress={() => Linking.openURL('mailto:contato@panco.com.br')}>
        <Text style={[styles.text, styles.link]}>contato@panco.com.br</Text>
      </TouchableOpacity>

      <Text style={styles.label}>Atendimento:</Text>
      <Text style={styles.text}>Seg a Sex, das 08h às 17h</Text>
    </View>
  </ScrollView>
);

// Estilos da tela
const styles = StyleSheet.create({
  screen: {
    flexGrow: 1,
     // flexGrow faz com que o conteúdo cresça para ocupar
    // todo o espaço disponível dentro do ScrollView
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingVertical: 20,
    paddingHorizontal: 15,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginVertical: 20, // Margem vertical
    color: '#333',
  },
  contactBox: {
    width: '100%',
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
    padding: 20,
    elevation: 2, // Sombra para Android
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#555',
    marginTop: 10,
  },
  text: {
    fontSize: 16,
    color: '#333',
  },
  link: {
    color: '#1e90ff', // Cor azul para links
  },
});

export default ContatoScreen; // Exporta o componente para uso na navegação


