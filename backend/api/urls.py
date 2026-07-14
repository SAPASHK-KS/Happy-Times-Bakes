from django.urls import path
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)
from .views import (
    register_view, me_view, category_list_view,
    product_list_view, product_detail_view,
    review_create_view, order_view
)

urlpatterns = [
    # Auth
    path('auth/login/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('auth/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('auth/register/', register_view, name='register'),
    path('auth/me/', me_view, name='me'),

    # Catalog & Reviews
    path('categories/', category_list_view, name='categories'),
    path('products/', product_list_view, name='products'),
    path('products/<slug:slug>/', product_detail_view, name='product_detail'),
    path('products/<slug:slug>/reviews/', review_create_view, name='review_create'),

    # Orders
    path('orders/', order_view, name='orders'),
]
