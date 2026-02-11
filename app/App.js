import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from './screens/HomeScreen';
import AddScreen from './screens/AddScreen';
import DetailScreen from './screens/DetailScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    // ลบ NavigationContainer ออก เพราะ Expo Router จัดการให้แล้ว
    <Stack.Navigator initialRouteName="Home">
      <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'รายการทั้งหมด' }} />
      <Stack.Screen name="Add" component={AddScreen} options={{ title: 'เพิ่มรายการใหม่' }} />
      <Stack.Screen name="Detail" component={DetailScreen} options={{ title: 'รายละเอียด' }} />
    </Stack.Navigator>
  );
}