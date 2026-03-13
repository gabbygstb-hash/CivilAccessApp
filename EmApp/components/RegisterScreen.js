import React, { useState } from 'react';
import { 
  StyleSheet, View, Text, TextInput, TouchableOpacity, 
  Image, SafeAreaView, ScrollView, StatusBar, Alert, ActivityIndicator 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { supabase } from '../database/supabase';
import * as ImagePicker from 'expo-image-picker';

const toHex = (str) => {
  if (!str) return null;
  return '\\x' + Array.from(str)
    .map(c => c.charCodeAt(0).toString(16).padStart(2, '0'))
    .join('');
};

const RegisterScreen = ({ navigation }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false); 
  const [errorMsg, setErrorMsg] = useState('');

  const [form, setForm] = useState({
    firstName: '', lastName: '', gender: '', address: '',
    username: '', email: '', phone: '',
    password: '', confirmPassword: '', 
    validIdUri: null, indigencyUri: null
  });

  const handleNext = () => {
    setErrorMsg('');
    const { firstName, lastName, gender, address, validIdUri, indigencyUri } = form;
    const nameRegex = /^[a-zA-Z ]+$/;

    if (!firstName || !lastName || !gender || !address || !validIdUri || !indigencyUri) {
      setErrorMsg("All fields and documents are required.");
      return;
    }
    if (firstName.length < 2 || firstName.length > 16 || !nameRegex.test(firstName)) {
      setErrorMsg("First Name: 2-16 letters only.");
      return;
    }
    if (lastName.length < 2 || lastName.length > 16 || !nameRegex.test(lastName)) {
      setErrorMsg("Last Name: 2-16 letters only.");
      return;
    }
    if (address.length < 5 || address.length > 255) {
      setErrorMsg("Address must be 5-255 characters.");
      return;
    }
    setStep(2);
  };

  const pickImage = async (field) => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: 'images', 
      allowsEditing: true,
      quality: 0.5,
    });
    if (!result.canceled) {
      setForm({ ...form, [field]: result.assets[0].uri });
    }
  };

  const uploadFile = async (uri, folder) => {
    if (!uri) return null;
    try {
      const response = await fetch(uri);
      const blob = await response.blob();
      const arrayBuffer = await blob.arrayBuffer();
      const fileData = new Uint8Array(arrayBuffer);
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.jpg`;
      const filePath = `${folder}/${fileName}`;
      const { data, error } = await supabase.storage
        .from('resident-documents')
        .upload(filePath, fileData, { contentType: 'image/jpeg', upsert: true });
      if (error) throw error;
      const { data: urlData } = supabase.storage.from('resident-documents').getPublicUrl(data.path);
      return urlData.publicUrl;
    } catch (error) {
      throw new Error(`Upload failed: ${error.message}`);
    }
  };

  const handleSignUp = async () => {
    setErrorMsg('');
    const { username, email, phone, password, confirmPassword } = form;
    const userRegex = /^[a-zA-Z0-9_]+$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!username || !email || !phone || !password || !confirmPassword) {
      setErrorMsg("Please fill out all fields.");
      return;
    }
    if (username.length < 3 || username.length > 20 || !userRegex.test(username)) {
      setErrorMsg("Username: 3-20 characters, alphanumeric & underscores.");
      return;
    }
    if (!emailRegex.test(email)) {
      setErrorMsg("Please enter a valid email.");
      return;
    }
    if (phone.length !== 11) {
      setErrorMsg("Phone number must be 11 digits.");
      return;
    }
    if (password.length < 8 || password.length > 64) {
      setErrorMsg("Password must be 8-64 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const validIdUrl = await uploadFile(form.validIdUri, 'valid-ids');
      const indigencyUrl = await uploadFile(form.indigencyUri, 'indigency');
      const cleanEmail = form.email.trim().toLowerCase();
      const hexEmail = toHex(cleanEmail);
      const resId = `RES-2026-${Math.floor(1000 + Math.random() * 9000)}`;

      const { data: existingUser } = await supabase
        .from('residents')
        .select('email')
        .eq('email', hexEmail)
        .maybeSingle();
      
      if (existingUser) {
        setErrorMsg("This email is already registered.");
        setLoading(false);
        return;
      }
      
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: cleanEmail, 
        password: form.password,
      });

      if (authError) throw authError;

      const { error: dbError } = await supabase
        .from('residents')
        .insert([{ 
          id: authData.user.id, 
          first_name: form.firstName, 
          last_name: form.lastName, 
          address: form.address,
          resident_id: resId,
          email: toHex(cleanEmail), 
          mobile_number: toHex(form.phone),
          valid_id: validIdUrl,     
          barangay_indigency: indigencyUrl, 
          gender: form.gender,
          username: form.username
        }]);

      if (dbError) throw dbError;
      navigation.navigate('login'); 
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.header}>
        <Text style={styles.welcomeText}>Create Account</Text>
        <Text style={styles.subText}>{step === 1 ? 'Personal Information' : 'Sign up to Continue'}</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.logoContainer}>
          <Image source={require('../images/CaviteSeal.png')} style={styles.logo} />
        </View>

        <ScrollView 
          showsVerticalScrollIndicator={false} 
          style={styles.scrollForm}
          contentContainerStyle={{ paddingBottom: 40 }}
        >
          {step === 1 ? (
            <View>
              <View style={styles.row}>
                <View style={{ flex: 1, marginRight: 10 }}>
                  <Text style={styles.label}>First Name</Text>
                  <TextInput style={styles.input} value={form.firstName} onChangeText={(t) => setForm({...form, firstName: t})} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.label}>Last Name</Text>
                  <TextInput style={styles.input} value={form.lastName} onChangeText={(t) => setForm({...form, lastName: t})} />
                </View>
              </View>

              <Text style={styles.label}>Gender</Text>
              <View style={styles.row}>
                {['Male', 'Female'].map((g) => (
                  <TouchableOpacity 
                    key={g}
                    style={[styles.dropdown, { flex: 1, marginRight: 5, backgroundColor: form.gender === g ? '#3D6D66' : '#fff' }]}
                    onPress={() => setForm({...form, gender: g})}
                  >
                    <Text style={{ color: form.gender === g ? '#fff' : '#666' }}>{g}</Text>
                  </TouchableOpacity>
                ))}
              </View>
              <Text style={styles.label}>Address</Text>
              <TextInput style={styles.input} value={form.address} onChangeText={(t) => setForm({...form, address: t})} />
              
              <Text style={styles.label}>Upload Valid ID</Text>
              <TouchableOpacity style={styles.uploadBtn} onPress={() => pickImage('validIdUri')}>
                <Ionicons name={form.validIdUri ? "checkmark-circle" : "cloud-upload-outline"} size={20} color="#3D6D66" />
                <Text style={styles.uploadBtnText}>{form.validIdUri ? " File Selected" : " Choose File"}</Text>
              </TouchableOpacity>

              <Text style={styles.label}>Upload Barangay Indigency</Text>
              <TouchableOpacity style={styles.uploadBtn} onPress={() => pickImage('indigencyUri')}>
                <Ionicons name={form.indigencyUri ? "checkmark-circle" : "cloud-upload-outline"} size={20} color="#3D6D66" />
                <Text style={styles.uploadBtnText}>{form.indigencyUri ? " File Selected" : " Choose File"}</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.signUpButton} onPress={handleNext}>
                <Text style={styles.signUpButtonText}>Next</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View>
              <Text style={styles.label}>Username</Text>
              <TextInput style={styles.input} value={form.username} onChangeText={(t) => setForm({...form, username: t})} />
              <Text style={styles.label}>Email</Text>
              <TextInput style={styles.input} keyboardType="email-address" value={form.email} onChangeText={(t) => setForm({...form, email: t})} />
              <Text style={styles.label}>Phone Number</Text>
              <TextInput style={styles.input} keyboardType="phone-pad" value={form.phone} maxLength={11} onChangeText={(t) => setForm({...form, phone: t})} />
              <Text style={styles.label}>Password</Text>
              <TextInput style={styles.input} secureTextEntry value={form.password} onChangeText={(t) => setForm({...form, password: t})} />
              <Text style={styles.label}>Re-enter Password</Text>
              <TextInput style={styles.input} secureTextEntry value={form.confirmPassword} onChangeText={(t) => setForm({...form, confirmPassword: t})} />

              <TouchableOpacity style={styles.signUpButton} onPress={handleSignUp} disabled={loading}>
                {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.signUpButtonText}>Sign up</Text>}
              </TouchableOpacity>

              <TouchableOpacity onPress={() => {setStep(1); setErrorMsg('');}} style={{marginBottom: 10}}>
                <Text style={[styles.footerText, {textDecorationLine: 'underline'}]}>Go Back</Text>
              </TouchableOpacity>
            </View>
          )}

          {errorMsg ? <Text style={styles.errorLabel}>{errorMsg}</Text> : null}

          <TouchableOpacity onPress={() => navigation.navigate('login')}>
            <Text style={styles.footerText}>
              Already have an account? <Text style={styles.link}>Sign In</Text>
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#3D6D66' },
  header: { height: '22%', justifyContent: 'center', alignItems: 'center' },
  welcomeText: { fontSize: 32, fontWeight: 'bold', color: '#fff' },
  subText: { fontSize: 16, color: '#fff', marginTop: 5 },
  card: { flex: 1, backgroundColor: '#EAEAEA', borderTopLeftRadius: 30, borderTopRightRadius: 30, paddingHorizontal: 25 },
  logoContainer: { width: 90, height: 90, borderRadius: 45, backgroundColor: '#fff', alignSelf: 'center', marginTop: -45, justifyContent: 'center', alignItems: 'center', elevation: 8, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 4, zIndex: 1 },
  logo: { width: 100, height: 100, resizeMode: 'contain' },
  scrollForm: { marginTop: 20 },
  label: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 5, marginTop: 10 },
  input: { backgroundColor: '#fff', height: 45, borderRadius: 8, paddingHorizontal: 15, marginBottom: 5, borderWidth: 1, borderColor: '#BBB' },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  
  dropdown: {
    backgroundColor: '#fff', height: 45, borderRadius: 8, paddingHorizontal: 15, 
    borderWidth: 1, borderColor: '#BBB', flexDirection: 'row', 
    alignItems: 'center', justifyContent: 'space-between'
  },
  dropdownText: { color: '#666' },
  uploadBtn: {
    backgroundColor: '#fff', height: 45, borderRadius: 8, borderStyle: 'dashed',
    borderWidth: 1, borderColor: '#3D6D66', flexDirection: 'row', 
    alignItems: 'center', justifyContent: 'center'
  },
  uploadBtnText: { color: '#3D6D66', fontWeight: 'bold' },

  signUpButton: { backgroundColor: '#48C774', height: 55, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginTop: 20, marginBottom: 15 },
  signUpButtonText: { fontSize: 22, fontWeight: 'bold', color: '#fff' },
  footerText: { textAlign: 'center', color: '#666', fontSize: 14 },
  link: { textDecorationLine: 'underline' },
  errorLabel: {
  color: '#FF4136', 
  fontSize: 14, 
  textAlign: 'center', 
  marginBottom: 10,
  fontWeight: '600',
  paddingVertical: 5,
  borderRadius: 5,
},
});

export default RegisterScreen;