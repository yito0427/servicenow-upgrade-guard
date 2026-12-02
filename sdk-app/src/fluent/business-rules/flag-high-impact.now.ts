import { BusinessRule } from '@servicenow/sdk/core'

// v1.0: High business impact requests get a "[HIGH] " prefix on the short description.
// v1.1: also sets escalated=true for High and Medium impact (false otherwise).
export const flagHighImpact = BusinessRule({
    $id: Now.ID['br_flag_high_impact'],
    name: 'PoC Guard: Flag high business impact',
    table: 'x_2330229_pocguard_request',
    when: 'before',
    action: ['insert', 'update'],
    order: 100,
    active: true,
    script: Now.include('../../server/business-rules/flag-high-impact.server.js'),
})
