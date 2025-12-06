from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.decorators import api_view
from django.shortcuts import get_object_or_404
from .models import Chapter, Question
from .serializers import (
    ChapterListSerializer,
    ChapterDetailSerializer,
    QuestionSerializer,
)


# List all chapters (summary)
class ChapterListView(generics.ListAPIView):
    queryset = Chapter.objects.all()
    serializer_class = ChapterListSerializer


# Retrieve chapter by number or slug
class ChapterDetailByNumberView(generics.RetrieveAPIView):
    queryset = Chapter.objects.all()
    serializer_class = ChapterDetailSerializer
    lookup_field = "number"


class ChapterDetailBySlugView(generics.RetrieveAPIView):
    queryset = Chapter.objects.all()
    serializer_class = ChapterDetailSerializer
    lookup_field = "slug"


# Question detail (optional)
class QuestionDetailView(generics.RetrieveAPIView):
    queryset = Question.objects.all()
    serializer_class = QuestionSerializer


# Submit answer endpoint (POST)
@api_view(["POST"])
def submit_answer(request, question_id):
    """
    Request body:
      { "selected_index": 1 }   # index into Question.options list
    Returns:
      { "correct": true/false, "correct_index": int, "explanation": "" }
    """
    question = get_object_or_404(Question, pk=question_id)
    data = request.data or {}
    try:
        selected_index = int(data.get("selected_index"))
    except (TypeError, ValueError):
        return Response(
            {"detail": "selected_index (int) is required."},
            status=status.HTTP_400_BAD_REQUEST,
        )

    correct_index = question.correct_index if question.correct_index is not None else None
    correct = False
    if correct_index is not None:
        correct = (selected_index == correct_index)

    # if using Option model (optional), we could check that too — but primary source is JSONField
    return Response(
        {
            "question_id": question.id,
            "selected_index": selected_index,
            "correct": correct,
            "correct_index": correct_index,
            "explanation": question.explanation
        }
    )


