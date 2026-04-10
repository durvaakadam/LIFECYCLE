
public class UserManager {
    public void addUser(User user) {
        if(user.isAdult()) {
            System.out.println(user.name + " is adult");
        } else {
            System.out.println(user.name + " is minor");
        }
    }
}
