from django.urls import path
from .views import FoodItemListCreateView, FoodItemDetailView

urlpatterns = [
    path('', FoodItemListCreateView.as_view(), name='food-list-create'),
    path('<int:pk>/', FoodItemDetailView.as_view(), name='food-detail'),
]
