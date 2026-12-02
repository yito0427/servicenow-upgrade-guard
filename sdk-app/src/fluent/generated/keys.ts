import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    acl_request_create: {
                        table: 'sys_security_acl'
                        id: '89364deb682145168a4acbb2c981ee48'
                    }
                    acl_request_read: {
                        table: 'sys_security_acl'
                        id: 'd2c235328005431ea1dc898ebadf5f99'
                    }
                    acl_request_write: {
                        table: 'sys_security_acl'
                        id: '421d7db7e0794db3a55b308fa83b2e80'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: 'a00851bc0ba04679a64be49bc986c25f'
                    }
                    br_flag_high_impact: {
                        table: 'sys_script'
                        id: '809c927be65e44e68ccef59ffc26dad2'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '76a669e241a84b18b4b2a059936c8d9b'
                    }
                    'src_server_business-rules_flag-high-impact_server_js': {
                        table: 'sys_module'
                        id: '3076e48b67014ea3a5c8dd1b86340bfb'
                    }
                    step_create_user: {
                        table: 'sys_atf_step'
                        id: '8721e122132d4c5bb676a768dd1dd346'
                    }
                    step_insert_high: {
                        table: 'sys_atf_step'
                        id: '57fa2aebff5b40938980f91724353c70'
                    }
                    step_insert_low: {
                        table: 'sys_atf_step'
                        id: '8dfc216c517a41388156dbd828095138'
                    }
                    step_insert_medium: {
                        table: 'sys_atf_step'
                        id: '496969c4860d447180a20638c4f5ed76'
                    }
                    step_update_low_to_high: {
                        table: 'sys_atf_step'
                        id: '7ebc326defd84e83a429aba50dbc9f15'
                    }
                    step_validate_high: {
                        table: 'sys_atf_step'
                        id: '6f97813e2dd54885bbf05d3d8f97c72b'
                    }
                    step_validate_low: {
                        table: 'sys_atf_step'
                        id: 'b9b8a6d674d14188a68edf8c2a79bc7f'
                    }
                    step_validate_medium: {
                        table: 'sys_atf_step'
                        id: '140fb86661344a20b531533e16277327'
                    }
                    step_validate_updated: {
                        table: 'sys_atf_step'
                        id: '87f54bfcaaa84243977e3ac6fd5bb2e7'
                    }
                    test_flag_high_impact: {
                        table: 'sys_atf_test'
                        id: 'd4ce5469272f45c1bfa87f5234add89f'
                    }
                }
                composite: [
                    {
                        table: 'sys_variable_value'
                        id: '02603ec3abe8444189d75ad1b57a1223'
                        key: {
                            document_key: '6f97813e2dd54885bbf05d3d8f97c72b'
                            variable: '6aad5a575360220002c6435723dc34b0'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0e062bc91c7f46d7a4cf80acfef5092a'
                        key: {
                            name: 'x_2330229_pocguard_request'
                            element: 'escalated'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '1101b0e285894ab7b492fdcb528ba24b'
                        key: {
                            name: 'x_2330229_pocguard.user'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '121fd584b2774f1e9892192bd2bcb17e'
                        key: {
                            id: '87f54bfcaaa84243977e3ac6fd5bb2e7'
                            table: 'var__m_atf_input_variable_1f39a288df60220062fe6c7a4df2639d'
                            field: 'record_id'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '16059a5ada94450bb8668038350abf0f'
                        key: {
                            sys_security_acl: '421d7db7e0794db3a55b308fa83b2e80'
                            sys_user_role: {
                                id: '1101b0e285894ab7b492fdcb528ba24b'
                                key: {
                                    name: 'x_2330229_pocguard.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1919ab3cfa284e9b82cc6b3c833c0ea8'
                        key: {
                            document_key: '8dfc216c517a41388156dbd828095138'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '1eabd2a92f774fdc8254db2c22b672d7'
                        key: {
                            name: 'x_2330229_pocguard_request'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '212e6e95068e41adb71834f3c14ca4b8'
                        key: {
                            document_key: '8dfc216c517a41388156dbd828095138'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '24599588e1f14b6a856d1ce28d761201'
                        key: {
                            document_key: '140fb86661344a20b531533e16277327'
                            variable: 'ff6e125353a0220002c6435723dc3442'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2a7d7d6d019040ad9d37f0287f5b9f58'
                        key: {
                            name: 'x_2330229_pocguard_request'
                            element: 'short_description'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '2fa10488767e4eec906bcc9974152d77'
                        key: {
                            id: '7ebc326defd84e83a429aba50dbc9f15'
                            table: 'var__m_atf_input_variable_17a72288df60220062fe6c7a4df26397'
                            field: 'record_id'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2fb68f126e1d408bb71c1753a390e7fd'
                        key: {
                            document_key: '87f54bfcaaa84243977e3ac6fd5bb2e7'
                            variable: 'cbddfa135320220002c6435723dc3415'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '3b4d5ed17f814472b4e0c22e450e8d7c'
                        key: {
                            document_key: '140fb86661344a20b531533e16277327'
                            variable: '52ed1e5b5360220002c6435723dc3421'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '41fc77bb359c4c06ba474c1c81076490'
                        key: {
                            document_key: '8721e122132d4c5bb676a768dd1dd346'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '4254f54ca647440f801ceadabe701abe'
                        key: {
                            id: 'b9b8a6d674d14188a68edf8c2a79bc7f'
                            table: 'var__m_atf_input_variable_1f39a288df60220062fe6c7a4df2639d'
                            field: 'record_id'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '43109aa376094042b89d94d36ef3bfd5'
                        key: {
                            document_key: 'b9b8a6d674d14188a68edf8c2a79bc7f'
                            variable: 'ff6e125353a0220002c6435723dc3442'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '48a2611debcd4319a06cdfba12ea2611'
                        key: {
                            document_key: 'b9b8a6d674d14188a68edf8c2a79bc7f'
                            variable: 'cbddfa135320220002c6435723dc3415'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '4ac3804131e44764a84463ed5a95a29d'
                        key: {
                            document_key: '6f97813e2dd54885bbf05d3d8f97c72b'
                            variable: '52ed1e5b5360220002c6435723dc3421'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '4fd77ef03405452f96006be11e1719b4'
                        key: {
                            document_key: '140fb86661344a20b531533e16277327'
                            variable: '67400008676003007ba405225685efa4'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '530903738bd94d55b733c93ed50cbad8'
                        key: {
                            document_key: '7ebc326defd84e83a429aba50dbc9f15'
                            variable: '334b7bb7675003007ba405225685ef72'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '56360c6cf3c0454daf9c4303e08956fc'
                        key: {
                            document_key: '8dfc216c517a41388156dbd828095138'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '568e88842bd64d91acf30d43af5215a2'
                        key: {
                            document_key: '8721e122132d4c5bb676a768dd1dd346'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '580a3662b5b84fe2a18cad7bc8d0ff8d'
                        key: {
                            document_key: '6f97813e2dd54885bbf05d3d8f97c72b'
                            variable: 'ff6e125353a0220002c6435723dc3442'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5cecf6dd590e4891976c61afce2b076a'
                        key: {
                            name: 'x_2330229_pocguard_request'
                            element: 'escalated'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '5d7c0ea20bb5498288fa33cb122f6638'
                        key: {
                            document_key: 'b9b8a6d674d14188a68edf8c2a79bc7f'
                            variable: '6aad5a575360220002c6435723dc34b0'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '5db20a896f5449f2a5967af173b79176'
                        key: {
                            document_key: '140fb86661344a20b531533e16277327'
                            variable: 'cbddfa135320220002c6435723dc3415'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5e03d5f422ee4a01ad289c55bd2e3931'
                        key: {
                            sys_security_acl: '89364deb682145168a4acbb2c981ee48'
                            sys_user_role: {
                                id: '1101b0e285894ab7b492fdcb528ba24b'
                                key: {
                                    name: 'x_2330229_pocguard.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '63a3792c837c4abda24dc10f628c4701'
                        key: {
                            name: 'x_2330229_pocguard_request'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '67fe4c978c6d487abbee685d726cbe97'
                        key: {
                            document_key: '87f54bfcaaa84243977e3ac6fd5bb2e7'
                            variable: '52ed1e5b5360220002c6435723dc3421'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '691e2e0ed9dc4d8ba0732b140d65a9ed'
                        key: {
                            document_key: '496969c4860d447180a20638c4f5ed76'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '692824214a1546bc983d11121e20d391'
                        key: {
                            name: 'x_2330229_pocguard_request'
                            element: 'business_impact'
                            value: '1'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6b87d9106c1e49aabea129e20dd8c452'
                        key: {
                            document_key: '496969c4860d447180a20638c4f5ed76'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6cd901002f6744c18913bfcd3161956b'
                        key: {
                            document_key: '57fa2aebff5b40938980f91724353c70'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6e9d06c473f64580a5fdb29223a8d040'
                        key: {
                            document_key: '8dfc216c517a41388156dbd828095138'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '7160a06cf7eb41babea6850f7e455c11'
                        key: {
                            id: '140fb86661344a20b531533e16277327'
                            table: 'var__m_atf_input_variable_1f39a288df60220062fe6c7a4df2639d'
                            field: 'record_id'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '71cc1b463d7648c7af88ffd27044abb0'
                        key: {
                            document_key: '496969c4860d447180a20638c4f5ed76'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7214283360104fa997d9db0c5ae4f6bc'
                        key: {
                            document_key: '7ebc326defd84e83a429aba50dbc9f15'
                            variable: '46dbcb535320220002c6435723dc3409'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '768a968aabb74e14a2658fa04cf6886a'
                        key: {
                            document_key: 'b9b8a6d674d14188a68edf8c2a79bc7f'
                            variable: '67400008676003007ba405225685efa4'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '773b834c4b1b45338898e6f29ab9f11f'
                        key: {
                            document_key: '496969c4860d447180a20638c4f5ed76'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7c9fe4274e014ed49b737208cd16d181'
                        key: {
                            document_key: '6f97813e2dd54885bbf05d3d8f97c72b'
                            variable: '67400008676003007ba405225685efa4'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7d638093eabf4eb49b57895499bb9a08'
                        key: {
                            document_key: '87f54bfcaaa84243977e3ac6fd5bb2e7'
                            variable: 'ff6e125353a0220002c6435723dc3442'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '81010b11e1374802a8df49f88e30b5c6'
                        key: {
                            document_key: '8721e122132d4c5bb676a768dd1dd346'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '98a7eb6077fd43fd9cb27cd483041d16'
                        key: {
                            document_key: '57fa2aebff5b40938980f91724353c70'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a295adfa870b4f3093a6a5e18bcfc09a'
                        key: {
                            name: 'x_2330229_pocguard_request'
                            element: 'business_impact'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a5a2e4e6f78c46e69265cadd11fab25b'
                        key: {
                            document_key: '57fa2aebff5b40938980f91724353c70'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a6d7333d32824ac49b626085319f589b'
                        key: {
                            document_key: '87f54bfcaaa84243977e3ac6fd5bb2e7'
                            variable: '6aad5a575360220002c6435723dc34b0'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'aff3e1592d874902844b44d09fd1189b'
                        key: {
                            document_key: '7ebc326defd84e83a429aba50dbc9f15'
                            variable: 'bc4c43935320220002c6435723dc34a2'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b1b846148806418eaf6a50d23635fa55'
                        key: {
                            name: 'x_2330229_pocguard_request'
                            element: 'business_impact'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'bd52d0a6fd1e4daaa9b1c6f913f22a92'
                        key: {
                            name: 'x_2330229_pocguard_request'
                            element: 'business_impact'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'bee8a0254eb442b2b9525cc87d6414be'
                        key: {
                            name: 'x_2330229_pocguard_request'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c3c2c4bb159e4379ad8dbd18af954888'
                        key: {
                            name: 'x_2330229_pocguard_request'
                            element: 'business_impact'
                            value: '2'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c550e277dd714d8eab722059aaa11121'
                        key: {
                            sys_security_acl: 'd2c235328005431ea1dc898ebadf5f99'
                            sys_user_role: {
                                id: '1101b0e285894ab7b492fdcb528ba24b'
                                key: {
                                    name: 'x_2330229_pocguard.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'cf0a976411ab4452ae89f37841a62a54'
                        key: {
                            document_key: '8721e122132d4c5bb676a768dd1dd346'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'cfb9c17956354c2dadff07db9a576439'
                        key: {
                            document_key: '8721e122132d4c5bb676a768dd1dd346'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd0365e23a34149d79a1ed0eea4543e38'
                        key: {
                            document_key: '8721e122132d4c5bb676a768dd1dd346'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd1d41bf44a5d4caaaf8c3044880c01f1'
                        key: {
                            name: 'x_2330229_pocguard_request'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd248eacb36cf4f949dd35bb926de83fc'
                        key: {
                            document_key: 'b9b8a6d674d14188a68edf8c2a79bc7f'
                            variable: '52ed1e5b5360220002c6435723dc3421'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd2d339d77a464698a7e921cc1a7a01f7'
                        key: {
                            document_key: '6f97813e2dd54885bbf05d3d8f97c72b'
                            variable: 'cbddfa135320220002c6435723dc3415'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd59ba18a268e4cd18b13c40879790e22'
                        key: {
                            document_key: '8721e122132d4c5bb676a768dd1dd346'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd84ed31dffe34a2186230aed0ea00983'
                        key: {
                            document_key: '87f54bfcaaa84243977e3ac6fd5bb2e7'
                            variable: '67400008676003007ba405225685efa4'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'dbc02af4e7d94123bf09cd2d7506bc5f'
                        key: {
                            document_key: '7ebc326defd84e83a429aba50dbc9f15'
                            variable: '501c8f535320220002c6435723dc34da'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e72ec63a76914c2691b88083259f13ba'
                        key: {
                            document_key: '140fb86661344a20b531533e16277327'
                            variable: '6aad5a575360220002c6435723dc34b0'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ed20b1670df242bfac8889966b0cb0b4'
                        key: {
                            document_key: '7ebc326defd84e83a429aba50dbc9f15'
                            variable: '53fb0f535320220002c6435723dc34ec'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f779cac53bdb48debbea2a4907e4899c'
                        key: {
                            name: 'x_2330229_pocguard_request'
                            element: 'short_description'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f8251a511cb24f1290e41b7952c36ddc'
                        key: {
                            name: 'x_2330229_pocguard_request'
                            element: 'business_impact'
                            value: '3'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'f94784f24c664312b332f4500f2acb58'
                        key: {
                            id: '6f97813e2dd54885bbf05d3d8f97c72b'
                            table: 'var__m_atf_input_variable_1f39a288df60220062fe6c7a4df2639d'
                            field: 'record_id'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f9f5bd93ecaa4df2964c2ba9deca9add'
                        key: {
                            document_key: '57fa2aebff5b40938980f91724353c70'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                ]
            }
        }
    }
}
