import json

import redis
from django.conf import settings
from django.http import JsonResponse
from django.shortcuts import get_object_or_404
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods

from .forms import PromptForm
from .models import Prompt


def serialize_prompt(prompt: Prompt) -> dict:
    return {
        "id": prompt.id,
        "title": prompt.title,
        "content": prompt.content,
        "complexity": prompt.complexity,
        "created_at": prompt.created_at.isoformat(),
    }


def get_redis_client():
    return redis.Redis.from_url(settings.REDIS_URL, decode_responses=True)


@csrf_exempt
@require_http_methods(["GET", "POST"])
def prompt_list(request):
    if request.method == "GET":
        prompts = [serialize_prompt(prompt) for prompt in Prompt.objects.all()]
        return JsonResponse(prompts, safe=False)

    try:
        payload = json.loads(request.body or "{}")
    except json.JSONDecodeError:
        return JsonResponse({"error": "Invalid JSON body."}, status=400)

    form = PromptForm(data=payload)
    if not form.is_valid():
        return JsonResponse({"errors": form.errors.get_json_data()}, status=400)

    prompt = form.save()
    return JsonResponse(serialize_prompt(prompt), status=201)


@require_http_methods(["GET"])
def prompt_detail(request, prompt_id: int):
    prompt = get_object_or_404(Prompt, pk=prompt_id)
    try:
        redis_client = get_redis_client()
        view_key = f"prompt:{prompt_id}:views"
        view_count = redis_client.incr(view_key)
    except redis.RedisError:
        return JsonResponse({"error": "View counter is unavailable right now."}, status=503)

    data = serialize_prompt(prompt)
    data["view_count"] = int(view_count)
    return JsonResponse(data)
