import { MongoClient } from 'mongodb';
import dotenv from 'dotenv';
dotenv.config();

async function main() {
    // We use one of the hosts we know
    const url = "mongodb://class:qua9WBzUqjpKRxWa@ac-9nj3acu-shard-00-00.o5ecgh7.mongodb.net:27017/?ssl=true&authSource=admin";
    const client = new MongoClient(url);
    try {
        await client.connect();
        const status = await client.db('admin').command({ isMaster: 1 });
        console.log("Replica Set Name:", status.setName);
    } catch (e) {
        console.error(e);
    } finally {
        await client.close();
    }
}
main();
