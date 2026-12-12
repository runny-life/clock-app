const URL_API = 'https://api.api-ninjas.com/v2/randomquotes';
const API_KEY = import.meta.env.VITE_API_NINJAS_KEY;

const headers = { 'X-Api-Key': API_KEY };

const quoteAPI = {
  getQuote: () => {
    return fetch(URL_API, {
      headers,
    }).then((res) => {
      if (!res.ok) throw new Error(`HTTP error: ${res.status}`);

      return res.json();
    });
  },
};

export default quoteAPI;
