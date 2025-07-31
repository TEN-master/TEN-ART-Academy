# calendar_app/views.py
from django.shortcuts import render
from .models import Term

def term_list_view(request):
    terms = Term.objects.all().order_by('registration_start')
    return render(request, 'calendar_app/term_list.html', {'terms': terms})

