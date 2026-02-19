
import https from 'https';

const API_KEY = 'cd3661c6d921b5e1ca469ac6b5591a0d';

function checkOpenWeatherMap() {
    return new Promise((resolve) => {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=London&appid=${API_KEY}`;
        https.get(url, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                if (res.statusCode === 200) {
                    console.log('OpenWeatherMap: SUCCESS');
                    resolve(true);
                } else {
                    console.log(`OpenWeatherMap: FAILED (${res.statusCode})`); // - ${data}`);
                    resolve(false);
                }
            });
        }).on('error', (err) => {
            console.log('OpenWeatherMap: ERROR - ' + err.message);
            resolve(false);
        });
    });
}

function checkWeatherbit() {
    return new Promise((resolve) => {
        const url = `https://api.weatherbit.io/v2.0/current?city=London&key=${API_KEY}`;
        https.get(url, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                if (res.statusCode === 200) {
                    console.log('Weatherbit: SUCCESS');
                    resolve(true);
                } else {
                    console.log(`Weatherbit: FAILED (${res.statusCode})`);
                    resolve(false);
                }
            });
        }).on('error', (err) => {
            console.log('Weatherbit: ERROR - ' + err.message);
            resolve(false);
        });
    });
}

async function runTests() {
    console.log('Testing API Key: ' + API_KEY);
    await checkOpenWeatherMap();
    await checkWeatherbit();
}

runTests();
