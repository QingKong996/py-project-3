from django.urls import path

from . import views

urlpatterns = [
    path("user/", views.current_user),
    path("login/", views.sign_in),
    path("logout/", views.sign_out),
    path("posts/", views.PostList.as_view()),
    path("posts/<int:pk>/", views.PostDetail.as_view()),
]
