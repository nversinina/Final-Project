import { Ionicons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import { useContext } from 'react'
import { Image, Pressable, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import Colors from '../../constant/Colors'
import { imageAssets } from '../../constant/Option'

import { UserDetailContext } from './../../context/UserDetailContext'

export default function Intro({ course }) {
    const router = useRouter();
    const { userDetail, setUserDetail } = useContext(UserDetailContext)



    //safe area
    const insets = useSafeAreaInsets();




    // const [loading, setLoading] = useState(false);

    // const onEnrollCourse = async () => {
    //     if (userDetail?.member == false) {
    //         router.push('/subscriptionWall')
    //         return;
    //     }
    //     const docId = Date.now().toString();
    //     setLoading(true)
    //     const data = {
    //         ...course,
    //         createdBy: userDetail?.email,
    //         createdOn: new Date(),
    //         enrolled: true
    //     }
    //     await setDoc(doc(db, 'Courses', docId), data)
    //     router.push({
    //         pathname: '/courseView/' + docId,
    //         params: {
    //             courseParams: JSON.stringify(data),
    //             enroll: false
    //         }
    //     })
    //     setLoading(false);
    // }




    return (
        <View style={{

        }}>

            <Image source={imageAssets[course?.banner_image]}
                style={{
                    width: '100%',
                    height: 280
                }}
            />
            <View style={{
                padding: 20,
                marginTop: -10,
                borderTopRightRadius: 25,
                borderTopLeftRadius: 25,
                backgroundColor: Colors.WHITE
            }}>
                <Text style={{
                    fontFamily: 'roboto-bold',
                    fontSize: 25,

                }}>{course?.courseTitle}</Text>
                <View style={{
                    display: 'flex',
                    flexDirection: 'row',
                    gap: 5,
                    alignItems: 'center',
                    marginTop: 5
                }}>
                    <Ionicons name="book-outline" size={20} color={Colors.PRIMARY} />
                    <Text style={{
                        fontFamily: 'roboto',
                        fontSize: 18,
                        color: Colors.PRIMARY
                    }}>
                        {course?.chapters?.length} Chapters</Text>
                </View>
                <Text style={{
                    fontFamily: 'roboto-bold',
                    fontSize: 20,
                    marginTop: 10
                }}>Description:</Text>
                <Text style={{
                    fontFamily: 'roboto',
                    fontSize: 18,
                    color: Colors.GRAY
                }}>{course?.description}</Text>

                {/* <Button text={'Start Now'}
                    onPress={() => console.log('')}
                /> */}
                
            </View>
            <Pressable style={{
                position: 'absolute',
                padding: 10,
                //Safe area
                paddingTop: insets.top
            }}
                onPress={() => router.back()}
            >
                <Ionicons name="arrow-back" size={34} color="black"/>
            </Pressable>

        </View>
    )
}