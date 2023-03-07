import React from 'react';
import {View} from 'react-native';
import ActiveLoan from '../../components/activeLoan/activeLoan';
import ShareExperience from '../../components/shareExperience/shareExperience';
import Title, {TEXT_TYPE_SUBTITLE} from '../../components/title/title';
import theme from '../../styles/theme';
import {ActiveLoanType, Nps, OngoingLoanApplicationType} from './homeSlice';

interface HomeLoanPropTypes {
    message?: string | null;
    ongoingLoanApplication: OngoingLoanApplicationType;
    activeLoan: ActiveLoanType;
    npsSurvey: Nps | null;
    submittedRating: boolean;
}

const HomeLoan: React.FC<HomeLoanPropTypes> = ({
    message = null,
    ongoingLoanApplication,
    activeLoan,
    npsSurvey,
    submittedRating,
}) => (
    <>
        {/* Warnings/ Messages */}
        {message ? (
            <View style={theme.styles.itemCentered}>
                <Title titleType={TEXT_TYPE_SUBTITLE} text={message} otherColor={theme.colors.COLOR_PRIMARY} />
            </View>
        ) : null}
        <ActiveLoan activeLoan={activeLoan} />
        {/* share your experience card */}
        <ShareExperience
            activeLoan={activeLoan}
            ongoingLoanApplication={ongoingLoanApplication}
            submittedRating={submittedRating}
            nps_survey={npsSurvey}
        />
    </>
);

export default HomeLoan;
