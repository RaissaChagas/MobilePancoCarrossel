import React from 'react';
import { View, Text, Image, FlatList, StyleSheet } from 'react-native';
import Header from '../components/Header';

const products = [
  {
    id: '1',
    name: 'Pão Egg',
    description: 'Macio e saboroso, ideal para o café da manhã.',
    image: require('../assets/egg.png'),
  },
  {
    id: '2',
    name: 'Bolo de Chocolate',
    description: 'Feito com chocolate de verdade e muito carinho.',
    image: require('../assets/bolo.png'),
  },
];

const ProdutosScreen = () => (
  <View style={styles.container}>
    <Header logo={require('../assets/logo-panco.png')} />
    <FlatList
      data={products}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Image source={item.image} style={styles.image} />
          <View style={styles.info}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.description}>{item.description}</Text>
          </View>
        </View>
      )}
      contentContainerStyle={styles.listContent}
    />
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1, // torna o container flexível ao espaço disponível
    backgroundColor: '#fff',
  },
  listContent: {
    padding: 20,
  },
  card: {
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 10,
    marginTop: 20,
    elevation: 3, // propriedade usada para criar sombras 
  },
  image: {
    width: '100%',
    height: 150,
  },
  info: {
    padding: 15,
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 10,
  },
  description: {
    fontSize: 14,
    color: '#555',
  },
});

export default ProdutosScreen;
