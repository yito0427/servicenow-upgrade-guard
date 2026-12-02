import { Test } from '@servicenow/sdk/core'
import '@servicenow/sdk/global'
import { pocGuardUser } from '../security/roles-acls.now'

Test(
    {
        $id: Now.ID['test_flag_high_impact'],
        name: 'PoC Guard: High business impact is flagged',
        description:
            'Checks the "PoC Guard: Flag high business impact" business rule. As a new user with the app role, inserts a request with business_impact=1 and asserts short_description gains the "[HIGH] " prefix (insert path); inserts a business_impact=3 request, then updates it to 1 and asserts the prefix is added (update path), and a Low request alone stays unprefixed. v1.1.0: also asserts escalated=true for High and Medium (insert), false for Low, and true after the Low->High update.',
        active: true,
        failOnServerError: true,
    },
    (atf) => {
        atf.server.createUser({
            $id: Now.ID['step_create_user'],
            firstName: 'PoC',
            lastName: 'Guard Tester',
            roles: [pocGuardUser],
        })

        // Insert path: High
        const high = atf.server.recordInsert({
            $id: Now.ID['step_insert_high'],
            table: 'x_2330229_pocguard_request',
            fieldValues: { short_description: 'Payroll export fails', business_impact: '1' },
        })
        atf.server.recordValidation({
            $id: Now.ID['step_validate_high'],
            table: 'x_2330229_pocguard_request',
            recordId: high.record_id,
            fieldValues: 'short_description=[HIGH] Payroll export fails^escalated=true',
            assert: 'record_validated',
        })

        // Insert path: Low stays unprefixed
        const low = atf.server.recordInsert({
            $id: Now.ID['step_insert_low'],
            table: 'x_2330229_pocguard_request',
            fieldValues: { short_description: 'Typo on portal', business_impact: '3' },
        })
        atf.server.recordValidation({
            $id: Now.ID['step_validate_low'],
            table: 'x_2330229_pocguard_request',
            recordId: low.record_id,
            fieldValues: 'short_description=Typo on portal^escalated=false',
            assert: 'record_validated',
        })

        // v1.1.0 Insert path: Medium is escalated but not prefixed
        const medium = atf.server.recordInsert({
            $id: Now.ID['step_insert_medium'],
            table: 'x_2330229_pocguard_request',
            fieldValues: { short_description: 'VPN slow for one team', business_impact: '2' },
        })
        atf.server.recordValidation({
            $id: Now.ID['step_validate_medium'],
            table: 'x_2330229_pocguard_request',
            recordId: medium.record_id,
            fieldValues: 'short_description=VPN slow for one team^escalated=true',
            assert: 'record_validated',
        })

        // Update path: Low -> High
        atf.server.recordUpdate({
            $id: Now.ID['step_update_low_to_high'],
            table: 'x_2330229_pocguard_request',
            recordId: low.record_id,
            fieldValues: { business_impact: '1' },
        })
        atf.server.recordValidation({
            $id: Now.ID['step_validate_updated'],
            table: 'x_2330229_pocguard_request',
            recordId: low.record_id,
            fieldValues: 'short_description=[HIGH] Typo on portal^escalated=true',
            assert: 'record_validated',
        })
    }
)
