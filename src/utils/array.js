// méthode pour afficher les éléemnts par date décroissant
export const SortDescending = (data = []) => {
  try {
    const sortData = [...data].sort(
      (evtA, evtB) => new Date(evtB.date) - new Date(evtA.date),
    );
    return sortData;
  } catch (error) {
    console.log("erreur lors du tri décroissant");
    return [];
  }
};

export const filterType = (data, type) => {
  try {
    return (data || []).filter((evt) => !type || evt.type === type);
  } catch (error) {
    console.log("erreur lors du filtrage des éléments par type");
    return [];
  }
};

export const filterPagination = (data, currentPage, PER_PAGE) => {
  try {
    return (data || []).filter(
      (_, index) =>
        index >= (currentPage - 1) * PER_PAGE && index < PER_PAGE * currentPage,
    );
  } catch (error) {
    console.log("erreur lors de la pagination des éléments");
    return [];
  }
};
