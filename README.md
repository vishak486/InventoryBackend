# Inventory Backend

Frontend: https://github.com/vishak486/InventoryFrontend

## Setup
1. Run `schema.sql` in the Supabase SQL Editor.
2. Create `.env` with `DATABASE_URL=your_session_pooler_string`
3. `npm install`
4. `npm run dev` (runs on port 3000)

## Tests (PowerShell)

### Valid request
```powershell
Invoke-RestMethod -Uri http://localhost:3000/items -Method Post -ContentType "application/json" -Body '{"name":"  Notebook  ","quantity":5}'
```
Expected: 201, "Item added successfully", name saved as "Notebook".

### Invalid request
```powershell
Invoke-RestMethod -Uri http://localhost:3000/items -Method Post -ContentType "application/json" -Body '{"name":"   ","quantity":5}'
```
Expected: 400, "Item name is required".

### Check that invalid input was not saved
Ran `select * from items;` after the invalid request. No row was added for it.