// Node class
class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

// Linked List class
class LinkedList {
    constructor() {
        this.head = null;
    }

    // Insert at given position 
    insertAtPosition(data, pos) {
        let newNode = new Node(data);

        if (pos < 1) {
            console.log("Invalid Position");
            return;
        }

        if (pos === 1) {
            newNode.next = this.head;
            this.head = newNode;
            return;
        }

        let current = this.head;
        let count = 1;

        while (current && count < pos - 1) {
            current = current.next;
            count++;
        }

        if (!current) {
            console.log("Invalid Position");
            return;
        }

        newNode.next = current.next;
        current.next = newNode;
    }

    // Delete at given position
    deleteAtPosition(pos) {
        if (pos < 1 || !this.head) {
            console.log("Invalid Position");
            return;
        }

        if (pos === 1) {
            this.head = this.head.next;
            return;
        }

        let current = this.head;
        let count = 1;

        while (current.next && count < pos - 1) {
            current = current.next;
            count++;
        }

        if (!current.next) {
            console.log("Invalid Position");
            return;
        }

        current.next = current.next.next;
    }

    // Print Linked List
    printList() {
        let current = this.head;
        let result = "";

        while (current) {
            result += current.data + " -> ";
            current = current.next;
        }

        console.log(result + "null");
    }
}

let list = new LinkedList();
list.insertAtPosition(10, 1);
list.insertAtPosition(20, 2);
list.insertAtPosition(30, 2);
list.deleteAtPosition(1);
list.printList(); 
