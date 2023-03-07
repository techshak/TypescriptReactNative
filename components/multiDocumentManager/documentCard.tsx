// import { faFile, faTrash } from "@fortawesome/free-solid-svg-icons";
import React from 'react';
import {View} from 'react-native';
import useAppNavigation from '../../hooks/useAppNavigation';
import Icon from '../icon/icon';
import openExternalLink from '../openExternalLink/openExternalLink';
import AppPressable from '../pressables/pressableElement';
import Title, {TEXT_TYPE_SUBTITLE} from '../title/title';
import styles from './multiDocumentManagerStyles';

interface DocumentProps {
    id?: string;
    name?: string;
    url?: string;
    password?: string;
}

interface DocumentCardProps {
    document: DocumentProps;
    screenName: string;
    index: number | string;
    deleteDocument?: () => void;
}

const DocumentCard: React.FC<DocumentCardProps> = ({document, screenName, index, deleteDocument}) => {
    const navigation = useAppNavigation();
    let documentName = `Document #${index}`;
    if (typeof index === 'number') {
        documentName = `Document #${index + 1}`;
    }
    return (
        <AppPressable
            key={documentName}
            style={styles.container}
            onPress={() =>
                openExternalLink({
                    navigation,
                    url: document.url!,
                    webViewData: {
                        sourcePage: screenName,
                        sourceScreen: screenName,
                        name: 'Document',
                        title: 'Document',
                    },
                })
            }
            eventName={`tap_${screenName}_viewDocument`}
        >
            <View style={styles.imageContainer}>
                <Icon name={'faFile'} size={32} />
            </View>
            <View style={styles.fileNameStyle}>
                <View style={styles.fileName}>
                    <View>
                        <Title text={documentName} titleType={TEXT_TYPE_SUBTITLE} />
                    </View>
                </View>
                {deleteDocument && (
                    <View style={styles.iconStyle}>
                        <AppPressable onPress={deleteDocument} eventName="tap_delete_document_icon">
                            <Icon name={'faTrash'} size={24} />
                        </AppPressable>
                    </View>
                )}
            </View>
        </AppPressable>
    );
};

export default DocumentCard;
