const fetchData = async (model, fieldName, req) => {

    let { search, sortBy, sortOrder = "asc" } = req.query;
    let filter = { isDeleted: false };
    let sorting = {};

    if (sortBy) {
        sorting = {
            [sortBy]: sortOrder == 'ASC' ? 1 : -1
        }
    } else {
        sorting = {
            [fieldName]: sortOrder == 'ASC' ? 1 : -1
        }
    }

    if (search) {
        filter.$or = [
            {
                [fieldName]: {
                    $regex: search,
                    $options: "i"
                }
            }
        ];
    }


    const data = await model.find(filter).sort(sorting)

    return data

};
export default fetchData;