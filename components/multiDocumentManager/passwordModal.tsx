import React, {Dispatch, SetStateAction} from 'react';
import {View} from 'react-native';
import Input, {INPUT_TYPE_PASSWORD} from '../input/input';
import PrimaryButton from '../primaryButton/primaryButton';
import Title, {TEXT_TYPE_SUBTITLE, TEXT_TYPE_TITLE} from '../title/title';

interface PasswordModalProps {
    setStatementPassword: Dispatch<SetStateAction<string>>;
    statementPassword: string;
    submitPassword: () => void;
}

const PasswordModal: React.FC<PasswordModalProps> = ({setStatementPassword, statementPassword, submitPassword}) => (
    <>
        <View>
            <Title titleType={TEXT_TYPE_TITLE} text="Statement Password" />
        </View>
        <Title titleType={TEXT_TYPE_SUBTITLE} text="Leave blank if it doesn't have a password" />
        <View style={{flexDirection: 'row'}}>
            <View style={{flex: 4}}>
                <Input
                    type={INPUT_TYPE_PASSWORD}
                    label="Password"
                    placeholder="Password"
                    setValue={setStatementPassword}
                    error={null}
                    tip=""
                    required
                    value={statementPassword}
                />
            </View>
            <View style={{flex: 1}}>
                <PrimaryButton title="Submit password" onPress={submitPassword} eventName="tap_add_password" />
            </View>
        </View>
    </>
);

export default PasswordModal;
