
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

function App() {
  console.log('selam');
  console.log('a:1 , b:2 , c:3');
  
  return (
    <View style={styles.container}>
      

      <View style={styles.SlideOne}>
        <Text>Merhaba!</Text>
      </View>
      <View style={styles.SlideTwo}>
        <View style={[styles.box, styles.box1]}></View>
        <View style={[styles.box, styles.box2]}></View>
        <View style={[styles.box, styles.box3]}></View>
         <View style={[styles.box, styles.box2]}></View>
      </View>

    </View>
    
  );
}

const styles = StyleSheet.create({
container:{
  
  backgroundColor:'#9447c7',
  flex:1,  // bütün sayfayı  kapla 
 // flexDirection:'row', // dikey sekılde boler

  
},


  SlideOne:{
    backgroundColor:'rgb(46, 135, 115)',
    flex:1,
    justifyContent:'flex-end',
    alignItems:'center'

  },
  SlideTwo:{
    backgroundColor:'rgb(205, 205, 81)',
    flex:2,// alan 3 oldu ucde ıkısını kapla demek
    flexDirection:'row', //  iikicni kutuda ki yan yana yaptı 'column' ise dikey
    justifyContent: 'space-between', // 'flex-end''space-around''center' bunlarda farklı konumlandırma
		alignItems: 'stretch'
    /*
*
* justifyContent: Birincil eksende elemanların nasıl konumlanacağını
* ---------------	belirler.
*
* alignItems: İkincil eksende elemanların nasıl konumlanacağını belirler.
* -----------
*
* */
  },
  box:{
    width:80,
  
    


  },
  box1:{
    backgroundColor:'rgb(46, 110, 156)',


  },
  box2:{
    backgroundColor:'rgb(232, 58, 145)',
    
  },
    box3:{
    backgroundColor:'rgb(77, 96, 24)',
    
  }
  
  


});


export default App;
