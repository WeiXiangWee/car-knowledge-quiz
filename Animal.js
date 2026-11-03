
import { StatusBar } from 'expo-status-bar';
import {StyleSheet, Text, View, Image, ScrollView, Button, Alert} from 'react-native';
import RNPickerSelect from 'react-native-picker-select';
import React, { useState } from 'react';

const MyApp = () => {
    const [ani1, setAni1] = useState('');
    const [ani2, setAni2] = useState('');
    const [ani3, setAni3] = useState('');

    const checkAnswer = () => {
        let score = 0;

        if (ani1 === "Elephant"){
            score += 1;
        }
        if (ani2 === "Leopard"){
            score += 1;
        }
        if (ani3 === "Humming Bird"){
            score += 1;
        }
        Alert.alert("Quiz Results", "You've got " + score + " correct!");
    }
    return (
        <ScrollView>

            <View style={styles.card}>
                <Image style={styles.image} source={require('./img/elephant.jpg')} />
                <Text>What animal is this?</Text>

                <RNPickerSelect
                    onValueChange={(value) => setAni1(value)}
                    items={[
                        { label: 'Peacock', value: 'Peacock' },
                        { label: 'Rhino', value: 'Rhino' },
                        { label: 'Elephant', value: 'Elephant' },
                    ]}
                />
            </View>

            <View style={styles.card}>
                <Image style={styles.image} source={require('./img/leopard.jpg')} />
                <Text>What animal is this?</Text>

                <RNPickerSelect
                    onValueChange={(value) => setAni2(value)}
                    items={[
                        { label: 'Peacock', value: 'Peacock' },
                        { label: 'Rhino', value: 'Rhino' },
                        { label: 'Leopard', value: 'Leopard' },
                    ]}
                />
            </View>

            <View style={styles.card}>
                <Image style={styles.image} source={require('./img/hummingbird.jpeg')} />
                <Text>What animal is this?</Text>

                <RNPickerSelect
                    onValueChange={(value) => setAni3(value)}
                    items={[
                        { label: 'Giraffe', value: 'Giraffe' },
                        { label: 'Zebra', value: 'Zebra' },
                        { label: 'Humming Bird', value: 'Humming Bird' },
                    ]}
                />
            </View>
            <View>
                <Button title = "Submit Answers" onPress={(checkAnswer)}/>
            </View>

        </ScrollView>
    );
};

export default function App() {
  return (
      <View style={styles.container}>
        <MyApp />
      </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
  },

  card: {
    elevation: 2,
    borderRadius: 5,
    backgroundColor: 'white',
    padding: 10,
    margin: 10,



  },
    image:{
      height: 350,
        width:350,
        resizeMode: 'contain'
    }
});
