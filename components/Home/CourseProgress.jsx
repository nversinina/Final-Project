import { useRouter } from 'expo-router';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import Colors from '../../constant/Colors';
import CourseProgressCard from '../Shared/CourseProgressCard';

export default function CourseProgress({ courseList }) {

    const router = useRouter();

    return (
        <View style={{
            marginTop: 10
        }}>
            <Text style={{
                fontFamily: 'roboto-bold',
                fontSize: 25,
                color: Colors.WHITE
            }}>Progress</Text>

            <FlatList
                data={courseList}
                horizontal={true}
                showsHorizontalScrollIndicator={false}
                renderItem={({ item, index }) => (
                    <TouchableOpacity onPress={() => router.push({
                        pathname: '/courseView/' + item?.docId,
                        params: {
                            courseParams: JSON.stringify(item)
                            // enroll: false
                        }
                    })} key={index}>
                        <CourseProgressCard item={item} />
                    </TouchableOpacity>
                )}
            />
        </View>
    )
}