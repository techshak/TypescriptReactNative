import React from 'react';
import {KeyboardAvoidingView, TouchableWithoutFeedback, View, Keyboard} from 'react-native';

const KeyboardAwareWrapper: React.FC = (props) => {
    return (
        <KeyboardAvoidingView behavior={'padding'}>
            <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                <View style={{justifyContent: 'space-around'}}>{props.children}</View>
            </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
    );
};
export default KeyboardAwareWrapper;
