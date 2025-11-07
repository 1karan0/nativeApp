import { Button, StyleSheet, Text, View } from 'react-native';
import React from 'react';

const Home = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Home</Text>
      <Button
        title='Go to Profile'
        onPress={() => navigation.navigate('profile',{name:"karan",id:1})}
      />
    </View>
  );
};

export default Home;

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
});
