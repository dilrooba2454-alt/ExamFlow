from django.contrib import admin

from .models import Department, ExamRoom


@admin.register(Department)
class DepartmentAdmin(admin.ModelAdmin):
    list_display = ('name', 'level', 'max_semesters')
    list_filter = ('level',)
    search_fields = ('name',)


@admin.register(ExamRoom)
class ExamRoomAdmin(admin.ModelAdmin):
    list_display = ('room_number', 'block_floor', 'benches', 'max_seats')
    search_fields = ('room_number', 'block_floor')
