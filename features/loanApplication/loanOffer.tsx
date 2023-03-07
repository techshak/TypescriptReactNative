import React, {useEffect, useState} from 'react';
import {View} from 'react-native';
import theme from '../../styles/theme';
import PrimaryButton from '../../components/primaryButton/primaryButton';
import WebViewer from '../../components/webViewer/webViewer';
import {answerLoanOffer, getLoanOfferApi, GetLoanOfferType} from './loanApplicationSlice';
import {HOME_SCREEN} from '../../constants/screenConstants';
import useAppNavigation from '../../hooks/useAppNavigation';
import {useAppDispatch, useAppSelector} from '../../store';
import {isFulfilled} from '@reduxjs/toolkit';
import {ErrorType} from '../../constants/typesConstants';
import Spinner from '../../components/spinner/spinner';
import Title, {TEXT_TYPE_TITLE} from '../../components/title/title';
import NavContainer from '../../components/navContainer/navContainer';

const LoanOffer: React.FC = () => {
    const dispatch = useAppDispatch();
    const navigation = useAppNavigation();

    const {loanApplicationId} = useAppSelector((state) => {
        return {
            loanApplicationId: state.home.ongoing_application!.id,
        };
    });

    const [errors, setErrors] = useState<ErrorType | undefined>();
    const [offerLetter, setOfferLetter] = useState<GetLoanOfferType | null>(null);

    const getLoanOffer = async () => {
        const result = await dispatch(getLoanOfferApi({loanApplicationId: loanApplicationId}));
        if (isFulfilled(result)) {
            setOfferLetter(result.payload);
        } else {
            setErrors(result.payload);
        }
    };

    useEffect(() => {
        getLoanOffer();
    }, []);

    const loanOfferResponse = async (answer: boolean) => {
        const payload = {
            decision: answer ? 'approve' : 'reject',
            loanApplicationId,
        };

        dispatch(answerLoanOffer(payload));
        navigation.navigate(HOME_SCREEN);
    };

    let content = <Spinner />;

    if (offerLetter) {
        content = (
            <>
                <View style={theme.styles.itemCentered}>
                    <Title titleType={TEXT_TYPE_TITLE} text="Loan offer" otherColor={theme.colors.COLOR_GRAY_DARK} />
                </View>
                <WebViewer docSrc={offerLetter.offer_letter} eventName="tap_loanOffer_viewDocument" />
                <View style={theme.styles.flexOneRow}>
                    <View style={theme.styles.flexOne}>
                        <PrimaryButton
                            disabled={false}
                            title="Accept"
                            onPress={() => loanOfferResponse(true)}
                            eventName="tap_loanOffer_acceptOffer"
                        />
                    </View>
                    <View style={theme.styles.flexOne}>
                        <PrimaryButton
                            disabled={false}
                            color={theme.colors.COLOR_CRITICAL}
                            title="Decline"
                            onPress={() => loanOfferResponse(false)}
                            eventName="tap_loanOffer_declineOffer"
                        />
                    </View>
                </View>
            </>
        );
    }

    return (
        <NavContainer currentTab={HOME_SCREEN} errors={errors}>
            {content}
        </NavContainer>
    );
};

export default LoanOffer;
