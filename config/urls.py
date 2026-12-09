from django.contrib import admin
from django.urls import path
from attendance import views as invigilator_views

urlpatterns = [
    path('admin/', admin.site.urls),
    path('invigilator/dashboard/', invigilator_views.invigilator_dashboard, name='invigilator_dashboard'),
    path('invigilator/duties/', invigilator_views.invigilator_duties, name='invigilator_duties'),
    path('invigilator/attendance/', invigilator_views.invigilator_attendance, name='invigilator_attendance'),
    path('invigilator/notifications/', invigilator_views.invigilator_notifications, name='invigilator_notifications'),
]
