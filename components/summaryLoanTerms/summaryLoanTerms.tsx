import React from 'react';
import {View} from 'react-native';
import {LOAN_TERMS_WEBSITE_URL} from '../../constants/constants';
import {LOAN_APPLICATION_SUMMARY_SCREEN} from '../../constants/screenConstants';
import {SummaryLoanTermsRowsTypes} from '../../features/loanApplication/loanApplicationSlice';
import useAppNavigation from '../../hooks/useAppNavigation';
import theme from '../../styles/theme';
import openExternalLink from '../openExternalLink/openExternalLink';
import AppPressable from '../pressables/pressableElement';
import Title, {TEXT_TYPE_SUBTITLE} from '../title/title';
import SummaryLoanTermsRows from './summaryLoanTermsRows';

interface SummaryLoanTermsProps {
    loanTerms: SummaryLoanTermsRowsTypes[];
}

const SummaryLoanTerms: React.FC<SummaryLoanTermsProps> = ({loanTerms}: SummaryLoanTermsProps) => {
    const navigation = useAppNavigation();
    return (
        <View>
            <View style={[theme.styles.verticalSpace, theme.styles.biggerMarginBottom, theme.styles.contentMarginTop]}>
                <Title titleType={TEXT_TYPE_SUBTITLE} biggerSubtitle bold text='Loan Terms' />
            </View>
            <View style={theme.styles.loanSummaryBorderBox}>
                {loanTerms.map((loanTerm) => (
                    <SummaryLoanTermsRows key={loanTerm.field} loanTerm={loanTerm} />
                ))}
            </View>
            <View style={[theme.styles.verticalSpace, theme.styles.titleMarginLeft]}>
                <Title
                    titleType={TEXT_TYPE_SUBTITLE}
                    text="The final Loan Terms will be defined after we check your eligibility for a Loan."
                    otherColor={theme.colors.COLOR_PRIMARY}
                />
                <AppPressable
                    onPress={() =>
                        openExternalLink({
                            navigation,
                            url: LOAN_TERMS_WEBSITE_URL,
                            webViewData: {
                                sourcePage: LOAN_APPLICATION_SUMMARY_SCREEN,
                                sourceScreen: 'loanAppSummary',
                                name: 'loanTermsSite',
                                title: 'Loan Application Terms',
                            },
                        })
                    }
                    style={theme.styles.flexOneRow}
                    eventName="tap_loanOffer_viewDocument"
                >
                    <Title
                        titleType={TEXT_TYPE_SUBTITLE}
                        text="For more information check the loan terms page on our website."
                        otherColor={theme.colors.COLOR_PRIMARY}
                    />
                </AppPressable>
            </View>
        </View>
    );
};

export default SummaryLoanTerms;
