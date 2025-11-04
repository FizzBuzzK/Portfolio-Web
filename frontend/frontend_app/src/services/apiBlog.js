import api from "@/api";

/**
 * 
 * @param {*} page 
 * @returns 
 */
export async function getBlogs(page) {

  try {
    const response = await api.get(`blog_list?page=${page}`);
    return response.data;
  } 
  catch (err) {
    throw new Error(err.message);
  }
}


/**
 * 
 * @param {*} slug 
 * @returns 
 */
export async function getBlog(slug) 
{
  try {
    const response = await api.get(`blogs/${slug}`);
    return response.data;
  } 
  catch (err) {
    throw new Error(err.message);
  }
}


/**
 * 
 * @param {*} data 
 * @returns 
 */
export async function registerUser(data) 
{
  try {
    // register_user endpoint is defined in urls.py
    const response = await api.post("register_user/", data);

    return response.data;
  } 
  catch (err) 
  {
    if (err.status == 400) {
      throw new Error("Username already exists");
    }

    throw new Error(err);
  }
}


/**
 * 
 * @param {*} data 
 * @returns 
 */
export async function signin(data) 
{
  try {
    const response = await api.post("token/", data);
    return response.data;
  } 
  catch (err) {
    if (err.status === 401) {
      throw new Error("Invalid Credentials");
    }

    throw new Error(err);
  }
}


/**
 * 
 * @returns 
 */
export async function getUsername() {
  
  try {
    const response = await api.get("get_username");
    return response.data;
  } 
  catch (err) {
    throw new Error(err.message);
  }
}


/**
 * 
 * @param {*} data 
 * @returns 
 */
export async function createBlog(data) 
{
  try {
    const response = await api.post("create_blog/", data);
    return response.data;
  } 
  catch (err) {
    throw new Error(err.message);
  }
}


/**
 * 
 * @param {*} data 
 * @param {*} id 
 * @returns 
 */
export async function updateBlog(data, id)
{
  try {
    const response = await api.put(`update_blog/${id}/`, data);
    return response.data;
  }
  catch (err) {
    if (err.response) {
      throw new Error(err.response?.data?.message || "Failed to update blog");
    }

    throw new Error(err.message);
  }
}


/**
 * 
 * @param {*} id 
 * @returns 
 */
export async function deleteBlog(id)
{
  try {
    const response = await api.delete(`delete_blog/${id}/`);
    return response.data;
  }
  catch (err) {
    if (err.response) {
      console.log(err)
      throw new Error(err.response?.data?.message || "Failed to delete blog");
    }

    throw new Error(err.message);
  }
}


/**
 * 
 * @param {*} username 
 * @returns 
 */
export async function getUserInfo(username) 
{
  try {
    const response = await api.get(`get_userinfo/${username}`);
    return response.data;
  } 
  catch (err) {
    throw new Error(err.message);
  }
}


/**
 * 
 * @param {*} keyword 
 * @returns 
 */
export async function getKeywordInfo(keyword) 
{
  try {
    const response = await api.get(`get_keywordinfo/${keyword}`);
    return response.data.results;
  } 
  catch (err) {
    throw new Error(err.message);
  }
}


/**
 * 
 * @param {*} data 
 * @returns 
 */
export async function updateProfile(data) 
{
  try {
    const response = await api.put(`update_user/`, data);
    return response.data;
  } 
  catch (err) {
    if (err.response) {
      throw new Error(
        err?.response?.data.username[0] || "Failed to update profile"
      );
    }

    throw new Error(err.message);
  }
}


