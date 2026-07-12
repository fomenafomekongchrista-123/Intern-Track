// src/lib/server/auth.js

import crypto from 'crypto';
import { db } from '$lib/server/db.js';

const SESSION_COOKIE_NAME = 'session_id';
const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 days

// Hash password
export async function hashPassword(password) {
	return crypto
		.createHash('sha256')
		.update(password)
		.digest('hex');
}

// Verify password
export async function verifyPassword(password, passwordHash) {
	const hash = await hashPassword(password);
	return hash === passwordHash;
}

// Create session
export async function createSession(userId) {
	const sessionId = crypto.randomUUID();

	const expiresAt = new Date(
		Date.now() + SESSION_MAX_AGE * 1000
	).toISOString();

	await db.run(
		`
		INSERT INTO sessions (
			id,
			user_id,
			expires_at
		)
		VALUES (?, ?, ?)
		`,
		[sessionId, userId, expiresAt]
	);

	return sessionId;
}

// Set session cookie
export function setSessionCookie(cookies, sessionId) {
	cookies.set(SESSION_COOKIE_NAME, sessionId, {
		path: '/',
		httpOnly: true,
		sameSite: 'lax',
		secure: process.env.NODE_ENV === 'production',
		maxAge: SESSION_MAX_AGE
	});
}

// Delete session
export async function deleteSession(sessionId) {
	await db.run(
		'DELETE FROM sessions WHERE id = ?',
		[sessionId]
	);
}