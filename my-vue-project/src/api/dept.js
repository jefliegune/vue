import request from "@/utils/request";

// 获取所有部门列表
export const getAllDepts = () => {
    return request({
        url: '/dept',
        method: 'get',
    });
}
//新增部门
export const addDept = (dept) => {
    return request({
        url: '/dept',
        method: 'post',
        data: dept
    });
}
//修改部门
export const updateDept = (dept) => {
    return request({
        url: '/dept',
        method: 'put',
        data: dept
    });
}
//根据id删除部门
export const delDeptById = (id) => {
    return request({
        url: `/dept/${id}`,
        method: 'delete',
    });
}