import { Pressable, Text, StyleSheet } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'




type Props = {
   
    onPress: () => void
  }
export default function BotaoVoltar({ onPress }: Props) {

  // Hook de navegação do Expo Router
  const router = useRouter()

  return (

    <Pressable  
      style={styles.botao} onPress={onPress} >
              
    

      {/* Ícone de seta */}
      <Ionicons
        name="arrow-back"
        size={22}
        color="#fff"
      />

     

    </Pressable>
  )
}

const styles = StyleSheet.create({

  botao: {
    position: 'absolute',
    top: 40,
    left: 20,

    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,

    backgroundColor: '#5DB138',

    paddingVertical: 12,
    paddingHorizontal: 18,

    borderRadius: 12,
  },

  texto: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },

})