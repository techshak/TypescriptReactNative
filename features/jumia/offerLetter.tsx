import React, {useEffect, useState} from 'react';
import {View} from 'react-native';

// import {faCheckCircle} from '@fortawesome/free-solid-svg-icons';
import theme from '../../styles/theme';
import PrimaryButton from '../../components/primaryButton/primaryButton';
import WebViewer from '../../components/webViewer/webViewer';
import {
    answerLoanOffer,
    getLoanOfferApi,
    AnswerLoanOfferType,
    GetLoanOfferType,
} from '../loanApplication/loanApplicationSlice';
import Logo from '../../components/logo/logo';
import {APP_MESSAGES} from '../../constants/constants';
import {useAppDispatch, useAppSelector} from '../../store';
import {addMessages, showMessage} from '../home/homeSlice';
import {isFulfilled} from '@reduxjs/toolkit';
import Spinner from '../../components/spinner/spinner';
import Title, {TEXT_TYPE_SUBTITLE, TEXT_TYPE_TITLE} from '../../components/title/title';
import AppMessages from '../../components/appMessage/appMessages';

const JumiaOfferLetter: React.FC = () => {
    const dispatch = useAppDispatch();

    const loanApplicationId = useAppSelector((state) => state.loanApplication.loan_application_id);

    const [offerLetter, setOfferLetter] = useState<GetLoanOfferType | null>(null);

    const getLoanOffer = async () => {
        const result = await dispatch(getLoanOfferApi({loanApplicationId}));
        if (isFulfilled(result)) {
            setOfferLetter(result.payload);
        }
    };

    useEffect(() => {
        getLoanOffer();
    }, []);

    const loanOfferResponse = async (answer: boolean) => {
        const payload: AnswerLoanOfferType = {
            decision: answer ? 'approve' : 'reject',
            loanApplicationId,
        };

        dispatch(answerLoanOffer(payload));
        dispatch(
            addMessages([
                {
                    title: 'partnership with Jumia',
                    message: APP_MESSAGES.JUMIA_OFFER_LETTER_PARTNER,
                    iconType: 'faCheckCircle',
                    iconColor: theme.colors.COLOR_PRIMARY,
                    iconSize: 200,
                    buttonText: 'GO BACK',
                    // otherActionUrl: 'https://pay.jumia.com.ng/',
                    hasLogo: true,
                },
            ]),
        );
        dispatch(showMessage());
    };

    let content = <Spinner />;

    if (offerLetter) {
        content = (
            <>
                <View style={theme.styles.itemCentered}>
                    <Logo fixedSize />
                </View>
                <Title titleType={TEXT_TYPE_SUBTITLE} text="partnership with Jumia" textAlignCenter />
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
                            eventName=""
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
        <AppMessages>
            <View style={theme.styles.container}>{content}</View>
        </AppMessages>
    );
};

export default JumiaOfferLetter;
