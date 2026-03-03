import random
import string

from django.conf import settings
from django.db import models


def generate_group_code():
    """Generate a random 6-character alphanumeric group code."""
    return ''.join(random.choices(string.ascii_uppercase + string.digits, k=6))


class Group(models.Model):
    name = models.CharField(max_length=100)
    group_code = models.CharField(max_length=6, unique=True, default=generate_group_code)
    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='created_groups',
    )
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'groups'

    def __str__(self):
        return self.name


class GroupMember(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='group_memberships',
    )
    group = models.ForeignKey(
        Group,
        on_delete=models.CASCADE,
        related_name='members',
    )
    joined_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'group_members'
        unique_together = ('user', 'group')

    def __str__(self):
        return f'{self.user.username} in {self.group.name}'
