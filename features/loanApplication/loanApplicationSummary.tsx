import React, {useEffect, useState} from 'react';
import {Platform, ScrollView, View} from 'react-native';
import {isFulfilled} from '@reduxjs/toolkit';
import {getInstalledApps, getPhoneContacts, getSystemData, getUserLocation} from '../../utils/systemData';
import LoanApplicationSummaryEditableFields from './loanApplicationComponents/loanApplicationSummaryFields/loanApplicationSummaryEditableFields';
import LoanApplicationSummaryFields from './loanApplicationComponents/loanApplicationSummaryFields/loanApplicationSummaryFields';
import {ErrorType} from '../../constants/typesConstants';
import {useAppDispatch, useAppSelector} from '../../store';
import {getLoanApplicationTerms} from './loanApplicationSlice';
import NavContainer from '../../components/navContainer/navContainer';
import Title, { TEXT_TYPE_SUBTITLE } from '../../components/title/title';
import Icon from '../../components/icon/icon';
import { LEFT_VECTOR_ICON } from '../../components/icon/svgIcons';
import theme from '../../styles/theme';
import AppPressable from '../../components/pressables/pressableElement';
import useAppNavigation from '../../hooks/useAppNavigation';

const LoanApplicationSummary: React.FC = () => {
    const dispatch = useAppDispatch();
    const navigation = useAppNavigation();

    const {userId, editable, loanApplication, loanApplicationId, loanTerms} = useAppSelector((state) => {
        return {
            userId: state.auth.id,
            loanApplication: state.home.ongoing_application
                ? state.home.ongoing_application
                : state.loanApplication.newLoanApplication!,
            loanApplicationId: state.home.ongoing_application ? state.home.ongoing_application.id : null,
            editable: state.home.ongoing_application ? state.home.ongoing_application.loan_terms_editable : false,
            loanTerms: state.loanApplication.loanTerms,
        };
    });

    const [errors, setErrors] = useState<ErrorType>();

    const getLoanTerms = async () => {
        const result = await dispatch(getLoanApplicationTerms());
        if (isFulfilled(result)) {
            // SEND SYSTEM INFO
            if (Platform.OS !== 'web') {
                getSystemData(dispatch);
                getInstalledApps(dispatch);
                getPhoneContacts(dispatch);
                getUserLocation(dispatch, userId);
            }
        } else {
            setErrors(result.payload);
        }
    };

    useEffect(() => {
        getLoanTerms();
    }, []);

    return (
        <NavContainer errors={errors}>
            <ScrollView style={{paddingBottom: '10%'}}>
                <View style={[theme.styles.flexRow, theme.styles.biggerMarginBottom]}>
                    <AppPressable
                        style={[theme.styles.flexOne, theme.styles.topBarArrow]}
                        onPress={() => navigation.goBack}
                        eventName="tap_navigate_back"
                    >
                        <View style={theme.styles.profileLeftArrow}>
                            <Icon name={LEFT_VECTOR_ICON} />
                        </View>
                    </AppPressable>
                    <View style={[theme.styles.flexTen, theme.styles.subInputMarginLeft]}>
                        <Title titleType={TEXT_TYPE_SUBTITLE} biggerSubtitle bold text="Loan Summary" />
                    </View>
                </View>
                {editable && loanApplicationId ? (
                    <LoanApplicationSummaryEditableFields
                        loanApplication={{
                            request_amount: loanApplication.request_amount,
                            use_of_proceeds: loanApplication.use_of_proceeds,
                            request_tenor_days: loanApplication.request_tenor_days,
                            request_repayment_periodicity: loanApplication.request_repayment_periodicity,
                            can_provide_cheque: loanApplication.can_provide_cheque,
                        }}
                        loanTerms={loanTerms!}
                        loanApplicationId={loanApplicationId}
                        errors={errors}
                    />
                ) : (
                    <LoanApplicationSummaryFields
                        loanTerms={loanTerms}
                        loanApplication={{
                            request_amount: loanApplication.request_amount,
                            use_of_proceeds: loanApplication.use_of_proceeds,
                            request_tenor_days: loanApplication.request_tenor_days,
                            request_repayment_periodicity: loanApplication.request_repayment_periodicity,
                            can_provide_cheque: loanApplication.can_provide_cheque,
                        }}
                        loanApplicationId={loanApplicationId}
                    />
                )}
            </ScrollView>
        </NavContainer>
    );
};

export default LoanApplicationSummary;
