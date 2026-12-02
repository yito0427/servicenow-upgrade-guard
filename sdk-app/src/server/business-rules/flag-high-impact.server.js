(function executeRule(current, previous /*null when async*/) {
    var PREFIX = '[HIGH] ';
    var impact = current.getValue('business_impact');
    var desc = current.getValue('short_description') || '';
    if (impact == '1' && desc.indexOf(PREFIX) !== 0) {
        current.setValue('short_description', PREFIX + desc);
    }
    // v1.1.0: escalate High and Medium impact
    current.setValue('escalated', impact == '1' || impact == '2');
})(current, previous);
