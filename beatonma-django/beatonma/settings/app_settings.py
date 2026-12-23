from github.events import GithubEvent

from . import environment

# celery
CELERY_BROKER_URL = environment.CELERY_BROKER_URL


# django-ninja
NINJA_PAGINATION_PER_PAGE = 24
NINJA_PAGINATION_CLASS = "main.api.pagination.LimitOffsetPagination"


# notify
FCM_PROJECT_ID = environment.FCM_PROJECT_ID
FCM_SERVICE_ACCOUNT_FILE = environment.FCM_SERVICE_ACCOUNT_FILE

# github
GITHUB_ACCESS_TOKEN = environment.GITHUB_ACCESS_TOKEN
GITHUB_USERNAME = environment.GITHUB_USERNAME
GITHUB_EVENTS = [
    GithubEvent.CreateEvent,
    GithubEvent.IssuesEvent,
    GithubEvent.PullRequestEvent,
    GithubEvent.PushEvent,
    GithubEvent.ReleaseEvent,
    GithubEvent.WikiEvent,
]

# mentions
WEBMENTIONS_AUTO_APPROVE = True

# taggit
TAGGIT_CASE_INSENSITIVE = True

# webmentions_tester
WEBMENTIONS_TESTER_TTL_SECONDS = 60 * 10
WEBMENTIONS_RETRY_INTERVAL = 30
