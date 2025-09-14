import { FlatList, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import CourseListByCategory from '../../components/Explore/CourseListByCategory'
import { CourseCategory } from '../../constant/Option'
import Colors from './../../constant/Colors'

export default function Explore() {

    const insets = useSafeAreaInsets();
    return (
        <FlatList data={[]}
            style={{
                flex: 1,
                backgroundColor: Colors.WHITE,
                paddingTop: insets.top

            }}
            ListHeaderComponent={
                <View style={{
                    padding: 25,
                    backgroundColor: Colors.WHITE,
                    flex: 1
                }}>
                    <Text style={{
                        fontFamily: 'roboto-bold',
                        fontSize: 30,

                    }}>Explore the topics</Text>

                    {CourseCategory.map((item, index) => (
                        <View key={index} style={{
                            marginTop: 10
                        }}>
                            {/* <Text style={{
                        fontFamily: 'outfit-bold',
                        fontSize: 20,
                    }}>{item}</Text> */}
                            <CourseListByCategory category={item} />
                        </View>
                    ))}

                </View>} />
    )
}