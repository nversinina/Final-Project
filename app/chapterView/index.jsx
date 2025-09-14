import { useLocalSearchParams, useRouter } from 'expo-router';
import { arrayUnion, doc, updateDoc } from 'firebase/firestore';
import { useState } from 'react';
import { Dimensions, FlatList, StyleSheet, Text, View } from 'react-native';
import * as Progress from 'react-native-progress';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Button from '../../components/Shared/Button';
import { db } from '../../config/firebaseConfig';
import Colors from '../../constant/Colors';


export default function ChapterView() {
    const insets = useSafeAreaInsets();
    const { chapterParams, docId, chapterIndex } = useLocalSearchParams();
    const chapters = JSON.parse(chapterParams);
    const [currentPage, setCurrentPage] = useState(0);
    const [loader, setLoader] = useState(false);
    const router = useRouter();

    const GetProgress = (currentPage) => {
        const perc = (currentPage / chapters?.content?.length);
        return perc;
    }

    const onChapterComplete = async () => {
        //Save Chapter Complete
        setLoader(true)
        await updateDoc(doc(db, 'Courses', docId), {
            completedChapter: arrayUnion(chapterIndex)
        })

        setLoader(false);

        // router.back()
        router.replace('/courseView/' + docId)

        // Go Back
    }


    return (
        <View style={{
            padding: 25,
            backgroundColor: Colors.WHITE,
            flex: 1,
            paddingTop: insets.top
        }}>
            <Progress.Bar progress={GetProgress(currentPage)}
                width={Dimensions.get('screen').width * 0.85} />

            <FlatList data={[]}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={
                    <View style={{
                        marginTop: 20
                    }}>
                        <Text style={{
                            fontFamily: 'roboto-bold',
                            fontSize: 25
                        }}>{chapters?.content[currentPage]?.topic}</Text>

                        <Text style={{
                            fontFamily: 'roboto-regular',
                            fontSize: 20,
                            marginTop: 7
                        }}>{chapters?.content[currentPage]?.explain}</Text>

                        {chapters?.content[currentPage]?.code &&
                            <Text style={[styles.codeExampleText, { backgroundColor: Colors.BLACK, color: Colors.WHITE }]}>{chapters?.content[currentPage]?.code}</Text>}
                        {/* <Text>Example:</Text> */}
                        {chapters?.content[currentPage]?.example && <Text style={styles.codeExampleText}>{chapters?.content[currentPage]?.example}</Text>}
                        <View style={{
                            height: 200
                        }}>
                        </View>
                    </View>} />

            <View style={{
                position: 'absolute',
                bottom: 15,
                width: '100%',
                left: 25
            }}>
                {chapters?.content?.length - 1 != currentPage ?
                    <Button text={'Next'} onPress={() => setCurrentPage(currentPage + 1)} />
                    : <Button text={'Finish'} onPress={() => onChapterComplete()} loading={loader} />}
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    codeExampleText: {
        padding: 15,
        backgroundColor: Colors.BG_GRAY,
        borderRadius: 15,
        fontFamily: 'roboto-regular',
        fontSize: 18,
        marginTop: 15
    }
})