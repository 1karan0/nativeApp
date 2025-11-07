import { Button, StyleSheet, Text, View } from 'react-native'
import React from 'react'


const Search = ({navigation}) => {
  return (
    <View style={styles.container}>
      <Text style = {styles.text}>Search</Text>
      <Button title= "got to home " onPress={()=> navigation.navigate('home')}></Button>
    </View>
  )
}

export default Search

const styles = StyleSheet.create({
   container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff'
  },
  text: {
    fontSize: 22,
    fontWeight: 'bold',
  },
})