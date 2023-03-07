import React from 'react';
import {View} from 'react-native';
import {
    BUSINESS_ORGANIZATION_SCREEN,
    ADD_BANK_ACCOUNT_SCREEN,
    HOME_SCREEN,
    LOAN_APPLICATION_GUARANTOR_SCREEN,
    LOAN_OFFER_SCREEN,
    MANDATE_FORM_SCREEN,
    PERSONAL_IDENTIFICATION_SCREEN,
    UPLOAD_BANK_STATEMENTS_SCREEN,
    BUSINESS_SHAREHOLDERS_SCREEN,
} from '../../constants/screenConstants';
import MissingFieldButton from './urgentCardButtons';

interface MissingFieldsListProps {
    missingFields: string[];
    buttonText?: string;
}

const defaultProps = {
    buttonText: '',
};

const MissingFieldsList: React.FC<MissingFieldsListProps> = ({missingFields, buttonText}: MissingFieldsListProps) => {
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
                    <MissingFieldButton
                        key={missingField}
                        screen={screen}
                        missingField={missingField}
                        buttonText={buttonText}
                    />
                );
            })}
        </View>
    );
};

MissingFieldsList.defaultProps = defaultProps;

export default MissingFieldsList;
