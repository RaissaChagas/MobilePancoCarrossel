import React from 'react';
import { View, Text, Image, FlatList, StyleSheet} from 'react-native';
import Header from '../components/Header';

const recipe = [
  {
    id: '1',
    name: 'Lanches',
    description: 'Transforme seu lanche em um momento delicioso com a Panco!',
    image: require('../assets/lanches.png'),
  },
  {
    id: '2',
    name: 'Tortas',
    description: 'Receitas práticas e deliciosas!',
    image: require('../assets/tortas.png'),
  },
];

const ReceitasScreen = () => (
  <View style={styles.container}>
    <Header logo={require('../assets/logo-panco.png')} />
    <Text style={styles.title}>Receitas 👩‍🍳</Text>
    <FlatList
      data={recipe}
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
    flex: 1,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 10,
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
    elevation: 3,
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

export default ReceitasScreen;
