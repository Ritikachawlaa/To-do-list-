# tasks/views.py
from rest_framework import generics
from .models import Task
from .serializers import TaskSerializer

# Handles GET (list) and POST (create) requests
class TaskListCreateView(generics.ListCreateAPIView):
    queryset = Task.objects.all().order_by('-id') # Show newest first
    serializer_class = TaskSerializer

# Handles GET (retrieve), PATCH (partial update), and DELETE requests for a single task
# This view fulfills the bonus requirement.
class TaskDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Task.objects.all()
    serializer_class = TaskSerializer