import React from 'react';
import { View, Text } from 'react-native';

import estilos from '../styleSheet/style';

export default function Rodape(){
  return(
    <View style={estilos.rodape}>
      <Text style={estilos.txtRodape}>
        Desenvolvimento Mobile
      </Text>
    </View>
  );
}