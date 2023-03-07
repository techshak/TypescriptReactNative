import React, {Dispatch, SetStateAction} from 'react';
import {View} from 'react-native';
import {Question} from '../../features/survey/surveySlice';
import theme from '../../styles/theme';
import SliderInput from '../slider/slider';
import Title, {TEXT_TYPE_TITLE} from '../title/title';

interface QuestionManagerProps {
    survey_question: Question;
    answer: number;
    setAnswer: Dispatch<SetStateAction<number>>;
}

const QuestionManager: React.FC<QuestionManagerProps> = ({survey_question, answer, setAnswer}) => {
    let questionElement = <View />;
    /* eslint indent: [2, 4, {"SwitchCase": 1}] */
    switch (survey_question.question_type) {
        case 0:
            questionElement = (
                <View style={theme.styles.flexOne}>
                    <View
                        style={[
                            theme.styles.biggerMarginBottom,
                            theme.styles.horizontalSpace,
                            theme.styles.titleMarginLeft,
                        ]}
                    >
                        <Title titleType={TEXT_TYPE_TITLE} text={survey_question.question} />
                    </View>
                    <View style={[theme.styles.flexOne, {width: '85%', alignSelf: 'center'}]}>
                        {/* slider */}
                        <SliderInput
                            minimumValue={survey_question.minimum_score}
                            maximumValue={survey_question.maximum_score}
                            initialValue={answer}
                            setValue={setAnswer}
                            symbol=""
                            step={1}
                            error={null}
                        />
                    </View>
                </View>
            );
            break;
        default:
            questionElement = <View />;
    }
    return questionElement;
};

export default QuestionManager;
