function ListNode(val, next) {
    this.val = val ?? 0;
    this.next = next ?? null;
}

var reverseList = function(head) {
    let prev = null;
    let curr = head;

    while (curr) {
        let next = curr.next;
        curr.next = prev;
        prev = curr;
        curr = next;
    }

    return prev;
};

const head =
    new ListNode(1,
        new ListNode(2,
            new ListNode(3,
                new ListNode(4,
                    new ListNode(5)))));

const reversed = reverseList(head);

let result = [];
let curr = reversed;

while (curr) {
    result.push(curr.val);
    curr = curr.next;
}

console.log(result); // [5, 4, 3, 2, 1]
