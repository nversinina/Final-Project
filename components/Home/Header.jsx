import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import { useContext } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Colors from '../../constant/Colors';
import { UserDetailContext } from './../../context/UserDetailContext';

//safe area
// import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function Header() {
    const { userDetail, setUserDetail } = useContext(UserDetailContext)
    const router = useRouter();

    //safe area
    // const insets = useSafeAreaInsets();

    return (
        <View style={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',


        }}>
            <View>
                {/* <Text style={{
                    fontFamily: 'roboto-bold',
                    fontSize: 25,
                    color: Colors.WHITE, marginTop: 20
                }}>Hello, {userDetail?.name}</Text> */}
                <Text style={{
                    fontFamily: 'roboto-bold',
                    fontSize: 30,
                    color: Colors.WHITE,
                    marginTop: 45
                }}>Practice your knowledge </Text>
            </View>
            <TouchableOpacity onPress={() => router.push('/addCourse')}>
                <Ionicons name="settings-outline" size={32} color="white" />
            </TouchableOpacity>
        </View>
    )
}