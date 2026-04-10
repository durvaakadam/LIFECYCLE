
import { User } from "./user";

export class UserManager {
    users: User[] = [];

    addUser(user: User) {
        this.users.push(user);
        this.process(user);
    }

    process(user: User) {
        if(user.isAdult()) {
            console.log(user.name + " is adult");
        } else {
            console.log(user.name + " is minor");
        }
    }
}
