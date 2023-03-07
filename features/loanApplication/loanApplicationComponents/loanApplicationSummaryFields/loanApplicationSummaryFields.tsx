import React, {useState} from 'react';
import {Platform, View} from 'react-native';
import theme from '../../../../styles/theme';
import styles from '../../loanApplicationStyles';
import PrimaryButton from '../../../../components/primaryButton/primaryButton';
import SummaryRow from '../../../../components/summaryRow/summaryRow';
import CheckInput from '../../../../components/checkInput/checkInput';
import LabelButton from '../../../../components/labelButton/labelButton';
import {requestReadContactsPermission} from '../../../../utils/systemData';
import {
    LoanApplicationType,
    sendLoanApplication,
    SendLoanApplicationPayload,
    SummaryLoanTermsRowsTypes,
} from '../../loanApplicationSlice';
import {HOME_SCREEN, LOAN_APPLICATION_SUMMARY_SCREEN} from '../../../../constants/screenConstants';
import SummaryLoanTerms from '../../../../components/summaryLoanTerms/summaryLoanTerms';
import useAppNavigation from '../../../../hooks/useAppNavigation';
import openExternalLink from '../../../../components/openExternalLink/openExternalLink';
import {useAppDispatch} from '../../../../store';
import {isFulfilled} from '@reduxjs/toolkit';
// import { faCheckCircle, faExclamationTriangle } from '@fortawesome/free-solid-svg-icons';
import {addMessages, showMessage} from '../../../home/homeSlice';
import Title, {TEXT_TYPE_SUBTITLE} from '../../../../components/title/title';

interface LoanApplicationSummaryFieldsProps {
    loanApplication: LoanApplicationType;
    loanApplicationId: string | null;
    loanTerms?: SummaryLoanTermsRowsTypes[];
}

const defaultProps = {
    loanTerms: undefined,
};

const LoanApplicationSummaryFields: React.FC<LoanApplicationSummaryFieldsProps> = ({
    loanApplication,
    loanApplicationId,
    loanTerms,
}: LoanApplicationSummaryFieldsProps) => {
    const navigation = useAppNavigation();
    const dispatch = useAppDispatch();

    const agree = [
        {
            value: '1',
            label: 'By sending a loan application to review, you agree to our ',
            checked: false,
        },
    ];

    const [agreeStatus, setAgree] = useState<string[]>([]);
    const [showErrorMessage, setShowErrorMessage] = useState(false);

    const errorMessage = (
        <Title
            titleType={TEXT_TYPE_SUBTITLE}
            text="You have to agree with the terms of service."
            otherColor={theme.colors.COLOR_CRITICAL}
        />
    );

    const submitForm = async () => {
        if (agreeStatus.length === 1) {
            if (Platform.OS !== 'web') {
                requestReadContactsPermission();
            }
            setShowErrorMessage(false);
            const payload: SendLoanApplicationPayload = {
                use_of_proceeds: loanApplication.use_of_proceeds,
                request_amount: loanApplication.request_amount,
                request_tenor_days: loanApplication.request_tenor_days,
                request_repayment_periodicity: loanApplication.request_repayment_periodicity,
                can_provide_cheque: loanApplication.can_provide_cheque,
            };

            const result = await dispatch(sendLoanApplication(payload));
            if (isFulfilled(result)) {
                const messages = result.payload.map((missing_data) => ({
                    title: '',
                    message: missing_data.message,
                    iconType: 'faExclamationTriangle',
                    iconColor: theme.colors.COLOR_CRITICAL,
                    iconSize: 55,
                    buttonText: missing_data.button_text,
                    actionButton: () => navigation.navigate(missing_data.navigate),
                }));
                messages.push({
                    title: 'Thank you for applying',
                    message:
                        'We will contact you briefly with the next steps. Please pay attention to your email inbox and visit this app every day to be up to date with your application.',
                    iconType: 'faCheckCircle',
                    iconColor: theme.colors.COLOR_PRIMARY,
                    iconSize: 55,
                    buttonText: 'Continue',
                    actionButton: () => navigation.navigate(HOME_SCREEN),
                });
                dispatch(addMessages(messages));
                dispatch(showMessage());
            }
        } else {
            setShowErrorMessage(true);
        }
    };

    return (
        <View>
            <View style={[theme.styles.verticalSpace, theme.styles.biggerMarginBottom]}>
                <Title titleType={TEXT_TYPE_SUBTITLE} biggerSubtitle bold text='Summary' />
            </View>
            <View style={theme.styles.loanSummaryBorderBox}>
                <SummaryRow
                    label="Loan Amount"
                    value={loanApplication.request_amount}
                    bold
                    fieldName="loanAmount"
                    extraText='Disbursed To'
                    extraValue
                />
                <SummaryRow label="Reason of Loan" value={loanApplication.use_of_proceeds} fieldName="loanReason" />
                <SummaryRow label="Tenor Days" value={loanApplication.request_tenor_days} fieldName="tenor" />
                <SummaryRow
                    label="Payment Periodicity"
                    value={loanApplication.request_repayment_periodicity}
                    fieldName="periodicity"
                />
                <SummaryRow
                    label="Can Provide Cheques"
                    value={loanApplication.can_provide_cheque === 'true' ? 'Yes' : 'No'}
                    fieldName="canProvideCheque"
                />
            </View>
            {loanTerms && <SummaryLoanTerms loanTerms={loanTerms} />}
            {loanApplicationId === null && (
                <View>
                    <View style={[theme.styles.verticalSpace, theme.styles.flexOne]}>
                        <View style={[styles.acceptTermsWrapper, theme.styles.itemCentered, theme.styles.flexOne]}>
                            <View>
                                <CheckInput
                                    label=" "
                                    choices={agree}
                                    setSelected={setAgree}
                                    selected={agreeStatus}
                                    error=""
                                    required={false}
                                    tip=""
                                    line={false}
                                />
                            </View>
                        </View>
                        <View style={[styles.termsService, theme.styles.flexOne]}>
                            <LabelButton
                                title={`TERMS & CONDITIONS and CREDIT AGREEMENT`}
                                textColor={theme.colors.COLOR_PRIMARY}
                                onPress={() =>
                                    openExternalLink({
                                        navigation,
                                        url: 'https://lendigo.ng/terms-conditions/',
                                        webViewData: {
                                            sourcePage: LOAN_APPLICATION_SUMMARY_SCREEN,
                                            sourceScreen: 'loanAppSummary',
                                            name: 'termsAndConditions',
                                            title: 'Terms and conditions',
                                        },
                                    })
                                }
                                disabled={false}
                                eventName="tap_lendigo_terms"
                            />
                        </View>
                        <View style={theme.styles.itemCentered}>{showErrorMessage ? errorMessage : null}</View>
                    </View>
                    <PrimaryButton
                        disabled={false}
                        title="Apply For a Loan"
                        onPress={submitForm}
                        eventName="tap_loanApplicationSummary_applyForLoan"
                    />
                </View>
            )}
        </View>
    );
};

LoanApplicationSummaryFields.defaultProps = defaultProps;

export default LoanApplicationSummaryFields;
