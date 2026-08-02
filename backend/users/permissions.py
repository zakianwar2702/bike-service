from rest_framework.permissions import AllowAny


class IsManager(AllowAny):
    """Authentication is disabled for now; all requests are allowed."""


class IsOwner(AllowAny):
    """Authentication is disabled for now; all requests are allowed."""


class IsStaff(AllowAny):
    """Authentication is disabled for now; all requests are allowed."""