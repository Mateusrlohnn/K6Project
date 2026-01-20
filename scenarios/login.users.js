import http from 'k6/http';
import { check, sleep } from 'k6';
import { SharedArray } from 'k6/data';
import papaparse from 'https://jslib.k6.io/papaparse/5.1.1/index.js';

export const options = {
    stages: [
        { duration: '5s', target: 5 },
        { duration: '5s', target: 5 },
        { duration: '2s', target: 50 },
        { duration: '2s', target: 50 },
        { duration: '5s', target: 0 },
    ],
    thresholds: {
        http_req_failed: ['rate < 0.01'],
        http_req_duration: ['p(95) < 500'],
        checks: ['rate > 0.95'],
    }
};

const csvData = new SharedArray('usuarios', function () {
    return papaparse.parse(open('./usuarios.csv'), {
        header: true,
        skipEmptyLines: true,
    }).data;
});

export default function () {
    if (!csvData.length) {
        throw new Error('CSV de usuários está vazio');
    }

    const user = csvData[Math.floor(Math.random() * csvData.length)];
    const USER = user.email;
    const PASS = user.senha;

    const BASE_URL = __ENV.BASE_URL || 'https://test-api.k6.io';

    const payload = JSON.stringify({
        username: USER,
        password: PASS,
    });

    const params = {
        headers: {
            'Content-Type': 'application/json',
        },
    };

    const res = http.post(
        `${BASE_URL}/auth/token/login/`,
        payload,
        params
    );

    check(res, {
        'login com sucesso (200)': (r) => r.status === 200,
        'token gerado': (r) => r.json('access') !== undefined,
    });

    sleep(1);
}
