## API ENDPOINTS
### crops/create
**Request - POST**
```json
{
    "cropName":"string",
    "plantingDate":"date field",
    "expectedHarvestDate":"date field",
    "status":"growing/harvested/quarantined",
    "actualHarvestDate":"date field",
    "yieldQuantity":"decimal field",
    "yieldUnits":"string",
    "is_infested":"boolean",
    "infestation":"string"
}
```

### livestock/create
**Request - POST**
```json
{
    "animalType":"string",
    "breed":"string",
    "birthDate":"date field",
    "status":"healthy/sick/quarantined/sold",
    "is_healthy":"boolean",
    "affliction":"string"
}
```

### supplier/create
**Request - POST**
```json
{
    "supplierName":"string",
    "phoneContact":"string",
    "emailContact":"email field",
    "address":"string",
    "specialty":"string"
}
```

### equipment/create
**request - POST**
```json
{
    "equipmentName":"string",
    "serialNumber":"string",
    "purchaseDate":"date field",
    "purchasePrice":"decimal field",
    "status":"healthy/sick/quarantined/sold",
    "supplier":"int foreign key"
}
```

### inventory/create
**Request - POST**
```json
{
    "itemName":"string",
    "itemType":"crop_produce/livestock_produce",
    "quantity":"decimal field",
    "units":"string",
    "pricePerUnit":"decimal field",
    "expiryDate":"date field",
    "cropid":"int foreign key",
    "livestockid":"int foreign key"
}
```

### sales/create
**Request - POST**
```json
{
    "item":"string",
    "quantitySold":"decimal",
    "saleDate":"date field",
    "totalPrice":"decimal field",
    "payementMethod":"string"
}
```

## TODOS
- axios success console logs 
- toast notifications for form success or errors such that form state is wiped clean upon submission