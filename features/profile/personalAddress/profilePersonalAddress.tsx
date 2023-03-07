import React, {useEffect, useState} from 'react';
import {View} from 'react-native';
// import {faArrowLeft} from '@fortawesome/free-solid-svg-icons';
import {isFulfilled} from '@reduxjs/toolkit';
import theme from '../../../styles/theme';
import {submitPersonalAddress, PersonalAddressPayload} from './personalAddressSlice';
import Icon from '../../../components/icon/icon';
import {PROFILE_MENU_SCREEN} from '../../../constants/screenConstants';
import useAppNavigation from '../../../hooks/useAppNavigation';
import {ErrorType} from '../../../constants/typesConstants';
import AppPressable from '../../../components/pressables/pressableElement';
import NavContainer from '../../../components/navContainer/navContainer';
import Spinner from '../../../components/spinner/spinner';
import {useAppDispatch, useAppSelector} from '../../../store';
import Title, {TEXT_TYPE_SUBTITLE} from '../../../components/title/title';
import Input, {INPUT_TYPE_DATE, INPUT_TYPE_TEXT} from '../../../components/input/input';
import {databaseDateFormat, displayDate, getError} from '../../../utils/utils';
import {getLga, getStates} from '../../../utils/states';
import {residentialStatusChoices} from '../../../utils/choices';
import PrimaryButton from '../../../components/primaryButton/primaryButton';
import PickerInput from '../../../components/pickerInput/pickerInput';
import { LEFT_VECTOR_ICON } from '../../../components/icon/svgIcons';

const PersonalAddress: React.FC = () => {
    const dispatch = useAppDispatch();
    const navigation = useAppNavigation();

    const {userData} = useAppSelector((state) => ({
        userData: state.home.user_data,
    }));

    const [errors, setErrors] = useState<ErrorType>();
    const [addressState, setAddress] = useState(userData.personal_address ? userData.personal_address.address : '');
    const [stateState, setState] = useState<string | number | boolean>(
        userData.personal_address ? userData.personal_address.state : '',
    );
    const [lgaState, setLga] = useState<string | number | boolean>(
        userData.personal_address ? userData.personal_address.lga : '',
    );
    const [dateMovedIntoAddress, setDateMoved] = useState(
        userData.personal_address ? displayDate(userData.personal_address.date_moved_address) : '',
    );
    const [residentialStatus, setResidentialStatus] = useState<string | number | boolean>(
        userData.personal_address ? userData.personal_address.residence : '',
    );

    useEffect(() => {
        setAddress(userData.personal_address ? userData.personal_address.address : '');
        setState(userData.personal_address ? userData.personal_address.state : '');
        setLga(userData.personal_address ? userData.personal_address.lga : '');
        setDateMoved(userData.personal_address ? displayDate(userData.personal_address.date_moved_address) : '');
        setResidentialStatus(userData.personal_address ? userData.personal_address.residence : '');
    }, [userData]);

    // SUBMIT FORM DATA
    const submitForm = async () => {
        const payload: PersonalAddressPayload = {
            address: addressState,
            state: stateState,
            lga: lgaState,
            date_moved_address: databaseDateFormat(dateMovedIntoAddress),
            residence: residentialStatus,
        };
        const result = await dispatch(submitPersonalAddress(payload));
        if (isFulfilled(result)) {
            setErrors(undefined);
            navigation.navigate(PROFILE_MENU_SCREEN);
        } else {
            setErrors(result.payload);
        }
    };

    let content = <Spinner />;

    if (userData) {
        content = (
            <View>
                <View style={[theme.styles.flexRow, theme.styles.biggerMarginBottom]}>
                    <AppPressable
                        style={[theme.styles.flexOne, theme.styles.topBarArrow]}
                        onPress={() => navigation.navigate(PROFILE_MENU_SCREEN)}
                        eventName="tap_personalAddress_profile"
                    >
                        <View style={theme.styles.profileLeftArrow}>
                            <Icon name={LEFT_VECTOR_ICON} />
                        </View>
                    </AppPressable>
                    <View style={[theme.styles.flexTen, theme.styles.subInputMarginLeft]}>
                        <Title titleType={TEXT_TYPE_SUBTITLE} biggerSubtitle bold text="Residential details" />
                    </View>
                </View>
                <View>
                    {/* Address */}
                    <Input
                        type={INPUT_TYPE_TEXT}
                        label="Address"
                        placeholder="Address"
                        setValue={setAddress}
                        error={getError('address', errors)}
                        tip=""
                        required
                        value={addressState}
                    />
                    {/* state */}
                    <PickerInput
                        label="State"
                        choices={getStates()}
                        setSelected={setState}
                        selected={stateState || ''}
                        error={getError('state', errors)}
                    />
                    {/* Local Government Area */}
                    <PickerInput
                        label="Local government area"
                        choices={getLga(stateState)}
                        setSelected={setLga}
                        selected={lgaState || ''}
                        error={getError('lga', errors)}
                    />
                    {/* Residential Status */}
                    <PickerInput
                        label="Your residential status"
                        choices={residentialStatusChoices}
                        setSelected={setResidentialStatus}
                        selected={residentialStatus || ''}
                        error={getError('residence', errors)}
                        required={false}
                        tip=""
                    />
                    <View style={theme.styles.biggerMarginBottom}>
                        {/* Date moved to this address */}
                        <Input
                            type={INPUT_TYPE_DATE}
                            label="When did you move to this address?"
                            setValue={setDateMoved}
                            value={dateMovedIntoAddress}
                            error={getError('date_moved_address', errors)}
                            required={false}
                            tip=""
                        />
                    </View>
                    <PrimaryButton
                        title="Save"
                        onPress={submitForm}
                        disabled={false}
                        eventName="tap_personalAddress_save"
                    />
                </View>
            </View>
        );
    }

    return (
        <NavContainer errors={errors}>
            {content}
        </NavContainer>
    );
};

export default PersonalAddress;
