import React, {useState} from 'react';
import {View, Image} from 'react-native';
import theme from '../../styles/theme';
import PrimaryButton from '../primaryButton/primaryButton';
import styles from './shareExperienceStyles';
import ShareExperienceModals from './shareExperienceModals';
import Title, {TEXT_TYPE_SUBTITLE, TEXT_TYPE_TITLE} from '../title/title';

const applyImg = require('../../assets/images/Referal-Lendigo.png');

interface ShareExperienceCardProps {
    action?: () => void;
    message: string;
    submessage?: string;
    buttonTitle: string;

    eventName: string;
}

const ShareExperienceCard: React.FC<ShareExperienceCardProps> = ({
    action,
    message,
    submessage,
    buttonTitle,
    eventName,
}) => {
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [isAfterModalVisible, setIsAfterModalVisible] = useState(false);

    const [reviewNumber, setReviewNumber] = useState(0);

    const openModal = () => {
        setIsModalVisible(true);
    };

    const actionLocal = action || openModal;

    const openAfterModal = () => {
        setIsAfterModalVisible(true);
    };

    const closeAfterModal = () => {
        setIsAfterModalVisible(false);
        setIsModalVisible(false);
    };

    const userChosenRating = (choice: number) => {
        setReviewNumber(choice);
        openAfterModal();
        setIsModalVisible(false);
    };

    return (
        <View style={[styles.container, styles.cardBackground]}>
            <View style={[theme.styles.flexTwo, styles.imageMargin]}>
                {/* image */}
                <Image source={applyImg} style={styles.imageSize} />
            </View>
            <View style={[theme.styles.flexThree, styles.columnDirection]}>
                <View style={[styles.content]}>
                    <Title titleType={TEXT_TYPE_TITLE} text={message} />
                    {submessage && <Title titleType={TEXT_TYPE_SUBTITLE} text={submessage} />}
                </View>
                <View style={[styles.buttonContainer]}>
                    <PrimaryButton disabled={false} title={buttonTitle} onPress={actionLocal} eventName="" />
                </View>
            </View>
            <ShareExperienceModals
                closeModal={() => setIsModalVisible(false)}
                closeAfterModal={closeAfterModal}
                userChosenRating={userChosenRating}
                isModalVisible={isModalVisible}
                isAfterModalVisible={isAfterModalVisible}
                reviewNumber={reviewNumber}
                eventName={eventName}
            />
        </View>
    );
};

export default ShareExperienceCard;
