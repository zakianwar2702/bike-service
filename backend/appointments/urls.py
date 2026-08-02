from django.urls import path

from .views import (
    AppointmentListCreateView,
    AppointmentDetailView,
)

from .manager_views import (
    ManagerDashboard,
    ManagerAppointmentList,
    StaffList,
    AssignStaff,
    ManagerStatistics,
)

from .staff_views import (
    StaffAssignedAppointments,
    StartService,
    CompleteService,
    UpdateParts,
)


urlpatterns = [

    # OWNER
    path(
        "",
        AppointmentListCreateView.as_view(),
    ),

    path(
        "<int:pk>/",
        AppointmentDetailView.as_view(),
    ),


    # MANAGER
    path(
        "manager/dashboard/",
        ManagerDashboard.as_view(),
    ),

    path(
        "manager/appointments/",
        ManagerAppointmentList.as_view(),
    ),

    path(
        "manager/staff/",
        StaffList.as_view(),
    ),

    path(
        "manager/assign/<int:pk>/",
        AssignStaff.as_view(),
    ),

    path(
        "manager/statistics/",
        ManagerStatistics.as_view(),
    ),


    # STAFF
    path(
        "staff/jobs/",
        StaffAssignedAppointments.as_view(),
    ),

    path(
        "staff/start/<int:pk>/",
        StartService.as_view(),
    ),

    path(
        "staff/complete/<int:pk>/",
        CompleteService.as_view(),
    ),

    path(
        "staff/parts/<int:pk>/",
        UpdateParts.as_view(),
    ),
]
