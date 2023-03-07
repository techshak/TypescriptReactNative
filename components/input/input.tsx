import React, {SetStateAction, Dispatch} from 'react';
import {NativeSyntheticEvent, Text, TextInputChangeEventData, View} from 'react-native';
import {configureFonts, TextInput} from 'react-native-paper';
import theme from '../../styles/theme';
import {FONT_CONFIG, NAIRA_SYMBOL} from '../../constants/constants';
import Icon from '../icon/icon';
import styles from './inputStyles';
import AppPressable from '../pressables/pressableElement';
import {TextInputMask} from 'react-native-masked-text';
import {CLOSED_EYES, OPEN_EYES} from '../icon/svgIcons';

export const themePaper = {
    fonts: configureFonts(FONT_CONFIG),
};

export const INPUT_TYPE_TEXT = 'text';
export const INPUT_TYPE_EMAIL = 'email';
export const INPUT_TYPE_MULTILINE = 'multiline';
export const INPUT_TYPE_NUMBER = 'number';
export const INPUT_TYPE_PASSWORD = 'password';
export const INPUT_TYPE_PHONE = 'phone';
export const INPUT_TYPE_MONEY = 'money';
export const INPUT_TYPE_DATE = 'date';

// TEXT INPUT

interface InputProps {
    type: string;
    label?: string;
    placeholder?: string;
    error: string | null;
    required?: boolean;
    tip?: string;
    setValue: Dispatch<SetStateAction<string>>;
    value: string;
}

export const Input: React.FC<InputProps> = ({
    type,
    label = '',
    error = '',
    tip = '',
    required = false,
    placeholder = '',
    setValue,
    value,
}) => {
    const showError = !!error;
    const hideErrorLabel = !!(error && typeof error === 'boolean');
    // password
    const [hidePass, setHidePass] = React.useState(true);
    // money
    const valueLocal = value.toString();

    return (
        <View>
            {type === INPUT_TYPE_MULTILINE && (
                <TextInput
                    mode="outlined"
                    label={label}
                    placeholder={placeholder}
                    error={showError}
                    style={styles.textBoxInput}
                    keyboardType="default"
                    autoCorrect={false}
                    autoCapitalize="words"
                    theme={themePaper}
                    onChangeText={(text: string) => {
                        setValue(text);
                    }}
                    value={value ? value.toString() : ''}
                    multiline
                    numberOfLines={3}
                    underlineColorAndroid="transparent"
                    underlineColor="transparent"
                />
            )}
            {type === INPUT_TYPE_TEXT && (
                <TextInput
                    mode="outlined"
                    label={label}
                    placeholder={placeholder}
                    error={showError}
                    style={styles.textInput}
                    keyboardType="default"
                    autoCorrect={false}
                    autoCapitalize="words"
                    theme={themePaper}
                    onChangeText={(text: string) => {
                        setValue(text);
                    }}
                    value={value}
                />
            )}
            {type === INPUT_TYPE_EMAIL && (
                <TextInput
                    mode="outlined"
                    label={label}
                    placeholder={placeholder}
                    error={showError}
                    style={styles.textInput}
                    keyboardType="email-address"
                    autoCorrect={true}
                    autoCapitalize="none"
                    theme={themePaper}
                    onChangeText={(text: string) => {
                        setValue(text);
                    }}
                    value={value}
                />
            )}
            {type === INPUT_TYPE_NUMBER && (
                <TextInput
                    mode="outlined"
                    label={label}
                    placeholder={placeholder}
                    error={showError}
                    style={styles.textInput}
                    keyboardType="numeric"
                    theme={themePaper}
                    onChangeText={(text: string) => {
                        setValue(text);
                    }}
                    value={value ? value.toString() : ''}
                />
            )}
            {type === INPUT_TYPE_PASSWORD && (
                <View>
                    <TextInput
                        mode="outlined"
                        label={label}
                        placeholder={placeholder}
                        error={showError}
                        style={styles.textInput}
                        secureTextEntry={hidePass}
                        theme={themePaper}
                        autoCapitalize="none"
                        onChangeText={(text: string) => {
                            setValue(text);
                        }}
                        value={value ? value.toString() : ''}
                    />
                    <AppPressable
                        onPress={() => setHidePass(!hidePass)}
                        style={styles.iconPosition}
                        eventName="tap_toggle_show_hide_password"
                    >
                        <View style={styles.iconMargin}>
                            <Icon name={hidePass ? CLOSED_EYES : OPEN_EYES} />
                        </View>
                    </AppPressable>
                </View>
            )}
            {type === INPUT_TYPE_MONEY && (
                <TextInputMask
                    keyboardType="numeric"
                    type="money"
                    options={{
                        unit: '\u20A6',
                        precision: 0,
                        delimiter: ',',
                    }}
                    customTextInput={TextInput}
                    customTextInputProps={{
                        label: label,
                        style: styles.textInput,
                        mode: 'outlined',
                        value: value,
                        onChangeText: (text: string) => {
                            setValue(text);
                        },
                        placeholder: ` ${NAIRA_SYMBOL}   ${placeholder}`,
                    }}
                    value={valueLocal}
                    onChangeText={(text: string) => {
                        setValue(text.slice(1));
                    }}
                    placeholderTextColor={theme.colors.COLOR_GRAY_DARK}
                />
            )}
            {type === INPUT_TYPE_PHONE && (
                <TextInputMask
                    keyboardType="numeric"
                    onChange={(e: NativeSyntheticEvent<TextInputChangeEventData>) => setValue(e.nativeEvent.text)}
                    type="custom"
                    options={{
                        mask: '+234 999 999 999 999 999',
                    }}
                    customTextInput={TextInput}
                    customTextInputProps={{
                        label: label,
                        style: styles.textInput,
                        mode: 'outlined',
                        value: value,
                        onChangeText: (text: string) => {
                            setValue(text);
                        },
                    }}
                    value={value}
                    onChangeText={(text: string) => {
                        setValue(text);
                    }}
                    maxLength={25}
                    placeholderTextColor={theme.colors.COLOR_GRAY_DARK}
                />
            )}
            {type === INPUT_TYPE_DATE && (
                <TextInputMask
                    type="datetime"
                    options={{
                        format: 'DD-MM-YYYY',
                    }}
                    customTextInput={TextInput}
                    customTextInputProps={{
                        label: label,
                        style: styles.textInput,
                        mode: 'outlined',
                        value: value,
                        onChangeText: (text: string) => {
                            setValue(text);
                        },
                    }}
                    value={value}
                    onChangeText={(text: string) => {
                        setValue(text);
                    }}
                />
            )}
            {!showError && required && <Text style={theme.styles.tip}>{tip}</Text>}
            {showError && !hideErrorLabel && (
                <View>
                    <View style={styles.info}>
                        <Icon name={'faExclamationCircle'} size={19} color={theme.colors.COLOR_CRITICAL} />
                        <Text style={styles.errorLabel}>{error}</Text>
                    </View>
                </View>
            )}
        </View>
    );
};

export default Input;
