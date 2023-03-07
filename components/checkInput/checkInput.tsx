import React, {useState, useEffect} from 'react';
import {Platform, Text, View} from 'react-native';
// import {faCheckSquare, faSquare, faExclamationCircle} from '@fortawesome/free-solid-svg-icons';
import {Checkbox} from 'react-native-paper';
import styles from './checkInputStyles';
import theme from '../../styles/theme';
import {removeElement} from '../../utils/utils';
import Icon from '../icon/icon';
import AppPressable from '../pressables/pressableElement';
import Title, {TEXT_TYPE_SUBTITLE} from '../title/title';

export interface ChoiceType {
    value: string | number;
    label: string;
    checked: boolean;
}
interface CheckInputProps {
    choices: ChoiceType[];
    label: string;
    error: string | null;
    required?: boolean;
    tip?: string;
    setSelected: (arg: [] | string[]) => void;
    line?: boolean;
    selected?: string[];
}

const CheckInput: React.FC<CheckInputProps> = ({
    choices,
    label,
    error = '',
    tip = '',
    required = false,
    setSelected,
    line = true,
    selected = [],
}) => {
    let choicesUpdated: ChoiceType[] = choices.map((choice: ChoiceType) => {
        const newChoice = {...choice};
        let choiceSelected;
        if (selected) {
            choiceSelected = selected.find((el) => choice.value.toString() === el.toString());
        }

        if (choiceSelected !== undefined) newChoice.checked = true;
        else newChoice.checked = false;

        return newChoice;
    });
    const [choicesState, setChoicesState] = useState(choicesUpdated);

    useEffect(() => {
        choicesUpdated = choices.map((choice: ChoiceType) => {
            const newChoice = {...choice};
            let choiceSelected;
            if (selected) {
                choiceSelected = selected.find((el) => choice.value.toString() === el.toString());
            }

            if (choiceSelected !== undefined) {
                newChoice.checked = true;
            } else {
                newChoice.checked = false;
            }

            return newChoice;
        });

        setChoicesState(choicesUpdated);
    }, [selected]);

    const handleChange = (choice: ChoiceType) => {
        const newSelected = selected ? [...selected] : [];
        const newChoiceState = [...choicesState];

        const temp = newChoiceState.map((el: ChoiceType) => {
            if (el === choice) {
                const newChoice = {...el};
                const isChecked = el.checked;
                // update value
                newChoice.checked = !isChecked;
                // add to selected group
                if (newChoice.checked) {
                    newSelected.push(choice.value.toString());
                } // remove from selected group
                else {
                    removeElement(choice.value, newSelected);
                }
                return newChoice;
            }
            return el;
        });

        setChoicesState(temp);

        setSelected([]);
        setSelected(newSelected);
    };

    const showError = !!error;
    const hideErrorLabel = !!(error && typeof error === 'boolean');
    const errorLabel = `${label} is invalid.`;

    const checkBox = (choice: ChoiceType) => {
        if (Platform.OS === 'web')
            return (
                <Icon
                    icon={choice.checked ? 'faCheckSquare' : 'faSquare'}
                    size={24}
                    color={choice.checked ? theme.colors.COLOR_GRAY_DARK : theme.colors.COLOR_GRAY_LIGHTER}
                />
            );
        return (
            <Checkbox
                key={choice.value}
                status={choice.checked ? 'checked' : 'unchecked'}
                onPress={() => handleChange(choice)}
            />
        );
    };

    return (
        <View style={[styles.justifyCenter, {width: '90%'}]}>
            <View style={label ? [styles.titleMarginLeft] : styles.noDisplay}>
                <Title titleType={TEXT_TYPE_SUBTITLE} text={label} bold otherColor={theme.colors.COLOR_GRAY_DARK} />
            </View>
            {choicesState.map((choice: ChoiceType) => {
                if (choice)
                    return (
                        <AppPressable
                            onPress={() => handleChange(choice)}
                            key={choice.value}
                            style={[styles.checkboxContainer]}
                            eventName="tap_choice"
                        >
                            <View style={[styles.container, styles.fullWidth]}>
                                <View style={styles.iconMargin}>{checkBox(choice)}</View>
                                {Platform.OS === 'web' ? (
                                    <View style={styles.fullWidth}>
                                        <Text style={[styles.description, styles.webVerticalFix]}>{choice.label}</Text>
                                    </View>
                                ) : (
                                    <View style={styles.fullWidth}>
                                        <Text style={styles.description}>{choice.label}</Text>
                                    </View>
                                )}
                            </View>
                        </AppPressable>
                    );
                return null;
            })}
            {!showError && required && <Text style={theme.styles.tip}>{tip}</Text>}
            {showError && !hideErrorLabel && (
                <View>
                    <View style={styles.info}>
                        <Icon name={'faExclamationCircle'} color={theme.colors.COLOR_CRITICAL} />
                        <Text style={styles.errorLabel}>{errorLabel}</Text>
                    </View>
                </View>
            )}
        </View>
    );
};

export default CheckInput;
