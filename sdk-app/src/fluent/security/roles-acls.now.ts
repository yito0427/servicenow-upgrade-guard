import { Acl, Role } from '@servicenow/sdk/core'

// App user role. ATF tests create a dedicated user with this role.
export const pocGuardUser = Role({
    $id: Now.ID['role_user'],
    name: 'x_2330229_pocguard.user',
    description: 'PoC Upgrade Guard user: can read, create and update requests',
})

export const aclRequestRead = Acl({
    $id: Now.ID['acl_request_read'],
    type: 'record',
    table: 'x_2330229_pocguard_request',
    operation: 'read',
    decisionType: 'allow',
    roles: [pocGuardUser],
})

export const aclRequestCreate = Acl({
    $id: Now.ID['acl_request_create'],
    type: 'record',
    table: 'x_2330229_pocguard_request',
    operation: 'create',
    decisionType: 'allow',
    roles: [pocGuardUser],
})

export const aclRequestWrite = Acl({
    $id: Now.ID['acl_request_write'],
    type: 'record',
    table: 'x_2330229_pocguard_request',
    operation: 'write',
    decisionType: 'allow',
    roles: [pocGuardUser],
})
