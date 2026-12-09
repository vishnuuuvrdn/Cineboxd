import api from "./api";

const toList = (body) => {
    if (Array.isArray(body)) return body;
    return body?.results ?? body?.movies ?? body?.data ?? [];
};

export const getMovies = async () => {
    const res = await api.get("/api/movies");
    return toList(res.data);
};

export const searchMovies = async (query) => {
    const res = await api.get("/api/movies/search", { params: { q: query } });
    return toList(res.data);
};

export const getMovieById = (id) => api.get(`/api/movies/${id}`);
export const getSimilarMovies = (id) => api.get(`/api/movies/${id}/similar`);