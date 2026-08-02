from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

from .models import ServiceRequest
from .serializers import ServiceRequestSerializer


@api_view(["GET"])
@permission_classes([AllowAny])
def manager_dashboard(request):

    data = {
        "total": ServiceRequest.objects.count(),
        "pending": ServiceRequest.objects.filter(status="Pending").count(),
        "completed": ServiceRequest.objects.filter(status="Completed").count(),
        "requests": ServiceRequestSerializer(ServiceRequest.objects.all(), many=True).data,
    }

    return Response(data)


@api_view(["PUT"])
@permission_classes([AllowAny])
def update_service_status(request, id):

    service = ServiceRequest.objects.get(id=id)
    service.status = request.data.get("status")
    service.save()

    return Response({"message": "Updated"})