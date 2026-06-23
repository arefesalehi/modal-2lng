// src/API/apiServices.ts

export const GetAuthDetail = (
  url: string,
  setData: React.Dispatch<React.SetStateAction<any[]>>,
  navigate: Function,
  changeSwitch: Function
) => {
  fetch(url, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${localStorage.getItem('authToken')}`,
      'Content-Type': 'application/json'
    }
  })
    .then((response) => response.json())
    .then((data) => {
      if (data.success) {
        setData(data.data); // ذخیره داده‌ها در استیت
      } else {
        navigate('/login'); // هدایت به صفحه ورود در صورت خطا
      }
    })
    .catch((error) => {
      console.error('Error fetching data:', error);
      changeSwitch(false); // تغییر وضعیت در صورت بروز خطا
    });
};

export const PostFormAuth = (
  url: string,
  data: object,
  successCallback: Function | null = null
) => {
  fetch(url, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${localStorage.getItem('authToken')}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data),
  })
    .then((response) => response.json())
    .then((data) => {
      if (data.success && successCallback) {
        successCallback(data);
      } else {
        console.error('Request failed:', data);
      }
    })
    .catch((error) => {
      console.error('Error posting data:', error);
    });
};

// تبدیل داده‌های فرم به فرمت JSON
export const formDataToJson = (formData: FormData) => {
  let jsonData: any = {};
  formData.forEach((value, key) => {
    jsonData[key] = value;
  });
  return jsonData;
};
