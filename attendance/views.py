from django.shortcuts import render

def invigilator_dashboard(request):
    return render(request, 'invigilator/dashboard.html')

def invigilator_duties(request):
    return render(request, 'invigilator/duties.html')

def invigilator_attendance(request):
    return render(request, 'invigilator/attendance.html')

def invigilator_notifications(request):
    return render(request, 'invigilator/notifications.html')
