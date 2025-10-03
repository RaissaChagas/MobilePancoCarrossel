import React from 'react';
import { View, Image, StyleSheet } from 'react-native';

const Header = ({ logo }) => {
  // Componente funcional que recebe 'logo' como prop
  return (
    <View style={styles.header}>
      {/* Container do cabeçalho */}
      <Image 
        source={logo} 
        style={styles.logo} 
        resizeMode="contain"
        />
     {/* Imagem que mantém proporção dentro do espaço */}

    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    position: 'absolute', // Mantém a logo no topo da tela
    top: 0, // Sem espaços no topo
    left: 0, // Sem espaços à esquerda
    right: 0, // Sem espaços à direita 
    alignItems: 'center', // Centraliza horizontalmente
    paddingBottom: -5,         // Espaçamento interno
    backgroundColor: 'yellow', // Fundo branco
    zIndex: 999,           // Garante que fique acima de outros elementos
    paddingTop: 25,
  },
  logo: {
    width: 150,         // Largura fixa
    height: 75,         // Altura fixa
  },
});

export default Header;