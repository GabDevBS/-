import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { Link } from 'expo-router'

export default function index() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Escolha qual função gostaria de usar:</Text>
      <br />
      <TouchableOpacity style={styles.button}><Link href={'/pages/User'} style={styles.link}>Cadastrar Usuário</Link></TouchableOpacity>
      <br />
      <TouchableOpacity style={styles.button}><Link href={'/pages/TasksCadastre'} style={styles.link}>Cadastrar Tarefa</Link></TouchableOpacity>
      <br />
      <TouchableOpacity style={styles.button}><Link href={'/pages/Tasks'} style={styles.link}>Gerenciar Tarefas</Link></TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center'
  },
  text:{
    fontSize: 25,
  },
  button:{
      backgroundColor: '#0056b3',
      textAlign: 'center',
      padding: '20px',
      width: '30%',
      borderRadius: '10px'
  },
  link:{
      color:'#FFFFFF'
  }
})