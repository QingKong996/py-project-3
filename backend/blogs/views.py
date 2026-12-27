from django.contrib.auth import login, logout
from django.contrib.auth.forms import AuthenticationForm
from django.http import HttpResponse, JsonResponse
from django.views.decorators.csrf import ensure_csrf_cookie
from django.views.decorators.http import require_GET, require_POST
from rest_framework import generics, permissions

from .models import BlogPost
from .serializers import BlogPostSerializer


@require_GET
@ensure_csrf_cookie
def current_user(request):
    user = request.user
    return JsonResponse({"id": user.pk, "username": user.get_username()})


@require_POST
def sign_in(request):
    form = AuthenticationForm(request, data=request.POST)
    if not form.is_valid():
        return JsonResponse({"detail": "用户名或密码错误。"}, status=400)
    login(request, form.get_user())
    return JsonResponse({"id": request.user.pk, "username": request.user.get_username()})


@require_POST
def sign_out(request):
    logout(request)
    return HttpResponse(status=204)


class PostList(generics.ListCreateAPIView):
    queryset = BlogPost.objects.all()
    serializer_class = BlogPostSerializer

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)


class AuthorOrReadOnly(permissions.IsAuthenticatedOrReadOnly):
    message = "只有作者可以编辑这篇文章。"

    def has_object_permission(self, request, view, obj):
        return request.method in permissions.SAFE_METHODS or obj.owner_id == request.user.pk


class PostDetail(generics.RetrieveUpdateAPIView):
    queryset = BlogPost.objects.all()
    serializer_class = BlogPostSerializer
    permission_classes = [AuthorOrReadOnly]
    http_method_names = ["get", "put", "head", "options"]
