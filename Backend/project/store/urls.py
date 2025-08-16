from django.urls import path, include
from .views import *
from rest_framework.routers import DefaultRouter

router = DefaultRouter()
router.register('products', ProductRequestView)
router.register('cartItem', CartItemRequestView)
router.register('cart', CartRequestView)

urlpatterns = [
    path("", include(router.urls)),
]

