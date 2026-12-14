// Vote storage: MongoDB when MONGO_URL is set, otherwise in-memory.
const { MongoClient } = require('mongodb');

const ANIMALS = ['cats', 'dogs'];

class MemoryStore {
  constructor() {
    this.kind = 'memory';
    this.events = [];
  }
  async init() {}
  async vote(animal) {
    this.events.push({ animal, at: new Date() });
  }
  async counts() {
    const c = { cats: 0, dogs: 0 };
    for (const e of this.events) c[e.animal] += 1;
    return c;
  }
  async cleanup(olderThanMs) {
    const cutoff = Date.now() - olderThanMs;
    const before = this.events.length;
    this.events = this.events.filter((e) => e.at.getTime() >= cutoff);
    return before - this.events.length;
  }
  async ping() {
    return true;
  }
}

class MongoStore {
  constructor(url) {
    this.kind = 'mongodb';
    this.client = new MongoClient(url, { serverSelectionTimeoutMS: 5000 });
  }
  async init() {
    await this.client.connect();
    this.col = this.client.db().collection('votes');
    await this.col.createIndex({ at: 1 });
  }
  async vote(animal) {
    await this.col.insertOne({ animal, at: new Date() });
  }
  async counts() {
    const c = { cats: 0, dogs: 0 };
    const rows = await this.col.aggregate([{ $group: { _id: '$animal', n: { $sum: 1 } } }]).toArray();
    for (const r of rows) if (ANIMALS.includes(r._id)) c[r._id] = r.n;
    return c;
  }
  async cleanup(olderThanMs) {
    const res = await this.col.deleteMany({ at: { $lt: new Date(Date.now() - olderThanMs) } });
    return res.deletedCount;
  }
  async ping() {
    await this.client.db().command({ ping: 1 });
    return true;
  }
}

function createStore(url = process.env.MONGO_URL) {
  return url ? new MongoStore(url) : new MemoryStore();
}

module.exports = { createStore, MemoryStore, ANIMALS };
