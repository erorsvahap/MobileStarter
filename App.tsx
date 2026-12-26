import React, {Component} from 'react';
import {Alert, Button, StyleSheet, Text, View} from 'react-native';
import Card from './src/components/Card';

export default class App extends Component {
    onPressDetail =()=> {
         Alert.alert('Detail');
    };
	render() {
        
		return (
        <View style={styles.container}>
			
          <Card text='merhaba' backgroundColor='blue' />
          <Card text='bugun' backgroundColor='purple'/>
          <Card text='cuma' backgroundColor='rgb(230, 242, 12)'/>
          <Card text='Vahap' backgroundColor='red'/> 
        <Button
            title='Detail'
            color='#000'
            onPress={this.onPressDetail}
        />
 
         </View>
		);
	}
}
const styles = StyleSheet.create({
 
    container: {
        backgroundColor: 'rgb(147, 210, 108)',
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center'
    }
});