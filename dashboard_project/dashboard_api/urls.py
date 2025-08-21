from django.urls import path
from . import views

urlpatterns = [
    path('data/gdp/', views.GDPDataView.as_view(), name='gdp_data'),
    path('data/population/', views.PopulationDataView.as_view(), name='population_data'),
]