from django.shortcuts import render
from django.http import HttpResponse

def campos_portifolio(request):
    return render(request, 'campos_portifolio.html')

def sobre_portifolio(request):
    return HttpResponse('Futura página de sobre do portifolio')