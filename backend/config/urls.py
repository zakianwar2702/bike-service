from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path("admin/", admin.site.urls),

    path("api/users/", include("users.urls")),
    path("api/bikes/", include("bikes.urls")),
    path("api/appointments/", include("appointments.urls")),
    path("api/billing/", include("billing.urls")),
    path("api/manager/", include("manager.urls")),

    # Reports
    path("api/reports/", include("reports.urls")),
]