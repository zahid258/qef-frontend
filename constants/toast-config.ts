import { toast } from 'react-hot-toast';

export const toastConfig = {
  duration: 5000,
  position: 'top-right' as const
};

export const infoToast = (rows: number) => {
  toast(
    `Your import of ${rows} rows is currently in progress. You can continue using other features while we finish importing the new people. We’ll notify you once the process is complete.`,
    {
      icon: 'ℹ️',
      style: {
        fontSize: '16px',
        borderRadius: '8px',
        background: '#fff',
        color: '#333',
        borderLeft: '4px solid #2196F3',
        padding: '16px'
      },
      ...toastConfig
    }
  );
};

export const successToast = (rows: number) => {
  toast.success(
    `Successfully imported ${rows} new People. Role Category Form links have been sent out for them to complete.`,
    {
      style: {
        fontSize: '16px',
        borderRadius: '8px',
        background: '#fff',
        color: '#333',
        borderLeft: '4px solid #4CAF50',
        padding: '16px'
      },
      ...toastConfig
    }
  );
};

export const errorToast = (rows: number) => {
  toast.error(
    `The import of ${rows} rows failed due to errors or an interrupted connection. Please check your file and try again. If the issue persists, ensure you have a stable connection or contact support for assistance.`,
    {
      style: {
        fontSize: '16px',
        borderRadius: '8px',
        background: '#fff',
        color: '#333',
        borderLeft: '4px solid #F44336',
        padding: '16px'
      },
      ...toastConfig
    }
  );
};
