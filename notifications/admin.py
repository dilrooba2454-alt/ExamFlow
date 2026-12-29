from django.contrib import admin

from .models import Notification


@admin.register(Notification)
class NotificationAdmin(admin.ModelAdmin):
    list_display = ('audience', 'alert_type', 'exam', 'sent_at')
    list_filter = ('audience', 'alert_type', 'sent_at')
    search_fields = ('message',)
