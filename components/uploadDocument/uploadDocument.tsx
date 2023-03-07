import React, {Dispatch, SetStateAction, useState} from 'react';
import {Linking, Platform, View} from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
// import {faFile} from '@fortawesome/free-solid-svg-icons';
import theme from '../../styles/theme';
import styles from './uploadDocumentStyles';
import LabelButton from '../labelButton/labelButton';
import Spinner from '../spinner/spinner';
import Icon from '../icon/icon';
import AppPressable from '../pressables/pressableElement';
import Title, {TEXT_TYPE_SUBTITLE} from '../title/title';

// REMOVE REQUIRE
const mime = require('react-native-mime-types');

export interface UploadedDocumentPropTypes {
    id?: string;
    name?: string;
    url?: string;
    uri?: string;
    type?: string;
}

interface UploadDocumentPropTypes {
    // eslint-disable-next-line
    document: UploadedDocumentPropTypes | string | Blob | any;
    setDocument: Dispatch<SetStateAction<UploadedDocumentPropTypes>>;
}

const UploadDocument: React.FC<UploadDocumentPropTypes> = ({document, setDocument}) => {
    const [uploading, setUploading] = useState(false);
    const [message, setMessage] = useState('');

    const uploadDocument = async () => {
        const result = await DocumentPicker.getDocumentAsync({type: '*/*'});

        if (result.type === 'success') {
            const mimeCategory = mime.lookup(result.name).split('/')[0]; // nosemgrep
            const fullMime = mime.lookup(result.name);
            if (fullMime === 'application/pdf' || mimeCategory === 'image') {
                setUploading(true);
                let file = null;
                if (Platform.OS === 'web') {
                    await fetch(result.uri)
                        .then((res) => res.blob())
                        .then((blob) => {
                            file = new File([blob], `${result.name}`);
                        });
                } else {
                    file = {
                        uri: result.uri.replace('file:/', 'file:///'),
                        type: fullMime,
                        name: result.uri.replace('file:/', 'file:///'),
                    };
                }
                if (file) {
                    setDocument(file);
                }
                setUploading(false);
                setMessage('Document uploaded successfully.');
            } else {
                setMessage('Invalid file format. Please insert a pdf or an image.');
            }
        }
    };

    const viewStatementHandler = (url: string) => {
        Linking.openURL(url);
    };

    const fileName = document ? document.name : 'No Statement'; // nosemgrep

    return (
        <View>
            <View style={theme.styles.itemCentered}>
                <Title titleType={TEXT_TYPE_SUBTITLE} text={message} otherColor={theme.colors.COLOR_PRIMARY} />
            </View>
            <View style={uploading ? styles.containerFather : null}>
                {uploading ? (
                    <Spinner />
                ) : (
                    <View>
                        {document ? (
                            <AppPressable
                                style={styles.container}
                                onPress={() => viewStatementHandler(document.url!)}
                                eventName="tap_view_document"
                            >
                                <View style={styles.imageContainer}>
                                    <Icon name={'faFile'} size={32} />
                                </View>
                                <View style={styles.fileNameStyle}>
                                    <View style={styles.fileName}>
                                        <View>
                                            <Title titleType={TEXT_TYPE_SUBTITLE} text={`${fileName}`} />
                                        </View>
                                    </View>
                                </View>
                            </AppPressable>
                        ) : null}
                        <View style={styles.twentyVertMargin}>
                            <LabelButton
                                title="UPLOAD DOCUMENT"
                                onPress={uploadDocument}
                                disabled={false}
                                textColor={theme.colors.COLOR_GREEN_DARK}
                                eventName="tap_upload_document"
                            />
                        </View>
                    </View>
                )}
            </View>
        </View>
    );
};

export default UploadDocument;
