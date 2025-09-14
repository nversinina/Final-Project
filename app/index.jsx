import { useRouter } from "expo-router";
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from "firebase/firestore";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Colors from '../constant/Colors';
import { auth, db } from './../config/firebaseConfig';

export default function Index() {

  const router = useRouter();

    onAuthStateChanged(auth, async (user) => {
    if (user && !userDetail?.name) {
      console.log(user);
      const result = await getDoc(doc(db, 'users', user?.email));
      setUserDetail(result.data())
      router.replace('/(tabs)/home')
    }
  })

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: Colors.WHITE
      }}
    >
      <Image source={require('./../assets/images/landing.png')}
        style={{
          width: '100%',
          height: 300,
          marginTop: 70
        }}
      />  

      <View style={{
        padding: 25,
        backgroundColor: Colors.PRIMARY,
        height: '100%',
        borderTopLeftRadius: 35,
        borderTopRightRadius: 35

      }}>
        <Text style={{
          fontSize: 30,
          fontWeight: 'bold',
          color:Colors.WHITE,
          fontFamily: 'roboto-bold'
        }}>Welcome to PrepGuru, your local safety expert</Text>

        <Text style={{
          fontSize: 20,
          marginTop: 20,
          color:Colors.WHITE,
          fontFamily: 'roboto-regular'
        }}>Stay one step ahead of emergencies with learning tools, action plans, and neighborhood insights.</Text>

        <TouchableOpacity style={styles.button}
          onPress={() => router.push('auth/signUp')}
        >
          <Text style={[styles.buttonText, {color: Colors.PRIMARY}]}>Get started</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push('auth/signIn')} style={[styles.button, {
          backgroundColor: Colors.PRIMARY, 
          borderWidth: 1,
          borderColor: Colors.WHITE
        }]}>
          <Text style={[styles.buttonText, {color: Colors.WHITE}]}>Already have an account</Text>
        </TouchableOpacity>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  button:{
    padding: 15,
    backgroundColor: Colors.WHITE,
    marginTop: 20,
    borderRadius:10
  },
  buttonText:{
    textAlign:'center',
    fontSize: 18,
    fontFamily: 'roboto-bold'
  }
})