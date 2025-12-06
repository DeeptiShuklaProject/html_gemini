from django.core.management.base import BaseCommand
from content.models import Chapter, Section, Paragraph, Question


class Command(BaseCommand):
    help = "Create sample chapters, sections, paragraphs, and questions"

    def handle(self, *args, **options):
        Chapter.objects.all().delete()
        self.stdout.write("Cleared existing Chapter data...")

        # Chapter 6
        ch6 = Chapter.objects.create(number=6, title="Algebraic Expressions", subtitle="Variables & Terms", description="Intro to expressions", order=1)
        s6_1 = Section.objects.create(chapter=ch6, title="Visualizing Terms", section_type="text", order=1)
        Paragraph.objects.create(section=s6_1, text="An algebraic expression is made up of terms. Think of terms like items in a grocery basket.")
        Paragraph.objects.create(section=s6_1, text="You can only combine like terms — same variable and same power.")
        q6_1 = Section.objects.create(chapter=ch6, title="Combine Like Terms Question", section_type="question", order=2)
        Question.objects.create(section=q6_1, prompt="Which of the following terms are 'Like Terms'?", options=["3x and 4y", "5x and 5", "2x and 7x", "x and x^2"], correct_index=2)

        # Chapter 7
        ch7 = Chapter.objects.create(number=7, title="Simple Linear Equations", subtitle="Balance & Solve", description="Solve for x", order=2)
        s7_1 = Section.objects.create(chapter=ch7, title="The Balance Scale", section_type="interactive", order=1, content_html="<p>Interactive balance scale UI goes here</p>")
        s7_2 = Section.objects.create(chapter=ch7, title="Solve for x", section_type="text", order=2)
        Paragraph.objects.create(section=s7_2, text="An equation is like a balance scale.")
        Question.objects.create(section=s7_2, prompt="If x + 5 = 15 what is x?", options=["5","10","15"], correct_index=1)

        # Chapter 8
        ch8 = Chapter.objects.create(number=8, title="Ratio", subtitle="Comparing quantities", description="Ratios explained", order=3)
        s8_1 = Section.objects.create(chapter=ch8, title="Potion Mixer", section_type="interactive", order=1, content_html="<p>Sliders for Blue & Red</p>")
        s8_2 = Section.objects.create(chapter=ch8, title="Examples", section_type="text", order=2)
        Paragraph.objects.create(section=s8_2, text="Rice to water ratio is typically 1:2.")
        self.stdout.write(self.style.SUCCESS("Sample data created (Ch 6,7,8)."))
