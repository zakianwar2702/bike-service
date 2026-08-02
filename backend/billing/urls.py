from django.urls import path
from .views import BillListView, BillCreateView

urlpatterns = [

    path("", BillListView.as_view()),

    path("create/", BillCreateView.as_view()),

]