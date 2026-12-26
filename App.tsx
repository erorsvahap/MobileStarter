
import React, {Component} from 'react';
import {Alert, Button, StyleSheet, Text, View,Image,TouchableOpacity, TextInput,ScrollView} from 'react-native';
import Card from './src/components/Card';

export default class App extends Component {
    onPressDetail =()=> {
         Alert.alert('Detail');
    };
    _onPressButton=()=>{
        Alert.alert('test');
    };
    state ={
        name:''
    };
    _onChangeText=(text: any) =>{
        this.setState({
            name:text,

        });

    };
	render() {

        const {name}=this.state;
        
		return (
        <View style={styles.container}>
            {/*<Image  
              style={{width:'100%',height:200}} 
              source={require('./src/assets/1.jpg')}/> */}{/* localden resim çağırma */}

             {/*}  <Image
        style={{width:'100%', height:'150' }}
        source={{uri:'https://www.pexels.com/tr-tr/fotograf/siyah-ve-beyaz-kent-sehir-su-15387894/'}}/> */} 
            {/* url resim çağırma */}



            {/* <TouchableOpacity> bir bileşene dokunma (tıklama) özelliği kazandırmak için kullanılır. */}

          {/*  <TouchableOpacity style={{marginBottom:30}}>
                <View style={styles.buttonContainer}>
                    <Text style={styles.buttonTitle}> My Button  </Text>

                </View>

            </TouchableOpacity>
           
           <TouchableOpacity
           onPress={this._onPressButton}>
             <Image 
             
                style={{width:100, height:100}}
                source={require('./src/assets/4.jpg')}/>
           </TouchableOpacity>  */} 

            {/*butonu resimli yapma*/}
{/* burada inputun içine yazılanı ekrana yazdı0rma ıcın */}

{/* *            <Text>{name}</Text>
            <TextInput 
        value={this.state.name}
        placeholder='bir isim girin..'
            onChangeText={this._onChangeText}
         style={styles.myInput} /> */}
 {/*<TextInput />, kullanıcının uygulama içerisinde klavyeyi kullanarak metin girmesini sağlamak için kullanılır. */}

          {/*   <ScrollView style={{width: '100%'}}>
                <Text style={styles.title} >1</Text>
                <Text style={styles.title} >2</Text>
                <Text style={styles.title} >3</Text>
                <Text style={styles.title} >4</Text>
                <Text style={styles.title} >5</Text>
                <Text style={styles.title} >6</Text>
                <Text style={styles.title} >7</Text>
                <Text style={styles.title} >8</Text>
                <Text style={styles.title} >9</Text>
                <Text style={styles.title} >10</Text>
                

            </ScrollView>  */}
            {/* <ScrollView>,  ekrandaki içeriklerin kaydırılabilir olmasını sağlae */}


           
           

         </View>
		);
	}
}
const styles = StyleSheet.create({
 
    container: {
        backgroundColor: 'rgb(200, 248, 57)',
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal:10
    },
    buttonTitle:{
        fontSize:24,

    },
    buttonContainer:{
        padding:15,
        backgroundColor:'purple',
        borderRadius:15
    },
    myInput:{
        width:'100%',
        height:40,
        borderWidth:2,
        borderColor:'gray',


    },
    title:{
        backgroundColor:'orange',
        marginVertical:30,
        textAlign:'center',
        paddingVertical:40,
        width: '100%'
    }
});
