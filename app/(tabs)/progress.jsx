import { useRouter } from 'expo-router';
import { collection, getDocs, orderBy, query, where } from 'firebase/firestore';
import { useContext, useEffect, useState } from 'react';
import { FlatList, Image, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import CourseProgressCard from '../../components/Shared/CourseProgressCard';
import { db } from '../../config/firebaseConfig';
import Colors from '../../constant/Colors';
import { UserDetailContext } from '../../context/UserDetailContext';

export default function Progress() {
    const { userDetail, setUserDetail } = useContext(UserDetailContext);
    const [courseList, setCourseList] = useState([]);
    const [loading, setLoading] = useState(false);
    const route = useRouter();
    const insets = useSafeAreaInsets();
    useEffect(() => {
        userDetail && GetCourseList();
    }, [userDetail])

    const GetCourseList = async () => {
        setLoading(true)
        setCourseList([])
        const q = query(collection(db, 'Courses'), where("createdBy", '==', userDetail?.email),
            orderBy('createdOn', 'desc'));
        const querySnapshot = await getDocs(q);

        querySnapshot.forEach((doc) => {
            console.log("-->", doc.data());
            setCourseList(prev => [...prev, doc.data()])
        })
        setLoading(false);
    }
    return (
        // <FlatList data={[]}
        //     ListHeaderComponent={
        <View style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
            <Image source={require('./../../assets/images/wave.png')}
                style={{
                    position: 'absolute',
                    width: '100%',
                    height: 700,
                }}
            />
            <View style={{
                width: '100%',
                paddingTop: insets.top,
                padding: 25,
                marginTop: 20,
                flex: 1
            }}>

                <Text style={{
                    fontFamily: 'roboto-bold',
                    fontSize: 30,
                    color: Colors.WHITE,
                    marginBlock: 10,
                }}>Your Progress</Text>
                <FlatList
                    data={courseList}
                    showsVerticalScrollIndicator={false}
                    onRefresh={() => GetCourseList()}
                    refreshing={loading}
                    renderItem={({ item, index }) => (
                        <TouchableOpacity onPress={() => route.push({
                            pathname: '/courseView/' + item?.docId,
                            params: {
                                courseParams: JSON.stringify(item)
                            }
                        })}>
                            <CourseProgressCard item={item} width={'96%'} />
                        </TouchableOpacity>
                    )}
                />

            </View>
        </View>
        // } />
    )
}