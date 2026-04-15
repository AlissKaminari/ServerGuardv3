import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';

export default function RegisterScreen({ navigation }) {

  const [usuario, setUsuario] = useState('');
  const [password, setPassword] = useState('');

  const register = async () => {

    if (!usuario || !password) {
      Alert.alert("Error", "Campos obligatorios");
      return;
    }

    try {
      const res = await fetch('http://172.16.127.28/serverguard/serverguard_api/insertar.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: `nombre=${usuario}&password=${password}&correo=&telefono=`
      });

      const data = await res.text();

      if (data === "OK") {
        Alert.alert("Registro exitoso");
        navigation.replace('Login');
      } else {
        Alert.alert("Error", data);
      }

    } catch (error) {
      Alert.alert("Error", "No se pudo conectar");
    }
  };

  return (
    <View style={{ padding: 20, marginTop: 100 }}>
      <Text>Registro</Text>

      <TextInput
        placeholder="Usuario"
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

      <Button title="Registrarse" onPress={register} />
    </View>
  );
}