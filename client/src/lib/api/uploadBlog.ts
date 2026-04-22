export const uploadBlog = async (formData: FormData) => {
  try {
    const res = await fetch('http://localhost:3000/api/post/upload-post', {
      method: 'POST',
      credentials: 'include',
      body: formData,
    });

    if (!res.ok) throw new Error(`Failed to post`);

    return true;
  } catch (error) {
    console.log(error);
    return false;
  }
};
