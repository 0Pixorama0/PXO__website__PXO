import "server-only";
import { MongoClient, type Db } from "mongodb";

/* Cached across Fast Refresh in dev so editing a route file doesn't open a
   fresh connection on every reload. */
declare global {
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

/* Connects on first use, not on import, so `next build` needs no database. A
   failed attempt is dropped so the next request can try again. */
export async function getDb(): Promise<Db> {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set");
  /* Fail fast (driver default is 30 s) so an outage costs a page a few
     seconds before posts-db falls back, not half a minute. */
  global._mongoClientPromise ??= new MongoClient(uri, {
    serverSelectionTimeoutMS: 5000,
    connectTimeoutMS: 5000,
  }).connect().catch((err) => {
    global._mongoClientPromise = undefined;
    throw err;
  });
  return (await global._mongoClientPromise).db(); // database name comes from the URI path
}
