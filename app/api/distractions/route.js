import clientPromise from '@/lib/mongodb';

export async function GET(req) {
  const client = await clientPromise;
  const db = client.db();
  const distractions = await db.collection('distractions').find({}).toArray();
  return Response.json(distractions);
}

export async function POST(req) {
  const client = await clientPromise;
  const db = client.db();
  const data = await req.json();
  const result = await db.collection('distractions').insertOne(data);
  return Response.json({ insertedId: result.insertedId });
}
