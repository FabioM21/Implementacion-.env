import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { supabase } from './lib/supabase';

export default function App() {
  console.log('Supabase cliente:', supabase ? 'Conectado' : 'Error');

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Implementación de Supabase</Text>
      <Text style={styles.subtitulo}> Conexión con Supabase activa</Text>
      <Text style={styles.info}>Variables cargadas desde .env</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#0f3460',
  },
  subtitulo: {
    fontSize: 16,
    color: '#2e7d32',
  },
  info: {
    fontSize: 13,
    color: '#888888',
  },
});