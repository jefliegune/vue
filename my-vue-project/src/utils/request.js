import axios from 'axios';

// 创建axios实例
const request = axios.create({
  baseURL: '/api', // api的base_url
    timeout: 5000, // 请求超时时间
});
// request拦截器
request.interceptors.response.use(
    response => { //成功回调
        return response.data;
    },
    error => {  //失败回调
        console.error('请求出错：', error);
        return Promise.reject(error);
    }
    );

//axios的请求拦截器，获取token，并设置给请求头
request.interceptors.request.use( 
    config => { 
       const loginUser = JSON.parse(localStorage.getItem('loginUser'));
       if (loginUser) {
           config.headers.token = loginUser.token;
       }
       return config;
    }
)
export default request;