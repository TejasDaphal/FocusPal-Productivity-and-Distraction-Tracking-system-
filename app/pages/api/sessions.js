import db from '@/lib/db';

export default async function handler(req, res) {
  if (req.method === 'POST') {
    const { userId, startTime, endTime, duration } = req.body;
    const session = { userId, startTime, endTime, duration };
    const { sessions } = await db();
    await sessions.insertOne(session);
    res.status(201).json({ message: 'Session saved' });
  } else {
    res.status(405).json({ message: 'Method not allowed' });
  }
}
