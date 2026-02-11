import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AddScreen = ({ navigation }) => {
  const [text, setText] = useState('');

  const handleSave = async () => {
    if (!text) return Alert.alert('กรุณากรอกข้อมูล');

    const newItem = { id: Date.now(), title: text };
    const existingData = await AsyncStorage.getItem('@my_list');
    const list = existingData ? JSON.parse(existingData) : [];
    
    list.push(newItem);
    await AsyncStorage.setItem('@my_list', JSON.stringify(list)); // ข้อ 7
    navigation.goBack(); // บันทึกเสร็จแล้วกลับหน้าหลัก
  };

  return (
    <View style={styles.container}>
      <TextInput 
        style={styles.input} 
        placeholder="กรอกชื่อรายการ..." 
        value={text} 
        onChangeText={setText} 
      />
      <Button title="บันทึกข้อมูล" onPress={handleSave} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 20, borderRadius: 5 }
});

export default AddScreen;