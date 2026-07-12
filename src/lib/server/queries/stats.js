import { getDb } from '$lib/server/db.js';

export async function getSiteStats() {
    const db = await getDb();

    return await db.get(`
        SELECT
            (SELECT COUNT(*) FROM interns) AS total_interns,
            (SELECT COUNT(*) FROM mentors) AS total_mentors,
            (SELECT COUNT(*) FROM interns WHERE status = 'ACTIVE') AS active_interns
    `);
}

export async function getSchoolStats() {
    const db = await getDb();

    return await db.all(`
        SELECT school,
               COUNT(*) AS count,
               ROUND(COUNT(*) * 100.0 / (SELECT COUNT(*) FROM interns),0) AS percentage
        FROM interns
        GROUP BY school
        ORDER BY count DESC
        LIMIT 3
    `);
}

export async function getAuditLogs() {
    const db = await getDb();

    return await db.all(`
        SELECT *
        FROM audit_logs
        ORDER BY created_at DESC
        LIMIT 10
    `);
}