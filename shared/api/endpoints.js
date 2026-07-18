const JSONPLACEHOLDER = 'https://jsonplaceholder.typicode.com'
const DUMMYJSON = 'https://dummyjson.com'
const REQRES = 'https://reqres.in/api'
const REST_COUNTRIES = 'https://restcountries.com/v3.1'

export const apis = {
  jsonplaceholder: JSONPLACEHOLDER,
  dummyjson: DUMMYJSON,
  reqres: REQRES,
  restCountries: REST_COUNTRIES,
}

export function getUserUrl(id = 1) {
  return `${JSONPLACEHOLDER}/users/${id}`
}

export function getPostsUrl(userId) {
  return userId
    ? `${JSONPLACEHOLDER}/posts?userId=${userId}`
    : `${JSONPLACEHOLDER}/posts`
}

export function getTodosUrl() {
  return `${JSONPLACEHOLDER}/todos`
}

export function getProductsUrl() {
  return `${DUMMYJSON}/products`
}

export function searchProductsUrl(query) {
  return `${DUMMYJSON}/products/search?q=${encodeURIComponent(query)}`
}

export function loginUrl() {
  return `${DUMMYJSON}/auth/login`
}

export function reqresUsersUrl(page = 1) {
  return `${REQRES}/users?page=${page}`
}

export function searchCountriesUrl(name) {
  return `${REST_COUNTRIES}/name/${encodeURIComponent(name)}`
}
