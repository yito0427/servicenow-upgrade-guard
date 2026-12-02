(function executeRule(current, previous /*null when async*/) {
    var PREFIX = '[HIGH] ';
    var desc = current.getValue('short_description') || '';
    if (current.getValue('business_impact') == '1' && desc.indexOf(PREFIX) !== 0) {
        current.setValue('short_description', PREFIX + desc);
    }
})(current, previous);
