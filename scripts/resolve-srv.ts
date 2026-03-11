import dns from 'dns';
import { promisify } from 'util';

const resolveSrv = promisify(dns.resolveSrv);
const resolveTxt = promisify(dns.resolveTxt);

// Use Google Public DNS to bypass potential local DNS issues
dns.setServers(['8.8.8.8', '8.8.4.4']);

async function resolve() {
    const hostname = 'skyhawkpublicschool.i1dzdeb.mongodb.net';
    const srvDomain = `_mongodb._tcp.${hostname}`;

    try {
        console.log(`Resolving SRV for ${srvDomain}...`);
        const records = await resolveSrv(srvDomain);
        console.log('SRV Records found:', records);

        const hostnames = records.map(r => `${r.name}:${r.port}`).join(',');

        console.log(`Resolving TXT for ${hostname}...`);
        const txtRecords = await resolveTxt(hostname);
        console.log('TXT Records found:', txtRecords);

        const options = txtRecords.flat().join('&');

        console.log('\n--- SUCCESS ---');
        console.log('Use this as your MONGODB_URI in .env.local (replace user:pass):');
        console.log(`mongodb://USER:PASS@${hostnames}/school_management?${options}`);
        console.log('----------------\n');

    } catch (error) {
        console.error('Resolution failed:', error);
    }
}

resolve();
