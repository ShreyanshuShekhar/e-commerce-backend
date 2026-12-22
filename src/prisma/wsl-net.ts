import { setDefaultResultOrder } from 'node:dns';
import { setDefaultAutoSelectFamily } from 'node:net';

// Node Happy Eyeballs times out to Neon from some WSL setups even when IPv4 works.
setDefaultAutoSelectFamily(false);
setDefaultResultOrder('ipv4first');
