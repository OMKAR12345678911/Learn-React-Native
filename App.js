import { StatusBar } from 'expo-status-bar';
import { StyleSheet,Button,Image, Text, View, TouchableHighlight, Alert, TouchableOpacity, } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Open up App.js to start working on your app!</Text>
      <Image style={{height:200, width:500}} 
      source={{uri: "https://thumbs.dreamstime.com/b/monarch-orange-butterfly-bright-summer-flowers-background-blue-foliage-fairy-garden-macro-artistic-image-monarch-167030287.jpg"}}
      />
      <Button title='Press me'></Button>
     

      
    </View>
  );
}

const styles=StyleSheet.create({
  container:{
    flex:1,
    alignItems:'center',
    justifyContent:'center',


  },

  text:{
    textAlign:'center',
   
  },
})

