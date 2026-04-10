
from user import User

class UserManager:
    def __init__(self):
        self.users = []

    def add_user(self, user: User):
        self.users.append(user)
        self.process(user)

    def process(self, user):
        if user.is_adult():
            self.handle_adult(user)
        else:
            self.handle_minor(user)

    def handle_adult(self, user):
        print(user.name, "is adult")

    def handle_minor(self, user):
        print(user.name, "is minor")
