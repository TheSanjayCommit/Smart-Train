export const saveUser = (user) => {
  localStorage.setItem('train_user', JSON.stringify(user));
};

export const getUser = () => {
  const user = localStorage.getItem('train_user');
  return user ? JSON.parse(user) : null;
};

export const logoutUser = () => {
  localStorage.removeItem('train_user');
};

export const isAuthenticated = () => {
  return getUser() !== null;
};

export const saveFavorite = (trainId) => {
  const favorites = getFavorites();
  if (!favorites.includes(trainId)) {
    favorites.push(trainId);
    localStorage.setItem('train_favorites', JSON.stringify(favorites));
  }
};

export const removeFavorite = (trainId) => {
  const favorites = getFavorites();
  const updated = favorites.filter(id => id !== trainId);
  localStorage.setItem('train_favorites', JSON.stringify(updated));
};

export const getFavorites = () => {
  const favs = localStorage.getItem('train_favorites');
  return favs ? JSON.parse(favs) : [];
};
