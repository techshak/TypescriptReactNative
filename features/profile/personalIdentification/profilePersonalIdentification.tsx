import React, {useEffect, useState} from 'react';
import {Linking, Platform, View} from 'react-native';
// import {faArrowLeft} from '@fortawesome/free-solid-svg-icons';
import {isFulfilled} from '@reduxjs/toolkit';
import theme from '../../../styles/theme';
import {submitPersonalIdentification, SubmitPersonalIdentificationPayload} from './personalIdentificationSlice';
import Icon from '../../../components/icon/icon';
import {PROFILE_MENU_SCREEN} from '../../../constants/screenConstants';
import useAppNavigation from '../../../hooks/useAppNavigation';
import {ErrorType} from '../../../constants/typesConstants';
import AppPressable from '../../../components/pressables/pressableElement';
import NavContainer from '../../../components/navContainer/navContainer';
import Spinner from '../../../components/spinner/spinner';
import {useAppDispatch, useAppSelector} from '../../../store';
import Title, {TEXT_TYPE_SUBTITLE} from '../../../components/title/title';
import Input, {INPUT_TYPE_NUMBER} from '../../../components/input/input';
import {getError} from '../../../utils/utils';
import {typeDocumentChoices} from '../../../utils/choices';
import ImageInput from '../../../components/imageInput/imageInput';
import PrimaryButton from '../../../components/primaryButton/primaryButton';
import PickerInput from '../../../components/pickerInput/pickerInput';
import { LEFT_VECTOR_ICON } from '../../../components/icon/svgIcons';

const PersonalIdentification: React.FC = () => {
    const dispatch = useAppDispatch();
    const navigation = useAppNavigation();

    const userData = useAppSelector((state) => state.home.user_data);

    const [errors, setErrors] = useState<ErrorType>();
    const [bvnState, setBvn] = useState(userData.personal_identification ? userData.personal_identification.bvn : '');
    const [typeId, setTypeId] = useState<string | number | boolean>(
        userData.personal_identification ? userData.personal_identification.nigeria_identification_type : '',
    );
    const [idNumber, setIdNumber] = useState(
        userData.personal_identification ? userData.personal_identification.identification_number : '',
    );
    const [idDocument, setIdDocument] = useState(
        userData.personal_identification ? userData.personal_identification.identity_document : '',
    );

    useEffect(() => {
        setBvn(userData.personal_identification ? userData.personal_identification.bvn : '');
        setTypeId(userData.personal_identification ? userData.personal_identification.nigeria_identification_type : '');
        setIdNumber(userData.personal_identification ? userData.personal_identification.identification_number : '');
        setIdDocument(userData.personal_identification ? userData.personal_identification.identity_document : '');
    }, [userData]);

    // SUBMIT FORM DATA
    const submitForm = async () => {
        const payload: SubmitPersonalIdentificationPayload = {
            bvn: bvnState,
            nigeria_identification_type: typeId,
            identification_number: idNumber,
            identity_document: await dataUrlToFile(idDocument, 'id_document.png'),
        };

        const formDataPayload = new FormData();
        Object.entries(payload).forEach((entry) => {
            formDataPayload.append(entry[0], entry[1]);
        });

        const result = await dispatch(submitPersonalIdentification(formDataPayload));
        if (isFulfilled(result)) {
            setErrors(undefined);
            navigation.navigate(PROFILE_MENU_SCREEN);
        } else {
            setErrors(result.payload);
        }
    };

    let content = <Spinner />;
    if (userData) {
        const bvndialCall = () => {
            let bvnPhoneNumber = '*565*0#';
            if (Platform.OS !== 'web') {
                bvnPhoneNumber = `tel:${'*565*0%23'}`;
            }
            Linking.openURL(bvnPhoneNumber);
        };
        content = (
            <View>
                <View style={[theme.styles.flexRow, theme.styles.biggerMarginBottom]}>
                    <AppPressable
                        style={[theme.styles.flexOne, theme.styles.topBarArrow]}
                        onPress={() => navigation.navigate(PROFILE_MENU_SCREEN)}
                        eventName="tap_personalIdentification_profile"
                    >
                        <View style={theme.styles.profileLeftArrow}>
                            <Icon name={LEFT_VECTOR_ICON} />
                        </View>
                    </AppPressable>
                    <View style={[theme.styles.flexTen, theme.styles.subInputMarginLeft]}>
                        <Title titleType={TEXT_TYPE_SUBTITLE} biggerSubtitle bold text="Identification details" />
                    </View>
                </View>
                <View>
                    <Input
                        type={INPUT_TYPE_NUMBER}
                        label="BVN"
                        placeholder="BVN"
                        setValue={setBvn}
                        value={bvnState}
                        error={getError('bvn', errors)}
                        required={false}
                        tip=""
                    />
                    <View style={theme.styles.biggerMarginBottom}>
                        <Title titleType={TEXT_TYPE_SUBTITLE} text="How to know your BVN?" />
                        <AppPressable
                            onPress={Platform.OS === 'web' ? () => {} : bvndialCall}
                            eventName="tap_call_carrier"
                        >
                            <Title
                                titleType={TEXT_TYPE_SUBTITLE}
                                otherColor={theme.colors.COLOR_BLUE}
                                text="Dial *565*0# (might be charged by carrier)"
                            />
                        </AppPressable>
                    </View>
                </View>

                {/* Type of ID document */}
                <PickerInput
                    label="Type of ID document"
                    choices={typeDocumentChoices}
                    setSelected={setTypeId}
                    selected={typeId || ''}
                    error={getError('nigeria_identification_type', errors)}
                    required={false}
                    tip=""
                />
                {/* ID Document Number */}
                <Input
                    type={INPUT_TYPE_NUMBER}
                    label="ID number"
                    placeholder="ID number"
                    setValue={setIdNumber}
                    value={idNumber}
                    error={getError('identification_number', errors)}
                    required={false}
                    tip=""
                />
                {/* ID Document */}
                <ImageInput
                    toUploadTitle="Upload ID Document"
                    image={idDocument}
                    setImage={setIdDocument}
                    error={getError('identity_document', errors)}
                />
                <PrimaryButton
                    title="Save"
                    onPress={submitForm}
                    disabled={false}
                    eventName="tap_personalIdentification_save"
                />
            </View>
        );
    }
    return (
        <NavContainer errors={errors}>
            {content}
        </NavContainer>
    );
};

export default PersonalIdentification;
