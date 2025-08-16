import axios from 'axios'

// export const getCart = async () => {
//     try {
//         const response = await fetch('http://127.0.0.1:8000/api/cart/');
        
//         if (!response.ok) {
//             throw new Error(`Error ${response.status}: ${response.statusText}`);
//         }

//         return await response.json();
//     } catch (error) {
//         console.error('Failed to fetch cart:', error);
//         throw error; // Re-throw if you want to handle it in the calling code
//     }
// };


    const API = axios.create({baseURL : "http://127.0.0.1:8000/api"});

    API.interceptors.request.use((req)=>{
        const token = localStorage.getItem("access");
        if(token){
            req.headers.Authorization = "${token}";
        }
        return req;
    });

    export const addToCart = (productId) => {
      API.post("/cartItem/", {productId, quantity: 1});  
    }
 
    export const getProducts = () => 
      API.get("/products/");
    
    
    // const response = await fetch('http://127.0.0.1:8000/api/cartItem/', {
    //     method: "POST",
    //     headers: {
    //         'Content-Type': 'application/json',
    //     },
    //     body: JSON.stringify({
    //         product: productId,
    //         quantity: 1
    //     }),
    // });
    // if (!response.ok) {
    //     throw new Error('Failed to add to cart');
    // }
    // return response.json();
