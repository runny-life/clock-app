const API_KEY = 'ipb_live_9ogpUtZa0K5APYYncg9FgDamE5tyN18k9pRjzHxR';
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
