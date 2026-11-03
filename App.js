
import { StatusBar } from 'expo-status-bar';
import {StyleSheet, Text, View, Image, ScrollView, Button, Alert, TouchableOpacity} from 'react-native';
import RNPickerSelect from 'react-native-picker-select';
import React, { useState } from 'react';

const MyApp = () => {
    const [quest1, setQuest1] = useState('');
    const [quest2, setQuest2] = useState('');
    const [quest3, setQuest3] = useState('');
    const [quest4, setQuest4] = useState('');
    const [quest5, setQuest5] = useState('');
    const [quest6, setQuest6] = useState('');

    const checkAnswer = () => {
        let score = 0;

        if (quest1 === "Porsche 911 GT3 RS") {
            score += 1;
        }

        if (quest2 === "3,996 cc") {
            score += 1;
        }

        if (quest3 === "525 PS") {
            score += 1;
        }

        if (quest4 === "465 Nm") {
            score += 1;
        }

        if (quest5 === "3.2 seconds") {
            score += 1;
        }

        if (quest6 === "4.0L Naturally Aspirated Flat-six") {
            score += 1;
        }
        Alert.alert("Quiz Results", "You've got " + score + " correct!");
    }
    return (
        <ScrollView>
            <View style={styles.header}>
                <Text style={styles.subtitle}>PORSCHE PERFORMANCE QUIZ</Text>
                <Text style={styles.title}>THE 911 GT3 RS</Text>
                <Text style={styles.description}>
                    Test your knowledge of Porsche's track-focused sports car.
                </Text>
            </View>

            <View style={styles.card}>
                <Image style={styles.image} source={require('./img/car.jpg')} />
                <Text style={styles.question}>What car is this?</Text>

                <RNPickerSelect
                    style={{
                        inputIOS: styles.picker,
                        inputAndroid: styles.picker,
                        placeholder: {
                            color: '#BDBDBD',
                        },
                    }}
                    placeholder={{ label: 'Select your answer...', value: null }}
                    onValueChange={(value) => setQuest1(value)}
                    items={[
                        { label: 'Porsche 911 Carrera', value: 'Porsche 911 Carrera' },
                        { label: 'Porsche 911 GT3 RS', value: 'Porsche 911 GT3 RS' },
                        { label: 'Porsche 718 Cayman', value: 'Porsche 718 Cayman' },
                    ]}
                />
            </View>

            <View style={styles.card}>
                <Image style={styles.image} source={require('./img/engine.jpg')} />
                <Text style={styles.question}>What is the engine capacity??</Text>

                <RNPickerSelect
                    style={{
                        inputIOS: styles.picker,
                        inputAndroid: styles.picker,
                        placeholder: {
                            color: '#BDBDBD',
                        },
                    }}
                    placeholder={{ label: 'Select your answer...', value: null }}
                    onValueChange={(value) => setQuest2(value)}
                    items={[
                        { label: '2,981 cc', value: '2,981 cc' },
                        { label: '3,996 cc', value: '3,996 cc' },
                        { label: '4,000 cc', value: '4,000 cc' },
                    ]}
                />
            </View>

            <View style={styles.card}>
                <Image style={styles.image} source={require('./img/power.jpg')} />
                <Text style={styles.question}>What is the maximum power output?</Text>

                <RNPickerSelect
                    style={{
                        inputIOS: styles.picker,
                        inputAndroid: styles.picker,
                        placeholder: {
                            color: '#BDBDBD',
                        },
                    }}
                    placeholder={{ label: 'Select your answer...', value: null }}
                    onValueChange={(value) => setQuest3(value)}
                    items={[
                        { label: '450 PS', value: '450 PS' },
                        { label: '525 PS', value: '525 PS' },
                        { label: '600 PS', value: '600 PS' },
                    ]}
                />
            </View>

            <View style={styles.card}>
                <Image style={styles.image} source={require('./img/wing.jpg')} />
                <Text style={styles.question}>What is the car's maximum torque?</Text>

                <RNPickerSelect
                    style={{
                        inputIOS: styles.picker,
                        inputAndroid: styles.picker,
                        placeholder: {
                            color: '#BDBDBD',
                        },
                    }}
                    placeholder={{ label: 'Select your answer...', value: null }}
                    onValueChange={(value) => setQuest4(value)}
                    items={[
                        { label: '400 Nm', value: '400 Nm' },
                        { label: '465 Nm', value: '465 Nm' },
                        { label: '550 Nm', value: '550 Nm' },
                    ]}
                />
            </View>

            <View style={styles.card}>
                <Image style={styles.image} source={require('./img/acceleration.jpg')} />
                <Text style={styles.question}>What is the 0–100 km/h acceleration time?</Text>

                <RNPickerSelect
                    style={{
                        inputIOS: styles.picker,
                        inputAndroid: styles.picker,
                        placeholder: {
                            color: '#BDBDBD',
                        },
                    }}
                    placeholder={{ label: 'Select your answer...', value: null }}
                    onValueChange={(value) => setQuest5(value)}
                    items={[
                        { label: '2.8 seconds', value: '2.8 seconds' },
                        { label: '3.2 seconds', value: '3.2 seconds' },
                        { label: '4.0 seconds', value: '4.0 seconds' },
                    ]}
                />
            </View>

            <View style={styles.card}>
                <Image style={styles.image} source={require('./img/engine2.jpg')} />
                <Text style={styles.question}>What engine does the car use?</Text>

                <RNPickerSelect
                    style={{
                        inputIOS: styles.picker,
                        inputAndroid: styles.picker,
                        placeholder: {
                            color: '#BDBDBD',
                        },
                    }}
                    placeholder={{ label: 'Select your answer...', value: null }}
                    onValueChange={(value) => setQuest6(value)}
                    items={[
                        { label: '3.0L Turbocharged Flat-six', value: '3.0L Turbocharged Flat-six' },
                        { label: '4.0L Naturally Aspirated Flat-six', value: '4.0L Naturally Aspirated Flat-six' },
                        { label: '4.0L Turbocharged V8', value: '4.0L Turbocharged V8' },
                    ]}
                />
            </View>

            <TouchableOpacity
                style={styles.submitButton}
                onPress={checkAnswer}
            >
                <Text style={styles.submitText}>SUBMIT ANSWERS</Text>
            </TouchableOpacity>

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
        backgroundColor: '#4A101B',
        alignItems: 'stretch',
        justifyContent: 'flex-start',
    },

    header: {
        padding: 20,
        margin: 12,
    },

    subtitle: {
        color: '#D5001C',
        fontSize: 13,
        fontWeight: 'bold',
        letterSpacing: 2,
    },

    title: {
        color: '#FFFFFF',
        fontSize: 28,
        fontWeight: 'bold',
        marginTop: 8,
    },

    description: {
        color: '#BDBDBD',
        fontSize: 14,
        marginTop: 8,
    },

    card: {
        elevation: 4,
        borderRadius: 12,
        backgroundColor: '#252525',
        padding: 15,
        margin: 12,
    },

    image: {
        height: 250,
        width: '100%',
        resizeMode: 'contain',
    },

    question: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: 'bold',
        marginTop: 12,
    },
    submitButton: {
        backgroundColor: '#D5001C',
        padding: 15,
        margin: 12,
        borderRadius: 8,
        alignItems: 'center',
    },

    submitText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },

    picker: {
        color: '#FFFFFF',
        backgroundColor: '#383838',
        padding: 12,
        marginTop: 12,
        borderRadius: 8,
    },
});
