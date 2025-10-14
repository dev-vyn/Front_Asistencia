import axios from 'axios';

const apiClient = axios.create({
    baseURL: "http://localhost:3002/asistencia-santamarta/v1/",
    timeout: 3000,
    httpsAgent: false
});

apiClient.interceptors.request.use(
    (config) => {
        const userDetails = localStorage.getItem("user");

        if (userDetails) {
            try {
                const parsedUser = JSON.parse(userDetails);
                if (parsedUser?.token) {
                    config.headers.Authorization = `Bearer ${parsedUser.token}`;
                }
            } catch (err) {
                console.warn("Error al leer el token:", err);
            }
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export const login = async (data) => {
    return await apiClient.post('/auth/login', data);
};

export const registrarUsuario = async (data) => {
    try{
        const response = await apiClient.post('/user/registrar-miembro', data)
        return response.data
    } catch (e) {
        return { error: true, e };
    }
}

export const listarUsuarios = async () =>{
    try{
        const response = await apiClient.get('/user/listarUsuario')
        return response.data
    }catch(e){
        return { error: true, e };
    }
}

export const usuarioById = async (id) =>{
    try{
        const response = await apiClient.get(`/user/usuario/${id}`)
        return response.data
    }catch(e){
        return { error: true, e };
    }
}

export const updateUsuario = async (id, data) => {
    try{
        const response = await apiClient.put(`/user/editarUsuario/${id}`, data)
        return response.data
    }catch(e){
        return { error: true, e };
    }
}

export const eliminarUsuario = async (id) =>{
    try{
        const response = await apiClient.delete(`/user/eliminarUsuario/${id}`)
        return response.data
    }catch(e){
        return { error: true, e };
    }
}