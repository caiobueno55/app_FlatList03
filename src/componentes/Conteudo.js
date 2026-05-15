import React from 'react';

import {
  View,
  Text,
  FlatList,
  Image
} from 'react-native';

import carros from '../dados/carros.json';

import estilos from '../styleSheet/style';

export default function Conteudo(){

  function recuperaId(item){
    return item.id;
  }

  function mostrarItem({item}){

    return(

      <View style={estilos.card}>

        <Image
          source={{uri:item.imagem}}
          style={estilos.imagem}
        />

        <Text style={estilos.nome}>
          {item.nome}
        </Text>

        <Text style={estilos.texto}>
          Marca: {item.marca}
        </Text>

        <Text style={estilos.texto}>
          Ano: {item.ano}
        </Text>

      </View>

    );

  }

  return(

    <FlatList
      data={carros}
      keyExtractor={recuperaId}
      renderItem={mostrarItem}
    />

  );

}