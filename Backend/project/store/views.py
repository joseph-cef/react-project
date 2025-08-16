from django.shortcuts import render, redirect
from .models import *
from rest_framework import viewsets
from rest_framework.views import APIView 
from rest_framework.response import Response
from .serializer import *
from rest_framework.permissions import IsAuthenticated
from rest_framework.decorators import action
from rest_framework import status 

class ProductRequestView(viewsets.ModelViewSet):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer
    permission_classes = [IsAuthenticated]  # <- Protège par JWT


class CartRequestView(viewsets.ModelViewSet):
    queryset = Cart.objects.all()
    serializer_class = CartSerializer
    permission_classes = [IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

    @action(detail=False, methods=['post'], url_path='add')
    def add_item(self, request):
        try:
            product_id = request.data.get('product_id')
            quantity = int(request.data.get('quantity', 1))

            if quantity <= 0:
                return Response({"error": "La quantité doit être supérieure à 0"}, status=status.HTTP_400_BAD_REQUEST)

            # Vérification produit
            try:
                product = Product.objects.get(id=product_id)
            except Product.DoesNotExist:
                return Response({"error": "Produit introuvable"}, status=status.HTTP_404_NOT_FOUND)

            # Récupération ou création du panier
            cart, _ = Cart.objects.get_or_create(user=request.user)

            # Ajout ou incrémentation de l'item
            item, created = CartItem.objects.get_or_create(
                cart=cart,
                product=product,
                defaults={'quantity': quantity}  # quantité définie à la création
            )

            if not created:
                item.quantity += quantity
                item.save()

            return Response({"message": "Produit ajouté au panier"}, status=status.HTTP_200_OK)

        except ValueError:
            return Response({"error": "Quantité invalide"}, status=status.HTTP_400_BAD_REQUEST)

    @action(detail=False, methods=['post'], url_path='update')
    def update_item(self, request):
        cartitems = request.data.get('cartItems', [])
        name = request.data.get('name')
        address = request.data.get('address')
        phone = request.data.get('phone')

        # Récupérer le panier de l'utilisateur
        cart = Cart.objects.get(user=request.user)

        # Mettre à jour les infos du panier
        if name is not None:
            cart.name = name
        if address is not None:
            cart.address = address
        if phone is not None:
            cart.phone = phone
        cart.save()

        # Mettre à jour ou créer les items
        for item_data in cartitems:
            product_id = item_data.get('product')
            quantity = item_data.get('quantity', 1)

            try:
                product = Product.objects.get(id=product_id)
            except Product.DoesNotExist:
                return Response({"error": f"Produit {product_id} introuvable"},
                                status=status.HTTP_404_NOT_FOUND)

            CartItem.objects.update_or_create(
                cart=cart,
                product=product,
                defaults={'quantity': quantity}
            )

        return Response({"message": "Panier mis à jour"}, status=status.HTTP_200_OK)



class CartItemRequestView(viewsets.ModelViewSet):
    serializer_class = CartItemSerializer
    queryset = CartItem.objects.all()
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return CartItem.objects.filter(cart__user=self.request.user)
    
    def perform_create(self, serializer):
        cart, created = Cart.objects.get_or_create(user=self.request.user)
        serializer.save(cart=cart)


class MyOrderRequestView(viewsets.ModelViewSet):
    serializer_class = CartSerializer
    queryset = Cart.objects.all()
    # permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Cart.objects.filter(user=self.request.user)
