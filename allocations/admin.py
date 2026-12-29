from django.contrib import admin

from .models import InvigilatorDuty, SeatingAllocation


@admin.register(SeatingAllocation)
class SeatingAllocationAdmin(admin.ModelAdmin):
    list_display = ('exam', 'student', 'room', 'bench_no', 'seat_position')
    list_filter = ('room', 'seat_position', 'exam')
    search_fields = ('student__reg_no', 'student__full_name', 'room__room_number')


@admin.register(InvigilatorDuty)
class InvigilatorDutyAdmin(admin.ModelAdmin):
    list_display = ('exam', 'room', 'invigilator', 'status')
    list_filter = ('status', 'room', 'exam')
    search_fields = ('invigilator__username', 'room__room_number')
