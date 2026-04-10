
const { User } = require('./user');
const { UserManager } = require('./manager');

function main() {
    const users = [new User("Alice", 25), new User("Bob", 15)];
    const manager = new UserManager();
    users.forEach(u => manager.addUser(u));
}

main();
