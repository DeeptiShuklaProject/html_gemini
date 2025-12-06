from django.db import models
from django.utils.text import slugify


# ============================
# CHAPTER MODEL
# ============================
class Chapter(models.Model):
    number = models.PositiveIntegerField(unique=True)
    slug = models.SlugField(max_length=100, unique=True, blank=True)
    title = models.CharField(max_length=200)
    subtitle = models.CharField(max_length=255, blank=True)
    grade = models.CharField(max_length=50, default="Grade 6–8")
    description = models.TextField(blank=True)
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order', 'number']

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(f"chapter-{self.number}-{self.title}")
        super().save(*args, **kwargs)

    def __str__(self):
        return f"Chapter {self.number}: {self.title}"


# ============================
# SECTION MODEL
# ============================
class Section(models.Model):
    SECTION_TYPES = (
        ("text", "Text"),
        ("interactive", "Interactive"),
        ("question", "Question"),
        ("html", "Raw HTML"),  # OPTIONAL: stores your modular HTML blocks
    )

    chapter = models.ForeignKey(Chapter, related_name='sections', on_delete=models.CASCADE)
    title = models.CharField(max_length=200)
    section_type = models.CharField(max_length=20, choices=SECTION_TYPES, default="text")
    content_html = models.TextField(blank=True)  # for rich HTML blocks
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return f"{self.chapter.title} / {self.title}"


# ============================
# PARAGRAPHS FOR TEXT SECTIONS
# ============================
class Paragraph(models.Model):
    section = models.ForeignKey(Section, related_name='paragraphs', on_delete=models.CASCADE)
    text = models.TextField()

    def __str__(self):
        return f"Paragraph in {self.section.title}"


# ============================
# QUESTIONS MODEL
# ============================
class Question(models.Model):
    section = models.ForeignKey(Section, related_name='questions', on_delete=models.CASCADE)
    prompt = models.TextField()

    # Modern and flexible — Frontend-friendly
    options = models.JSONField(default=list)  # ["3x and 4y", "5x and 5", ...]
    correct_index = models.IntegerField(null=True, blank=True)  # points to options[]
    explanation = models.TextField(blank=True, default="")   # ✅ ADD THIS
    class Meta:
        ordering = ['id']

    def __str__(self):
        return f"Q: {self.prompt[:30]}..."




# ============================
# OPTIONAL: Traditional MCQ Options (if needed)
# You can delete this class if you decide not to use it.
# ============================
class Option(models.Model):
    question = models.ForeignKey(Question, related_name="option_items", on_delete=models.CASCADE)
    text = models.CharField(max_length=300)
    is_correct = models.BooleanField(default=False)

    def __str__(self):
        return f"{self.text} ({'Correct' if self.is_correct else 'Wrong'})"
