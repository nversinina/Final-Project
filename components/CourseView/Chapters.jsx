import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Colors from '../../constant/Colors';

export default function Chapters({ course }) {
    const router = useRouter();

    const isChapterCompleted = (index) => {
        const isCompleted = course?.completedChapter?.find(item => Number(item) == index)

        return isCompleted ? true : false
    }
    return (
        <View style={{
            padding: 20
        }}>
            <Text style={{
                fontFamily: 'roboto-bold',
                fontSize: 25
            }}>Chapters</Text>

            <FlatList
                data={course?.chapters}
                renderItem={({ item, index }) => (
                    <TouchableOpacity onPress={() => {
                        router.push({
                            pathname: '/chapterView',
                            params: {
                                chapterParams: JSON.stringify(item),
                                docId: course?.docId,
                                chapterIndex: index
                            }
                        })
                    }} style={{
                        padding: 18,
                        borderWidth: 0.5,
                        borderRadius: 15,
                        marginTop: 10,
                        display: 'flex',
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',

                        // flexWrap: 'wrap'
                    }}>
                        <View style={{
                            display: 'flex',
                            flexDirection: 'row',
                            gap: 10,
                            flex: 1
                            // flexWrap: 'wrap'
                        }}>
                            <Text style={styles.chapterText}>{index + 1}.</Text>
                            <Text style={styles.chapterText}>{item?.chapterName}</Text>
                        </View>
                        {isChapterCompleted(index) ?
                            <Ionicons name="checkmark-circle" size={24} color={Colors.GREEN} />
                            : <Ionicons name="play" size={24} color={Colors.PRIMARY} />}
                    </TouchableOpacity>
                )}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    chapterText: {
        fontFamily: 'roboto-regular',
        fontSize: 20,
        flexShrink: 1,
        flexWrap: 'wrap'
    }
})