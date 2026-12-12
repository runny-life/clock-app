const API_KEY = import.meta.env.VITE_IPBASE_API_KEY;
const URL_API = 'https://api.ipbase.com/v2/info';

const locationAPI = {
  getLocation: () => {
    return fetch(URL_API, {
      headers: { apikey: API_KEY },
    }).then((res) => {
      if (!res.ok) throw new Error(`HTTP error: ${res.status}`);

      return res.json();
    });
  },
};

export default locationAPI;
