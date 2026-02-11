export async function fetchProductsRequest(){
    // Hacemos la conexión 
    const resp = await fetch("http://localhost:8000/productos")

    if (resp.status != 200) {
        return null
    }

    // El response lo volvemos JSON ; await pq es func. asíncrono
    const data = await resp.json()
    return data.data // el backend devuelve la lista , que está dentro de "data" : []
}

export async function createProductRequest(producto) {
    // Hacemos la conexión 
    const resp = await fetch("http://localhost:8000/productos",
        {
            method : "post",
            body : JSON.stringify(producto),
            headers : {
                "Content-Type" : "application/json"
            }
        }
    )

    if (resp.status != 200) {
        return null
    }

    // El response lo volvemos JSON ; await pq es func. asíncrono
    const data = await resp.json()
    return data.data // el backend devuelve la lista , que está dentro de "data" : []
}

export async function updateProductRequest(producto) {
    // Hacemos la conexión 
    const resp = await fetch("http://localhost:8000/productos",
        {
            method : "put",
            body : JSON.stringify(producto),
            headers : {
                "Content-Type" : "application/json"
            }
        }
    )

    if (resp.status != 200) {
        const data = await resp.json()
        console.error(data.detail.msg)
        return null
    }

    // El response lo volvemos JSON ; await pq es func. asíncrono
    const data = await resp.json()
    return data.data // el backend devuelve la lista , que está dentro de "data" : []
}

export async function deleteProductRequest(id) {
    // Hacemos la conexión 
    const resp = await fetch("http://localhost:8000/productos/" +id, {
            method : "delete"
            // no se tiene que enviar nada más acá
        }
    )

    if (resp.status != 200) {
        const data = await resp.json()
        console.error(data.detail.msg)
        return null
    }

    // El response lo volvemos JSON ; await pq es func. asíncrono
    const data = await resp.json()
    return data.data // el backend devuelve la lista , que está dentro de "data" : []
}