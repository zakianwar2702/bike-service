from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path, re_path
from django.views.generic import TemplateView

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

urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)

urlpatterns += [
    re_path(r"^(?!api/|admin/|static/).*", TemplateView.as_view(template_name="index.html")),
]