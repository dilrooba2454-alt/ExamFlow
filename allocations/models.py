from django.contrib.auth.models import User
from django.db import models


class SeatingAllocation(models.Model):
    """Seat assignment for a student in a specific exam and room bench."""

    SEAT_POSITION_CHOICES = [
        ('LEFT', 'Left'),
        ('RIGHT', 'Right'),
    ]

    exam = models.ForeignKey(
        'exams.ExamTimetable',
        on_delete=models.CASCADE,
        related_name='seating_allocations',
    )
    student = models.ForeignKey(
        'accounts.Student',
        on_delete=models.CASCADE,
        related_name='seating_allocations',
    )
    room = models.ForeignKey(
        'academics.ExamRoom',
        on_delete=models.CASCADE,
        related_name='seating_allocations',
    )
    bench_no = models.PositiveSmallIntegerField()
    seat_position = models.CharField(max_length=5, choices=SEAT_POSITION_CHOICES)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=['exam', 'room', 'bench_no', 'seat_position'],
                name='unique_seat_per_exam_room_bench',
            ),
        ]

    def __str__(self):
        return f"{self.exam} | {self.room.room_number} Bench {self.bench_no} ({self.seat_position})"


class InvigilatorDuty(models.Model):
    """Invigilator assignment to an exam room."""

    STATUS_CHOICES = [
        ('ASSIGNED', 'Assigned'),
        ('SUBSTITUTED', 'Substituted'),
        ('COMPLETED', 'Completed'),
    ]

    exam = models.ForeignKey(
        'exams.ExamTimetable',
        on_delete=models.CASCADE,
        related_name='invigilator_duties',
    )
    room = models.ForeignKey(
        'academics.ExamRoom',
        on_delete=models.CASCADE,
        related_name='invigilator_duties',
    )
    invigilator = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='invigilator_duties',
    )
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='ASSIGNED')

    def __str__(self):
        return f"{self.invigilator.username} - {self.room.room_number} ({self.status})"
