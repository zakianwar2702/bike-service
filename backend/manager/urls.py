from django.urls import path
from . import views


urlpatterns = [

    path(
        "dashboard/",
        views.manager_dashboard
    ),

    path(
        "update/<int:id>/",
        views.update_service_status
    )

]