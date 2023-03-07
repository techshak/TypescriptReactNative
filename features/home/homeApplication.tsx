import React from 'react';
import {View} from 'react-native';
import NewBox from '../../components/box/newBox';
import Title, {TEXT_TYPE_SUBTITLE} from '../../components/title/title';
import {MINIMUM_LOAN_VALUE, NAIRA_SYMBOL} from '../../constants/constants';
import {NEW_LOAN_APPLICATION_SCREEN} from '../../constants/screenConstants';
import useAppNavigation from '../../hooks/useAppNavigation';
import theme from '../../styles/theme';
import {formatNumber} from '../../utils/utils';

interface HomeApplicationProps {
    message?: string | null;
}

const HomeApplication: React.FC<HomeApplicationProps> = ({message = null}) => {
    const navigation = useAppNavigation();

    return (
        <>
            {/* Warnings/ Messages */}
            {message ? (
                <View style={theme.styles.itemCentered}>
                    <Title titleType={TEXT_TYPE_SUBTITLE} text={message} otherColor={theme.colors.COLOR_PRIMARY} />
                </View>
            ) : null}
            <NewBox
                title="Business Loans"
                btn={true}
                textArea={`From ${NAIRA_SYMBOL}${formatNumber(MINIMUM_LOAN_VALUE)} for SMEs \nwithout collateral.`}
                butonText="Get a Loan"
                action={() => navigation.navigate(NEW_LOAN_APPLICATION_SCREEN)}
                eventName="tap_home_applyForLoan"
                display
            />
        </>
    );
};

export default HomeApplication;
