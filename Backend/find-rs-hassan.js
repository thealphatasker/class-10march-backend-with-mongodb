import { MongoClient } from 'mongodb';
import dotenv from 'dotenv';
dotenv.config();

async function main() {
    const url = "mongodb://hassan:aliweww1234wess@ac-ief7qks-shard-00-00.c4bnpyq.mongodb.net:27017/?ssl=true&authSource=admin";
    const client = new MongoClient(url);
    try {
        await client.connect();
        const status = await client.db('admin').command({ isMaster: 1 });
        console.log("Replica Set Name:", status.setName);
    } catch (e) {
        console.error("Hassan Cluster Error:", e.message);
    } finally {
        await client.close();
    }
}
main();
