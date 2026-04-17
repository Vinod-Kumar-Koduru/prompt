from django.urls import include, path


urlpatterns = [
    path("prompts/", include("prompts.urls")),
    path("api/prompts/", include("prompts.urls")),
]
