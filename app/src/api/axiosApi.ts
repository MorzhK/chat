import axios from 'axios'
import {RootState} from "../app/store";
import {Store} from '@reduxjs/toolkit'

type AppStore = Store<RootState>
let store: AppStore
export const injectStore = (_store: AppStore) => {
    store = _store
}

export const axiosApi = axios.create({
    baseURL: 'http://localhost:8000'
})
axiosApi.interceptors.request.use(config => {
    try {
        config.headers['Authorization'] = store.getState().user.user?.token
    } catch (e) {
        console.log(e)
    }
    return config
})
