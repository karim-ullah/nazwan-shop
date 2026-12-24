import { serverUrl } from "../utils"

export const serverMutation = async(path, method, data) =>{
    const res = await fetch(`${serverUrl}${path}`, {
        method: method,
        headers: {
            "Content-Type" : "application/json"
        },
        body: JSON.stringify(data)
    })

    return res.json()
}

export const serverFetch = async(path)=>{
    const res = await fetch(`${serverUrl}${path}`)
    return res.json()
}