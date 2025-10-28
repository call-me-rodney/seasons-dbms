from django.db import models

# Create your models here.
class crops(models.Model):
    STATUS = [
        ('growing','growing'),
        ('harvested','harvested'),
        ('quarantined','quarantined')
    ]

    cropid = models.AutoField(primary_key=True)
    cropName = models.CharField(max_length=100)
    status = models.CharField(max_length=20, choices=STATUS, default='growing')
    plantingDate = models.DateField()
    expectedHarvestDate = models.DateField()
    actualHarvestDate = models.DateField(null=True, blank=True)
    yieldQuantity = models.DecimalField(null=True, blank=True, max_digits=7, decimal_places=2)
    yieldUnits = models.CharField(max_length=50, null=True, blank=True)
    is_infested = models.BooleanField(default=False)
    infestation = models.CharField(max_length=255, null=True, blank=True)

    def __str__(self):
        return self.cropName

class livestock(models.Model):
    STATUS = [
        ('healthy','healthy'),
        ('sick','sick'),
        ('quarantined','quarantined'),
        ('sold','sold')
    ]

    livestockid = models.AutoField(primary_key=True)
    animalType = models.CharField(max_length=100)
    breed = models.CharField(max_length=100)
    status = models.CharField(max_length=20, choices=STATUS, default='healthy')
    birthDate = models.DateField()
    is_healthy = models.BooleanField(default=True)
    affliction = models.CharField(max_length=255, null=True, blank=True)

    def __str__(self):
        return self.livestockid
    
class supplier(models.Model):
    supplierid = models.AutoField(primary_key=True)
    supplierName = models.CharField(max_length=100)
    phoneContact = models.CharField(max_length=15)
    emailContact = models.EmailField()
    address = models.CharField(max_length=255)
    specialty = models.CharField(max_length=100)

    def __str__(self):
        return self.supplierName

class equipment(models.Model):
    STATUS = [
        ('operational','operational'),
        ('under_maintenance','under_maintenance'),
        ('out_of_service','out_of_service')
    ]

    equipmentid = models.AutoField(primary_key=True)
    equipmentName = models.CharField(max_length=100)
    serialNumber = models.CharField(max_length=100, unique=True)
    purchaseDate = models.DateField()
    purchasePrice = models.DecimalField(max_digits=10, decimal_places=2)
    status = models.CharField(max_length=20, choices=STATUS, default='operational')
    supplier = models.ForeignKey(supplier, on_delete=models.CASCADE)

    def __str__(self):
        return self.serialNumber
    
class inventory(models.Model):
    TYPE = [
        ('crop_produce','crop_produce'),
        ('livestock_produce','livestock_produce'),
    ]

    itemid = models.AutoField(primary_key=True)
    itemName = models.CharField(max_length=100)
    itemType = models.CharField(max_length=20, choices=TYPE)
    quantity = models.DecimalField(max_digits=7, decimal_places=2)
    units = models.CharField(max_length=50)
    pricePerUnit = models.DecimalField(max_digits=7, decimal_places=2)
    expiryDate = models.DateField()
    cropid = models.ForeignKey(crops, on_delete=models.CASCADE, null=True, blank=True)
    livestockid = models.ForeignKey(livestock, on_delete=models.CASCADE, null=True, blank=True)

    def __str__(self):
        return self.itemName
    
class sales(models.Model):
    saleid = models.AutoField(primary_key=True)
    item = models.ForeignKey(inventory, on_delete=models.CASCADE)
    quantitySold = models.DecimalField(max_digits=7, decimal_places=2)
    saleDate = models.DateField()
    totalPrice = models.DecimalField(max_digits=10, decimal_places=2)
    payementMethod = models.CharField(max_length=50)

    def __str__(self):
        return self.saleid