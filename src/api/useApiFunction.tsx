// src/useApiFunction.ts

import { useState } from 'react';

// هوک برای مدیریت توابع API
const useApiFunction = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error] = useState<string>('');

  const ChangeSwitch = (status: boolean) => {
    setLoading(status);
  };

  const navigate = (path: string) => {
    window.location.href = path;
  };

  return {
    loading,
    error,
    ChangeSwitch,
    navigate,
  };
};

export default useApiFunction;
