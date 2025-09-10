var detectCycle = function(head) {
    if(!head && !head.next){
        return null;
    }
    let s = head;
    let f = head;
    while( f && f.next){
        if(s.val === f.val){
            break;
        }
        f = f.next.next;
        s = s.next;
    }
    return null
};