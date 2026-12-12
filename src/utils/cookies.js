
export const cookies = {
    getOptions: () => ({
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        path: "/",
        maxAge: 15 * 60 * 1000,
    }),

    set: (res, name, value, options = {}) => {
        res.cookie(name, value, {
            ...cookies.getOptions(),
            ...options,
        });
    },

    clear: (res, name, options = {}) => {
        const { maxAge, expires, ...defaultOptions } =
            cookies.getOptions();

        res.clearCookie(name, {
            ...defaultOptions,
            ...options,
        });
    },

    get: (req, name) => {
        return req.cookies?.[name];
    },
};
