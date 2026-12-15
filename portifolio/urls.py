from django.urls import path
from . import views

urlpatterns = [
    path('campos_portifolio/', views.campos_portifolio, name="campos_portifolio"),
    path('sobre_portifolio/', views.sobre_portifolio, name="sobre_portifolio")
]
