
from user import User
from manager import UserManager

def main():
    users = [User("Alice", 25), User("Bob", 15)]
    manager = UserManager()
    for u in users:
        manager.add_user(u)

if __name__ == "__main__":
    main()
