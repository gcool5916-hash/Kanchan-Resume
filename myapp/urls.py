from django.urls import path
from . import views

urlpatterns = [

    path('', views.home, name='home'),

    path('downloadcv/',views.downloadcv,name='downloadcv'),

    # path('contact/', views.contact, name='contact')

]