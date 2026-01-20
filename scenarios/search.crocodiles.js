import http from 'k6/http';
import { check } from 'k6';

const BASE_URL = __ENV.URL || 'https://test-api.k6.io/public';

export const options = {
    scenarios: {
        listar: {
            executor: 'constant-arrival-rate',
            exec: 'listar',
            duration: '30s',
            rate: 200,
            timeUnit: '1s',
            preAllocatedVUs: 150,
            gracefulStop: '5s',
            tags: { test_type: 'listagem_crocodilos' },
        },
        buscar: {
            executor: 'per-vu-iterations',
            exec: 'buscar',
            vus: 50,
            iterations: 20,
            maxDuration: '1m',
            gracefulStop: '5s',
            tags: { test_type: 'busca_crocodilos' },
        }
    },
    thresholds: {
        http_req_failed: ['rate < 0.01'],
        http_req_duration: ['p(95) < 500'],
        checks: ['rate > 0.95']
    },
    discardResponseBodies: true
};

export function listar() {
    const res = http.get(`${BASE_URL}/crocodiles`);

    check(res, {
        'listar - status 200': (r) => r.status === 200
    });
}

export function buscar() {
    const id = __VU % 2 === 0 ? 2 : 1;
    const res = http.get(`${BASE_URL}/crocodiles/${id}`);

    check(res, {
        'buscar - status 200': (r) => r.status === 200
    });
}