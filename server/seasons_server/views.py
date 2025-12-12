from django.shortcuts import render
from django.db import connection
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

from .models import crops, livestock, supplier, equipment, inventory, sales


def _insert_model_from_request(Model, data):
	"""Generic helper: build INSERT SQL from Model._meta.fields and request data.
	Skips AutoField primary keys. Uses field.column names so SQL matches DB.
	Returns lastrowid (if available) or None.
	"""
	fields = [f for f in Model._meta.fields if not f.auto_created and not f.primary_key]
	columns = [f.column for f in fields]
	values = []
	for f in fields:
		# read value from incoming JSON using the model field name
		# if missing, default to None
		val = data.get(f.name, None)
		values.append(val)

	table = Model._meta.db_table
	placeholders = ', '.join(['%s'] * len(columns))
	cols_sql = ', '.join([f'`{c}`' for c in columns])
	sql = f"INSERT INTO `{table}` ({cols_sql}) VALUES ({placeholders})"

	with connection.cursor() as cursor:
		cursor.execute(sql, values)
		# try to obtain the last inserted id if DB driver provides it
		try:
			lastid = cursor.lastrowid
		except Exception:
			lastid = None
	return lastid


#THE POST ROUTES
@api_view(['POST'])
def create_crop(request):
	required = ['cropName', 'plantingDate', 'expectedHarvestDate']
	for r in required:
		if r not in request.data:
			return Response({"error": f"Missing required field: {r}"}, status=status.HTTP_400_BAD_REQUEST)
	try:
		lastid = _insert_model_from_request(crops, request.data)
		return Response({"success": True, "inserted_id": lastid}, status=status.HTTP_201_CREATED)
	except Exception as e:
		return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


@api_view(['POST'])
def create_livestock(request):
	required = ['animalType', 'breed', 'birthDate']
	for r in required:
		if r not in request.data:
			return Response({"error": f"Missing required field: {r}"}, status=status.HTTP_400_BAD_REQUEST)
	try:
		lastid = _insert_model_from_request(livestock, request.data)
		return Response({"success": True, "inserted_id": lastid}, status=status.HTTP_201_CREATED)
	except Exception as e:
		return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


@api_view(['POST'])
def create_supplier(request):
	required = ['supplierName', 'phoneContact', 'emailContact', 'address', 'specialty']
	for r in required:
		if r not in request.data:
			return Response({"error": f"Missing required field: {r}"}, status=status.HTTP_400_BAD_REQUEST)
	try:
		lastid = _insert_model_from_request(supplier, request.data)
		return Response({"success": True, "inserted_id": lastid}, status=status.HTTP_201_CREATED)
	except Exception as e:
		return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


@api_view(['POST'])
def create_equipment(request):
	required = ['equipmentName', 'serialNumber', 'purchaseDate', 'purchasePrice', 'supplier']
	for r in required:
		if r not in request.data:
			return Response({"error": f"Missing required field: {r}"}, status=status.HTTP_400_BAD_REQUEST)
	try:
		# Ensure FK value is provided in the request under the field name 'supplier'
		lastid = _insert_model_from_request(equipment, request.data)
		return Response({"success": True, "inserted_id": lastid}, status=status.HTTP_201_CREATED)
	except Exception as e:
		return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


@api_view(['POST'])
def create_inventory(request):
	required = ['itemName', 'itemType', 'quantity', 'units', 'pricePerUnit', 'expiryDate']
	for r in required:
		if r not in request.data:
			return Response({"error": f"Missing required field: {r}"}, status=status.HTTP_400_BAD_REQUEST)
	try:
		lastid = _insert_model_from_request(inventory, request.data)
		return Response({"success": True, "inserted_id": lastid}, status=status.HTTP_201_CREATED)
	except Exception as e:
		return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


@api_view(['POST'])
def create_sale(request):
	required = ['item', 'quantitySold', 'saleDate', 'totalPrice', 'payementMethod']
	for r in required:
		if r not in request.data:
			return Response({"error": f"Missing required field: {r}"}, status=status.HTTP_400_BAD_REQUEST)
	try:
		lastid = _insert_model_from_request(sales, request.data)
		return Response({"success": True, "inserted_id": lastid}, status=status.HTTP_201_CREATED)
	except Exception as e:
		return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

#THE GET ROUTES
@api_view(['GET'])
def get_sales(request):
	try:
		sales_list = list(sales.objects.all().values())
		return Response(sales_list, status=status.HTTP_200_OK)
	except Exception as e:
		return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
	
@api_view(['GET'])
def get_crops(request):
	try:
		crops_list = list(crops.objects.all().values())
		return Response(crops_list, status=status.HTTP_200_OK)
	except Exception as e:
		return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
	
@api_view(['GET'])
def get_livestock(request):
	try:
		livestock_list = list(livestock.objects.all().values())
		return Response(livestock_list, status=status.HTTP_200_OK)
	except Exception as e:
		return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
	
@api_view(['GET'])
def get_suppliers(request):
	try:
		suppliers_list = list(supplier.objects.all().values())
		return Response(suppliers_list, status=status.HTTP_200_OK)
	except Exception as e:
		return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
	
@api_view(['GET'])
def get_equipment(request):
	try:
		equipment_list = list(equipment.objects.all().values())
		return Response(equipment_list, status=status.HTTP_200_OK)
	except Exception as e:
		return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
	
@api_view(['GET'])
def get_inventory(request):
	try:
		inventory_list = list(inventory.objects.all().values())
		return Response(inventory_list, status=status.HTTP_200_OK)
	except Exception as e:
		return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
	

