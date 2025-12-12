from django.urls import path
from . import views

urlpatterns = [
    #port routes
    path('crops/create/', views.create_crop, name='create_crop'),
    path('livestock/create/', views.create_livestock, name='create_livestock'),
    path('supplier/create/', views.create_supplier, name='create_supplier'),
    path('equipment/create/', views.create_equipment, name='create_equipment'),
    path('inventory/create/', views.create_inventory, name='create_inventory'),
    path('sales/create/', views.create_sale, name='create_sale'),

    #get routes
    path('crops/', views.get_crops, name='get_crops'),
    path('livestock/', views.get_livestock, name='get_livestock'),
    path('supplier/', views.get_suppliers, name='get_suppliers'),
    path('equipment/', views.get_equipment, name='get_equipment'),
    path('inventory/', views.get_inventory, name='get_inventory'),
    path('sales/', views.get_sales, name='get_sales'),
]
