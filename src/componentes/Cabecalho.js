import React from 'react';
import { View, Text } from 'react-native';

import estilos from '../styleSheet/style';

export default function Cabecalho(){
  return(
    <View style={estilos.cabecalho}>
      <Text style={estilos.txtCabecalho}>
        Carros Antigos
      </Text>
    </View>
  );
}