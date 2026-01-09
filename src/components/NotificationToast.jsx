import { useEffect } from 'react';

const NotificationToast = ({ notification, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="notification-toast">
      <strong>{notification.commenter}</strong> commented on  
      <br />
      <b>{notification.postTitle}</b>
      <p>{notification.comment}</p>
    </div>
  );
};

export default NotificationToast;
