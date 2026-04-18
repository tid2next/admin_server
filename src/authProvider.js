export default {
    login: ({ username, password }) => {
        const request = new Request('/api/login', {
            method: 'POST',
            body: JSON.stringify({ email: username, password }),
            headers: new Headers({ 'Content-Type': 'application/json' }),
        });
        return fetch(request)
            .then(response => {
                if (response.status < 200 || response.status >= 300) {
                    throw new Error(response.statusText);
                }
                return response.json();
            })
            .then(data => {
                if (!data.user || !data.user.isAdmin) {
                    throw new Error('Non autorisé: Accès administrateur requis');
                }
                localStorage.setItem('auth', JSON.stringify({
                    token: data.token,
                    user: data.user
                }));
            });
    },
    logout: () => {
        localStorage.removeItem('auth');
        return Promise.resolve();
    },
    checkError: (error) => {
        const status = error.status;
        if (status === 401 || status === 403) {
            localStorage.removeItem('auth');
            return Promise.reject();
        }
        return Promise.resolve();
    },
    checkAuth: () => {
        const auth = localStorage.getItem('auth');
        if (!auth) return Promise.reject();
        
        const { user } = JSON.parse(auth);
        if (user && user.isAdmin) {
            return Promise.resolve();
        }
        return Promise.reject();
    },
    getPermissions: () => {
        const auth = localStorage.getItem('auth');
        if (!auth) return Promise.resolve([]);
        const { user } = JSON.parse(auth);
        return Promise.resolve(user.isAdmin ? ['admin'] : []);
    },
    getIdentity: () => {
        const auth = localStorage.getItem('auth');
        if (!auth) return Promise.reject();
        const { user } = JSON.parse(auth);
        return Promise.resolve({
            id: user.id,
            fullName: user.name,
            email: user.email
        });
    }
};
