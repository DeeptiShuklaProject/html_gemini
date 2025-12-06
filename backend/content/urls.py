from django.urls import path
from . import views

urlpatterns = [
    path("chapters/", views.ChapterListView.as_view(), name="chapter-list"),
    path("chapters/number/<int:number>/", views.ChapterDetailByNumberView.as_view(), name="chapter-detail-number"),
    path("chapters/slug/<slug:slug>/", views.ChapterDetailBySlugView.as_view(), name="chapter-detail-slug"),
    path("questions/<int:pk>/", views.QuestionDetailView.as_view(), name="question-detail"),
    path("questions/<int:question_id>/submit/", views.submit_answer, name="submit-answer"),
]
