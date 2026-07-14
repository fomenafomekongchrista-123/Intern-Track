import { redirect } from '@sveltejs/kit';
import { getDb } from '$lib/server/db.js';

export async function load({ locals }) {

	// Check if user is logged in
	if (!locals.user) {
		throw redirect(302, '/login');
	}

	// Interns should not access statistics
	if (locals.user.role === 'intern') {
		throw redirect(303, '/intern-space');
	}

	const db = await getDb();

	const overview = await db.get(`
		SELECT
			(SELECT COUNT(*) FROM interns) AS total_interns,
			(SELECT COUNT(*) FROM interns WHERE status = 'ACTIVE') AS active,
			(SELECT COUNT(*) FROM interns WHERE status = 'COMPLETED') AS completed,
			(SELECT COUNT(*) FROM interns WHERE status = 'ONBOARDING') AS onboarding,
			(SELECT COUNT(*) FROM mentors) AS total_mentors,
			(SELECT ROUND(AVG(progress),1) FROM interns) AS avg_progress
	`);

	const bySchool = await db.all(`
		SELECT 
			school,
			COUNT(*) AS count
		FROM interns
		GROUP BY school
		ORDER BY count DESC
		LIMIT 6
	`);

	const byStatus = await db.all(`
		SELECT 
			status,
			COUNT(*) AS count
		FROM interns
		GROUP BY status
	`);

	const byCohort = await db.all(`
		SELECT 
			cohort,
			COUNT(*) AS count
		FROM interns
		GROUP BY cohort
		ORDER BY cohort DESC
	`);

	const topMentors = await db.all(`
		SELECT 
			u.fullname,
			COUNT(i.id) AS intern_count,
			ROUND(AVG(i.progress), 0) AS avg_progress
		FROM mentors m
		JOIN users u 
			ON u.id = m.user_id
		LEFT JOIN interns i 
			ON i.mentor_id = m.id
		GROUP BY m.id
		ORDER BY intern_count DESC
		LIMIT 5
	`);

	return {
		overview,
		bySchool,
		byStatus,
		byCohort,
		topMentors
	};
}