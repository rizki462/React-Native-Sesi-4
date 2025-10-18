import * as React from 'react';
import { Button, View, Text } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

// ------ Komponen Screen -------
function HomeScreen({ navigation }){
    return (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ fontSize: 22, marginBottom:10 }}>HomePage</Text>
            <Button style={{ marginTop: 10 }} title='Setting Page' onPress={() => navigation.navigate('Setting')} />
            <Button style={{ marginTop: 10 }} title='About Page' onPress={() => navigation.navigate('About')} />
        </View>
    )
}

function SettingScreen({ navigation }) {
    return (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
            <Text>Setting Page</Text>
            <Button title='Back to Home' onPress={() => navigation.navigate('Home')} />
        </View>
    )
}

function AboutScreen({ navigation }) {
    return (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
            <Text>About Page</Text>
            <Button title='Back to Home' onPress={() => navigation.navigate('Home')} />
        </View>
    )
}

// ======== Bottom Tab Navigator ========
const Tab = createBottomTabNavigator();

function MainTabs(){
    return (
        <Tab.Navigator screenOptions={{ headerShown: false }}>
            <Tab.Screen name='Home' component={HomeScreen} />
            <Tab.Screen name='Setting' component={SettingScreen} />
            <Tab.Screen name='About' component={AboutScreen} />
        </Tab.Navigator>
    );
}

// ======= Stack Navigator =======
const Stack = createNativeStackNavigator();

export default function HomePage(){
    return (
        <NavigationContainer>
            <Stack.Navigator>
                <Stack.Screen name="MainTabs" component={MainTabs} options={{ headerShown: false }} />
                <Stack.Screen name="Detail" component={AboutScreen}/>
            </Stack.Navigator>
        </NavigationContainer>
    )
}