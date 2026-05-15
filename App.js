import React from 'react';
import { View } from 'react-native';

import Cabecalho from './src/componentes/Cabecalho';
import Conteudo from './src/componentes/Conteudo';
import Rodape from './src/componentes/Rodape';

import estilos from './src/styleSheet/style';

export default function App() {
  return (
    <View style={estilos.container}>
      <Cabecalho />
      <Conteudo />
      <Rodape />
    </View>
  );
}