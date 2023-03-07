import React, {Dispatch, SetStateAction, useState} from 'react';
import Slider from '@react-native-community/slider';
import {Text, View} from 'react-native';
import theme from '../../styles/theme';
import styles from './sliderStyles';
import {formatNumber} from '../../utils/utils';
// import {faExclamationCircle} from '@fortawesome/free-solid-svg-icons';
import Icon from '../icon/icon';

interface SliderProps {
    minimumValue: number;
    maximumValue: number;
    initialValue: number;
    setValue: Dispatch<SetStateAction<number>>;
    symbol: string;
    step: number;
    error: string | null;
}

const SliderInput: React.FC<SliderProps> = ({
    minimumValue,
    maximumValue,
    initialValue,
    setValue,
    symbol,
    step,
    error,
}) => {
    const [value, setLocalValue] = useState(initialValue);

    const valueHandler = (newValue: number) => {
        setValue(newValue);
        setLocalValue(newValue);
    };

    return (
        <View>
            <View style={styles.valueContainer}>
                <Text style={styles.valueText}>
                    {symbol}
                    {formatNumber(value)}
                </Text>
            </View>
            <View style={styles.sliderContainer}>
                <Slider
                    style={theme.styles.flexOne}
                    minimumValue={minimumValue}
                    maximumValue={maximumValue}
                    step={step}
                    value={initialValue}
                    thumbTintColor={theme.colors.COLOR_BLUE}
                    minimumTrackTintColor={theme.colors.COLOR_BLUE}
                    maximumTrackTintColor={theme.colors.COLOR_GRAY_LIGHT}
                    onValueChange={(newValue: number) => valueHandler(newValue)}
                />
            </View>
            <View style={theme.styles.flexRow}>
                <View style={theme.styles.flexOne}>
                    <Text style={[styles.subtitleText, styles.flexStartLeft, theme.styles.fontStyle]}>
                        {symbol}
                        {formatNumber(minimumValue)}
                    </Text>
                </View>
                <View style={theme.styles.flexOne}>
                    <Text style={[styles.subtitleText, styles.flexEndRight, theme.styles.fontStyle]}>
                        {symbol}
                        {formatNumber(maximumValue)}
                    </Text>
                </View>
            </View>
            {!!error && (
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

export default SliderInput;
