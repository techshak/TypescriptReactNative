import React, {useState} from 'react';
import {View} from 'react-native';
import {isFulfilled} from '@reduxjs/toolkit';
import theme from '../../styles/theme';
import UploadDocument from '../../components/uploadDocument/uploadDocument';
import PrimaryButton from '../../components/primaryButton/primaryButton';
import {sendMandateForm} from './loanApplicationSlice';
import {HOME_SCREEN} from '../../constants/screenConstants';
import useAppNavigation from '../../hooks/useAppNavigation';
import {useAppDispatch, useAppSelector} from '../../store';
import Title, {TEXT_TYPE_SUBTITLE, TEXT_TYPE_TITLE} from '../../components/title/title';
import NavContainer from '../../components/navContainer/navContainer';

const MandateForm: React.FC = () => {
    const dispatch = useAppDispatch();
    const navigation = useAppNavigation();

    // eslint-disable-next-line
    const [mandate, setMandate] = useState<string | Blob | any>('');

    const {loanApplicationId} = useAppSelector((state) => {
        return {
            loanApplicationId: state.home.ongoing_application!.id,
        };
    });

    const submitMandateForm = async () => {
        const payload: FormData = new FormData();

        payload.append('mandate_form', mandate);
        if (isFulfilled(dispatch(sendMandateForm({form_data: payload, loanApplicationId})))) {
            navigation.navigate(HOME_SCREEN);
        }
    };

    return (
        <NavContainer currentTab={HOME_SCREEN}>
            <View style={theme.styles.itemCentered}>
                <Title titleType={TEXT_TYPE_TITLE} text="Mandate Form" otherColor={theme.colors.COLOR_GRAY_DARK} />
            </View>
            <View style={theme.styles.itemCentered}>
                <Title
                    titleType={TEXT_TYPE_SUBTITLE}
                    otherColor={theme.colors.COLOR_GRAY_DARK}
                    text="Please check your email for the mandate form that we sent you."
                />
            </View>
            <UploadDocument document={mandate} setDocument={setMandate} />
            <PrimaryButton
                disabled={mandate.uri === ''}
                title="Submit"
                eventName="tap_mandateForm_submit"
                onPress={submitMandateForm}
            />
        </NavContainer>
    );
};

export default MandateForm;
