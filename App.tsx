import React, {Component} from 'react';
import {  StyleSheet, } from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import FlatListExample from './src/components/FlatListExample';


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
        backgroundColor:'rgb(165, 231, 44)',
        
    },
    
});