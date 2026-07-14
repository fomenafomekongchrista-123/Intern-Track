import { getDb } from '$lib/server/db.js';

export const createSession = {
	run: async ({ id, userId, expiresAt }) => {
		const db = await getDb();

		return db.run(
			`
			INSERT INTO sessions(id, user_id, expires_at)
			VALUES (?, ?, ?)
			`,
			[id, userId, expiresAt]
		);
	}
};


export const findSession = {
	get: async (id) => {

		const db = await getDb();

		return db.get(
			`
			SELECT
				s.id,
				s.user_id,
				s.expires_at,
				u.user_name,
				u.fullname,
				u.role,
				u.avatar
			FROM sessions s
			JOIN users u
				ON s.user_id = u.id
			WHERE s.id = ?
			`,
			[id]
		);
	}
};