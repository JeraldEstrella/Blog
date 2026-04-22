export const getUser = async () => {
  try {
    const res = await fetch('http://localhost:3000/api/get/me', {
      credentials: 'include',
    });

    if (!res.ok) {
      throw new Error('Failed to fetch user');
    }

    const userData = await res.json();
    return userData.user;
  } catch (error) {
    console.log('Error fetching user:', error);
    throw error;
  }
};
/*working*/
