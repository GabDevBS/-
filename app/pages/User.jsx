import React, { useState } from 'react'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { TextInput } from 'react-native-web'

export default function User() {
    const [name,setName] = useState('')
    const [email, setEmail] = useState('')

    const cadastrar = () => {
        const dados = {
            name,
            email
        }
        fetch('localhost:8800/register',
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(dados)
          })
          .then(res => {
            if (!res.ok) throw new Error("falha")
            return res.json()
          })
          .catch(err => {
            alert("Falha ao realizar o login")
          })
      }
  return (
    <View style={styles.container}>
    <Text style={styles.text}>Nome</Text>
      <TextInput
      placeholder='Digite Seu nome'
      placeholderTextColor={'black'}
      onChange={setName}
      value={name}
      style={styles.input}
      >
      </TextInput>
    <Text style={styles.text}>Email</Text>
      <TextInput
      placeholder='nome@exemplo.com'
      placeholderTextColor={'black'}
      onChange={setEmail}
      value={email}
      style={styles.input}
      >
      </TextInput>
      <TouchableOpacity style={styles.btn} onChange={cadastrar()}>Cadastrar</TouchableOpacity>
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
      input: {
        backgroundColor: '#aaa',
        height: 45,
        borderColor: '#ddd',
        borderWidth: 1,
        borderRadius: 5,
        paddingHorizontal: 10,
        marginBottom: 15,
        fontSize: 16
      },
      btn:{
            backgroundColor: '#0056b3',
            textAlign: 'center',
            padding: '20px',
            width: '15%',
            borderRadius: '10px',
            color: '#FFFFFF'
      }
})