// src/lib/server/queries/mentor.js
import { getDb } from '$lib/server/db.js';

export async function getAllMentors() {
    const db = await getDb();

    return await db.all(`
        SELECT
            m.*,
            u.fullname,
            u.email,
            (
                SELECT COUNT(*)
                FROM interns i
                WHERE i.mentor_id = m.id
            ) AS intern_count
        FROM mentors m
        JOIN users u ON u.id = m.user_id
        ORDER BY intern_count DESC
    `);
}
export async function getMentorByUserId(userId) {
  return await db.get(
    `
    SELECT
      m.*,
      u.fullname,
      u.email
    FROM mentors m
    JOIN users u ON u.id = m.user_id
    WHERE m.user_id = ?
    `,
    [userId]
  );
}

export async function getMentorInterns(mentorId) {
  return await db.all(
    `
    SELECT
      i.*,
      u.name,
      u.email
    FROM interns i
    JOIN users u ON u.id = i.user_id
    WHERE i.mentor_id = ?
    `,
    [mentorId]
  );
}

export async function getMentorReports(mentorId) {
  return await db.all(
    `
    SELECT
      r.*,
      u.name AS intern_name
    FROM reports r
    JOIN interns i ON i.id = r.intern_id
    JOIN users u ON u.id = i.user_id
    WHERE i.mentor_id = ?
    `,
    [mentorId]
  );
}

export async function getMentorDeadlines(mentorId) {
  return await db.all(
    `
    SELECT
      d.*,
      u.name AS intern_name
    FROM deadlines d
    LEFT JOIN interns i ON i.id = d.intern_id
    LEFT JOIN users u ON u.id = i.user_id
    WHERE d.mentor_id = ?
    ORDER BY d.due_date ASC
    LIMIT 5
    `,
    [mentorId]
  );
}