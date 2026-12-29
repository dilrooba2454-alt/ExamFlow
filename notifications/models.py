from django.db import models


class Notification(models.Model):
    """Exam alert or announcement sent to staff or students."""

    AUDIENCE_CHOICES = [
        ('ALL_INVIGILATORS', 'All Invigilators'),
        ('ALL_STUDENTS', 'All Students'),
        ('DEPT_CONVENORS', 'Department Convenors'),
        ('SPECIFIC_DEPT', 'Specific Department'),
    ]

    ALERT_TYPE_CHOICES = [
        ('AUTO', 'Auto'),
        ('MANUAL', 'Manual'),
    ]

    exam = models.ForeignKey(
        'exams.ExamTimetable',
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='notifications',
    )
    audience = models.CharField(max_length=20, choices=AUDIENCE_CHOICES)
    message = models.TextField()
    alert_type = models.CharField(max_length=10, choices=ALERT_TYPE_CHOICES, default='MANUAL')
    sent_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.audience} ({self.alert_type}) @ {self.sent_at:%Y-%m-%d %H:%M}"
