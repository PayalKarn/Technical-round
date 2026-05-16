const backendRouting = import.meta.env.VITE_API_URL

const API = {
    SIGNUP: {
        url: `${backendRouting}/user/signup`,
        method: 'POST'
    },
    LOGIN: {
        url: `${backendRouting}/user/login`,
        method: 'POST'
    },
    FIND_USER_BY_ID:{
         url: `${backendRouting}/user/findUserById`,
        method: 'GET'
    }
}

export default API