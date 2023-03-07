import React, {useEffect, useState} from 'react';
import {View} from 'react-native';
// import {faArrowLeft} from '@fortawesome/free-solid-svg-icons';
import {isFulfilled} from '@reduxjs/toolkit';
import theme from '../../../styles/theme';
import {submitBusinessAddress, SubmitBusinessAddressPayload} from './businessAddressSlice';
import Icon from '../../../components/icon/icon';
import {PROFILE_MENU_SCREEN} from '../../../constants/screenConstants';
import useAppNavigation from '../../../hooks/useAppNavigation';
import AppPressable from '../../../components/pressables/pressableElement';
import NavContainer from '../../../components/navContainer/navContainer';
import {ErrorType} from '../../../constants/typesConstants';
import Spinner from '../../../components/spinner/spinner';
import {useAppDispatch, useAppSelector} from '../../../store';
import Title, {TEXT_TYPE_SUBTITLE} from '../../../components/title/title';
import Input, {INPUT_TYPE_DATE, INPUT_TYPE_NUMBER, INPUT_TYPE_TEXT} from '../../../components/input/input';
import {databaseDateFormat, displayDate, getError} from '../../../utils/utils';
import PickerInput from '../../../components/pickerInput/pickerInput';
import {getLga, getStates} from '../../../utils/states';
import PrimaryButton from '../../../components/primaryButton/primaryButton';
import {officeStatusChoices} from '../../../utils/choices';
import { LEFT_VECTOR_ICON } from '../../../components/icon/svgIcons';

const BusinessAddress: React.FC = () => {
    const dispatch = useAppDispatch();
    const navigation = useAppNavigation();

    const {businessData} = useAppSelector((state) => {
        return {
            hasPersonalData: state.home.kyc.personal,
            businessData: state.home.business_data,
        };
    });

    const [errors, setErrors] = useState<ErrorType>();
    const [addressState, setAddress] = useState(
        businessData.business_address ? businessData.business_address.address : '',
    );
    const [stateState, setState] = useState<string | number | boolean>(
        businessData.business_address ? businessData.business_address.state : '',
    );
    const [lgaState, setLga] = useState<string | number | boolean>(
        businessData.business_address ? businessData.business_address.lga : '',
    );
    const [dateMovedIntoAddress, setDateMoved] = useState(
        businessData.business_address ? displayDate(businessData.business_address.business_date_moved_address) : '',
    );
    const [officeStatus, setOfficeStatus] = useState<string | number | boolean>(
        businessData.business_address ? businessData.business_address.business_office_status : '',
    );
    const [numberOutlets, setNumberOutlets] = useState(
        businessData.business_address ? businessData.business_address.outlets_count : '',
    );

    useEffect(() => {
        setAddress(businessData.business_address ? businessData.business_address.address : '');
        setState(businessData.business_address ? businessData.business_address.state : '');
        setLga(businessData.business_address ? businessData.business_address.lga : '');
        setDateMoved(
            businessData.business_address ? displayDate(businessData.business_address.business_date_moved_address) : '',
        );
        setOfficeStatus(businessData.business_address ? businessData.business_address.business_office_status : '');
        setNumberOutlets(businessData.business_address ? businessData.business_address.outlets_count : '');
    }, [businessData]);

    // SUBMIT FORM DATA
    const submitForm = async () => {
        const payload: SubmitBusinessAddressPayload = {
            address: addressState,
            state: stateState,
            lga: lgaState,
            business_date_moved_address: databaseDateFormat(dateMovedIntoAddress),
            business_office_status: officeStatus,
            outlets_count: numberOutlets,
        };
        const result = await dispatch(submitBusinessAddress(payload));
        if (isFulfilled(result)) {
            setErrors(undefined);
            navigation.navigate(PROFILE_MENU_SCREEN);
        } else {
            setErrors(result.payload);
        }
    };

    let content = <Spinner />;

    if (businessData) {
        content = (
            <View>
                <View style={[theme.styles.flexRow, theme.styles.biggerMarginBottom]}>
                    <AppPressable
                        style={[theme.styles.flexOne, theme.styles.topBarArrow]}
                        onPress={() => navigation.navigate(PROFILE_MENU_SCREEN)}
                        eventName="tap_navigate_profile"
                    >
                        <View style={theme.styles.profileLeftArrow}>
                            <Icon name={LEFT_VECTOR_ICON} />
                        </View>
                    </AppPressable>
                    <View style={[theme.styles.flexTen, theme.styles.subInputMarginLeft]}>
                        <Title titleType={TEXT_TYPE_SUBTITLE} biggerSubtitle bold text="Business address" />
                    </View>
                </View>
                <View>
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
                            choices={getStates()}
                            label="State"
                            selected={stateState || ''}
                            setSelected={setState}
                            error={getError('state', errors)}
                        />
                        {/* Local Government Area */}
                        <PickerInput
                            choices={getLga(stateState)}
                            label="Local government area"
                            selected={lgaState || ''}
                            setSelected={setLga}
                            error={getError('lga', errors)}
                        />
                        <View style={theme.styles.biggerMarginBottom}>
                            {/* Date moved to this address */}
                            <Input
                                type={INPUT_TYPE_DATE}
                                label="When did the company moved to this address?"
                                setValue={setDateMoved}
                                value={dateMovedIntoAddress}
                                error={getError('business_date_moved_address', errors)}
                                required={false}
                                tip=""
                            />
                        </View>
                        {/* Office Status */}
                        <PickerInput
                            label="Office status"
                            error={getError('office_status', errors)}
                            setSelected={setOfficeStatus}
                            selected={officeStatus || ''}
                            choices={officeStatusChoices}
                            required={false}
                            tip=""
                        />
                        {/* Number of Outlets */}
                        <Input
                            type={INPUT_TYPE_NUMBER}
                            label="Number of outlets"
                            placeholder="Number of outlets"
                            setValue={setNumberOutlets}
                            error={getError('number_outlets', errors)}
                            required={false}
                            tip=""
                            value={numberOutlets}
                        />
                        <View style={theme.styles.contentMarginTop}>
                            <PrimaryButton
                                title="Save"
                                onPress={submitForm}
                                disabled={false}
                                eventName="tap_businessAddress_save"
                            />
                        </View>
                    </View>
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

export default BusinessAddress;
