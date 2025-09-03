import { Redis } from "ioredis";
const redis = new Redis("redis://:password@localhost:6379");
let prices = {};
async function main() {
    redis.subscribe("channel-1");
    redis.on("message", (channel, data) => {
        const msg = JSON.parse(data);
        let prices = msg.price_updates;
        console.log(prices);
    });
}
main();
//# sourceMappingURL=index.js.map