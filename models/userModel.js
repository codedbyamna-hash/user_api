
let users = [];
let nextId = 1;

const createUser = (name, email, password) => {
    const user = {
        id: nextId++,
        name,
        email,
        password
    };

    users.push(user);
    return user;
};

const getAllUsers = () => users;

const getUserById = (id) => {
    return users.find(user => user.id === Number(id));
};

const updateUser = (id, data) => {
    const user = getUserById(id);

    if (!user) return null;

    if (data.name) user.name = data.name;
    if (data.email) user.email = data.email;
    if (data.password) user.password = data.password;

    return user;
};

const deleteUser = (id) => {
    users = users.filter(user => user.id !== Number(id));
};

const deleteAllUsers = () => {
    users = [];
};

module.exports = {
    createUser,
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser,
    deleteAllUsers
};
