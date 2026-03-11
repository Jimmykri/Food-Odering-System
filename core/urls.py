from django.urls import path
from .views import home, signup, menu_list, add_to_cart, create_order

urlpatterns = [
    path('', home, name='home'),
    path('signup/', signup, name='signup'),
    path('menu/', menu_list, name='menu_list'),
    path('cart/add/', add_to_cart, name='add_to_cart'),
    path('order/create/', create_order, name='create_order'),
]
