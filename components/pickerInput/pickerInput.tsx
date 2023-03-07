import React, {Dispatch, SetStateAction, useState} from 'react';
import {ImageURISource, View} from 'react-native';
import {Avatar, Text, TextInput} from 'react-native-paper';
// import {faExclamationCircle} from '@fortawesome/free-solid-svg-icons';
import styles from './pickerInputStyles';
import theme from '../../styles/theme';
import Icon from '../icon/icon';
import Title, {TEXT_TYPE_SUBTITLE} from '../title/title';
import {Picker} from '@react-native-picker/picker';

const logoLendigo = require('../../assets/images/logo.png');

interface ChoiceType {
    value: boolean | string | number;
    label: string;
    image?: ImageURISource;
}

interface PickerInputProps {
    choices: ChoiceType[];
    label: string;
    error: string | null;
    required?: boolean;
    tip?: string;
    selected: boolean | string | number;
    setSelected: Dispatch<SetStateAction<boolean | string | number>>;
    optional?: boolean;
}
const PickerInput: React.FC<PickerInputProps> = ({
    choices,
    label,
    error = '',
    tip = '',
    required = false,
    selected,
    setSelected,
    optional = false,
}) => {
    const showError = !!error;
    const hideErrorLabel = !!(error && typeof error === 'boolean');

    const [image, setImage] = useState(logoLendigo);

    const [valueLocal, setValueLocal] = useState(selected);

    // TODO TEST IMAGE
    const valueChangeHandler = (itemValue: string | number | boolean) => {
        setValueLocal(itemValue);
        setSelected(itemValue);
        if (choices[0].image) {
            setImage(itemValue);
        }
    };

    // const getValueString = () => {
    //     if (valueLocal) {
    //         if (typeof valueLocal === 'boolean') {
    //             return valueLocal.toString();
    //         }
    //         return valueLocal;
    //     }
    //     return '';
    // }

    return (
        <View style={[theme.styles.biggerMarginBottom]}>
            <View style={styles.containerBanks}>
                {image !== logoLendigo ? <Avatar.Image style={styles.bankLogo} source={image} size={50} /> : null}
                <TextInput
                    mode="outlined"
                    label={label}
                    style={[styles.textInput, {flex: 1, minWidth: '100%'}]}
                    value={valueLocal!.toString()}
                    render={() => (
                        <Picker selectedValue={valueLocal} style={[styles.picker]} onValueChange={valueChangeHandler}>
                            {choices.map((choice) => (
                                <Picker.Item key={choice.label} label={choice.label} value={choice.value} />
                            ))}
                        </Picker>
                    )}
                />
            </View>
            <View style={optional ? [styles.optionalLabel] : {display: 'none'}}>
                <Title titleType={TEXT_TYPE_SUBTITLE} text="Optional" otherColor={theme.colors.COLOR_GRAY_DARK} />
            </View>
            {!showError && required && <Text style={theme.styles.tip}>{tip}</Text>}
            {showError && !hideErrorLabel && (
                <View>
                    <View style={styles.info}>
                        <Icon name={'faExclamationCircle'} color={theme.colors.COLOR_CRITICAL} />
                        <Text style={styles.errorLabel}>{error}</Text>
                    </View>
                </View>
            )}
        </View>
    );
};

export default PickerInput;
