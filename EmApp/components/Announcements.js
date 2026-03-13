import React from 'react';

import { 
  StyleSheet, 
  View, 
  Text, 
  SafeAreaView, 
  ScrollView, 
  StatusBar, 
  Image,
  TouchableOpacity 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { supabase } from '../database/supabase';


const getResidentData = async () => {
  const { data, error } = await supabase
    .from('residents')
    .select('*')
    .single(); 

  if (error) console.log(error);
  return data;
};

const Announcements = ({ navigation }) => { 
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      

      <View style={styles.navBar}>
 
        <TouchableOpacity onPress={() => navigation.openDrawer()}>
          <Ionicons name="menu" size={32} color="white" />
        </TouchableOpacity>
        
        <View style={styles.logoRow}>
          <Image 
            source={require('../images/CaviteSeal.png')} 
            style={styles.headerLogo} 
          />
          <Text style={styles.headerTitle}>CivilAccess</Text>
        </View>
        

        <TouchableOpacity 
  onPress={() => navigation.navigate('Settings', { initialView: 'account' })} 
  activeOpacity={0.7}
>
  <Ionicons name="person-circle" size={32} color="white" />
</TouchableOpacity>
      </View>

  
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Latest Announcement</Text>
          <View style={styles.innerBox} />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Announcement</Text>
          <View style={styles.innerBox} />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Announcement</Text>
          <View style={styles.innerBox} />
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#C5EDEB', 
  },
  navBar: {
    height: 60, 
    backgroundColor: '#386660', 
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingTop: StatusBar.currentHeight || 0, 
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerLogo: {
    width: 40,
    height: 40,
    marginRight: 8,
    resizeMode: 'contain',
  },
  headerTitle: {
    color: 'white',
    fontSize: 22,
    fontWeight: 'bold',
  },
  scrollContent: {
    padding: 20,
    alignItems: 'center',
  },
  card: {
    backgroundColor: 'white',
    width: '100%',
    borderRadius: 20,
    padding: 20,
    marginBottom: 25,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1A3C34',
    textAlign: 'center',
    marginBottom: 15,
  },
  innerBox: {
    height: 150, 
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 15,
  },
});

export default Announcements;