import db from '$lib/server/db.js';
import { redirect } from '@sveltejs/kit';

export async function load({ locals }) {
  if (locals.user.role === 'intern') throw redirect(303, '/intern-space');

  const overview = db.prepare(`
    SELECT
      (SELECT COUNT(*) FROM interns) as total_interns,
      (SELECT COUNT(*) FROM interns WHERE status = 'ACTIVE') as active,
      (SELECT COUNT(*) FROM interns WHERE status = 'COMPLETED') as completed,
      (SELECT COUNT(*) FROM interns WHERE status = 'ONBOARDING') as onboarding,
      (SELECT COUNT(*) FROM mentors) as total_mentors,
      (SELECT ROUND(AVG(progress),1) FROM interns) as avg_progress
  `).get();

  const bySchool = db.prepare(`
    SELECT school, COUNT(*) as count FROM interns GROUP BY school ORDER BY count DESC LIMIT 6
  `).all();

  const byStatus = db.prepare(`
    SELECT status, COUNT(*) as count FROM interns GROUP BY status
  `).all();

  const byCohort = db.prepare(`
    SELECT cohort, COUNT(*) as count FROM interns GROUP BY cohort ORDER BY cohort DESC
  `).all();

  const topMentors = db.prepare(`
    SELECT u.name, COUNT(i.id) as intern_count,
      ROUND(AVG(i.progress), 0) as avg_progress
    FROM mentors m
    JOIN users u ON u.id = m.user_id
    LEFT JOIN interns i ON i.mentor_id = m.id
    GROUP BY m.id ORDER BY intern_count DESC LIMIT 5
  `).all();

  return { overview, bySchool, byStatus, byCohort, topMentors };
}
