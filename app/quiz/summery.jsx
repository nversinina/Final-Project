import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { FlatList, Image, StyleSheet, Text, View } from 'react-native';
import Button from '../../components/Shared/Button';
import Colors from '../../constant/Colors';

export default function QuizSummery() {
    const { quizResultParam } = useLocalSearchParams();
    const quizResult = JSON.parse(quizResultParam)
    const [correctAns, setCorrectAns] = useState(0);
    const [totalQuestion, setTotalQustion] = useState(0);
    const router = useRouter();
    // const [quizResult, setQuizResult] = useState();
    // useEffect(() => {
    //     quizResultParam && setQuizResult(JSON.parse(quizResultParam))
    // }, [quizResultParam])

    useEffect(() => {
        console.log(quizResult);
        quizResult && CalculateResult()
    }, [quizResult])


    const CalculateResult = () => {
        if (quizResult !== undefined) {
            const correctAns_ = Object.entries(quizResult)
                ?.filter(([key, value]) =>
                    value?.isCorrect == true)

            const totalQues_ = Object.keys(quizResult).length;

            setCorrectAns(correctAns_.length);
            setTotalQustion(totalQues_);
        }

    }

    const GetPercMark = () => {
        return ((correctAns / totalQuestion) * 100).toFixed(0)
    }


    return (
        <FlatList
            data={[]}
            ListHeaderComponent={
                <View>
                    <Image source={require('./../../assets/images/wave.png')}
                        style={{
                            width: '100%',
                            height: 700
                        }}
                    />
                    <View style={{
                        position: 'absolute',
                        width: '100%',
                        padding: 35
                    }}>
                        <Text style={{
                            textAlign: 'center',
                            fontFamily: 'roboto-bold',
                            fontSize: 30,
                            color: Colors.WHITE, marginTop: 25
                        }}>Quiz Summary</Text>
                        <View style={{
                            backgroundColor: Colors.WHITE,
                            padding: 20,
                            borderRadius: 20,
                            marginTop: 60,
                            display: 'flex',
                            alignItems: 'center'
                        }}>
                            <Image source={require('./../../assets/images/trophy.png')}
                                style={{
                                    width: 100,
                                    height: 100,
                                    marginTop: -60
                                }}
                            />
                            <Text style={{
                                fontSize: 26,
                                fontFamily: 'roboto-bold',

                            }}>{GetPercMark() > 60 ? 'Congratulations!' : 'Try Again!'}
                            </Text>
                            <Text style={{
                                fontFamily: 'roboto-regular',
                                color: Colors.GRAY,
                                fontSize: 17
                            }}>You answered {GetPercMark()}% correct</Text>

                            <View style={{
                                display: 'flex',
                                flexDirection: 'row',
                                justifyContent: 'space-between',
                                marginTop: 10,
                            }}>
                                <View style={styles.resultTextContainer}>
                                    <Text style={styles.resultText}>Q {totalQuestion}</Text>
                                </View>
                                <View style={styles.resultTextContainer}>
                                    <Text style={styles.resultText}>
                                        ✅ {correctAns}</Text>
                                </View>
                                <View style={styles.resultTextContainer}>
                                    <Text style={styles.resultText}>❌ {totalQuestion - correctAns}</Text>
                                </View>
                            </View>

                        </View>
                        <Button text={'Back To Practice'} onPress={() => router.replace('/(tabs)/home')} />
                        <View style={{
                            marginTop: 25,

                            flex: 1
                        }}>
                            <Text style={{
                                fontFamily: 'roboto-bold',
                                fontSize: 25
                            }}>Summary:</Text>
                            <FlatList
                                data={Object.entries(quizResult)}
                                renderItem={({ item, index }) => {
                                    const quizItem = item[1]; // Access the actual quiz object
                                    return (
                                        <View style={{
                                            padding: 15,
                                            borderWidth: 1,
                                            marginTop: 5,
                                            borderRadius: 15,
                                            backgroundColor: quizItem?.isCorrect == true ? Colors.LIGHT_GREEN : Colors.LIGHT_RED,
                                            borderColor: quizItem?.isCorrect == true ? Colors.GREEN : Colors.RED,
                                        }}>

                                            <Text style={{
                                                fontFamily: 'roboto-regular',
                                                fontSize: 20
                                            }}>{quizItem.question}</Text>
                                            <Text style={{
                                                fontFamily: 'roboto-regular',
                                                fontSize: 15
                                            }}>Ans: {quizItem?.correctAns}</Text>

                                        </View>)

                                }}
                            />
                        </View>

                    </View>
                </View>} />
    )
}

const styles = StyleSheet.create({
    resultTextContainer: {
        padding: 15,
        backgroundColor: Colors.WHITE,
        elevation: 1
    },
    resultText: {
        fontFamily: 'roboto-regular',
        fontSize: 20
    }
})