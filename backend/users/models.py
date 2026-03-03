from django.contrib.auth.models import AbstractUser


class User(AbstractUser):
    """Custom user model extending Django's AbstractUser."""

    class Meta:
        db_table = 'users'
