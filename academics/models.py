from django.db import models


class Department(models.Model):
    """Academic department / programme (UG FYUGP or PG)."""

    LEVEL_CHOICES = [
        ('UG', 'UG'),
        ('PG', 'PG'),
    ]

    name = models.CharField(max_length=150, unique=True)
    level = models.CharField(max_length=2, choices=LEVEL_CHOICES)
    max_semesters = models.PositiveSmallIntegerField(default=8)

    def __str__(self):
        return f"{self.name} ({self.level})"


class ExamRoom(models.Model):
    """Examination room with bench and seat capacity limits."""

    room_number = models.CharField(max_length=50, unique=True)
    block_floor = models.CharField(max_length=100)
    benches = models.PositiveSmallIntegerField(default=15)
    max_seats = models.PositiveSmallIntegerField(default=30)

    def __str__(self):
        return f"{self.room_number} ({self.block_floor})"
