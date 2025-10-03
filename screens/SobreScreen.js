import React, { useState } from 'react';
import { View, Text, Image, ScrollView, StyleSheet,Modal, TouchableOpacity, FlatList, Dimensions } from 'react-native';
import Header from '../components/Header';
import logo from '../assets/logo-panco.png';
import FullScreenImageViewer from '../components/FullScreenImageViewer';
function SobreScreen() { 

  const images = [
    { uri: 'https://http2.mlstatic.com/D_NQ_NP_2X_848554-MLB29786775485_032019-F-bonecos-promocionais-panco-lote-c2-bonecos-45-cm.webp' },
    { uri: 'https://d1o6h00a1h5k7q.cloudfront.net/imagens/img_m/46186/22584840.jpg' },
    { uri: 'https://down-br.img.susercontent.com/file/br-11134207-7r98o-lpb9vgv8isn9d5' },
    { uri: 'https://photos.enjoei.com.br/boneco-panco-completo-81816861/800x800/czM6Ly9waG90b3MuZW5qb2VpLmNvbS5ici9wcm9kdWN0cy8xMDk4OTMyNy83MzZkZjk0YWI3Yjc0NTM2NGE2ODYyMmFhMmE3OTljZC5qcGc' }
  ];

  const [visible, setVisible] = useState(false); 
  const [imageIndex, setImageIndex] = useState(0);

  const openImage = (index) => {
    if (index >= 0 && index < images.length) {
      setImageIndex(index); // Atualiza o índice da imagem
      setVisible(true);      // Torna a imagem visível em tela cheia
    }
  };

  return (
    <View style={{ flex: 1 }}>
      {/* Header fixo no topo */}
      <Header logo={logo} />

      {/* Conteúdo com espaçamento abaixo da Header */}
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.titulo}>Sobre a Panco</Text>

        <View style={styles.section}>
          <Text style={styles.subtitulo}>Missão</Text>
          <Text style={styles.texto}>
            Estar presente no dia a dia com alimentos práticos e saborosos, feitos com carinho.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.subtitulo}>Visão</Text>
          <Text style={styles.texto}>
            Crescer com transparência e sabor, desenvolvendo produtos que facilitam a vida das pessoas.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.subtitulo}>Valores</Text>
          <Text style={styles.texto}>
            Amor, dedicação e sinceridade em tudo o que fazemos.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.subtitulo}>Nossa história</Text>
          <Text style={styles.texto}>
            Fundada em 1952 pelos irmãos Yonamine, a Panco nasceu como uma padaria de bairro em São Paulo.
            Com o tempo, tornou-se uma das principais marcas de panificação do Brasil. Hoje, a empresa é
            100% nacional, com 6 fábricas e 19 centros de distribuição, sempre guiada por seu lema:
            "Amor, Carinho e Dedicação".
          </Text>

          {/* Carrossel de imagens */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} pagingEnabled={true}>     
            <View style={styles.carrossel}>
              <FlatList
                data={images}
                keyExtractor={(_, index) => index.toString()}
                numColumns={4}
                renderItem={({ item, index }) => (
                  <TouchableOpacity onPress={() => openImage(index)}>
                    <Image source={{ uri: item.uri }} style={styles.thumbnail} />
                  </TouchableOpacity>
                )}
              />
            </View>
          </ScrollView>
        </View>
      </ScrollView>

      {/* Exibição da imagem em tela cheia */}
      <FullScreenImageViewer
        image={images[imageIndex]?.uri}
        visible={visible}
        onClose={() => setVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 110, // Isso empurra o conteúdo pra baixo da header
    paddingHorizontal: 20,
    backgroundColor: '#fff',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  section: {
    marginBottom: 20,
  },
  subtitulo: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  texto: {
    fontSize: 16,
    marginTop: 5,
  },
  carrossel: {
    marginTop: 50,
    paddingHorizontal: 10,
    flex: 1,
    backgroundColor: '#fff',
  },
  thumbnail: {
    width: (Dimensions.get('window').width / 2) - 20,
    height: 120,
    margin: 5,
    borderRadius: 8,
  },
});

export default SobreScreen;
