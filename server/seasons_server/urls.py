from django.urls import path
from . import views

urlpatterns = [
    path('crops/create/', views.create_crop, name='create_crop'),
    path('livestock/create/', views.create_livestock, name='create_livestock'),
    path('supplier/create/', views.create_supplier, name='create_supplier'),
    path('equipment/create/', views.create_equipment, name='create_equipment'),
    path('inventory/create/', views.create_inventory, name='create_inventory'),
    path('sales/create/', views.create_sale, name='create_sale'),
]
