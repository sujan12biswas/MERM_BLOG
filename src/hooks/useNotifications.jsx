import { useEffect } from 'react';
import toast from 'react-hot-toast';
import socket from '../socket';

export default function useNotifications() {
  useEffect(() => {
    socket.on('new-comment', (data) => {
      toast(
        <div>
          <strong>New comment on:</strong>
          <div>{data.postTitle}</div>
          <div style={{ fontSize: '14px', marginTop: '4px' }}>
            💬 {data.comment}
          </div>
        </div>
      );
    });

    return () => {
      socket.off('new-comment');
    };
  }, []);
}
