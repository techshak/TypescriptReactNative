import React from 'react';
import {View} from 'react-native';
import {Avatar} from 'react-native-paper';
import theme from '../../styles/theme';
import Title, {TEXT_TYPE_TITLE} from '../title/title';

interface profileImageAndNamePropTypes {
    name: string;
    profilePhoto: string;
}

const UserGreetingMessage: React.FC<profileImageAndNamePropTypes> = ({name, profilePhoto}) => (
    <View style={[theme.styles.flexRow, theme.styles.verticalSpace]}>
        <View style={{flex: 3, marginLeft: 30}}>
            <Title text={`Hello, ${name}`} bold titleType={TEXT_TYPE_TITLE} />
        </View>
        <View style={{flex: 1}}>
            <Avatar.Image
                source={{uri: profilePhoto}}
                size={48}
                style={[{marginTop: 5, backgroundColor: theme.colors.COLOR_GRAY}]}
            />
        </View>
    </View>
);

export default UserGreetingMessage;
