import db from '@/lib/db';

export default async function handler(req, res) {
  if (req.method === 'POST') {
    const { userId, sessionId, type, note } = req.body;
    const distraction = { userId, sessionId, type, note, timestamp: new Date() };
    const { distractions } = await db();
    await distractions.insertOne(distraction);
    res.status(201).json({ message: 'Distraction logged' });
  } else {
    res.status(405).json({ message: 'Method not allowed' });
  }
}
