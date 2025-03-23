import React from "react";
import { Modal, Icon, Button, List } from "semantic-ui-react";
import styles from "./NotificationIcon.module.css";

const NotificationModal = ({ open, onClose, notifications }) => {
    return (
        <Modal open={open} onClose={onClose} size="small">
            <Modal.Header>
                <Icon name="bell" /> Notifications
            </Modal.Header>
            <Modal.Content>
                {notifications.length > 0 ? (
                    <List divided relaxed>
                        {notifications.map((notification, index) => (
                            <List.Item key={index}>
                                <List.Content>
                                    <List.Header>
                                        {notification.title}
                                    </List.Header>
                                    <List.Description>
                                        {notification.message}
                                    </List.Description>
                                </List.Content>
                            </List.Item>
                        ))}
                    </List>
                ) : (
                    <p>No notifications available.</p>
                )}
            </Modal.Content>
            <Modal.Actions>
                <Button color="blue" onClick={onClose}>
                    Close
                </Button>
            </Modal.Actions>
        </Modal>
    );
};

export default NotificationModal;
