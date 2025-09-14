import { collection, getDocs, orderBy, query, where } from 'firebase/firestore'
import { useContext, useEffect, useState } from 'react'
import { FlatList, Image, Platform, View } from 'react-native'
import Header from '../../components/Home/Header'
import PraticeSection from '../../components/Home/PracticeSection'
import { UserDetailContext } from '../../context/UserDetailContext'
import { db } from './../../config/firebaseConfig'
import Colors from './../../constant/Colors'

export default function Home() {

    const { userDetail, setUserDetail } = useContext(UserDetailContext);
    const [courseList, setCourseList] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        userDetail && GetCourseList();
    }, [userDetail])

    const GetCourseList = async () => {
        setLoading(true)
        setCourseList([])
        try {
            const q = query(collection(db, 'Courses'), where("createdBy", '==', userDetail?.email), orderBy('createdOn', 'desc'));
            const querySnapshot = await getDocs(q);

            querySnapshot.forEach((doc) => {
                // console.log("--", doc.data());
                setCourseList(prev => [...prev, doc.data()])
            })
            setLoading(false);

        }
        catch (e) {
            setLoading(false);

        }
    }
    return (
        <FlatList
            data={[]}
            onRefresh={() => GetCourseList()}
            refreshing={loading}
            style={{
                flex: 1,
                backgroundColor: Colors.WHITE
            }}
            ListHeaderComponent={
                <View >
                    <Image source={require('./../../assets/images/wave.png')}
                        style={{
                            position: 'absolute',
                            width: '100%',
                            height: 700
                        }}
                    />
                    <View style={{
                        padding: 20,
                        paddingTop: (Platform.OS == 'ios' || Platform.OS == 'web') && 45,

                    }}>
                        <Header />
                            <View>
                                {/* <CourseProgress courseList={courseList} /> */}
                                <PraticeSection />
                                {/* <CourseList courseList={courseList} /> */}

                            </View>

                    </View>
                </View>
            } />
    )
}