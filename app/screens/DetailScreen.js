import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const DetailScreen = ({ route, navigation }) => {
  const { item } = route.params;

  const handleDelete = async () => {
    const existingData = await AsyncStorage.getItem('@my_list');
    let list = JSON.parse(existingData);
    
    // กรองเอาตัวที่ id ไม่ตรงกับตัวที่จะลบไว้
    const newList = list.filter(data => data.id !== item.id);
    await AsyncStorage.setItem('@my_list', JSON.stringify(newList));
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>รายละเอียดรายการ</Text>
      <Text style={styles.content}>{item.title}</Text>
      <View style={{ marginTop: 20 }}>
        <Button title="ลบรายการนี้" color="red" onPress={handleDelete} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, alignItems: 'center' },
  title: { fontSize: 16, color: 'gray' },
  content: { fontSize: 24, fontWeight: 'bold', marginVertical: 10 }
});

export default DetailScreen;