from django.urls import path

from .views import prompt_detail, prompt_list


urlpatterns = [
    path("", prompt_list, name="prompt-list"),
    path("<int:prompt_id>/", prompt_detail, name="prompt-detail"),
]
