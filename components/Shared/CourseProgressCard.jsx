import { Image, Text, View } from 'react-native';
import * as Progress from 'react-native-progress';
import Colors from '../../constant/Colors';
import { imageAssets } from '../../constant/Option';

export default function CourseProgressCard({ item, width = 280 }) {

    const GetCompletedChapters = (course) => {
        const completedChapter = course?.completedChapter?.length;
        const perc = completedChapter / course?.chapters?.length;
        return perc ?? 0
    }
    return (
        <View style={{
            margin: 7,
            padding: 15,
            backgroundColor: Colors.WHITE,
            borderRadius: 15,
            width: width,
        }}>
            <View style={{
                display: 'flex',
                flexDirection: 'row',
                gap: 8
            }}>
                <Image source={imageAssets[item?.banner_image]}
                    style={{
                        width: 80,
                        height: 80,
                        borderRadius: 8
                    }}
                />
                <View style={{
                    flex: 1
                }}>
                    <Text
                        numberOfLines={2}
                        style={{
                            fontFamily: 'roboto-bold',
                            fontSize: 19,
                            flexWrap: 'wrap'
                        }}>{item?.courseTitle}</Text>
                    <Text style={{
                        fontFamily: 'outfit',
                        fontSize: 15
                    }}>{item?.chapters?.length} Chapter</Text>

                </View>
            </View>

            <View style={{
                marginTop: 10
            }}>
                <Progress.Bar progress={GetCompletedChapters(item)}
                    height={8}
                    width={width - 30} />
                <Text style={{
                    fontFamily: 'roboto',
                    marginTop: 2
                }}>{item?.completedChapter?.length ?? 0} Out of {item.chapters?.length} Chapter Completed</Text>
            </View>
        </View>
    )
}