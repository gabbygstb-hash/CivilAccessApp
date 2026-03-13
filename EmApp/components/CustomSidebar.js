import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, SafeAreaView } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { CommonActions } from '@react-navigation/native';
import { supabase } from '../database/supabase';

//just so you know the expo vector icons came from the expo app stuff

const CustomSidebar = ({ navigation }) => {
  const [userName, setUserName] = useState('Loading...');

  useEffect(() => {
    fetchUserProfile();
  }, []);

  const fetchUserProfile = async () => {
    try {

      const { data: { user }, error: authError } = await supabase.auth.getUser();
      
      if (authError || !user) {
        setUserName('Guest');
        return;
      }
      const { data, error } = await supabase
        .from('residents')
        .select('username')
        .eq('id', user.id) 
        .single();

      if (error) {
        console.error('Error fetching username:', error.message);
        setUserName('User'); 
      } else if (data) {
        setUserName(data.username); 
      }
    } catch (err) {
      console.error('Unexpected error:', err);
      setUserName('User');
    }
  };

  const menuItems = [
    { name: 'Announcements', icon: 'megaphone-outline', type: 'Ionicons' },
    { name: 'Safety Reports', icon: 'shield-account-outline', type: 'MaterialCommunityIcons' },
    { name: 'Emergency Alerts', icon: 'ambulance', type: 'MaterialCommunityIcons' },
    { name: 'Facilities and Hotlines', icon: 'office-building', type: 'MaterialCommunityIcons' },
    { name: 'Request', icon: 'hand-pointing-up', type: 'MaterialCommunityIcons' },
    { name: 'Contact help', icon: 'account-box', type: 'MaterialCommunityIcons' },
    { name: 'Sos', icon: 'alert-outline', type: 'Ionicons' },
    { name: 'Settings', icon: 'settings-outline', type: 'Ionicons' },
  ];

  return (
    <SafeAreaView style={styles.container}>

      <View style={styles.profileHeader}>
        <Ionicons name="person-circle" size={50} color="#48C774" />
        <Text style={styles.userName}>{userName}</Text> 
      </View>

      <View style={styles.divider} />


      <View style={styles.menuList}>
        {menuItems.map((item, index) => (
          <TouchableOpacity key={index} style={styles.menuItem}
          onPress={()=> { 
            navigation.dispatch(
    CommonActions.reset({
      index: 0,
      routes: [
        { 
          name: item.name,
          state: {
            routes: [{ name: item.name + 'Main' }], 
          },
        },
      ],
    })
  );
}}>
            {item.type === 'Ionicons' ? (
              <Ionicons name={item.icon} size={24} color="white" style={styles.icon} />
            ) : (
              <MaterialCommunityIcons name={item.icon} size={24} color="white" style={styles.icon} />
            )}
            <Text style={styles.menuText}>{item.name}</Text>
          </TouchableOpacity>
        ))}
      </View>


      <TouchableOpacity 
        style={styles.logoutButton} 
        onPress={() => navigation.navigate('login')}
      >
        <Ionicons name="log-out-outline" size={24} color="white" />
        <Text style={styles.menuText}>Logout</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );

};
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#2D4B46' },
  profileHeader: { flexDirection: 'row', alignItems: 'center', padding: 20, marginTop: 20 },
  userName: { color: 'white', fontSize: 20, fontWeight: 'bold', marginLeft: 10 },
  divider: { height: 2, backgroundColor: '#E1B02A', marginHorizontal: 20, marginBottom: 10 },
  menuList: { flex: 1, paddingHorizontal: 10 },
  menuItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 15, paddingHorizontal: 15 },
  icon: { marginRight: 15 },
  menuText: { color: 'white', fontSize: 16, fontWeight: '500' },
  logoutButton: { flexDirection: 'row', alignItems: 'center', padding: 20, borderTopWidth: 1, borderColor: '#3d5c58' }
});

export default CustomSidebar;