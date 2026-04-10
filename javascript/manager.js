
class UserManager {
    constructor() {
        this.users = [];
    }

    addUser(user) {
        this.users.push(user);
        this.process(user);
    }

    process(user) {
        if (user.isAdult()) {
            console.log(user.name + " is adult");
        } else {
            console.log(user.name + " is minor");
        }
    }
}

module.exports = { UserManager };
