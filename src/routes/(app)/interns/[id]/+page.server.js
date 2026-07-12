import { getDb } from '$lib/server/db.js';

export async function load({ params }) {
	const db = await getDb();

	const intern = await db.get(
		`
		SELECT
			i.*,
			u.name,
			u.email
		FROM interns i
		JOIN users u
			ON i.user_id = u.id
		WHERE i.id = ?
		`,
		[params.id]
	);

	const tasks = await db.all(
		`
		SELECT *
		FROM tasks
		WHERE intern_id = ?
		ORDER BY created_at DESC
		`,
		[params.id]
	);

	return {
		intern,
		tasks
	};
}