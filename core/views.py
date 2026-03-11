from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Menu, Cart, Order
from .serializers import MenuSerializer, CartSerializer, OrderSerializer, UserSerializer
# Create your views here.

def home(request):
    return render(request, 'index.html')

@api_view(['POST'])
def signup(request):
  serializer= UserSerializer(data=request.data)
  if serializer.is_valid():
    serializer.save()
    return Response("message: User created successfully")
  return Response(serializer.errors, status=400)


@api_view(['GET'])
def menu_list(request):
  items = Menu.objects.all()
  serializer = MenuSerializer(items, many=True)
  return Response(serializer.data)

@api_view(['POST'])
def add_to_cart(request):
  serializer = CartSerializer(data=request.data)
  if serializer.is_valid():
    serializer.save()
    return Response("message: Item added to cart")
  return Response(serializer.errors, status=400)

@api_view(['POST'])
def create_order(request):
  serializer = OrderSerializer(data=request.data)
  if serializer.is_valid():
    serializer.save()
    return Response("message: Order placed successfully")
  return Response(serializer.errors, status=400)