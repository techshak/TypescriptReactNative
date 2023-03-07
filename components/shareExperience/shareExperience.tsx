import React, {useEffect} from 'react';
import {View} from 'react-native';
import {ActiveLoanType, Nps, OngoingLoanApplicationType} from '../../features/home/homeSlice';
import ShareExperienceCard from './shareExperienceCard';
import {getFormQuestion} from '../../features/survey/surveySlice';
import {SURVEY_SCREEN} from '../../constants/screenConstants';
import useAppNavigation from '../../hooks/useAppNavigation';
import {useAppDispatch} from '../../store';

interface ShareExperienceProps {
    ongoingLoanApplication: OngoingLoanApplicationType | null;
    activeLoan: ActiveLoanType | null;
    submittedRating: boolean;

    nps_survey: Nps | null;
}

const ShareExperience: React.FC<ShareExperienceProps> = ({
    ongoingLoanApplication,
    activeLoan,
    submittedRating,
    nps_survey,
}) => {
    const dispatch = useAppDispatch();
    const navigation = useAppNavigation();
    const hasSubmittedRating = submittedRating;

    const getSurvey = async () => {
        if (nps_survey) {
            await dispatch(
                getFormQuestion({
                    question_id: nps_survey.question_id,
                    loan_id: nps_survey.loan_id,
                }),
            );
        }
    };

    // check if there's a nps survey to answer
    useEffect(() => {
        getSurvey();
    }, [nps_survey]);

    if (nps_survey) {
        return (
            <ShareExperienceCard
                message="Would you recommend Lendigo to a Friend?"
                submessage="Kindly take a minute to give us your feedback by clicking the button below."
                buttonTitle="GO TO SURVEY"
                action={() => navigation.navigate(SURVEY_SCREEN)}
                eventName="tap_nps_survey"
            />
        );
    }
    if ((ongoingLoanApplication || activeLoan) && !hasSubmittedRating) {
        return (
            <ShareExperienceCard
                message="Tell us how your application experience was"
                buttonTitle="LET'S GO"
                eventName="tap_rate_experience"
            />
        );
    }
    return <View />;
};

export default ShareExperience;
