async function paginate(repo, query, { page = 1, limit = 10 }, options = {}) {
  const offset = (page - 1) * limit;
  const response = await repo.find({
    where: query,
    skip: offset,
    take: limit,
    ...options,
  });
  return response;
}

export default paginate;
