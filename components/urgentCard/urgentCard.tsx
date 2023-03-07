import React from 'react';
import {View} from 'react-native';
import theme from '../../styles/theme';
import styles from './urgentCardStyles';
// import Icon from '../icon/icon';
import {WarningStatusType} from '../../features/home/homeSlice';
// import MissingFieldsList from './urgentCardButtonList';
import Title, { TEXT_TYPE_SUBTITLE } from '../title/title';
import AppTouchable from '../pressables/touchableElement';
import { ADD_BANK_ACCOUNT_SCREEN, BUSINESS_ORGANIZATION_SCREEN, BUSINESS_SHAREHOLDERS_SCREEN, HOME_SCREEN, LOAN_APPLICATION_GUARANTOR_SCREEN, LOAN_OFFER_SCREEN, MANDATE_FORM_SCREEN, PERSONAL_IDENTIFICATION_SCREEN, UPLOAD_BANK_STATEMENTS_SCREEN } from '../../constants/screenConstants';
import useAppNavigation from '../../hooks/useAppNavigation';

interface UrgentCardProps {
    message: string;
    subMessage: string;
    iconName: string;
    warning: WarningStatusType;
    isInformation?: boolean;
}

const UrgentCard: React.FC<UrgentCardProps> = ({
    message,
    subMessage,
    iconName,
    warning,
    isInformation = false,
}: UrgentCardProps) => {
    const navigation = useAppNavigation();

    let missingFields: string[] = [];

    if (warning.missing_docs) {
        missingFields = missingFields.concat(warning.missing_docs);
    }
    if (warning.missing_data) {
        missingFields = missingFields.concat(warning.missing_data);
    }

    return (
        <View>
            {missingFields.map((missingField) => {
            // Set navigation based on the missing doc
            let screen = HOME_SCREEN;
            /* eslint indent: [2, 4, {"SwitchCase": 1}] */
            switch (missingField) {
                case 'identity_document':
                    screen = PERSONAL_IDENTIFICATION_SCREEN;
                    break;
                case 'business_cac_certificate':
                    screen = BUSINESS_ORGANIZATION_SCREEN;
                    break;
                case 'mandate_form':
                    screen = MANDATE_FORM_SCREEN;
                    break;
                case 'guarantor_agreement':
                    screen = LOAN_APPLICATION_GUARANTOR_SCREEN;
                    break;
                case 'primary_account':
                    screen = ADD_BANK_ACCOUNT_SCREEN;
                    break;
                case 'bank_statements':
                    screen = UPLOAD_BANK_STATEMENTS_SCREEN;
                    break;
                case 'bvn':
                    screen = PERSONAL_IDENTIFICATION_SCREEN;
                    break;
                case 'guarantor':
                    screen = LOAN_APPLICATION_GUARANTOR_SCREEN;
                    break;
                case 'shareholder':
                    screen = BUSINESS_SHAREHOLDERS_SCREEN;
                    break;
                case 'offer_letter':
                    screen = LOAN_OFFER_SCREEN;
                    break;
                default:
                    screen = HOME_SCREEN;
            }
            return (
                <View>        
                    <AppTouchable 
                        style={styles.primaryButton} 
                        eventName={`tap_${missingField}_button`}
                        onPress={() => {
                            navigation.navigate(screen);
                        }}
                    >
                        <View style={[styles.container, isInformation ? styles.informationCardBackground : styles.cardBackground]}>
                            <View style={theme.styles.flexOne}>
                                <View style={theme.styles.flexOneRow}>
                                    {/* <Icon name={iconName} size={24} color={isInformation ? theme.colors.COLOR_CRITICAL : undefined} /> */}
                                    {/* <View style={styles.flexTopFive}> */}
                                        <Title text={message} titleType={TEXT_TYPE_SUBTITLE} biggerSubtitle bold otherColor={isInformation ? theme.colors.COLOR_GRAY_DARK : theme.colors.COLOR_WHITE}/>
                                    {/* </View> */}
                                </View>
                                <View style={[styles.flexThreeStart, theme.styles.verticalSpace]}>
                                    <Title text={subMessage} titleType={TEXT_TYPE_SUBTITLE} otherColor={isInformation ? theme.colors.COLOR_GRAY_DARK : theme.colors.COLOR_WHITE}/>
                                </View>
                                {/* <MissingFieldsList missingFields={missingFields} buttonText={warning.button} /> */}
                            </View>
                        </View>
                    </AppTouchable>
                </View>
            );
        })}
        </View>
    );
};

export default UrgentCard;
