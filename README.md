# Lab 9 Mini REST API

# Завдання та файли
9.1 `rest_list.js` `GET /items`
9.2 `rest_get_by_id.js` `GET /items/:id`
9.3 `rest_create.js` `POST /items`
9.4 `rest_update.js` `PUT /items/:id`
9.5 `rest_delete.js` `DELETE /items/:id`

## Запуск

```bash
node <файл> 3000
```

# Як перевірити кожне завдання

*9.1 - list*
```bash
curl -i http://127.0.0.1:3000/items
# очікується: 200, JSON масив
```

*9.2 - get by id*
```bash
curl -i http://127.0.0.1:3000/items/1
# очікується: 200, {"id":1,"name":"Alpha"}

curl -i http://127.0.0.1:3000/items/999
# очікується: 404
```

*9.3 - create*
```bash
curl -i -X POST http://127.0.0.1:3000/items \
  -H "Content-Type: application/json" \
  --data-binary '{"id":3,"name":"Gamma"}'
# очікується: 201, {"id":3,"name":"Gamma"}
```

*9.4 - update*
```bash
curl -i -X PUT http://127.0.0.1:3000/items/1 \
  -H "Content-Type: application/json" \
  --data-binary '{"name":"Updated Alpha"}'
# очікується: 200, {"id":1,"name":"Updated Alpha"}

curl -i -X PUT http://127.0.0.1:3000/items/999 \
  -H "Content-Type: application/json" \
  --data-binary '{"name":"Nope"}'
# очікується: 404
```

*9.5 - delete*
```bash
curl -i -X DELETE http://127.0.0.1:3000/items/1
# очікується: 200

curl -i -X DELETE http://127.0.0.1:3000/items/999
# очікується: 404
```
