Django cashback monolith

Setup
- Install Python 3.11+
- Create virtualenv and install requirements: pip install -r requirements.txt
- Copy .env.example to .env and adjust as needed
- Run migrations: python manage.py migrate
- Create superuser: python manage.py createsuperuser
- Run server: python manage.py runserver

Apps
- accounts: custom user and profile API (allauth for signup/login)
- offers: merchants, categories, offers with admin, server pages, and API
- cashback: click redirect, postbacks with adapters, transactions + dashboard/API
- notifications: email when new offers go live

API auth
- SessionAuthentication for browser
- Token auth: POST /api/token-auth/ with username/password

Postbacks
- Configure networks to call /cashback/postback/<network>/ with shared secret token as `token`
