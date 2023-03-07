import React, {useState} from 'react';
import {View} from 'react-native';
// import {faCheckCircle} from '@fortawesome/free-solid-svg-icons';
import {isFulfilled} from '@reduxjs/toolkit';
import PrimaryButton from '../../components/primaryButton/primaryButton';
import theme from '../../styles/theme';
import Logo from '../../components/logo/logo';
import {HOME_SCREEN} from '../../constants/screenConstants';
import QuestionManager from '../../components/questionManager/questionManager';
import {saveFormsQuestions} from './surveySlice';
import {cleanDeepLink} from '../auth/authSlice';
import useAppNavigation from '../../hooks/useAppNavigation';
import {useAppDispatch, useAppSelector} from '../../store';
import {addMessages, showMessage} from '../home/homeSlice';

const Survey: React.FC = () => {
    const dispatch = useAppDispatch();
    const navigation = useAppNavigation();
    const {surveyQuestion, npsSurvey} = useAppSelector((state) => {
        return {
            surveyQuestion: state.survey.survey_question,
            npsSurvey: state.home.nps_survey,
        };
    });

    const [answer, setAnswer] = useState(9);

    const surveyCompleted = () => {
        navigation.navigate(HOME_SCREEN);
        dispatch(
            addMessages([
                {
                    title: 'Thank you for your time.',
                    message: '',
                    iconType: 'faCheckCircle',
                    iconColor: theme.colors.COLOR_PRIMARY,
                    iconSize: 55,
                    buttonText: 'MAIN MENU',
                    hasLogo: true,
                    actionButton: () => dispatch(cleanDeepLink()),
                },
            ]),
        );
        dispatch(showMessage());
    };

    const saveHandler = async () => {
        if (npsSurvey) {
            const result = await dispatch(
                saveFormsQuestions({answer, question_id: npsSurvey.question_id, loan_id: npsSurvey.loan_id}),
            );
            if (isFulfilled(result) && result.payload && Object.keys(result.payload).length === 0) {
                surveyCompleted();
            }
        } else {
            surveyCompleted();
        }
    };

    return (
        <View style={theme.styles.container}>
            <View>
                <View style={theme.styles.itemCentered}>
                    <Logo fixedSize />
                </View>
                <View>
                    <View style={[theme.styles.verticalSpace, theme.styles.flexOne]}>
                        <View style={[theme.styles.flexOne]}>
                            <QuestionManager
                                key={surveyQuestion.id}
                                survey_question={surveyQuestion}
                                answer={answer}
                                setAnswer={setAnswer}
                            />
                        </View>
                    </View>
                </View>
                <View style={theme.styles.bottomOfScreen}>
                    <PrimaryButton
                        disabled={false}
                        title="NEXT"
                        onPress={saveHandler}
                        eventName="tap_event_nextQuestion"
                    />
                </View>
            </View>
        </View>
    );
};

export default Survey;
