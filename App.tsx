import React, {Component} from 'react';
import {  StyleSheet, Text, View,Button } from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import FlatListExample from './src/components/FlatListExample';
import axios from 'axios'


export default class App extends Component {
  
	render() {
      
 
		return (
        <SafeAreaView style={styles.container}>
           <FlatListExample/>
          


         </SafeAreaView>
		);
	}
}
const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:'rgb(71, 200, 240)',
        
        
    },
 
    
});