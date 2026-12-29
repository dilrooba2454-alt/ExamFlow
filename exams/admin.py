from django.contrib import admin

from .models import ExamTimetable


@admin.register(ExamTimetable)
class ExamTimetableAdmin(admin.ModelAdmin):
    list_display = ('exam_series', 'exam_date', 'period_slot', 'department', 'semester', 'subject_name')
    list_filter = ('exam_date', 'department', 'semester')
    search_fields = ('exam_series', 'subject_name', 'period_slot')
