import { serverUrl } from "../utils"

export const serverMutation = async(path: string, method: string, data: unknown) =>{
    const res = await fetch(`${serverUrl}${path}`, {
        method: method,
        headers: {
            "Content-Type" : "application/json"
        },
        body: JSON.stringify(data)
    })

    return res.json()
}

export const serverFetch = async(path: string)=>{
    const res = await fetch(`${serverUrl}${path}`)
    return res.json()
}
