import React, { useState } from 'react';
import { 
  StyleSheet, View, Text, SafeAreaView, 
  StatusBar, Image, TouchableOpacity, ScrollView 
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

const RequestScreen = ({ navigation }) => {
  const [viewMode, setViewMode] = useState('Submitted');

  const getHeaderTitle = () => {
    if (viewMode === 'History') return 'Request History';
    if (viewMode === 'ID') return 'Identification Cards';
    return 'Submitted Requests';
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      

      <View style={styles.navBar}>
        <TouchableOpacity onPress={() => navigation.openDrawer()}>
          <Ionicons name="menu" size={32} color="white" />
        </TouchableOpacity>
        <View style={styles.logoRow}>
          <Image source={require('../images/CaviteSeal.png')} style={styles.headerLogo} />
          <Text style={styles.headerTitle}>CivilAccess</Text>
        </View>
        <TouchableOpacity 
                  onPress={() => navigation.navigate('Settings', { initialView: 'account' })} 
                  activeOpacity={0.7}>
                  <Ionicons name="person-circle" size={32} color="white" />
                </TouchableOpacity>
      </View>


      <View style={styles.gridContainer}>

  <TouchableOpacity 
    style={styles.squareBtn} 
    onPress={() => navigation.navigate('ApplyID')} 
    activeOpacity={0.7}
  >
    <MaterialCommunityIcons name="card-account-details-outline" size={50} color="white" />
    <Text style={styles.btnLabel}>Apply for ID</Text>
  </TouchableOpacity>


  <TouchableOpacity 
    style={styles.squareBtn} 
    onPress={() => navigation.navigate('RequestDoc')}
    activeOpacity={0.7}
  >
    <MaterialCommunityIcons name="file-document-outline" size={50} color="white" />
    <Text style={styles.btnLabel}>Request Documents</Text>
  </TouchableOpacity>

  <TouchableOpacity 
    style={styles.squareBtn} 
    onPress={() => navigation.navigate('Vehicleassist')}
    activeOpacity={0.7}
  >
    <MaterialCommunityIcons name="car" size={50} color="white" />
    <Text style={styles.btnLabel}>Vehicle assistance</Text>
  </TouchableOpacity>


  <TouchableOpacity 
    style={styles.squareBtn} 
    onPress={() => setViewMode('History')} 
    activeOpacity={0.7}
  >
    <MaterialCommunityIcons name="history" size={50} color="white" />
    <Text style={styles.btnLabel}>History of{"\n"}Requests</Text>
  </TouchableOpacity>
</View>

      <View style={styles.whiteCard}>
        <View style={styles.cardHeaderRow}>
          <Text style={styles.cardTitle}>{getHeaderTitle()}</Text>
          {viewMode !== 'Submitted' && (
            <TouchableOpacity 
              style={styles.absoluteBackBtn} 
              onPress={() => setViewMode('Submitted')}
            >
              <Ionicons name="arrow-back-circle-outline" size={32} color="#386660" />
            </TouchableOpacity>
          )}
        </View>
        <View style={styles.titleUnderline} />

        <ScrollView contentContainerStyle={styles.cardContent}>
          <View style={styles.mainDisplay}>
            <MaterialCommunityIcons 
              name={viewMode === 'History' ? "clipboard-text-search-outline" : "tray-full"} 
              size={80} 
              color="#1A3C34" 
            />
            <Text style={styles.emptyText}>
              No {viewMode.toLowerCase()} items.
            </Text>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    paddingVertical: 20,
    backgroundColor: '#C5EDEB', 
    paddingHorizontal: 20
    
  },
  container: { flex: 1, backgroundColor: '#C5EDEB' },
  navBar: {
    height: 60, backgroundColor: '#386660', flexDirection: 'row',
    alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 15,
    paddingTop: StatusBar.currentHeight || 0,
  },
  logoRow: { flexDirection: 'row', alignItems: 'center' },
  headerLogo: { width: 40, height: 40, marginRight: 8, resizeMode: 'contain' },
  headerTitle: { color: 'white', fontSize: 22, fontWeight: 'bold' },

  topActionArea: { 
    flexDirection: 'row', 
    justifyContent: 'center', 
    alignItems: 'center', 
    paddingVertical: 25, 
    gap: 25 
  },
  squareBtn: { 
    width: 150, 
    height: 150, 
    backgroundColor: '#386660', 
    borderRadius: 22, 
    justifyContent: 'center', 
    alignItems: 'center', 
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    paddingVertical: 50,
    paddingHorizontal: 50,
    marginBottom: 20,
    aspectRatio: 1
  },
  btnLabel: { color: 'white', fontWeight: 'bold', marginTop: 8, fontSize: 16,
  textAlign: 'center'},

  whiteCard: { 
    flex: 1, 
    backgroundColor: 'white', 
    marginHorizontal: 15, 
    borderTopLeftRadius: 35, 
    borderTopRightRadius: 35, 
    paddingTop: 15,
    elevation: 5
  },
  cardHeaderRow: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', 
    width: '100%', 
    position: 'relative', 
    height: 40 
  },
  cardTitle: { fontSize: 19, fontWeight: 'bold', color: '#1A3C34' },
  absoluteBackBtn: { position: 'absolute', right: 15, top: 2 },
  titleUnderline: { 
    width: '50%', 
    height: 1, 
    backgroundColor: '#000000', 
    alignSelf: 'center', 
    marginVertical: 8,
    borderRadius: 2
  },

  cardContent: { paddingBottom: 20 },
  mainDisplay: { marginTop: 80, alignItems: 'center' },
  emptyText: { color: '#AAA', fontStyle: 'italic', textAlign: 'center', marginTop: 10 },
});

export default RequestScreen;