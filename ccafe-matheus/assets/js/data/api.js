const api = "http://localhost:3000"

// Get all coffee
const getAllCoffee = async () => {
    const response = await fetch(`${api}/coffee`)
    return response.json()
}

// Get coffee by id
const getCoffeeById = async (id) => {
    const response = await fetch(`${api}/coffee/${id}`)
    return response.json()
}