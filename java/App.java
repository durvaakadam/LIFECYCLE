
public class App {
    public static void main(String[] args) {
        User u1 = new User("Alice", 25);
        User u2 = new User("Bob", 15);

        UserManager manager = new UserManager();
        manager.addUser(u1);
        manager.addUser(u2);
    }
}
