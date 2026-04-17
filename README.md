# Prompt Library

This is a small full-stack app for saving AI image generation prompts. It includes a Django backend, an Angular frontend, PostgreSQL for storage, Redis for the prompt detail view counter, and Docker Compose for local setup.

## Stack

- Angular 17
- Django 5
- PostgreSQL
- Redis
- Docker Compose

## Project Structure

- `backend/` Django API
- `frontend/` Angular application
- `docker-compose.yml` local container setup

## Main Features

- List all prompts
- Add a new prompt with validation
- Open a single prompt detail page
- Increment and return `view_count` from Redis every time a prompt detail is requested

## API Endpoints

- `GET /prompts/` list all prompts
- `POST /prompts/` create a prompt
- `GET /prompts/:id/` get one prompt and increment `view_count`

The same endpoints are also available under `/api/prompts/` so the Angular app can use a cleaner proxy setup inside Docker.

## How To Run

### Docker

From the project root:

```bash
docker-compose up --build
```

After the containers start:

- Frontend: `http://localhost:4200`
- Backend: `http://localhost:8000/prompts/`

### Without Docker

Backend:

```bash
cd backend
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

Frontend:

```bash
cd frontend
npm install
npm start
```

If you run the frontend outside Docker, `npm start` uses a local proxy to `http://localhost:8000`.

For local backend runs, make sure PostgreSQL and Redis are already running and available through these defaults:

- PostgreSQL: database `prompt_library`, user `postgres`, password `postgres`, host `localhost`, port `5432`
- Redis: `redis://localhost:6379/0`

## Running Checks

Backend tests:

```bash
cd backend
python manage.py test --settings=config.test_settings
```

Frontend build check:

```bash
cd frontend
npm install
npm run build
```

## Notes On Architecture

- I used plain Django function views with `JsonResponse` instead of Django REST Framework because the assignment specifically asked for Django without DRF.
- Redis is treated as the source of truth for the detail page view counter. The value is incremented on every successful `GET /prompts/:id/`.
- Angular uses standalone components to keep the frontend small and readable.
- The frontend talks to `/api/prompts/` and the Angular dev server proxies requests to the Django container.

## Validation Rules

- Title: minimum 3 characters
- Content: minimum 20 characters
- Complexity: from 1 to 10

## Bonus Work

The core requirements are implemented. Authentication and tagging were left out so the main flow stays complete and stable.
