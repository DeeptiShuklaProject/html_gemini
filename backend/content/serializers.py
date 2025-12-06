from rest_framework import serializers
from .models import Chapter, Section, Paragraph, Question, Option


class ParagraphSerializer(serializers.ModelSerializer):
    class Meta:
        model = Paragraph
        fields = ["id", "text"]


class OptionItemSerializer(serializers.ModelSerializer):
    # This is for the optional Option model if you use it
    class Meta:
        model = Option
        fields = ["id", "text", "is_correct"]


# class QuestionSerializer(serializers.ModelSerializer):
#     # Expose both the JSON options and Option model items (if present)
#     option_items = OptionItemSerializer(many=True, read_only=True)
#     options = serializers.JSONField()  # from Question.options (JSONField)
#     correct_index = serializers.IntegerField(allow_null=True)

#     class Meta:
#         model = Question
#         fields = ["id", "prompt", "options", "correct_index", "option_items"]


# class QuestionSerializer(serializers.ModelSerializer):
#     option_items = OptionItemSerializer(many=True, read_only=True)

#     class Meta:
#         model = Question
#         fields = ["id", "prompt", "options", "correct_index", "explanation", "option_items"]


class QuestionSerializer(serializers.ModelSerializer):
    option_items = OptionItemSerializer(many=True, read_only=True)
    options = serializers.JSONField()
    correct_index = serializers.IntegerField(allow_null=True)

    class Meta:
        model = Question
        fields = ["id", "prompt", "options", "correct_index", "explanation", "option_items"]



class SectionSerializer(serializers.ModelSerializer):
    paragraphs = ParagraphSerializer(many=True, read_only=True)
    questions = QuestionSerializer(many=True, read_only=True)

    class Meta:
        model = Section
        fields = [
            "id",
            "title",
            "section_type",
            "content_html",
            "order",
            "paragraphs",
            "questions",
        ]


class ChapterListSerializer(serializers.ModelSerializer):
    class Meta:
        model = Chapter
        fields = ["id", "number", "slug", "title", "subtitle", "order"]




# class ChapterDetailSerializer(serializers.ModelSerializer):
#     sections = SectionSerializer(many=True, read_only=True)

#     prev = serializers.SerializerMethodField()
#     next = serializers.SerializerMethodField()

#     class Meta:
#         model = Chapter
#         fields = [
#             "id",
#             "number",
#             "slug",
#             "title",
#             "subtitle",
#             "grade",
#             "description",
#             "order",
#             "sections",
#             "prev",
#             "next"
#         ]

#     def get_prev(self, obj):
#         prev_ch = Chapter.objects.filter(order__lt=obj.order).order_by("-order").first()
#         return prev_ch.number if prev_ch else None

#     def get_next(self, obj):
#         next_ch = Chapter.objects.filter(order__gt=obj.order).order_by("order").first()
#         return next_ch.number if next_ch else None
class ChapterDetailSerializer(serializers.ModelSerializer):
    sections = SectionSerializer(many=True, read_only=True)

    prev = serializers.SerializerMethodField()
    next = serializers.SerializerMethodField()

    class Meta:
        model = Chapter
        fields = [
            "id",
            "number",
            "slug",
            "title",
            "subtitle",
            "grade",
            "description",
            "order",
            "sections",
            "prev",
            "next",
        ]

    def get_prev(self, obj):
        prev_ch = Chapter.objects.filter(order__lt=obj.order).order_by("-order").first()
        return prev_ch.number if prev_ch else None

    def get_next(self, obj):
        next_ch = Chapter.objects.filter(order__gt=obj.order).order_by("order").first()
        return next_ch.number if next_ch else None
