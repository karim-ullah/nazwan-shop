'use server'
import { serverFetch, serverMutation } from "../server"

// export const getApi = async()=>{
//     return serverFetch(`/api/hero`)

// }

// add product

export const addProduct = async(data)=>{
    return serverMutation('/api/product', 'POST', data)
}

// get all products

export const getAllProducts = async()=>{
    return serverFetch('/api/product')
}



