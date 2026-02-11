import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons'; // ข้อ 8

const HomeScreen = ({ navigation }) => {
  const [items, setItems] = useState([]);

  // ดึงข้อมูลทุกครั้งที่หน้านี้ถูกโฟกัส
  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      loadData();
    });
    return unsubscribe;
  }, [navigation]);

  const loadData = async () => {
    const storedData = await AsyncStorage.getItem('@my_list');
    if (storedData) setItems(JSON.parse(storedData));
  };

  return (
    <View style={styles.container}>
      <FlatList // ข้อ 6
        data={items}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.itemCard} 
            onPress={() => navigation.navigate('Detail', { item })}
          >
            <Ionicons name="document-text-outline" size={24} color="#555" />
            <Text style={styles.itemText}>{item.title}</Text>
          </TouchableOpacity>
        )}
      />
      <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('Add')}>
        <Ionicons name="add" size={30} color="white" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  itemCard: { flexDirection: 'row', padding: 15, backgroundColor: '#fff', marginBottom: 10, borderRadius: 8, alignItems: 'center' },
  itemText: { marginLeft: 10, fontSize: 18 },
  fab: { position: 'absolute', right: 20, bottom: 20, backgroundColor: 'blue', width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center' }
});

export default HomeScreen;