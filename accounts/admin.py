from django.contrib import admin

from .models import Student, UserProfile


@admin.register(UserProfile)
class UserProfileAdmin(admin.ModelAdmin):
    list_display = ('user', 'role', 'department')
    list_filter = ('role', 'department')
    search_fields = ('user__username', 'user__email')


@admin.register(Student)
class StudentAdmin(admin.ModelAdmin):
    list_display = ('reg_no', 'full_name', 'department', 'semester', 'email')
    list_filter = ('department', 'semester')
    search_fields = ('reg_no', 'full_name', 'email')
