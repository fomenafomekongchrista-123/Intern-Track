import { getDb } from '$lib/server/db.js';


export async function load() {

    const db = await getDb();

    const reports = await db.all(`
    SELECT
        reports.*,
        interns.fullname AS intern_name
    FROM reports
    JOIN interns
        ON reports.intern_id = interns.id
    WHERE reports.status = 'PENDING'
    ORDER BY reports.created_at DESC
`);
    return {
        reports
    };
}
