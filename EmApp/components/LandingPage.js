import React from 'react';
import { 
  StyleSheet, View, Text, SafeAreaView, 
  StatusBar, Image, TouchableOpacity 
} from 'react-native';

const LandingPage = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      <View style={styles.content}>

        <View style={styles.topSpacer} />
        <Image 
          source={require('../images/CaviteSeal.png')} 
          style={styles.logo} 
        />


        <Text style={styles.brandTitle}>CivilAccess</Text>


        <View style={styles.descriptionContainer}>
          <Text style={styles.mainDesc}> Smart Barangay Services & Safety</Text>
          <br/>
          <Text style={styles.mainDesc}>with AI assisted program planner</Text>
        </View>


        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={styles.getStartedBtn}
            onPress={() => navigation.navigate('login')} 
          >
            <Text style={styles.getStartedText}>GET STARTED</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.learnMoreBtn}
            onPress={() => navigation.navigate('learn')}
          >
            <Text style={styles.learnMoreText}>LEARN MORE</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#386660',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingHorizontal: 30,
  },
  topSpacer: {
    height: '12%'
},
  logo: {
    width: 160,
    height: 160,
    resizeMode: 'contain',
    marginBottom: 10,
  },
  brandTitle: {
    fontSize: 42,
    fontWeight: 'bold',
    color: 'white',
    letterSpacing: 1,
  },
  descriptionContainer: {
    marginTop: 20,
    alignItems: 'center',
  },
  mainDesc: {
    fontSize: 18,
    fontWeight: '600',
    color: 'white',
    textAlign: 'center',
  },
  subDesc: {
    fontSize: 16,
    color: 'white',
    textAlign: 'center',
    marginTop: 5,
    fontStyle: 'italic',
  },
  buttonContainer: {
    width: '100%',
    marginTop: 60,
  },
  getStartedBtn: {
    backgroundColor: '#FBC02D', 
    paddingVertical: 18,
    borderRadius: 10,
    alignItems: 'center',
    elevation: 5, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    marginBottom: 15,
  },
  getStartedText: {
    color: '#1A3C34',
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  learnMoreBtn: {
    backgroundColor: 'transparent',
    paddingVertical: 18,
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FBC02D', 
  },
  learnMoreText: {
    color: '#FBC02D',
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});

export default LandingPage;