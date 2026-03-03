from django.conf import settings
from django.db import models


class FoodItem(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='food_items',
    )
    name = models.CharField(max_length=200)
    category = models.CharField(max_length=100, blank=True, default='')
    note = models.TextField(blank=True, default='')
    image = models.ImageField(upload_to='foods/', blank=True, null=True)
    is_public = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'food_items'
        ordering = ['-created_at']

    def __str__(self):
        return self.name
