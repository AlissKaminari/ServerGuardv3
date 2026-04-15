import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';

export default function LoginScreen({ navigation }) {

  const [usuario, setUsuario] = useState('');
  const [password, setPassword] = useState('');

  const login = async () => {

    if (!usuario || !password) {
      Alert.alert("Error", "Campos obligatorios");
      return;
    }

    try {
      const res = await fetch('http://172.16.127.28/serverguard/serverguard_api/login.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: `usuario=${usuario}&password=${password}`
      });

      const data = await res.text();

      if (data === "OK") {
        navigation.replace('Main');
      } else {
        Alert.alert("Error", "Datos incorrectos");
      }

    } catch (error) {
      Alert.alert("Error", "No se pudo conectar al servidor");
    }
  };

  return (
    <View style={{ padding: 20, marginTop: 100 }}>
      <Text>Login</Text>

      <TextInput
        placeholder="Usuario o correo"
        value={usuario}
        onChangeText={setUsuario}
        style={{ borderWidth: 1, marginBottom: 10 }}
      />

      <TextInput
        placeholder="Contraseña"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={{ borderWidth: 1, marginBottom: 10 }}
      />

      <Button title="Iniciar sesión" onPress={login} />

      <Text
        style={{ marginTop: 10, color: 'blue' }}
        onPress={() => navigation.navigate('Register')}
      >
        Crear cuenta
      </Text>
    </View>
  );
}