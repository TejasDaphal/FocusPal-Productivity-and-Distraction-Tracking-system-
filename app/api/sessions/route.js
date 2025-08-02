import clientPromise from '@/lib/mongodb';

export async function GET(req) {
  const client = await clientPromise;
  const db = client.db();
  const sessions = await db.collection('sessions').find({}).toArray();
  return Response.json(sessions);
}

export async function POST(req) {
  const client = await clientPromise;
  const db = client.db();
  const data = await req.json();
  const result = await db.collection('sessions').insertOne(data);
  return Response.json({ insertedId: result.insertedId });
}
