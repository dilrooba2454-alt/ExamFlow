from django.contrib import admin

from .models import AttendanceRecord


@admin.register(AttendanceRecord)
class AttendanceRecordAdmin(admin.ModelAdmin):
    list_display = ('allocation', 'is_present', 'marked_by', 'marked_at')
    list_filter = ('is_present', 'marked_at')
    search_fields = ('allocation__student__reg_no', 'allocation__student__full_name')
