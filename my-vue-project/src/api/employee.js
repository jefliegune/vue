import request from "@/utils/request";

//分页获取员工列表
export function getEmployeeList(params) {
  return request({
    url: "/employee/page",
    method: "get",
    params,
    
  });
}
//分页查询员工详情
export const queryPageEmployee = (name, gender, date, page, size) => {
  return request.get(`/employee/page?name=${name}&gender=${gender}&date=${date}&page=${page}&size=${size}`)
}
//删除员工
export const delEmployeeById = (id) => {
  return request({
    url: `/employee`,
    method: 'delete',
    params: { id }
  });
}
// 批量删除员工
export const delEmployeesByIds = (ids) => {
  return request({
    url: `/employee`,
    method: 'delete',
    params: { ids }
  });
}
