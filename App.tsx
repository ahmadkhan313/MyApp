import { StyleSheet, Text, View, Image, Button ,   } from 'react-native'
import React from 'react' 
import Home from './src/screens/Home'
import Profile from './src/screens/Profile'






export default function App() {
  return (
    <View style = {styles.container
    } >
      <Text
      style = {styles.txt}>Almeen</Text>
     
     <Button 
     title='Home'/>

     
   
    
      
      
      
     

    </View>
  )
}

const styles = StyleSheet.create({
  container : {
    justifyContent : "center",
    alignItems : "center",
    width : "100%",
    height : "100%",
    gap : 10
  } ,
  txt :{
    fontSize : 20 ,
    fontWeight : "bold"
  }
  
})