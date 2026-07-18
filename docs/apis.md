# Open Dummy APIs

Free public APIs used in this learning project. No API key required.

## JSONPlaceholder

- **Base:** `https://jsonplaceholder.typicode.com`
- **Used in:** `01-components`, `05-side-effects`, `06-lists-conditionals`, `08-composition`, `10-routing`

```bash
curl https://jsonplaceholder.typicode.com/users/1
curl https://jsonplaceholder.typicode.com/todos
curl https://jsonplaceholder.typicode.com/posts?userId=1
```

Sample user response:

```json
{
  "id": 1,
  "name": "Leanne Graham",
  "email": "Sincere@april.biz",
  "company": { "name": "Romaguera-Crona" }
}
```

## DummyJSON

- **Base:** `https://dummyjson.com`
- **Used in:** `04-derived-state`, `07-forms`, `11-global-state`

```bash
curl https://dummyjson.com/products
curl "https://dummyjson.com/products/search?q=phone"
curl -X POST https://dummyjson.com/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"emilys","password":"emilyspass"}'
```

## ReqRes

- **Base:** `https://reqres.in/api`
- **Used in:** `07-forms`, `10-routing`

```bash
curl https://reqres.in/api/users?page=1
```

## REST Countries

- **Base:** `https://restcountries.com/v3.1`
- **Used in:** `04-derived-state`

```bash
curl https://restcountries.com/v3.1/name/india
```

## Fallback data

If an API is unreachable, `shared/api/client.js` falls back to `shared/api/mock-data.js`.
