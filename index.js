//PRE - ENTREGA TalentoTech Node js
//Autor: Alejandro Solodujin
//Fecha: 08-05-2026
//-------------------------------------------------------//

//process.argv
const method = process.argv[2];
const endpoint = process.argv[3];
const title = process.argv[4];
const price = process.argv[5];
const category = process.argv[6];

//URL FAKEAPI
const BASE_URL = 'https://fakestoreapi.com';

//Log en consola
console.log("Metodo:", method);
console.log("Endpoint:", endpoint);

//split API con desestructuring
const [recurso, id] = endpoint?.split('/') || [];

//Switch por métodos y funcion para cada caso
switch(method){

    case "GET":
        if(recurso === "products" && !id){
            getAllProducts(); //Metodo donde me traigo todos los productos
        }
        else if(recurso === "products" && id){
            getProductById(id); //Metodo donde me traigo un producto y como parametro va un id
        }
        else{
            console.log("Endpoint inválido");
        }
        break;

    case "POST":
        if(recurso === "products"){
            createProduct(title, price, category); //Metodo para crear un producto con variables especificas
        }
        else{
            console.log("Endpoint inválido");
        }
        break;

    case "DELETE":
        if(recurso === "products" && id){
            deleteProduct(id); //Metodo para eliminar un producto con parametro de id
        }
        else{
            console.log("Endpoint inválido");
        }
        break;

    default:
        console.log("Método no soportado"); //Por las dudas
}


//GET: products (todos)
async function getAllProducts(){
    try{
        const response = await fetch(`${BASE_URL}/products`);
        const data = await response.json();
        console.log(data);
    }catch(error){
        console.log("Error:", error.message);
    }
}


//GET: products (por ID)
async function getProductById(id){
    try{
        const response = await fetch(`${BASE_URL}/products/${id}`);
        const data = await response.json();
        console.log(data);
    }catch(error){
        console.log("Error:", error.message);
    }
}


//POST: products (crear)
async function createProduct(title, price, category){
    try{
        //Spread solicitado para el post
        const productoBase = {
            title,
            price: Number(price)
        };
        const nuevoProducto = {
            ...productoBase,
            category
        };
        const response = await fetch(`${BASE_URL}/products`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(nuevoProducto)
        });
        const data = await response.json();
        console.log(data);
    }catch(error){
        console.log("Error:", error.message);
    }
}


//DELETE: products (eliminar)
async function deleteProduct(id){
    try{
        const response = await fetch(`${BASE_URL}/products/${id}`, {
            method: 'DELETE'
        });
        const data = await response.json();
        console.log(data);
    }catch(error){
        console.log("Error:", error.message);
    }
}
