import json
from unittest.mock import Mock, patch

import redis
from django.test import TestCase

from .models import Prompt


class PromptApiTests(TestCase):
    def setUp(self) -> None:
        self.prompt = Prompt.objects.create(
            title="Cyberpunk City",
            content="A cinematic cyberpunk skyline at night with neon signs and rainy streets.",
            complexity=7,
        )

    def test_get_prompt_list_returns_saved_prompts(self):
        response = self.client.get("/prompts/")

        self.assertEqual(response.status_code, 200)
        payload = response.json()
        self.assertEqual(len(payload), 1)
        self.assertEqual(payload[0]["title"], self.prompt.title)
        self.assertEqual(payload[0]["complexity"], self.prompt.complexity)

    def test_post_prompt_creates_new_prompt(self):
        response = self.client.post(
            "/api/prompts/",
            data=json.dumps(
                {
                    "title": "Forest Temple",
                    "content": "An ancient forest temple with glowing runes, floating lanterns, and misty light beams.",
                    "complexity": 5,
                }
            ),
            content_type="application/json",
        )

        self.assertEqual(response.status_code, 201)
        self.assertEqual(Prompt.objects.count(), 2)
        self.assertEqual(response.json()["title"], "Forest Temple")

    def test_post_prompt_rejects_invalid_payload(self):
        response = self.client.post(
            "/prompts/",
            data=json.dumps(
                {
                    "title": "Hi",
                    "content": "Too short",
                    "complexity": 14,
                }
            ),
            content_type="application/json",
        )

        self.assertEqual(response.status_code, 400)
        payload = response.json()
        self.assertIn("title", payload["errors"])
        self.assertIn("content", payload["errors"])
        self.assertIn("complexity", payload["errors"])

    @patch("prompts.views.get_redis_client")
    def test_get_prompt_detail_returns_incremented_view_count(self, mock_get_redis_client):
        fake_redis = Mock()
        fake_redis.incr.return_value = 4
        mock_get_redis_client.return_value = fake_redis

        response = self.client.get(f"/api/prompts/{self.prompt.id}/")

        self.assertEqual(response.status_code, 200)
        payload = response.json()
        self.assertEqual(payload["id"], self.prompt.id)
        self.assertEqual(payload["view_count"], 4)
        fake_redis.incr.assert_called_once_with(f"prompt:{self.prompt.id}:views")

    @patch("prompts.views.get_redis_client")
    def test_get_prompt_detail_returns_503_when_redis_is_unavailable(self, mock_get_redis_client):
        fake_redis = Mock()
        fake_redis.incr.side_effect = redis.RedisError("redis down")
        mock_get_redis_client.return_value = fake_redis

        response = self.client.get(f"/prompts/{self.prompt.id}/")

        self.assertEqual(response.status_code, 503)
        self.assertEqual(response.json()["error"], "View counter is unavailable right now.")
