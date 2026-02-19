
import https from 'https';

const API_KEY = 'cd3661c6d921b5e1ca469ac6b5591a0d';

function checkWeatherAPI() {
    return new Promise((resolve) => {
        const url = `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=London`;
        https.get(url, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                if (res.statusCode === 200) {
                    console.log('WeatherAPI.com: SUCCESS');
                    resolve(true);
                } else {
                    console.log(`WeatherAPI.com: FAILED (${res.statusCode})`);
                    resolve(false);
                }
            });
        }).on('error', (err) => {
            console.log('WeatherAPI.com: ERROR - ' + err.message);
            resolve(false);
        });
    });
}

function checkVisualCrossing() {
    return new Promise((resolve) => {
        const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/London?key=${API_KEY}`;
        https.get(url, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                if (res.statusCode === 200) {
                    console.log('VisualCrossing: SUCCESS');
                    resolve(true);
                } else {
                    console.log(`VisualCrossing: FAILED (${res.statusCode})`);
                    resolve(false);
                }
            });
        }).on('error', (err) => {
            console.log('VisualCrossing: ERROR - ' + err.message);
            resolve(false);
        });
    });
}

async function runTests() {
    console.log('Testing API Key: ' + API_KEY);
    await checkWeatherAPI();
    await checkVisualCrossing();
}

runTests();
