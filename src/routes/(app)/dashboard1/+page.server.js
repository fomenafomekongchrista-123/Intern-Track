import { redirect } from '@sveltejs/kit';
import {
    getSiteStats,
    getSchoolStats,
    getAuditLogs
} from '$lib/server/queries/stats.js';

import { getAllMentors } from '$lib/server/queries/mentors.js';

export async function load({ locals }) {
    const user = locals.user;

    if (!user) {
        throw redirect(303, '/login');
    }

    if (user.role === 'admin') {
        const stats = await getSiteStats();
        const schools = await getSchoolStats();
        const mentors = await getAllMentors();
        const logs = await getAuditLogs();

        return {
            role: 'admin',
            user,
            stats,
            schools,
            mentors,
            logs
        };
    }

    if (user.role === 'mentor') {
        return {
            role: 'mentor',
            user
        };
    }

    return {
        role: 'intern',
        user
    };
}