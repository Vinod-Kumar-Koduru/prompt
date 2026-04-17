#!/bin/sh
set -e

until python manage.py migrate --noinput
do
  echo "Database is unavailable, waiting..."
  sleep 2
done

exec gunicorn config.wsgi:application --bind 0.0.0.0:8000
