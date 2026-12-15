import { apiRequest } from './server';
import { isHomeData } from './home-guards';
export async function getHomeData() {
  const  response= await apiRequest({ path: '/api/home/', options: { cache: 'no-store' } });
  if(!isHomeData(response.data)){
    throw new Error('ساختار اطلاعات صفحه اصلی معتبر نیست .')
  }
  return response.data;
}
