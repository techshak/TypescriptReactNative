import React, {ReactNode} from 'react';
import {View} from 'react-native';
// import {faExclamationTriangle, faInfoCircle} from '@fortawesome/free-solid-svg-icons';
import {WarningType} from '../../features/home/homeSlice';
import UrgentCard from '../urgentCard/urgentCard';
import WarningButtonCard from '../warningCardButton/warningCardButton';
import {LOAN_APPLICATION_SUMMARY_SCREEN} from '../../constants/screenConstants';
import useAppNavigation from '../../hooks/useAppNavigation';

interface HomeWarningCardsProps {
    warnings: WarningType | null;
    children: ReactNode;
}

const HomeWarningCards: React.FC<HomeWarningCardsProps> = ({warnings, children}) => {
    const navigation = useAppNavigation();

    let warningMessages = [<View />];
    let applicationMessages = [<View />];
    let informationMessages = [<View />];

    if (warnings) {
        warningMessages = warnings.warning_status.map((warning, index) => (
            <UrgentCard
                key={index}
                message={warning.headline}
                subMessage={warning.message}
                iconName={'faExclamationTriangle'}
                warning={warning}
            />
        ));
        applicationMessages = warnings.application_status.map((warning, index) => (
            <WarningButtonCard
                key={index}
                headline={warning.headline}
                message={warning.message}
                iconName={'faInfoCircle'}
                onPress={() => navigation.navigate(LOAN_APPLICATION_SUMMARY_SCREEN)}
                eventName="tap_view_loan_app_summary"
            />
        ));
        informationMessages = warnings.information_status.map((warning, index) => (
            <UrgentCard
                key={index}
                message={warning.headline}
                subMessage={warning.message}
                iconName={'faInfoCircle'}
                warning={warning}
                isInformation
            />
        ));
    }

    return (
        <View>
            {warningMessages}
            {applicationMessages}
            {children}
            {informationMessages}
        </View>
    );
};

export default HomeWarningCards;
