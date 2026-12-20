import type { Knex } from "knex";

export async function seed(knex: Knex): Promise<void> {
    await knex('roles')
        .insert([
            { name: 'admin', description: 'Full access to the system' },
            { name: 'hr', description: 'Manages employees, leave and attendance' },
            { name: 'payroll_admin', description: 'Manages salary and payslips' },
            { name: 'employee', description: 'Views own profile, leave and payslips' },
        ])
        .onConflict('name')
        .ignore();
};
