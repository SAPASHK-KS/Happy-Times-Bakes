from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.response import Response
from rest_framework import status
from django.shortcuts import get_object_or_404
from django.contrib.auth.models import User
from django.db.models import Q
from rest_framework_simplejwt.tokens import RefreshToken
from .models import Category, Product, Review, Order, OrderItem
from .serializers import (
    UserSerializer, CategorySerializer, ProductSerializer,
    ReviewSerializer, OrderSerializer
)

# JWT Token Helper
def get_tokens_for_user(user):
    refresh = RefreshToken.for_user(user)
    return {
        'refresh': str(refresh),
        'access': str(refresh.access_token),
    }

# Auth Views
@api_view(['POST'])
@permission_classes([AllowAny])
def register_view(request):
    data = request.data
    username = data.get('username')
    password = data.get('password')
    email = data.get('email', '')
    first_name = data.get('first_name', '')
    last_name = data.get('last_name', '')

    if not username or not password:
        return Response({'detail': 'Username and password are required.'}, status=status.HTTP_400_BAD_REQUEST)

    if User.objects.filter(username=username).exists():
        return Response({'detail': 'Username already exists.'}, status=status.HTTP_400_BAD_REQUEST)

    user = User.objects.create_user(
        username=username,
        email=email,
        password=password,
        first_name=first_name,
        last_name=last_name
    )
    tokens = get_tokens_for_user(user)
    return Response({
        'access': tokens['access'],
        'refresh': tokens['refresh'],
        'user': UserSerializer(user).data
    }, status=status.HTTP_201_CREATED)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def me_view(request):
    return Response(UserSerializer(request.user).data)

# Category View
@api_view(['GET'])
@permission_classes([AllowAny])
def category_list_view(request):
    categories = Category.objects.all()
    serializer = CategorySerializer(categories, many=True)
    return Response(serializer.data)

# Product Views
@api_view(['GET'])
@permission_classes([AllowAny])
def product_list_view(request):
    products = Product.objects.all()

    # Filters
    featured = request.query_params.get('featured')
    if featured == 'true':
        products = products.filter(is_featured=True)

    category_slug = request.query_params.get('category')
    if category_slug:
        products = products.filter(category__slug=category_slug)

    search = request.query_params.get('search')
    if search:
        products = products.filter(
            Q(name__icontains=search) | Q(description__icontains=search)
        )

    # Ordering
    ordering = request.query_params.get('ordering')
    if ordering:
        if ordering in ['price', '-price', 'name', '-name']:
            products = products.order_by(ordering)

    serializer = ProductSerializer(products, many=True)
    return Response(serializer.data)

@api_view(['GET'])
@permission_classes([AllowAny])
def product_detail_view(request, slug):
    product = get_object_or_404(Product, slug=slug)
    serializer = ProductSerializer(product)
    return Response(serializer.data)

# Review View
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def review_create_view(request, slug):
    product = get_object_or_404(Product, slug=slug)
    rating = request.data.get('rating')
    comment = request.data.get('comment', '')

    if not rating:
        return Response({'detail': 'Rating is required.'}, status=status.HTTP_400_BAD_REQUEST)

    try:
        rating = int(rating)
        if rating < 1 or rating > 5:
            raise ValueError()
    except ValueError:
        return Response({'detail': 'Rating must be an integer between 1 and 5.'}, status=status.HTTP_400_BAD_REQUEST)

    # Check if user already reviewed
    review, created = Review.objects.get_or_create(
        product=product,
        user=request.user,
        defaults={'rating': rating, 'comment': comment}
    )
    if not created:
        review.rating = rating
        review.comment = comment
        review.save()

    return Response(ReviewSerializer(review).data, status=status.HTTP_201_CREATED)

# Order Views
@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def order_view(request):
    if request.method == 'GET':
        orders = Order.objects.filter(user=request.user).order_by('-created_at')
        serializer = OrderSerializer(orders, many=True)
        return Response(serializer.data)

    elif request.method == 'POST':
        data = request.data
        delivery_name = data.get('delivery_name')
        delivery_phone = data.get('delivery_phone')
        delivery_address = data.get('delivery_address')
        delivery_city = data.get('delivery_city')
        delivery_date = data.get('delivery_date') or None
        special_instructions = data.get('special_instructions', '')
        items_data = data.get('items', [])

        if not all([delivery_name, delivery_phone, delivery_address, delivery_city]):
            return Response({'detail': 'All delivery details are required.'}, status=status.HTTP_400_BAD_REQUEST)

        if not items_data:
            return Response({'detail': 'Order must contain at least one item.'}, status=status.HTTP_400_BAD_REQUEST)

        order = Order.objects.create(
            user=request.user,
            delivery_name=delivery_name,
            delivery_phone=delivery_phone,
            delivery_address=delivery_address,
            delivery_city=delivery_city,
            delivery_date=delivery_date,
            special_instructions=special_instructions,
            total_price=0.0
        )

        total_price = 0.0
        for item in items_data:
            product_id = item.get('product_id')
            quantity = int(item.get('quantity', 1))
            customization = item.get('customization', '')

            product = get_object_or_404(Product, id=product_id)
            subtotal = product.price * quantity
            total_price += float(subtotal)

            OrderItem.objects.create(
                order=order,
                product=product,
                product_name=product.name,
                quantity=quantity,
                customization=customization,
                subtotal=subtotal
            )

        order.total_price = total_price
        order.save()

        return Response(OrderSerializer(order).data, status=status.HTTP_201_CREATED)
