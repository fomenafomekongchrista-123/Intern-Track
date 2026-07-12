import { json } from '@sveltejs/kit';
import { getDb } from '$lib/server/db.js';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import { createSession } from '$lib/server/queries/sessions.js';

export async function POST({ request, cookies }) {
    try {
        const { username, password } = await request.json();

        const db = await getDb();

        const user = await db.get(
            'SELECT * FROM users WHERE user_name = ?',
            [username]
        );

        if (!user) {
            return json({ error: 'Invalid credentials' }, { status: 401 });
        }

        const valid = await bcrypt.compare(password, user.password);

        if (!valid) {
            return json({ error: 'Invalid credentials' }, { status: 401 });
        }

        // Create session
        const sessionId = crypto.randomUUID();
        const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

        await createSession.run({
            id: sessionId,
            userId: user.id,
            expiresAt: expiresAt.toISOString()
        });

        // Set cookie
        cookies.set('session_id', sessionId, {
            path: '/',
            httpOnly: true,
            sameSite: 'lax',
            secure: false, // Change to true when using HTTPS in production
            expires: expiresAt
        });

        return json({
            success: true,
            role: user.role
        });

    } catch (err) {
        console.error(err);
        return json({ error: 'Server error' }, { status: 500 });
    }
}