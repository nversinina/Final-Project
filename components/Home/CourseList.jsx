import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Colors from '../../constant/Colors';
import { imageAssets } from '../../constant/Option';

export default function CourseList({ courseList, heading = "Courses" }) {

    const route = useRouter();
    return (
        <View style={{
            marginTop: 15
        }}>
            <Text style={{
                fontFamily: 'roboto-bold',
                fontSize: 25
            }}>{heading}</Text>

            <FlatList
                data={courseList}
                horizontal={true}
                showsHorizontalScrollIndicator={false}
                renderItem={({ item, index }) => (
                    <TouchableOpacity
                        onPress={() => route.push({
                            pathname: '/courseView/' + item?.docId,
                            params: {
                                courseParams: JSON.stringify(item)
                                // enroll: enroll
                            }
                        })}
                        key={index} style={styles.courseContainer}>
                        <Image source={imageAssets[item.banner_image]}
                            style={{
                                width: '100%',
                                height: 150,
                                borderRadius: 15
                            }}
                        />
                        <Text style={{
                            fontFamily: 'roboto-bold',
                            fontSize: 18,
                            marginTop: 10
                        }}>{item?.courseTitle}</Text>
                        <View style={{
                            display: 'flex',
                            flexDirection: 'row',
                            gap: 5,
                            alignItems: 'center',
                            marginTop: 5
                        }}>
                            <Ionicons name="book-outline" size={20} color="black" />
                            <Text style={{
                                fontFamily: 'roboto',

                            }}>
                                {item?.chapters?.length} Chapters</Text>
                        </View>
                    </TouchableOpacity>
                )}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    courseContainer: {
        padding: 10,
        backgroundColor: Colors.WHITE,
        margin: 6,
        borderRadius: 15,
        width: 260,
        elevation: 1,
        borderWidth: 0.2
    }
})