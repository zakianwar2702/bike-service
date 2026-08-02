from django.urls import path
from .views import ReportsDashboard

urlpatterns = [
    path("", ReportsDashboard.as_view(), name="reports-dashboard"),
]