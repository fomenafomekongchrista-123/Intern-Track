import { getDb } from '$lib/server/db.js';

export async function load() {
	const db = await getDb();

	const interns = await db.all(`
		SELECT
			i.*,
			u.name,
			u.email,
			mu.name AS mentor_name
		FROM interns i
		JOIN users u
			ON i.user_id = u.id
		LEFT JOIN mentors m
			ON i.mentor_id = m.id
		LEFT JOIN users mu
			ON m.user_id = mu.id
		ORDER BY u.name
	`);

	return {
		interns
	};
}