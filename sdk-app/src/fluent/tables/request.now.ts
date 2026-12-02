import { Table, StringColumn, ChoiceColumn, BooleanColumn } from '@servicenow/sdk/core'

// Variable name must match the table name.
export const x_2330229_pocguard_request = Table({
    name: 'x_2330229_pocguard_request',
    label: 'PoC Guard Request',
    display: 'short_description',
    schema: {
        short_description: StringColumn({ label: 'Short description', maxLength: 160, mandatory: true }),
        business_impact: ChoiceColumn({
            label: 'Business impact',
            choices: {
                '1': { label: '1 - High', sequence: 1 },
                '2': { label: '2 - Medium', sequence: 2 },
                '3': { label: '3 - Low', sequence: 3 },
            },
            default: '3',
            dropdown: 'dropdown_with_none',
        }),
        // v1.1.0: set by the business rule when impact is High or Medium
        escalated: BooleanColumn({ label: 'Escalated', default: false }),
    },
})
