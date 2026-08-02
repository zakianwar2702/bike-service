from rest_framework import generics
from rest_framework.permissions import AllowAny

from .models import Bill
from .serializers import BillSerializer


class BillListView(generics.ListAPIView):

    queryset = Bill.objects.all()
    serializer_class = BillSerializer
    permission_classes = [AllowAny]


class BillCreateView(generics.CreateAPIView):

    queryset = Bill.objects.all()
    serializer_class = BillSerializer
    permission_classes = [AllowAny]