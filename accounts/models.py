from django.contrib.auth.models import User
from django.db import models


class UserProfile(models.Model):
    """Role and optional department mapping for staff users."""

    ROLE_CHOICES = [
        ('CONVENOR', 'Convenor'),
        ('DEPT_CONVENOR', 'Department Convenor'),
        ('INVIGILATOR', 'Invigilator'),
    ]

    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='profile')
    role = models.CharField(max_length=20, choices=ROLE_CHOICES)
    department = models.ForeignKey(
        'academics.Department',
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='staff_profiles',
    )

    def __str__(self):
        return f"{self.user.username} ({self.role})"


class Student(models.Model):
    """Enrolled student master record."""

    reg_no = models.CharField(max_length=50, unique=True)
    full_name = models.CharField(max_length=150)
    department = models.ForeignKey(
        'academics.Department',
        on_delete=models.CASCADE,
        related_name='students',
    )
    semester = models.PositiveSmallIntegerField()
    email = models.EmailField(unique=True)

    def __str__(self):
        return f"{self.reg_no} - {self.full_name}"
