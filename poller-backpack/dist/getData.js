import { Redis } from "ioredis";
const redis = new Redis("redis://:password@localhost:6379");
async function main() {
    redis.subscribe("channel-1");
    redis.on("message", (data) => {
        const msg = JSON.stringify(data);
    });
}
//# sourceMappingURL=getData.js.map