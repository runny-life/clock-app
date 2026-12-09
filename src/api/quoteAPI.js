const URL_API = 'https://api.api-ninjas.com/v2/randomquotes';
const KEY = '98Gbt7Aj9UE9GlVi45EGArLxbA3tngqAZc39NNbH';

const headers = { 'X-Api-Key': KEY };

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
