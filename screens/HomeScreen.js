import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import Header from '../components/Header';  // Sem .js

const HomeScreen = () => (
  <View style={styles.screen}>
    <Header logo={require('../assets/logo-panco.png')} />
    <Text style={styles.title}>Seja Bem-vindo(a) à Panco! 🍞</Text>
    <Text style={styles.text}>Descubra nossos produtos deliciosos, feitos com carinho e qualidade.</Text>
  </View>
);

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
  },
  text: {
    fontSize: 16,
    color: '#777',
    marginTop: 10,
  },
});

export default HomeScreen;
