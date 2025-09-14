import { Ionicons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import { signOut } from 'firebase/auth'
import { useContext } from 'react'
import { FlatList, Image, Text, TouchableOpacity, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { ProfileMenu } from '../../constant/Option'
import { auth } from './../../config/firebaseConfig'
import Colors from './../../constant/Colors'
import { UserDetailContext } from './../../context/UserDetailContext'


export default function Profile() {
    const { userDetail, setUserDetail } = useContext(UserDetailContext)
    const insets = useSafeAreaInsets();
    const router = useRouter();
    const onMenuClick = (menu) => {
        if (menu.name == 'Logout') {
            signOut(auth).then(() => {
                // Sign-out successful.
                setUserDetail(null)
                router.push('/');

            }).catch((error) => {
                // An error happened.
            });

        }
        else {
            router.push(menu.path)
        }
    }
    return (
        <View style={{
            padding: 25,
            flex: 1,
            backgroundColor: Colors.WHITE,
            paddingTop: insets.top,
            marginTop: 25,

        }}>
            <Text style={{
                fontFamily: 'roboto-bold',
                fontSize: 30,

            }}>Profile</Text>

            <View style={{
                display: 'flex',
                alignItems: 'center'
            }}>
                <Image source={require('./../../assets/images/logo.png')}
                    style={{
                        width: 200,
                        height: 200
                    }} />
                <Text style={{
                    fontFamily: 'roboto-bold',
                    fontSize: 27
                }}>{userDetail?.name}</Text>

                <Text style={{
                    fontFamily: 'roboto-regular',
                    fontSize: 20,
                    color: Colors.GRAY
                }}>{userDetail?.email}</Text>
            </View>

            <FlatList
                data={ProfileMenu}
                renderItem={({ item, index }) => (
                    <TouchableOpacity onPress={() => onMenuClick(item)} style={{
                        display: 'flex',
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 7,
                        marginTop: 5,
                        padding: 17,
                        backgroundColor: Colors.WHITE,
                        elevation: 1,

                        borderRadius: 15
                    }}>
                        <Ionicons name={item.icon} size={24}
                            color={Colors.PRIMARY} style={{
                                padding: 10,
                                borderRadius: 10,
                                backgroundColor: Colors.BG_GRAY
                            }} />
                        <Text style={{
                            fontFamily: 'roboto-regular',
                            fontSize: 20
                        }}>{item.name}</Text>
                    </TouchableOpacity>
                )}
            />
        </View>
    )
}