from django.db import models


class ExamTimetable(models.Model):
    """Scheduled internal examination slot for a department and semester."""

    exam_series = models.CharField(max_length=150)
    exam_date = models.DateField()
    period_slot = models.CharField(max_length=100)
    department = models.ForeignKey(
        'academics.Department',
        on_delete=models.CASCADE,
        related_name='exam_timetables',
    )
    semester = models.PositiveSmallIntegerField()
    subject_name = models.CharField(max_length=200)
    timetable_file = models.FileField(upload_to='timetables/', null=True, blank=True)

    def __str__(self):
        return f"{self.exam_series} | {self.subject_name} ({self.exam_date})"
