from django.contrib.auth.models import User
from django.db import models


class AttendanceRecord(models.Model):
    """Attendance status for a seated student allocation."""

    allocation = models.OneToOneField(
        'allocations.SeatingAllocation',
        on_delete=models.CASCADE,
        related_name='attendance',
    )
    is_present = models.BooleanField(default=True)
    marked_by = models.ForeignKey(
        User,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='marked_attendance_records',
    )
    marked_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        state = 'Present' if self.is_present else 'Absent'
        return f"{self.allocation.student.reg_no} - {state}"
