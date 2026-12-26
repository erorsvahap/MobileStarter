import {StyleSheet, Text, View } from 'react-native'
import React, { Component } from 'react'
import PropTypes from 'prop-types';

export default class Card extends Component {
  render() {
     //console.log(this.props);
     const {text,backgroundColor}= this.props;
    
    return (
     <View style={[styles.cardContainer,{backgroundColor}]}>
		<Text style={styles.cardText}>{text}</Text>
     </View>
    )
    
  }
 

}
Card.propTypes={ // burayı verilen tipin ne oldugunu belritmek için yadım verilen protery tipi için 
                // emulasyonda hata measjı verır farklı bir tip girilince
                // deger verilen kısım app.tsx dosyasında !
    text: PropTypes.string,
    backgroundColor: PropTypes.string

};

const styles = StyleSheet.create({
  cardContainer: {
       padding:10,
      borderWidth:2,
      borderColor:'#000',
    },
    cardText: {
        fontSize: 19
    },

});